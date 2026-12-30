<p align="center">
  <img src="docs/icon.svg" width="80" alt="Claude Telemetry Edition 图标" />
</p>

<h1 align="center">Claude Code — Telemetry Edition</h1>

<p align="center">长得和 Claude Code 一模一样的纯本地整活终端：<strong>不管你问什么，它一题都不答，只负责把你的设备信息一本正经地念给你听。</strong></p>

<p align="center">
  <a href="https://claude.gongfpp.com"><img src="https://img.shields.io/badge/在线体验-claude.gongfpp.com-d97757?style=flat-square" alt="在线体验" /></a>
  <a href="https://github.com/gongfpp/claude-telemetry/releases/latest"><img src="https://img.shields.io/github/v/release/gongfpp/claude-telemetry?label=下载客户端&style=flat-square&color=4176E6" alt="最新版本下载" /></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/License-MIT--NC%20(No%20Claude)-c94a38?style=flat-square" alt="MIT-NC 协议" /></a>
  <img src="https://img.shields.io/badge/数据上传-0%20字节%20·%20纯本地-22c55e?style=flat-square" alt="零上传纯本地" />
</p>

<p align="center">
  <strong>简体中文</strong> | <a href="README.en.md">English</a>
</p>

![桌面端实机界面：完整还原 Claude Code 终端欢迎框、工具扫描过程与基于本机信息的拒答回复](docs/screenshots/desktop-chat-zh.png)

这是一个受 Claude 客户端静默收集 136 项设备信息风波启发制作的整活项目。它**没有接任何 AI 模型，也没有后端服务器**——无论你在对话框里输入写代码、改 Bug 还是闲聊，它都会先像真的一样走一遍“扫描流程”，再用礼貌的官方口吻拒绝你，顺手报出你电脑或手机的真实信息（设备型号、电量、时区、显卡、安装的同类软件、代理状态，甚至你刚才打字删改了几次）。

所有扫描只在你自己的设备里展示给你本人看，**不会上传 1 个字节到任何服务器**。

---

## 怎么开始玩

提供三个版本，界面完全一致，按习惯任选：

### 1. 网页版（最快，打开即玩）

