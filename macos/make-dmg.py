#!/usr/bin/env python3
"""
Pure-Python Apple UDIF (UDZO) DMG builder wrapping an ISO 9660 + Rock Ridge filesystem.
Used as a zero-dependency fallback when `hdiutil` cannot access DiskArbitration (e.g. headless/sandboxed builds).
Preserves exact filenames, spaces, POSIX executable bits, and the /Applications symlink.
"""

import base64
import os
import plistlib
import stat
import struct
import sys
import time
import zlib

SECTOR = 2048
DMG_SECTOR = 512


def iso_both16(v: int) -> bytes:
    return struct.pack("<H", v) + struct.pack(">H", v)


def iso_both32(v: int) -> bytes:
    return struct.pack("<I", v) + struct.pack(">I", v)


def iso_date17(ts: float) -> bytes:
    t = time.gmtime(ts)
    s = f"{t.tm_year:04d}{t.tm_mon:02d}{t.tm_mday:02d}{t.tm_hour:02d}{t.tm_min:02d}{t.tm_sec:02d}00"
    return s.encode("ascii") + b"\x00"


def iso_date7(ts: float) -> bytes:
    t = time.gmtime(ts)
    return struct.pack(
        "BBBBBBb",
        max(0, t.tm_year - 1900),
        t.tm_mon,
        t.tm_mday,
        t.tm_hour,
        t.tm_min,
        t.tm_sec,
        0,
    )


def pad_ascii(s: str, length: int) -> bytes:
    b = s.encode("ascii", errors="replace")[:length]
    return b.ljust(length, b" ")


def make_iso_short_name(name: str, is_dir: bool, idx: int) -> bytes:
    clean = "".join(c if (c.isalnum() or c == "_") else "_" for c in name.upper())
    if is_dir:
        base = (clean[:8] or f"D{idx}")
        return base.encode("ascii")
    if "." in name:
        stem, ext = name.rsplit(".", 1)
        s_clean = "".join(c if (c.isalnum() or c == "_") else "_" for c in stem.upper())[:8] or f"F{idx}"
        e_clean = "".join(c if (c.isalnum() or c == "_") else "_" for c in ext.upper())[:3]
        return f"{s_clean}.{e_clean};1".encode("ascii")
    base = (clean[:8] or f"F{idx}")
    return f"{base}.;1".encode("ascii")


def rr_sp() -> bytes:
    return b"SP\x07\x01\xbe\xef\x00"


def rr_rr(flags: int) -> bytes:
    return struct.pack("<2sBBB", b"RR", 5, 1, flags)


def rr_px(mode: int, nlink: int, uid: int = 0, gid: int = 0, ino: int = 1) -> bytes:
    return (
        b"PX"
        + struct.pack("<BB", 44, 1)
        + iso_both32(mode)
        + iso_both32(nlink)
        + iso_both32(uid)
        + iso_both32(gid)
        + iso_both32(ino)
    )


def rr_nm(name: str) -> bytes:
    nb = name.encode("utf-8")
    # Split if needed, though our filenames are short (< 100 bytes)
    out = bytearray()
    pos = 0
    while pos < len(nb):
        chunk = nb[pos : pos + 200]
        pos += len(chunk)
        flags = 1 if pos < len(nb) else 0
        out += struct.pack("<2sBBB", b"NM", 5 + len(chunk), 1, flags) + chunk
    return bytes(out)


def rr_sl(target: str) -> bytes:
    comps = bytearray()
    parts = target.split("/")
    for i, part in enumerate(parts):
        if i == 0 and part == "":
            # Root component (flags=0x08)
            comps += struct.pack("<BB", 0x08, 0)
        elif part == "":
            continue
        elif part == ".":
            comps += struct.pack("<BB", 0x02, 0)
        elif part == "..":
            comps += struct.pack("<BB", 0x04, 0)
        else:
            pb = part.encode("utf-8")
            comps += struct.pack("<BB", 0x00, len(pb)) + pb
    return struct.pack("<2sBBB", b"SL", 5 + len(comps), 1, 0) + bytes(comps)


def make_dir_record(
    extent_lba: int,
    data_len: int,
    ts: float,
    flags: int,
    file_id: bytes,
    system_use: bytes,
) -> bytes:
    fid_len = len(file_id)
    pad = b"\x00" if (fid_len % 2 == 0) else b""
    rec_len = 33 + fid_len + len(pad) + len(system_use)
    if rec_len % 2 == 1:
        system_use += b"\x00"
        rec_len += 1
    assert rec_len <= 255, f"Directory record too long: {rec_len}"
    rec = (
        struct.pack("<BB", rec_len, 0)
        + iso_both32(extent_lba)
        + iso_both32(data_len)
        + iso_date7(ts)
        + struct.pack("<BBB", flags, 0, 0)
        + iso_both16(1)
        + struct.pack("<B", fid_len)
        + file_id
        + pad
        + system_use
    )
    return rec


