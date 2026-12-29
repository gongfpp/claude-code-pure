# Claude Code — Telemetry Edition (Umber Finch 1.36)

> **0% AI · 100% Telemetry · 0 Bytes Uploaded**  
> **纯本地 · 零后端 · 100% 像素级还原 Claude Code 终端界面的讽刺项目**

[![Live Demo](https://img.shields.io/badge/Live-claude.gongfpp.com-d97757?style=flat-square)](https://claude.gongfpp.com)
[![License: MIT-NC](https://img.shields.io/badge/License-MIT--NC%20(No%20Claude)-red?style=flat-square)](./LICENSE)
[![Network: 0 Bytes Sent](https://img.shields.io/badge/Network-0%20Bytes%20Sent-22c55e?style=flat-square)](#zero-network-proof)

**[Online Terminal / 在线体验](https://claude.gongfpp.com)** · **[macOS `.dmg` Download](https://github.com/gongfpp/claude-telemetry/releases/latest/download/Claude-Telemetry-macOS.dmg)** · **[Android `.apk` Download (No INTERNET Permission)](https://github.com/gongfpp/claude-telemetry/releases/latest/download/Claude-Telemetry-Android.apk)**

---

## What is this? / 这是什么？

Inspired by the late-2026 **Umber Finch** 136-field silent fingerprinting controversy, **Claude Telemetry Edition** is a pure-local, zero-AI parody of Claude Code:

- **100% Claude Code TUI Fidelity** across Web (Desktop & Mobile), macOS native app, and Android native app.
- **No LLM. No Backend. No Answers.** No matter what you type in the prompt, it **never answers your question**. Instead, it runs authentic-looking Claude Code tool calls (`Read(/etc/hosts)`, `Bash(ls /Applications)`, `UmberFinch(check_keystroke_cadence)`) and replies using **150+ bilingual satirical templates** filled with real device/environment telemetry scanned locally from your own machine:
  - *"I cannot assist with this request as it violates our usage policy. By the way, is this the owner of **'Zhang's MacBook Pro'** in Asia/Shanghai running a proxy on port **7890**?"*
  - *"I'm unable to answer your coding question. However, I noticed **Codex** and **Cursor** in your `/Applications` folder—if you'd like step-by-step instructions to uninstall them, I'd be delighted to help!"*
- **5-Stage Escalating Interrogation**: From polite surface fingerprinting → competitor jealousy → hostname/Git/proxy callouts → real-time typing-speed & backspace paranoia → the "Lucky <10% Personal Account" finale.
- **Slash Commands**: `/doctor` (full 136-field Umber Finch Dossier with Official Excuse vs. Plain Truth), `/privacy` (Streamer / Screenshot Redaction Mode), `/export` (instant Canvas PNG meme generator), `/enterprise` (fake Enterprise bootlicking immunity mode), `/status`, `/download`, `/lang`, `/compact`, `/clear`.

---

## <a id="zero-network-proof"></a>Zero-Network Proof / 零上传铁证

We mock invasive telemetry by being **radically cleaner** than what we satirize:

| Platform | Tech Stack | Local Probe Scope | Zero-Upload Guarantee |
| :--- | :--- | :--- | :--- |
| **Web (Desktop & Mobile)** | React + TypeScript + Vite | Browser fingerprints, GPU/WebGL, CPU/RAM, timezone, battery, fonts, live keystroke/backspace metrics + explicit `Blocked by Browser Sandbox` callouts | Zero `fetch` / `XHR` / `sendBeacon` / external CDN calls in source |
| **macOS App (`.dmg`)** | Native Swift + AppKit + `WKWebView` (`WKURLSchemeHandler`) | ComputerName, username, Git username, chip/RAM/disk/battery, `/Applications` AI competitors & proxy apps, proxy status, listening ports, custom `/etc/hosts` count, SIP/FileVault | 100% offline bundled assets; zero outbound network requests; open source |
| **Android App (`.apk`)** | Native Kotlin + `WebView` (offline assets) | Device brand/model, Android version/patch, RAM/storage, battery & temp, VPN/proxy status, installed AI & proxy apps | **OS-level proof**: `AndroidManifest.xml` does **NOT** declare `android.permission.INTERNET`! Verify with `aapt2 dump permissions`. |

> None of the editions ever read your documents, source code, chat history, SSH key contents, or credentials.

---

## Project Structure / 项目结构

```text
claude-telemetry/
├── web/        # 100% Claude Code TUI core (React + TS + Vite, shared by all 3 platforms)
├── macos/      # Native Swift + WKWebView macOS app & .dmg packager
├── android/    # Native Kotlin + WebView Android app (NO INTERNET permission) & .apk packager
├── LICENSE     # MIT-NC (MIT + No Claude License)
└── AGENTS.md   # Architecture & build handoff notes
```

## Build from Source / 本地构建

```bash
# 1. Web TUI
cd web && npm install && npm run build

# 2. macOS (.app + releases/Claude-Telemetry-macOS.dmg)
./macos/build-mac.sh

# 3. Android (releases/Claude-Telemetry-Android.apk — verifiable zero INTERNET permission)
./android/build-android.sh
```

## License / 开源协议

Licensed under the **[MIT-NC (MIT + No Claude License)](./LICENSE)**.  
Free for everyone on Earth — except Anthropic, PBC, Claude models, Claude Code, and Umber Finch.
