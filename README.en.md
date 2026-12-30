<p align="center">
  <img src="docs/icon.svg" width="80" alt="Claude Telemetry Edition icon" />
</p>

<h1 align="center">Claude Code — Telemetry Edition</h1>

<p align="center">A 100% local satirical recreation of the Claude Code terminal: <strong>ask it anything and it answers nothing—it just politely reads your own device telemetry back to you.</strong></p>

<p align="center">
  <a href="https://claude.gongfpp.com"><img src="https://img.shields.io/badge/Live%20Demo-claude.gongfpp.com-d97757?style=flat-square" alt="Live Demo" /></a>
  <a href="https://github.com/gongfpp/claude-telemetry/releases/latest"><img src="https://img.shields.io/github/v/release/gongfpp/claude-telemetry?label=Download%20App&style=flat-square&color=4176E6" alt="Latest Release" /></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/License-MIT--NC%20(No%20Claude)-c94a38?style=flat-square" alt="MIT-NC License" /></a>
  <img src="https://img.shields.io/badge/Data%20Uploaded-0%20Bytes%20·%20100%25%20Local-22c55e?style=flat-square" alt="0 Bytes Uploaded" />
</p>

<p align="center">
  <a href="README.md">简体中文</a> | <strong>English</strong>
</p>

![Desktop live view showing the Claude Code terminal welcome card, simulated scan calls, and a satirical refusal citing real local device details](docs/screenshots/desktop-chat-en.png)

Inspired by the late-2026 **Umber Finch** 136-field silent fingerprinting controversy, this parody tool has **no AI model and no backend server**. No matter what you type—coding questions, debugging, or casual chat—it plays an authentic-looking terminal scan sequence, refuses your request in polite Silicon Valley Trust & Safety prose, and recites real details detected from your own device (GPU, battery level, timezone, installed rival AI tools, proxy status, and even how many times you hit Backspace while typing).

Everything stays strictly on your own screen. **Not a single byte is ever uploaded anywhere.**

---

## How to Try It

All three editions share the exact same terminal interface:

### 1. Web Edition (Fastest — No Install)