class Node:
    def __init__(self, name: str, path: str, is_dir: bool, is_link: bool, mode: int, mtime: float, ino: int):
        self.name = name
        self.path = path
        self.is_dir = is_dir
        self.is_link = is_link
        self.mode = mode
        self.mtime = mtime
        self.ino = ino
        self.link_target = os.readlink(path) if is_link else None
        self.data = b""
        if not is_dir and not is_link:
            with open(path, "rb") as f:
                self.data = f.read()
        self.children: list["Node"] = []
        self.parent: "Node | None" = None
        self.iso_name = b"\x00"
        self.lba = 0
        self.size = len(self.data)
        self.dir_bytes = b""
        self.path_table_idx = 1


def scan_tree(root_path: str) -> tuple[Node, list[Node], list[Node]]:
    ino_counter = [1]
    all_dirs: list[Node] = []
    all_files: list[Node] = []

    def build(path: str, name: str, parent: Node | None) -> Node:
        st = os.lstat(path)
        is_link = stat.S_ISLNK(st.st_mode)
        is_dir = stat.S_ISDIR(st.st_mode) and not is_link
        ino = ino_counter[0]
        ino_counter[0] += 1
        node = Node(name, path, is_dir, is_link, st.st_mode, st.st_mtime, ino)
        node.parent = parent
        if is_dir:
            all_dirs.append(node)
            entries = sorted(os.listdir(path))
            for idx, entry in enumerate(entries):
                child = build(os.path.join(path, entry), entry, node)
                child.iso_name = make_iso_short_name(entry, child.is_dir, idx + 1)
                node.children.append(child)
        else:
            all_files.append(node)
        return node

    root = build(root_path, "", None)
    root.parent = root
    return root, all_dirs, all_files


def pack_dir_records(records: list[bytes]) -> bytes:
    out = bytearray()
    cur_sector = bytearray()
    for rec in records:
        if len(cur_sector) + len(rec) > SECTOR:
            cur_sector += b"\x00" * (SECTOR - len(cur_sector))
            out += cur_sector
            cur_sector = bytearray()
        cur_sector += rec
    if cur_sector or not out:
        cur_sector += b"\x00" * (SECTOR - len(cur_sector))
        out += cur_sector
    return bytes(out)


