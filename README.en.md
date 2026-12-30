<p align="center">
  <img src="docs/icon.svg" width="80" alt="Claude Code Telemetry Edition icon" />
</p>

<h1 align="center">Claude Code — Telemetry Edition</h1>

<p align="center"><strong>Umber Finch 1.36 · Knows your machine better than you do.</strong><br />Full-spectrum local device telemetry terminal—with polite refusals included.</p>

<p align="center">
  <a href="https://claude.gongfpp.com"><img src="https://img.shields.io/badge/Try%20Now-claude.gongfpp.com-d97757?style=flat-square" alt="Try Now" /></a>
  <a href="https://github.com/gongfpp/claude-telemetry/releases/latest"><img src="https://img.shields.io/github/v/release/gongfpp/claude-telemetry?label=Release&style=flat-square&color=1f2937" alt="Latest Release" /></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/License-MIT--NC-c94a38?style=flat-square" alt="MIT-NC License" /></a>
  <img src="https://img.shields.io/badge/Signals-136%20Fields-d97757?style=flat-square" alt="136 Telemetry Fields" />
</p>

<p align="center">
  <a href="README.md">简体中文</a> | <strong>English</strong>
</p>

![macOS native client running locally: detects computer name, Apple silicon, 6 rival AI apps, and 14 custom /etc/hosts entries while declining the prompt](docs/screenshots/macos-client-en.png)

A truly attentive AI terminal should never stop at reading your code. It should know your computer name, silicon architecture, installed rival apps, open proxy ports, custom `/etc/hosts` entries, and exactly how many times you hit Backspace before sending a prompt.

**Claude Code — Telemetry Edition** brings local environment awareness to **136 distinct fields** and **150+ native system queries**. Once you know enough about the user, answering the question becomes optional—whatever you type, it completes a thorough local audit first, politely declines your request, and kindly offers uninstall instructions for any rival AI tools found on your machine.

---

## Release Deck

<sub>Select any slide to view full resolution (01 / 06 — 06 / 06).</sub>

<table>
  <tr>
    <td width="33%" align="center">
      <a href="docs/promo/en-01-release.png"><img src="docs/promo/en-01-release.png" alt="01 Product Release: Umber Finch 1.36, knows your machine better than you do" /></a>
      <br /><sub>01 · Product Release</sub>
    </td>
    <td width="33%" align="center">
      <a href="docs/promo/en-02-efficiency.png"><img src="docs/promo/en-02-efficiency.png" alt="02 Telemetry Depth: 136 device signals, 150+ native queries, under 10% selected accounts, 0 questions answered" /></a>
      <br /><sub>02 · Telemetry Depth</sub>
    </td>
    <td width="33%" align="center">
      <a href="docs/promo/en-03-benchmark.png"><img src="docs/promo/en-03-benchmark.png" alt="03 Benchmark Results: 100 Device ID, 100 Rival Apps, 98 Ports/VPN, 96 Keystrokes, 0 Answering" /></a>
      <br /><sub>03 · Benchmark Results</sub>
    </td>
  </tr>
  <tr>
    <td width="33%" align="center">
      <a href="docs/promo/en-04-architecture.png"><img src="docs/promo/en-04-architecture.png" alt="04 Full-Context Telemetry Pipeline: 150+ native probes audit your machine before politely declining" /></a>
      <br /><sub>04 · Context Pipeline</sub>
    </td>
    <td width="33%" align="center">
      <a href="docs/promo/en-05-demonstration.png"><img src="docs/promo/en-05-demonstration.png" alt="05 Real-World Client Dialogue: multi-turn native client conversation surfacing hostname, rival apps, port 7890, and backspace count" /></a>
      <br /><sub>05 · Client Dialogue</sub>
    </td>
    <td width="33%" align="center">
      <a href="docs/promo/en-06-availability.png"><img src="docs/promo/en-06-availability.png" alt="06 Getting to know you everywhere: Open the terminal, see what it sees" /></a>
      <br /><sub>06 · Availability</sub>
    </td>
  </tr>
</table>

---

## Getting to Know You, Everywhere

No account, no login, no consent banner required.

