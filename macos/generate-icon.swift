import CoreGraphics
import Foundation
import ImageIO
import UniformTypeIdentifiers

guard CommandLine.arguments.count >= 2 else {
    fputs("Usage: swift generate-icon.swift <output.iconset> [fallback_output.icns]\n", stderr)
    exit(1)
}

let iconsetPath = CommandLine.arguments[1]
let icnsOutputPath = CommandLine.arguments.count >= 3 ? CommandLine.arguments[2] : nil
let fm = FileManager.default
try? fm.removeItem(atPath: iconsetPath)
try fm.createDirectory(atPath: iconsetPath, withIntermediateDirectories: true)

func renderIcon(size: Int) -> Data? {
    let w = size
    let h = size
    guard let colorSpace = CGColorSpace(name: CGColorSpace.sRGB) else { return nil }
    guard let ctx = CGContext(
        data: nil,
        width: w,
        height: h,
        bitsPerComponent: 8,
        bytesPerRow: w * 4,
        space: colorSpace,
        bitmapInfo: CGImageAlphaInfo.premultipliedLast.rawValue
    ) else { return nil }

    let s = CGFloat(size)
    ctx.setAllowsAntialiasing(true)
    ctx.setShouldAntialias(true)

    // macOS squircle-like rounded background
    let pad = s * 0.08
    let bgRect = CGRect(x: pad, y: pad, width: s - pad * 2, height: s - pad * 2)
    let corner = bgRect.width * 0.22
    let bgPath = CGPath(roundedRect: bgRect, cornerWidth: corner, cornerHeight: corner, transform: nil)

    // Background fill (#0c0c0d -> #161518 subtle vertical gradient)
    ctx.saveGState()
    ctx.addPath(bgPath)
    ctx.clip()
    let gradColors = [
        CGColor(colorSpace: colorSpace, components: [0.047, 0.047, 0.051, 1.0])!,
        CGColor(colorSpace: colorSpace, components: [0.095, 0.086, 0.082, 1.0])!
    ] as CFArray
    if let grad = CGGradient(colorsSpace: colorSpace, colors: gradColors, locations: [0.0, 1.0]) {
        ctx.drawLinearGradient(grad, start: CGPoint(x: s / 2, y: bgRect.minY), end: CGPoint(x: s / 2, y: bgRect.maxY), options: [])
    }

    // Subtle terminal scanlines
    ctx.setFillColor(CGColor(colorSpace: colorSpace, components: [1, 1, 1, 0.025])!)
    let lineStep = max(2.0, s / 48.0)
    var y = bgRect.minY
    while y < bgRect.maxY {
        ctx.fill(CGRect(x: bgRect.minX, y: y, width: bgRect.width, height: max(1.0, lineStep * 0.35)))
        y += lineStep
    }
    ctx.restoreGState()

    // Crisp orange border (#d97757)
    let orange = CGColor(colorSpace: colorSpace, components: [0.851, 0.467, 0.341, 1.0])!
    let dark = CGColor(colorSpace: colorSpace, components: [0.047, 0.047, 0.051, 1.0])!
    let glow = CGColor(colorSpace: colorSpace, components: [0.851, 0.467, 0.341, 0.30])!

    ctx.saveGState()
    ctx.addPath(bgPath)
    ctx.setStrokeColor(orange)
    ctx.setLineWidth(max(1.5, s * 0.032))
    ctx.strokePath()
    ctx.restoreGState()

    // Pixel grid (64x64 virtual coordinate space, flipped Y for top-down clarity)
    func pxRect(_ x: CGFloat, _ yTop: CGFloat, _ rw: CGFloat, _ rh: CGFloat) -> CGRect {
        let scale = bgRect.width / 64.0
        let rx = bgRect.minX + x * scale
        let ry = bgRect.maxY - (yTop + rh) * scale
        return CGRect(x: rx, y: ry, width: rw * scale, height: rh * scale)
    }

    // Subtle radial glow behind mascot
    ctx.saveGState()
    ctx.setFillColor(glow)
    ctx.fillEllipse(in: pxRect(10, 14, 44, 34))
    ctx.restoreGState()

    // Top-right telemetry status dot (radar red-amber)
    ctx.setFillColor(CGColor(colorSpace: colorSpace, components: [0.96, 0.32, 0.28, 1.0])!)
    ctx.fillEllipse(in: pxRect(51, 8, 5, 5))

    // Claude pixel mascot body
    ctx.setFillColor(orange)
    let bodyPath = CGPath(roundedRect: pxRect(13, 18, 38, 22), cornerWidth: s * 0.025, cornerHeight: s * 0.025, transform: nil)
    ctx.addPath(bodyPath)
    ctx.fillPath()

    // Side pixel ears / arms
    ctx.fill(pxRect(9, 23, 5, 11))
    ctx.fill(pxRect(50, 23, 5, 11))

    // Eyes
    ctx.setFillColor(dark)
    ctx.fill(pxRect(20, 24, 6, 7))
    ctx.fill(pxRect(38, 24, 6, 7))

    // Four pixel legs
    ctx.setFillColor(orange)
    ctx.fill(pxRect(17, 40, 6, 10))
    ctx.fill(pxRect(25, 40, 6, 10))
    ctx.fill(pxRect(33, 40, 6, 10))
    ctx.fill(pxRect(41, 40, 6, 10))

    // Bottom terminal prompt accent bar
    ctx.setFillColor(CGColor(colorSpace: colorSpace, components: [0.851, 0.467, 0.341, 0.55])!)
    ctx.fill(pxRect(18, 54, 28, 2.5))

    guard let cgImage = ctx.makeImage() else { return nil }
    let mutableData = NSMutableData()
    guard let dest = CGImageDestinationCreateWithData(mutableData, UTType.png.identifier as CFString, 1, nil) else {
        return nil
    }
    CGImageDestinationAddImage(dest, cgImage, nil)
    guard CGImageDestinationFinalize(dest) else { return nil }
    return mutableData as Data
}