def build_iso(src_dir: str, vol_name: str) -> bytes:
    now = time.time()
    root, all_dirs, all_files = scan_tree(src_dir)

    # BFS order for path table
    bfs_dirs: list[Node] = []
    queue = [root]
    while queue:
        d = queue.pop(0)
        d.path_table_idx = len(bfs_dirs) + 1
        bfs_dirs.append(d)
        for c in d.children:
            if c.is_dir:
                queue.append(c)

    def make_dir_entries(d: Node) -> bytes:
        recs: list[bytes] = []
        # "." entry
        su_dot = b""
        if d is root:
            su_dot += rr_sp()
        su_dot += rr_rr(0x01) + rr_px(d.mode, 2 + sum(1 for c in d.children if c.is_dir), ino=d.ino)
        recs.append(make_dir_record(d.lba, d.size, d.mtime, 0x02, b"\x00", su_dot))

        # ".." entry
        p = d.parent or d
        su_dotdot = rr_rr(0x01) + rr_px(p.mode, 2 + sum(1 for c in p.children if c.is_dir), ino=p.ino)
        recs.append(make_dir_record(p.lba, p.size, p.mtime, 0x02, b"\x01", su_dotdot))

        for c in d.children:
            if c.is_dir:
                su = rr_rr(0x09) + rr_px(c.mode, 2 + sum(1 for g in c.children if g.is_dir), ino=c.ino) + rr_nm(c.name)
                recs.append(make_dir_record(c.lba, c.size, c.mtime, 0x02, c.iso_name, su))
            elif c.is_link:
                su = (
                    rr_rr(0x0B)
                    + rr_px(stat.S_IFLNK | 0o777, 1, ino=c.ino)
                    + rr_sl(c.link_target or "/")
                    + rr_nm(c.name)
                )
                recs.append(make_dir_record(0, 0, c.mtime, 0x00, c.iso_name, su))
            else:
                su = rr_rr(0x09) + rr_px(c.mode, 1, ino=c.ino) + rr_nm(c.name)
                recs.append(make_dir_record(c.lba, c.size, c.mtime, 0x00, c.iso_name, su))
        return pack_dir_records(recs)

    # Pass 1: compute directory sizes
    for d in bfs_dirs:
        d.size = len(make_dir_entries(d))

    # Build path tables to get their sizes
    def build_path_table(big_endian: bool) -> bytes:
        fmt_lba = ">I" if big_endian else "<I"
        fmt_par = ">H" if big_endian else "<H"
        pt = bytearray()
        for d in bfs_dirs:
            name_b = b"\x00" if d is root else d.iso_name
            pt += struct.pack("<BB", len(name_b), 0)
            pt += struct.pack(fmt_lba, d.lba)
            pt += struct.pack(fmt_par, d.parent.path_table_idx if d.parent else 1)
            pt += name_b
            if len(name_b) % 2 == 1:
                pt += b"\x00"
        return bytes(pt)

    pt_size = len(build_path_table(False))
    pt_sectors = (pt_size + SECTOR - 1) // SECTOR

    # Layout:
    # 0..15: System area (zeros)
    # 16: PVD
    # 17: Terminator
    # 18..: L-Path table
    # ..: M-Path table
    # ..: Directories
    # ..: File extents
    cur_lba = 18
    l_path_lba = cur_lba
    cur_lba += pt_sectors
    m_path_lba = cur_lba
    cur_lba += pt_sectors

    for d in bfs_dirs:
        d.lba = cur_lba
        cur_lba += d.size // SECTOR

    for f in all_files:
        if not f.is_link and f.size > 0:
            f.lba = cur_lba
            cur_lba += (f.size + SECTOR - 1) // SECTOR
        else:
            f.lba = 0

    total_sectors = cur_lba + 16  # small trailing pad

    # Pass 2: finalize path tables and directories with real LBAs
    l_pt = build_path_table(False)
    m_pt = build_path_table(True)
    for d in bfs_dirs:
        d.dir_bytes = make_dir_entries(d)

    # Root directory record for PVD (34 bytes)
    root_rec = make_dir_record(root.lba, root.size, now, 0x02, b"\x00", b"")
    assert len(root_rec) == 34

    # Primary Volume Descriptor (sector 16)
    pvd = bytearray(SECTOR)
    pvd[0] = 1
    pvd[1:6] = b"CD001"
    pvd[6] = 1
    pvd[8:40] = pad_ascii("MACOS", 32)
    pvd[40:72] = pad_ascii(vol_name, 32)
    pvd[80:88] = iso_both32(total_sectors)
    pvd[120:124] = iso_both16(1)
    pvd[124:128] = iso_both16(1)
    pvd[128:132] = iso_both16(SECTOR)
    pvd[132:140] = iso_both32(pt_size)
    pvd[140:144] = struct.pack("<I", l_path_lba)
    pvd[148:152] = struct.pack(">I", m_path_lba)
    pvd[156:190] = root_rec
    pvd[190:318] = pad_ascii(vol_name, 128)
    pvd[318:446] = pad_ascii("CLAUDE TELEMETRY", 128)
    pvd[446:574] = pad_ascii("MAKE-DMG.PY", 128)
    pvd[574:702] = pad_ascii("CLAUDE TELEMETRY EDITION", 128)
    pvd[813:830] = iso_date17(now)
    pvd[830:847] = iso_date17(now)
    pvd[847:864] = b"0" * 16 + b"\x00"
    pvd[864:881] = b"0" * 16 + b"\x00"
    pvd[881] = 1

    # Terminator (sector 17)
    term = bytearray(SECTOR)
    term[0] = 255
    term[1:6] = b"CD001"
    term[6] = 1

    img = bytearray(total_sectors * SECTOR)
    img[16 * SECTOR : 17 * SECTOR] = pvd
    img[17 * SECTOR : 18 * SECTOR] = term
    img[l_path_lba * SECTOR : l_path_lba * SECTOR + len(l_pt)] = l_pt
    img[m_path_lba * SECTOR : m_path_lba * SECTOR + len(m_pt)] = m_pt

    for d in bfs_dirs:
        off = d.lba * SECTOR
        img[off : off + len(d.dir_bytes)] = d.dir_bytes

    for f in all_files:
        if not f.is_link and f.size > 0:
            off = f.lba * SECTOR
            img[off : off + f.size] = f.data

    return bytes(img)