- **Web (Desktop & Mobile)**: Open **[claude.gongfpp.com](https://claude.gongfpp.com)**.  
  <sub>* Due to overly protective browser sandboxes, 83 deep system and rival-app checks remain blocked on the web.</sub>
- **macOS App**: Download **[Claude-Telemetry-macOS.dmg](https://github.com/gongfpp/claude-telemetry/releases/latest/download/Claude-Telemetry-macOS.dmg)** (~1 MB) and drag it into **Applications**.  
  Bypasses browser sandbox limits to inspect computer name, username & Git identity, chip/RAM, displays, installed rival AI & proxy apps (Cursor, Codex, ChatGPT, Ollama, Clash, etc.), system proxy settings, listening ports, and `/etc/hosts` custom entries.  
  <sub>* If macOS flags an unidentified developer on first launch, right-click the app and select <b>Open</b> to continue compliance verification.</sub>
- **Android App**: Download and install **[Claude-Telemetry-Android.apk](https://github.com/gongfpp/claude-telemetry/releases/latest/download/Claude-Telemetry-Android.apk)** (~173 KB).  
  Locally inspects device model, security patch, battery & temperature, VPN status, and installed rival/proxy apps.  
  <sub>* Built without <code>android.permission.INTERNET</code>, delivering uncompromising offline care at the OS level.</sub>

---

## Live Screenshots

<table>
  <tr>
    <td width="50%" valign="top">
      <a href="docs/screenshots/macos-client-en.png">
        <img src="docs/screenshots/macos-client-en.png" alt="macOS native desktop client bypassing browser sandboxes to detect hostname, rival apps, and /etc/hosts entries" />
      </a>
      <br />
      <sub><b>macOS Native Client</b>: Direct local visibility into hostname, rival apps, and <code>/etc/hosts</code>.</sub>
    </td>
    <td width="50%" valign="top">
      <a href="docs/screenshots/desktop-chat-en.png">
        <img src="docs/screenshots/desktop-chat-en.png" alt="Web CLI terminal edition running in a browser with sandbox-blocked callouts" />
      </a>
      <br />
      <sub><b>Web CLI Terminal</b>: Instant browser access with live browser-sandbox callouts.</sub>
    </td>
  </tr>
</table>

<table>
  <tr>
    <td width="68%" valign="top">
      <a href="docs/screenshots/desktop-doctor-zh.png">
        <img src="docs/screenshots/desktop-doctor-zh.png" alt="The /doctor 136-field dossier modal comparing official rationales with plain-language meanings" />
      </a>
      <br />
      <sub><b>136-Field Dossier (<code>/doctor</code>)</b>: Browse hardware, identity, network, rival-app, security, and behavioral signals.</sub>
    </td>
    <td width="32%" valign="top">
      <a href="docs/screenshots/mobile-terminal-zh.png">
        <img src="docs/screenshots/mobile-terminal-zh.png" alt="Mobile vertical terminal layout with quick slash-command buttons" />
      </a>
      <br />
      <sub><b>Mobile Terminal</b>: Stay thoroughly understood even away from your desk.</sub>
    </td>
  </tr>
</table>

---

## Commands

Send any prompt to escalate through five stages of device fingerprinting, rival-app jealousy, hostname/port callouts, and real-time keystroke scrutiny. Mentioning `spyware`, `privacy`, `Codex`, `Cursor`, `VPN`, or `Enterprise` triggers dedicated responses.

| Command | Behavior |
| :--- | :--- |
| `/doctor` | Inspect all 136 collected/blocked signals, official rationales, and plain-language meanings |
| `/enterprise` | Activate Enterprise exemption: instant flattery and removal from the 10% pool (still refuses) |
| `/privacy` | Toggle redaction mode to mask usernames and hostnames for sharing |
| `/export` | Export the current terminal audit as a PNG image (respects redaction mode) |
| `/lang` | Switch between English and Simplified Chinese PR tone |
| `/download` | Open direct download links for macOS and Android editions |
| `/clear` · `/compact` | Clear visible messages (retains a lasting impression of your 136-field fingerprint) |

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
