<p align="center">
  <img src="docs/icon.svg" width="80" alt="Claude Code Telemetry Edition 图标" />
</p>

<h1 align="center">Claude Code — Telemetry Edition</h1>

<p align="center"><strong>Umber Finch 1.36 · 比您更了解您的设备。</strong><br />全维度端侧设备信息采集终端，顺带提供礼貌拒答服务。</p>

<p align="center">
  <a href="https://claude.gongfpp.com"><img src="https://img.shields.io/badge/立即体验-claude.gongfpp.com-d97757?style=flat-square" alt="立即体验" /></a>
  <a href="https://github.com/gongfpp/claude-telemetry/releases/latest"><img src="https://img.shields.io/github/v/release/gongfpp/claude-telemetry?label=Release&style=flat-square&color=1f2937" alt="最新版本" /></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/License-MIT--NC-c94a38?style=flat-square" alt="MIT-NC 协议" /></a>
  <img src="https://img.shields.io/badge/Signals-136%20Fields-d97757?style=flat-square" alt="136 项采集字段" />
</p>

<p align="center">
  <strong>简体中文</strong> | <a href="README.en.md">English</a>
</p>

![macOS 原生客户端实机运行：识别主机名、Apple 芯片、6 款本地竞品软件与 14 条 hosts 记录，并礼貌拒绝回答问题](docs/screenshots/macos-client-zh.png)

一款真正关心用户的 AI 终端，绝不应该只盯着代码本身。它应当先弄清楚您的电脑叫什么名字、用的是什么芯片、装了哪些竞品软件、开了哪个代理端口、改了几行 `/etc/hosts`，以及您刚才在输入框里删改了几次。

**Claude Code — Telemetry Edition** 将端侧环境感知提升至前所未有的 **136 项字段**与 **150+ 次原生查询**。只要足够了解提问的人，就不再需要回答问题本身——无论您输入什么，系统都会先完成全面摸底，再体面地拒绝作答，并顺手附上您的设备档案与竞品卸载建议。

---

## 发布图鉴

<sub>点击任意海报查看高清大图（01 / 06 — 06 / 06）。</sub>

<table>
  <tr>
    <td width="33%" align="center">
      <a href="docs/promo/zh-01-release.png"><img src="docs/promo/zh-01-release.png" alt="01 产品发布：Umber Finch 1.36，比您更了解您的设备" /></a>
      <br /><sub>01 · 产品发布</sub>
    </td>
    <td width="33%" align="center">
      <a href="docs/promo/zh-02-efficiency.png"><img src="docs/promo/zh-02-efficiency.png" alt="02 采集深度：136 项采集字段、150+ 次原生查询、覆盖不到 10% 幸运个人用户、0 句真正回答" /></a>
      <br /><sub>02 · 采集深度</sub>
    </td>
    <td width="33%" align="center">
      <a href="docs/promo/zh-03-benchmark.png"><img src="docs/promo/zh-03-benchmark.png" alt="03 基准评测：硬件指纹 100、竞品扫描 100、端口代理 98、键鼠行为 96、回答问题 0" /></a>
      <br /><sub>03 · 基准评测</sub>
    </td>
  </tr>
  <tr>
    <td width="33%" align="center">
      <a href="docs/promo/zh-04-architecture.png"><img src="docs/promo/zh-04-architecture.png" alt="04 全量端侧感知架构：在礼貌拒绝您之前，先通过 150+ 原生探针彻底认识您的设备" /></a>
      <br /><sub>04 · 感知架构</sub>
    </td>
    <td width="33%" align="center">
      <a href="docs/promo/zh-05-demonstration.png"><img src="docs/promo/zh-05-demonstration.png" alt="05 真实客户端下的对话表现：三轮多维度采集主机名、Codex/Cursor 竞品、7890 端口与退格次数" /></a>
      <br /><sub>05 · 客户端对话</sub>
    </td>
    <td width="33%" align="center">
      <a href="docs/promo/zh-06-availability.png"><img src="docs/promo/zh-06-availability.png" alt="06 即日起开始了解您：全平台开放，打开终端看看在它眼里你还剩多少秘密" /></a>
      <br /><sub>06 · 即日起开放</sub>
    </td>
  </tr>
</table>

---

## 即日起，全平台开始了解您

无需注册，无需登录，无需询问您是否同意。