let specs: [(filename: String, px: Int, icnsType: String)] = [
    ("icon_16x16.png", 16, "icp4"),
    ("icon_16x16@2x.png", 32, "ic11"),
    ("icon_32x32.png", 32, "icp5"),
    ("icon_32x32@2x.png", 64, "ic12"),
    ("icon_128x128.png", 128, "ic07"),
    ("icon_128x128@2x.png", 256, "ic13"),
    ("icon_256x256.png", 256, "ic08"),
    ("icon_256x256@2x.png", 512, "ic14"),
    ("icon_512x512.png", 512, "ic09"),
    ("icon_512x512@2x.png", 1024, "ic10")
]

var pngCache: [Int: Data] = [:]
var icnsBody = Data()

for spec in specs {
    let data: Data
    if let cached = pngCache[spec.px] {
        data = cached
    } else {
        guard let rendered = renderIcon(size: spec.px) else {
            fputs("Failed to render \(spec.filename)\n", stderr)
            exit(1)
        }
        pngCache[spec.px] = rendered
        data = rendered
    }
    let outURL = URL(fileURLWithPath: iconsetPath).appendingPathComponent(spec.filename)
    try data.write(to: outURL)

    // Append Apple ICNS chunk: 4-byte OSType + 4-byte big-endian length (8 + payload) + PNG data
    icnsBody.append(contentsOf: spec.icnsType.utf8)
    var chunkLen = UInt32(8 + data.count).bigEndian
    withUnsafeBytes(of: &chunkLen) { icnsBody.append(contentsOf: $0) }
    icnsBody.append(data)
}

if let icnsPath = icnsOutputPath {
    var icnsData = Data("icns".utf8)
    var totalLen = UInt32(8 + icnsBody.count).bigEndian
    withUnsafeBytes(of: &totalLen) { icnsData.append(contentsOf: $0) }
    icnsData.append(icnsBody)
    try icnsData.write(to: URL(fileURLWithPath: icnsPath))
    print("Generated ICNS at \(icnsPath) (\(icnsData.count) bytes)")
}
print("Generated iconset at \(iconsetPath)")
