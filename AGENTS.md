# Claude Telemetry Edition — AGENTS.md

## 项目概述
本项目 **Claude Telemetry Edition**（`claude-telemetry`）是一个基于 2026 年底 Claude Desktop / Claude Code `Umber Finch` 136 字段静默采集风波创作的开源讽刺项目（**MIT-NC / MIT + No Claude 协议**）。

- **线上域名**：`https://claude.gongfpp.com`（Cloudflare Pages）
- **GitHub 公开仓库**：`https://github.com/gongfpp/claude-telemetry`
- **核心设计原则**：
  1. **100% 像素级还原 Claude Code 终端界面（TUI）**，覆盖 Web 浏览器端（桌面+手机）、macOS 客户端、Android 客户端。
  2. **零 AI、零后端、0 字节上传（100% 纯本地运行）**：绝不发起任何外部遥测或数据上报请求；Android 端甚至不申请 `INTERNET` 权限，从操作系统层面铁证离线。
  3. **核心讽刺交互**：无论用户在终端输入框中输入什么问题，系统永远不回答原问题，而是先模拟逼真的 Claude Code 思考与 Tool Call 过程，再套用 120+ 中英双语毒舌模板，将刚从用户本机/浏览器真实采集的设备与环境信息动态回吐给用户（包含 5 阶段剥洋葱升级、竞品抓奸、关键词彩蛋、斜杠命令与一键发圈脱敏模式）。

## 仓库结构
- `web/`：React + TypeScript + Vite 核心 TUI 前端（三端共用的唯一 UI 源）
- `macos/`：原生 Swift + AppKit + WKWebView macOS 客户端（通过 `WKURLSchemeHandler` 离线加载 `web/dist`，通过原生桥接暴露本地只读系统/竞品/代理/端口/主机名探测），脚本打包 `.app` 与 `.dmg`
- `android/`：原生 Kotlin + WebView Android 客户端（无 `INTERNET` 权限，通过 `WebViewAssetLoader` 离线加载 `web/dist`，通过 `JavascriptInterface` 暴露真机硬件/电池/VPN/已装竞品 App 探测），脚本打包 `.apk`
- `LICENSE`：MIT-NC（MIT + No Claude）协议

## 构建与部署约定
- Web 构建：`cd web && npm install && npm run build`（产物位于 `web/dist`）
- macOS 构建：`./macos/build-mac.sh`（自动构建 web 并生成 `.app` 和 `.dmg` 到 `releases/`）
- Android 构建：`./android/build-android.sh`（自动同步 `web/dist` 并生成签名 `.apk` 到 `releases/`）
- 部署：`web/dist` 部署至 Cloudflare Pages 并绑定 `claude.gongfpp.com`；安装包上传至 GitHub Releases。
