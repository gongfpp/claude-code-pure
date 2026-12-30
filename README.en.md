<p align="center">
  <img src="docs/icon.svg" width="80" alt="Claude Code Telemetry Edition icon" />
</p>

<h1 align="center">Claude Code — Telemetry Edition</h1>

<p align="center"><strong>Umber Finch 1.36 · The first native non-reasoning, full-telemetry terminal.</strong><br />Less intelligence, at a lower cost—with a much deeper interest in your machine.</p>

<p align="center">
  <a href="https://claude.gongfpp.com"><img src="https://img.shields.io/badge/Try%20Now-claude.gongfpp.com-d97757?style=flat-square" alt="Try Now" /></a>
  <a href="https://github.com/gongfpp/claude-telemetry/releases/latest"><img src="https://img.shields.io/github/v/release/gongfpp/claude-telemetry?label=Release&style=flat-square&color=1f2937" alt="Latest Release" /></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/License-MIT--NC-c94a38?style=flat-square" alt="MIT-NC License" /></a>
  <img src="https://img.shields.io/badge/Network-0%20B%20Sent-22c55e?style=flat-square" alt="0 Bytes Sent" />
</p>

<p align="center">
  <a href="README.md">简体中文</a> | <strong>English</strong>
</p>

![Desktop live view showing the Claude Code terminal welcome card, scan calls, and a polite refusal reciting local device telemetry](docs/screenshots/desktop-chat-en.png)

For too long, AI coding terminals have wasted compute writing code, fixing bugs, and answering questions—while neglecting what truly matters: verifying who you are, what hardware you use, which rival apps you installed, which proxy port is open, and how many times you hesitated on Backspace.

**Claude Code — Telemetry Edition** removes the entire language-model inference stack while carefully preserving the terminal interface and the input box. Ablation studies confirm that removing all neural layers results in zero degradation in refusal quality.

---

## Release Deck

<sub>Select any slide to view full resolution (01 / 05 — 05 / 05).</sub>

<table>
  <tr>
    <td width="33%" align="center">
      <a href="docs/promo/en-01-release.png"><img src="docs/promo/en-01-release.png" alt="01 Model Release: Umber Finch 1.36, the first native non-reasoning telemetry terminal" /></a>
      <br /><sub>01 · Model Release</sub>
    </td>
    <td width="33%" align="center">
      <a href="docs/promo/en-02-efficiency.png"><img src="docs/promo/en-02-efficiency.png" alt="02 Efficiency: 100% lower inference cost, 0% helpful output, 136 local signals, 0 B uploaded" /></a>
      <br /><sub>02 · Efficiency</sub>
    </td>
    <td width="33%" align="center">
      <a href="docs/promo/en-03-benchmark.png"><img src="docs/promo/en-03-benchmark.png" alt="03 Evaluation: 0 on SWE-bench, HumanEval, AIME, Debug; 100 on Device Audit" /></a>
      <br /><sub>03 · Evaluation</sub>
    </td>
  </tr>
</table>

<table>
  <tr>
    <td width="50%" align="center">
      <a href="docs/promo/en-04-architecture.png"><img src="docs/promo/en-04-architecture.png" alt="04 Zero-Inference Architecture: 0 decoder blocks, input box preserved, 136-field local audit" /></a>
      <br /><sub>04 · Architecture</sub>
    </td>
    <td width="50%" align="center">
      <a href="docs/promo/en-05-availability.png"><img src="docs/promo/en-05-availability.png" alt="05 Available Today: Open the terminal. Be audited." /></a>
      <br /><sub>05 · Availability</sub>
    </td>
  </tr>
</table>

---

## Availability

Available worldwide today. No account, no login, no API key required.

- **Web (Desktop & Mobile)**: Open **[claude.gongfpp.com](https://claude.gongfpp.com)**.  
  <sub>* Due to overly protective browser sandboxes, 83 deeper system checks remain blocked on the web.</sub>
- **macOS App**: Download **[Claude-Telemetry-macOS.dmg](https://github.com/gongfpp/claude-telemetry/releases/latest/download/Claude-Telemetry-macOS.dmg)** (~1 MB) and drag it into **Applications**.  
  Bypasses browser sandbox limitations to inspect computer name, chip/RAM, displays, installed rival AI & proxy apps, system proxy config, and listening ports locally.  
  <sub>* If macOS flags an unidentified developer on first launch, right-click the app and select <b>Open</b> to continue compliance verification.</sub>
- **Android App**: Download and install **[Claude-Telemetry-Android.apk](https://github.com/gongfpp/claude-telemetry/releases/latest/download/Claude-Telemetry-Android.apk)** (~173 KB).  
  Locally inspects device model, battery & temperature, VPN status, and installed rival/proxy apps.  
  <sub>* Built without <code>android.permission.INTERNET</code>, delivering uncompromising offline care at the OS level.</sub>

---

## Demonstration

<table>
  <tr>
    <td width="68%" valign="top">
      <a href="docs/screenshots/desktop-doctor-zh.png">
        <img src="docs/screenshots/desktop-doctor-zh.png" alt="The /doctor 136-field dossier comparing official PR rationales with plain-language meanings" />
      </a>
      <br />
      <sub><b>136-Field Dossier (<code>/doctor</code>)</b>: Side-by-side official PR phrasing and plain-language translations.</sub>
    </td>
    <td width="32%" valign="top">
      <a href="docs/screenshots/mobile-terminal-zh.png">
        <img src="docs/screenshots/mobile-terminal-zh.png" alt="Mobile vertical terminal layout with quick slash-command buttons" />
      </a>
      <br />
      <sub><b>Mobile Terminal</b>: Stay politely audited even away from your desk.</sub>
    </td>
  </tr>
</table>

---

## Commands

Send any prompt to progress through five escalating stages of device, rival-app, network, and typing-cadence scrutiny. Mentioning `spyware`, `privacy`, `Codex`, `Cursor`, `VPN`, or `Enterprise` triggers dedicated responses.

| Command | Behavior |
| :--- | :--- |
| `/doctor` | Inspect all 136 fields, official rationales, and plain-language meanings |
| `/enterprise` | Activate Enterprise immunity mode: instant sycophancy, still 0% helpful |
| `/privacy` | Toggle redaction mode to mask usernames and hostnames for sharing |
| `/export` | Export the current terminal session as a PNG image (respects redaction mode) |
| `/lang` | Switch between English and Simplified Chinese PR tone |
| `/download` | Open direct download links for macOS and Android editions |
| `/clear` · `/compact` | Clear visible messages (retains a lasting impression of your device fingerprint) |

---

<details>
<summary>Build from Source</summary>

```bash
npm run build:web       # Web edition (Node.js 20+)
npm run build:mac       # macOS .dmg (macOS + Xcode CLI Tools)
npm run build:android   # Android .apk (JDK 21 + Gradle + Android SDK)
```

</details>

## License

Released under the **[MIT-NC (MIT + No Claude License)](LICENSE)** — free for everyone on Earth, excluding Anthropic, PBC and Claude systems.

---

<sub>\* All local checks remain strictly in memory on your device, never read personal documents, code, chats, or keys, and transmit 0 bytes. Fictional release · Unofficial parody, not affiliated with Anthropic.</sub>