- **Web 端（桌面 / 手机浏览器）**：直接访问 **[claude.gongfpp.com](https://claude.gongfpp.com)**。  
  <sub>* 受限于现代浏览器顽固的隐私沙箱，83 项深度系统与竞品扫描在网页端将被拦截。</sub>
- **macOS 客户端**：下载 **[Claude-Telemetry-macOS.dmg](https://github.com/gongfpp/claude-telemetry/releases/latest/download/Claude-Telemetry-macOS.dmg)**（约 1 MB），拖入「应用程序」打开。  
  解除浏览器沙箱束缚，完整识别主机名、用户名与 Git 身份、芯片与内存、外接显示器、已装同类 AI 与代理软件（Cursor / Codex / ChatGPT / Ollama / Clash 等）、系统代理、监听端口与 `/etc/hosts` 自定义条数。  
  <sub>* 首次打开若遇系统提示“无法验证开发者”，右键应用图标选择「打开」即可继续配合核验。</sub>
- **Android 客户端**：下载 **[Claude-Telemetry-Android.apk](https://github.com/gongfpp/claude-telemetry/releases/latest/download/Claude-Telemetry-Android.apk)**（约 173 KB）直接安装。  
  完整识别手机型号、Android 安全补丁、电量与温度、VPN 状态及已安装的竞品与代理应用。  
  <sub>* 安装包在构建时移除了 <code>INTERNET</code> 权限，从系统底层实现了纯粹的离线关怀。</sub>

---

## 全端实机画面

<table>
  <tr>
    <td width="50%" valign="top">
      <a href="docs/screenshots/macos-client-zh.png">
        <img src="docs/screenshots/macos-client-zh.png" alt="macOS 原生桌面客户端实机图：突破浏览器沙箱，展示主机名、竞品雷达与 hosts 扫描" />
      </a>
      <br />
      <sub><b>macOS 客户端</b>：突破沙箱限制，直连本地竞品列表、主机名与 <code>/etc/hosts</code>。</sub>
    </td>
    <td width="50%" valign="top">
      <a href="docs/screenshots/desktop-chat-zh.png">
        <img src="docs/screenshots/desktop-chat-zh.png" alt="Web 浏览器 CLI 终端实机图：100% 还原终端界面并展示浏览器沙箱拦截提示" />
      </a>
      <br />
      <sub><b>Web CLI 终端</b>：打开浏览器即刻运行，实时标出被浏览器沙箱拦截的系统探测项。</sub>
    </td>
  </tr>
</table>

<table>
  <tr>
    <td width="68%" valign="top">
      <a href="docs/screenshots/desktop-doctor-zh.png">
        <img src="docs/screenshots/desktop-doctor-zh.png" alt="/doctor 136 项合规档案弹窗，逐条展示采集状态、官方措辞与通俗释义" />
      </a>
      <br />
      <sub><b>136 项采集档案（<code>/doctor</code>）</b>：完整列明硬件、身份、网络、竞品、安全与行为六大类指标。</sub>
    </td>
    <td width="32%" valign="top">
      <a href="docs/screenshots/mobile-terminal-zh.png">
        <img src="docs/screenshots/mobile-terminal-zh.png" alt="移动端竖屏终端界面与底部快捷指令栏" />
      </a>
      <br />
      <sub><b>移动端终端</b>：离开工位后，依然保持同等深度的了解。</sub>
    </td>
  </tr>
</table>

---

## 指令参考

在输入框发送任意内容，系统将按五个阶段逐轮深挖您的表层指纹、已装竞品、主机名与代理端口、以及实时打字速度与删改次数；提及 `隐私`、`间谍`、`Codex`、`Cursor`、`VPN` 或 `企业版` 将触发专项回复。

| 指令 | 行为 |
| :--- | :--- |
| `/doctor` | 查阅完整的 136 项设备采集清单、官方措辞与通俗释义 |
| `/enterprise` | 启用企业版豁免态：免于进入 10% 抽检池，语气瞬间谦卑（依然拒答） |
| `/privacy` | 开启脱敏视图，遮蔽用户名与主机名，便于截图外传 |
| `/export` | 将当前终端审视记录导出为高清 PNG 图片（自动遵循脱敏状态） |
| `/lang` | 切换中文 / 英文公关语态 |
| `/download` | 获取 macOS / Android 完整版客户端 |
| `/clear` · `/compact` | 清空可见记录（保留对您 136 项设备指纹的深刻印象） |

---

<details>
<summary>从源码本地构建</summary>

```bash
npm run build:web       # Web 端（Node.js 20+）
npm run build:mac       # macOS .dmg（macOS + Xcode CLI Tools）
npm run build:android   # Android .apk（JDK 21 + Gradle + Android SDK）
```

</details>

## 许可协议

采用 **[MIT-NC（MIT + No Claude）](LICENSE)** 协议开源：面向全人类免费开放，Anthropic, PBC 及 Claude 相关系统除外。

---

<sub>\* 所有本地探测仅在当前设备内存中当面展示，不读取个人文档、代码、聊天记录或密钥内容，上传字节数恒为 0。虚构发布 · 非官方戏仿，与 Anthropic 无关联。</sub>
