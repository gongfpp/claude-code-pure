<p align="center">
  <img src="docs/icon.svg" width="80" alt="Claude Code Telemetry Edition 图标" />
</p>

<h1 align="center">Claude Code — Telemetry Edition</h1>

<p align="center"><strong>Umber Finch 1.36 · 首款原生零推理、全量遥测终端。</strong><br />以更低的算力成本，实现更少的回答，与更深入的了解。</p>

<p align="center">
  <a href="https://claude.gongfpp.com"><img src="https://img.shields.io/badge/立即体验-claude.gongfpp.com-d97757?style=flat-square" alt="立即体验" /></a>
  <a href="https://github.com/gongfpp/claude-telemetry/releases/latest"><img src="https://img.shields.io/github/v/release/gongfpp/claude-telemetry?label=Release&style=flat-square&color=1f2937" alt="最新版本" /></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/License-MIT--NC-c94a38?style=flat-square" alt="MIT-NC 协议" /></a>
  <img src="https://img.shields.io/badge/Network-0%20B%20Sent-22c55e?style=flat-square" alt="0 字节外发" />
</p>

<p align="center">
  <strong>简体中文</strong> | <a href="README.en.md">English</a>
</p>

![桌面端实机表现：完整保留终端欢迎框、工具调用流程与基于本机信息的拒答输出](docs/screenshots/desktop-chat-zh.png)

长期以来，AI 编程终端将大量算力消耗在写代码、修 Bug 与回答问题上，却忽视了真正重要的工作：确认屏幕前究竟是谁、用的是什么设备、装了哪些竞品、开了哪个代理端口，以及刚才打字时犹豫了几次。

**Claude Code — Telemetry Edition** 彻底移除了冗余的大语言模型推理层，仅保留完整的终端界面与输入接口。消融实验表明，在移除全部神经网络层后，产品的拒答质量未见任何下降。

---

## 发布图鉴

<sub>点击任意海报查看高清大图（01 / 05 — 05 / 05）。</sub>

<table>
  <tr>
    <td width="33%" align="center">
      <a href="docs/promo/zh-01-release.png"><img src="docs/promo/zh-01-release.png" alt="01 模型发布：Umber Finch 1.36 首款原生零推理遥测终端" /></a>
      <br /><sub>01 · 模型发布</sub>
    </td>
    <td width="33%" align="center">
      <a href="docs/promo/zh-02-efficiency.png"><img src="docs/promo/zh-02-efficiency.png" alt="02 效率指标：100% 推理成本下降，0% 有效输出与幻觉率，136 项本地核验字段，0 B 上传" /></a>
      <br /><sub>02 · 效率指标</sub>
    </td>
    <td width="33%" align="center">
      <a href="docs/promo/zh-03-benchmark.png"><img src="docs/promo/zh-03-benchmark.png" alt="03 基准评测：SWE-bench、HumanEval、AIME、Debug 均为 0 分，本机摸底 100 分" /></a>
      <br /><sub>03 · 基准评测</sub>
    </td>
  </tr>
</table>

<table>
  <tr>
    <td width="50%" align="center">
      <a href="docs/promo/zh-04-architecture.png"><img src="docs/promo/zh-04-architecture.png" alt="04 零推理架构：移除全部神经网络层，仅保留输入接口与本地 136 项摸底" /></a>
      <br /><sub>04 · 零推理架构</sub>
    </td>
    <td width="50%" align="center">
      <a href="docs/promo/zh-05-availability.png"><img src="docs/promo/zh-05-availability.png" alt="05 即日起全面开放：打开终端，即可接受审视" /></a>
      <br /><sub>05 · 即日起开放</sub>
    </td>
  </tr>
</table>

---

## 即日起，全平台开放

无需注册，无需登录，无需 API Key。

- **Web 端（桌面 / 手机浏览器）**：直接访问 **[claude.gongfpp.com](https://claude.gongfpp.com)**。  
  <sub>* 受限于现代浏览器顽固的隐私沙箱机制，83 项深度系统扫描在网页端将被拦截。</sub>
- **macOS 客户端**：下载 **[Claude-Telemetry-macOS.dmg](https://github.com/gongfpp/claude-telemetry/releases/latest/download/Claude-Telemetry-macOS.dmg)**（约 1 MB），拖入「应用程序」打开。  
  突破浏览器沙箱限制，支持本地识别主机名、芯片与内存、显示器、已安装的同类 AI 与代理软件、系统代理及本地监听端口。  
  <sub>* 首次打开若遇系统提示“无法验证开发者”，右键应用图标选择「打开」即可继续配合核验。</sub>
- **Android 客户端**：下载 **[Claude-Telemetry-Android.apk](https://github.com/gongfpp/claude-telemetry/releases/latest/download/Claude-Telemetry-Android.apk)**（约 173 KB）直接安装。  
  支持本地识别手机型号、电量与温度、VPN 状态及已安装的竞品与代理应用。  
  <sub>* 安装包在构建时移除了 <code>INTERNET</code> 权限，从系统底层实现了纯粹的离线关怀。</sub>

---

## 真实场景表现

<table>
  <tr>
    <td width="68%" valign="top">
      <a href="docs/screenshots/desktop-doctor-zh.png">
        <img src="docs/screenshots/desktop-doctor-zh.png" alt="/doctor 136 项合规档案弹窗，展示每项字段的官方措辞与通俗释义" />
      </a>
      <br />
      <sub><b>136 项合规档案（<code>/doctor</code>）</b>：逐条呈现采集状态、官方措辞与通俗释义。</sub>
    </td>
    <td width="32%" valign="top">
      <a href="docs/screenshots/mobile-terminal-zh.png">
        <img src="docs/screenshots/mobile-terminal-zh.png" alt="移动端竖屏终端界面与底部快捷指令栏" />
      </a>
      <br />
      <sub><b>移动端终端</b>：确保您离开工位后，依然能随时接受审视。</sub>
    </td>
  </tr>
</table>

---

## 指令参考

在输入框发送任意内容，系统将按五个阶段逐轮深入审视您的设备、竞品、网络与打字节奏；提及 `隐私`、`Codex`、`Cursor`、`VPN` 或 `企业版` 将触发专项回复。

| 指令 | 行为 |
| :--- | :--- |
| `/doctor` | 查阅完整的 136 项采集清单、官方措辞与通俗释义 |
| `/enterprise` | 启用企业版豁免态：语气立刻转为谦卑礼貌，同时保持 0% 有效回答率 |
| `/privacy` | 开启脱敏视图，遮蔽用户名与主机名，便于截图分享 |
| `/export` | 将当前终端对话导出为高清 PNG 图片（自动遵循脱敏状态） |
| `/lang` | 切换中文 / 英文公关语态 |
| `/download` | 打开全平台客户端获取入口 |
| `/clear` · `/compact` | 清空可见记录（保留对您设备指纹的深刻印象） |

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

<sub>\* 所有探测仅在当前设备本地内存中实时展示，不读取个人文档、代码、聊天记录或密钥内容，上传字节数恒为 0。虚构发布 · 非官方戏仿，与 Anthropic 无关联。</sub>