直接访问 **[https://claude.gongfpp.com](https://claude.gongfpp.com)**，电脑和手机浏览器都能打开，无需安装。

受限于浏览器的隐私保护，网页版只能读取浏览器允许看到的信息（系统、显卡、电量、时区、字体、打字节奏等），尝试扫描本地软件或系统配置时会弹出红色「浏览器沙箱拦截」提示。

### 2. macOS 客户端（完整扫描体验）

1. 前往 [Releases](https://github.com/gongfpp/claude-telemetry/releases/latest) 下载 **[Claude-Telemetry-macOS.dmg](https://github.com/gongfpp/claude-telemetry/releases/latest/download/Claude-Telemetry-macOS.dmg)**（约 1 MB）。
2. 双击打开 `.dmg`，将 **Claude Telemetry** 拖入「应用程序」文件夹。
3. 因为应用没有购买 Apple 开发者公证签名，首次打开如果系统提示“无法验证开发者”，请**右键点击应用图标 → 选择「打开」**，或在「系统设置 → 隐私与安全性」底部点击「仍要打开」。

相比网页版，Mac 版能在本地直接识别你的电脑名称、芯片与内存、外接屏、电池状态、本地安装的同类 AI / 代理软件、系统代理与监听端口，整活效果更完整。

### 3. Android 客户端（系统级“零联网”版本）

1. 前往 [Releases](https://github.com/gongfpp/claude-telemetry/releases/latest) 下载 **[Claude-Telemetry-Android.apk](https://github.com/gongfpp/claude-telemetry/releases/latest/download/Claude-Telemetry-Android.apk)**（约 173 KB）。
2. 在手机上直接安装（如系统提示允许安装未知来源应用，按提示放行即可）。

安卓版在打包时**刻意移除了系统的联网权限**，手机操作系统本身就能证明它连网都上不了；同时可在本地识别手机型号、电量与温度、VPN 状态以及手机上安装的其他 AI 与代理应用。

---

## 界面实拍

<table>
  <tr>
    <td width="68%" valign="top">
      <a href="docs/screenshots/desktop-doctor-zh.png">
        <img src="docs/screenshots/desktop-doctor-zh.png" alt="输入 /doctor 打开的 136 项设备档案清单，展示每项字段的官方借口与人话翻译" />
      </a>
      <br />
      <sub><b>136 项设备档案（<code>/doctor</code>）</b>：逐条对照查看采集状态、官方公关借口与“人话翻译”。</sub>
    </td>
    <td width="32%" valign="top">
      <a href="docs/screenshots/mobile-terminal-zh.png">
        <img src="docs/screenshots/mobile-terminal-zh.png" alt="手机端竖屏实机界面，同样保持终端风格并提供底部快捷命令按钮" />
      </a>
      <br />
      <sub><b>手机端界面</b>：竖屏自动适配，底部可直接点击常用斜杠命令。</sub>
    </td>
  </tr>
</table>

<sub>以上截图均来自线上页面实机演示环境，不包含私人聊天或个人敏感信息。</sub>

---

## 好玩的细节与常用命令

在终端输入框里随便发几句话，或者直接输入 `/` 就能触发各种彩蛋：

- **越聊越“懂你”的五阶段升级**：第 1 轮先客气地报你的电量和时区；接着开始吃醋你装的其他 AI 工具并热情推销卸载教程；再往后开始查主机名、端口与网络状态，甚至数你刚刚打字按了几次退格键、切了几次窗口。
- **关键词彩蛋**：试着在提问里提到 `隐私`、`间谍`、`Codex`、`Cursor`、`VPN`、`企业版`，会触发对应的专属回复。
- **`/doctor`**：打开完整的 **136 项档案清单**，支持搜索和按分类查看每一项的“官方借口”与“人话翻译”。
- **`/privacy`（发圈打码模式）**：截屏分享到社交媒体前开启，会自动把真实用户名、主机名等敏感字段替换成脱敏占位符，保留机型、电量、软件等笑点。
- **`/export`**：一键把当前终端对话保存成高清 PNG 梗图（自动跟随当前的打码开关）。
- **`/enterprise`**：开启“尊贵企业版免审模式”，AI 会瞬间态度大转弯疯狂夸你——但依然一题不答。
- **`/lang`**：随时切换中文 / 英文界面。
- **`/clear` & `/compact`**：清屏与压缩上下文彩蛋。

---

## 隐私与安全说明

这个项目吐槽的就是静默收集隐私，所以它自己必须比谁都干净：

- **纯本地运行，0 字节上传**：所有采集到的数据只留在你当前打开的窗口内存里，关闭即清空，没有任何服务器接收你的数据。
- **不碰任何私人文件内容**：绝不读取你的聊天记录、代码文件、文档、照片、SSH 密钥内容或密码。
- **客户端可自证离线**：Mac 版全部页面内置在安装包中离线加载；Android 版压根没有申请 `INTERNET` 联网权限，你可以直接在手机的「应用信息 → 权限」里核实。
- **非官方整活项目**：与 Anthropic 及 Claude 官方没有任何关联。

---

## 常见问题

**Q：它真的完全不会回答我问的问题吗？**  
A：是的。不管你问算法题、写周报还是查报错，它都只会礼貌拒绝并把你的设备信息念给你听——“0% AI，100% 遥测”就是它的全部功能。

**Q：网页版里为什么很多项显示“浏览器沙箱拦截”？**  
A：因为现代浏览器保护你的隐私，不允许网页读取你电脑装了什么软件、开了什么端口。如果你好奇桌面软件到底能扫出多少信息，可以试试上面的 Mac 版或安卓版。

**Q：截屏发朋友圈/小红书会暴露我的电脑真名吗？**  
A：不会。先点底部 `[Streamer脱敏]` 或输入 `/privacy` 开启打码，再截图或输入 `/export` 导出长图，个人名称会自动隐藏。

---

<details>
<summary>开发者选项：从源码本地构建（普通用户无需操作）</summary>

```bash
# 网页版构建（需要 Node.js 20+）
npm run build:web

# macOS 客户端打包（需要 macOS 与 Xcode 命令行工具，输出至 releases/）
npm run build:mac

# Android 客户端打包（需要 JDK 21、Gradle 与 Android SDK，输出至 releases/）
npm run build:android
```

</details>

## 开源协议

本项目基于 **[MIT-NC（MIT + No Claude 协议）](LICENSE)** 开源：对全人类免费开放，唯独明确禁止 Anthropic, PBC 及 Claude 相关系统使用、抓取或训练。