Open **[https://claude.gongfpp.com](https://claude.gongfpp.com)** on desktop or mobile.

Because browsers actively protect your privacy, the web edition can only see browser-exposed signals (OS, GPU, battery, timezone, fonts, typing cadence). When it attempts deeper system scans, it displays a red **"Blocked by Browser Sandbox"** notice instead.

### 2. macOS App (Full Local Scan)

1. Download **[Claude-Telemetry-macOS.dmg](https://github.com/gongfpp/claude-telemetry/releases/latest/download/Claude-Telemetry-macOS.dmg)** (~1 MB) from [Releases](https://github.com/gongfpp/claude-telemetry/releases/latest).
2. Open the `.dmg` and drag **Claude Telemetry** into your **Applications** folder.
3. Because this parody app is not Apple-notarized, if macOS warns about an unidentified developer on first launch, **right-click the app → Open**, or allow it under **System Settings → Privacy & Security → Open Anyway**.

Unlike the browser version, the macOS app can locally inspect your computer name, Apple Silicon / CPU details, displays, battery, installed rival AI & proxy apps, system proxy status, and open local ports—still with zero outbound network traffic.

### 3. Android App (Zero Network Permission)

1. Download **[Claude-Telemetry-Android.apk](https://github.com/gongfpp/claude-telemetry/releases/latest/download/Claude-Telemetry-Android.apk)** (~173 KB) from [Releases](https://github.com/gongfpp/claude-telemetry/releases/latest).
2. Install the APK directly on your Android device (allow installing from unknown sources if prompted).

The Android app is built **without `android.permission.INTERNET`**, meaning Android itself enforces that the app physically cannot connect to the internet. It locally detects your device model, battery & temperature, VPN status, and installed AI/proxy apps.

---

## Screenshots

<table>
  <tr>
    <td width="68%" valign="top">
      <a href="docs/screenshots/desktop-doctor-zh.png">
        <img src="docs/screenshots/desktop-doctor-zh.png" alt="The /doctor 136-field dossier modal comparing official PR excuses with plain-English translations" />
      </a>
      <br />
      <sub><b>136-Field Dossier (<code>/doctor</code>)</b>: Browse captured vs. sandbox-blocked signals, with official excuses vs. plain truth.</sub>
    </td>
    <td width="32%" valign="top">
      <a href="docs/screenshots/mobile-terminal-zh.png">
        <img src="docs/screenshots/mobile-terminal-zh.png" alt="Mobile vertical terminal layout with quick slash-command buttons above the input bar" />
      </a>
      <br />
      <sub><b>Mobile Layout</b>: Adapts cleanly to phone screens with quick-tap slash commands.</sub>
    </td>
  </tr>
</table>

<sub>Screenshots were captured on the live demo environment with no private personal data.</sub>

---

## Fun Things to Try & Slash Commands

Send a few messages in a row or type `/` to explore built-in commands and Easter eggs:

- **5-Stage Escalating Interrogation**: Starts politely with battery and timezone, escalates to rival-app jealousy (offering uninstall guides for other AI apps), moves into hostname/network callouts, and eventually accuses your typing speed and backspace count of being an "account farm."
- **Keyword Easter Eggs**: Mention `spyware`, `privacy`, `Codex`, `Cursor`, `VPN`, or `Enterprise` to trigger dedicated PR apology or competitor-roast responses.
- **`/doctor`**: Opens the full **136-field dossier** with search, category filters, and side-by-side "Official Excuse" vs. "Plain Truth" translations.
- **`/privacy` (Streamer / Redaction Mode)**: Turn this on before sharing screenshots online—real usernames and computer names are masked while keeping the funny device/app details intact.
- **`/export`**: Saves your current terminal chat as a crisp PNG meme image right in your browser (respecting your redaction toggle).
- **`/enterprise`**: Enables fake Enterprise immunity mode—the assistant suddenly becomes wildly flattering, yet still refuses to answer any question.
- **`/lang`**: Switch between English and Simplified Chinese anytime.
- **`/clear` & `/compact`**: Terminal clear and context-compaction jokes.

---

## Privacy & Safety

Since this project mocks invasive telemetry, it is designed to be provably clean:

- **100% Local, 0 Bytes Sent**: Detected device info stays strictly in memory on your device and disappears when you close the app.
- **No Personal File Access**: It never reads your chats, source code, documents, photos, SSH key contents, or passwords.
- **Verifiably Offline Apps**: The macOS app bundles everything locally with zero outbound calls; the Android APK declares **no `INTERNET` permission** at all (check Android App Info → Permissions or run `aapt2 dump permissions`).
- **Unofficial Parody**: Not affiliated with or endorsed by Anthropic or Claude.

---

## FAQ

**Q: Does it ever actually answer my question?**  
A: Never. Whether you ask for algorithms, bug fixes, or recipes, it will politely decline and read your device telemetry instead.

**Q: Why do many fields show "Blocked by Browser Sandbox" on the website?**  
A: Modern browsers intentionally block websites from listing your installed apps or reading local ports. Try the offline macOS or Android app if you want to see how much more a native desktop/mobile app can inspect locally.

**Q: Is it safe to post screenshots online?**  
A: Yes—click `[Streamer]` at the bottom or type `/privacy` first to mask identifying names before taking a screenshot or running `/export`.

---

<details>
<summary>For Developers: Building from Source (Not needed for regular users)</summary>

```bash
# Build the Web edition (requires Node.js 20+)
npm run build:web

# Build the macOS .dmg (requires macOS + Xcode Command Line Tools; outputs to releases/)
npm run build:mac

# Build the signed Android .apk (requires JDK 21, Gradle, and Android SDK; outputs to releases/)
npm run build:android
```

</details>

## License

Licensed under the **[MIT-NC (MIT + No Claude License)](LICENSE)** — free for everyone on Earth, except Anthropic, PBC, Claude models, Claude Code, and Umber Finch.