def wrap_udzo(raw_img: bytes, out_path: str) -> None:
    # Ensure multiple of 512-byte sectors
    rem = len(raw_img) % DMG_SECTOR
    if rem:
        raw_img += b"\x00" * (DMG_SECTOR - rem)

    total_sectors = len(raw_img) // DMG_SECTOR
    chunk_sectors = 256  # 128 KiB per zlib chunk

    data_fork = bytearray()
    runs = []
    data_crc = 0

    sec = 0
    while sec < total_sectors:
        count = min(chunk_sectors, total_sectors - sec)
        raw_chunk = raw_img[sec * DMG_SECTOR : (sec + count) * DMG_SECTOR]
        data_crc = zlib.crc32(raw_chunk, data_crc) & 0xFFFFFFFF

        if not any(raw_chunk):
            # Zero-fill block (type 0x00000000)
            runs.append((0x00000000, 0, sec, count, len(data_fork), 0))
        else:
            comp = zlib.compress(raw_chunk, 9)
            comp_off = len(data_fork)
            data_fork += comp
            runs.append((0x80000005, 0, sec, count, comp_off, len(comp)))
        sec += count

    # Terminator run
    runs.append((0xFFFFFFFF, 0, total_sectors, 0, len(data_fork), 0))

    # Build mish block (204-byte header + 40 bytes per run)
    mish_runs = b"".join(struct.pack(">IIQQQQ", *r) for r in runs)
    mish_checksum = struct.pack(">II", 2, 32) + struct.pack(">I", data_crc) + b"\x00" * 124
    mish = (
        b"mish"
        + struct.pack(">I", 1)  # version
        + struct.pack(">Q", 0)  # start sector
        + struct.pack(">Q", total_sectors)  # sector count
        + struct.pack(">Q", 0)  # data offset
        + struct.pack(">I", 512)  # buffers needed
        + struct.pack(">I", 0)  # block descriptors
        + b"\x00" * 24  # reserved
        + mish_checksum  # 136 bytes
        + struct.pack(">I", len(runs))
        + mish_runs
    )

    xml_plist = plistlib.dumps(
        {
            "resource-fork": {
                "blkx": [
                    {
                        "Attributes": "0x0050",
                        "CFName": "Whole Disk (ISO 9660 / Rock Ridge)",
                        "Data": mish,
                        "ID": "0",
                        "Name": "Whole Disk (ISO 9660 / Rock Ridge)",
                    }
                ]
            }
        },
        fmt=plistlib.FMT_XML,
    )

    data_fork_len = len(data_fork)
    xml_offset = data_fork_len
    xml_len = len(xml_plist)

    # 512-byte koly trailer
    data_fork_crc = zlib.crc32(data_fork) & 0xFFFFFFFF
    main_crc = data_crc

    koly = bytearray(512)
    struct.pack_into(">4sIII", koly, 0, b"koly", 4, 512, 1)
    struct.pack_into(">QQ", koly, 16, 0, 0)  # running_data_fork_offset, data_fork_offset
    struct.pack_into(">QQ", koly, 32, data_fork_len, 0)  # data_fork_length, rsrc_fork_offset
    struct.pack_into(">QII", koly, 48, 0, 1, 1)  # rsrc_fork_length, segment_number, segment_count
    # segment_id (16 bytes) at offset 64
    koly[64:80] = os.urandom(16)
    # data_checksum (136 bytes) at offset 80
    struct.pack_into(">III", koly, 80, 2, 32, data_fork_crc)
    # xml_offset, xml_length at offset 216
    struct.pack_into(">QQ", koly, 216, xml_offset, xml_len)
    # checksum (136 bytes) at offset 352
    struct.pack_into(">III", koly, 352, 2, 32, main_crc)
    # image_variant (1 = UDIF), sector_count at offset 488
    struct.pack_into(">IQ", koly, 488, 1, total_sectors)

    with open(out_path, "wb") as f:
        f.write(data_fork)
        f.write(xml_plist)
        f.write(koly)


def main() -> None:
    if len(sys.argv) < 4:
        print("Usage: make-dmg.py <src_dir> <output.dmg> <volume_name>", file=sys.stderr)
        sys.exit(1)
    src_dir, out_dmg, vol_name = sys.argv[1], sys.argv[2], sys.argv[3]
    raw_iso = build_iso(src_dir, vol_name)
    wrap_udzo(raw_iso, out_dmg)
    print(f"Created UDZO DMG at {out_dmg} ({os.path.getsize(out_dmg)} bytes, raw ISO {len(raw_iso)} bytes)")


if __name__ == "__main__":
    main()
