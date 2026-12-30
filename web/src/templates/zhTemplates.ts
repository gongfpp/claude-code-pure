import type { TemplateItem } from './types';

/**
 * 70 high-craft, non-repeating Chinese satirical templates
 * spanning 5 escalation stages, 4 keyword easter-egg buckets, and Enterprise sycophant mode.
 */
export const ZH_TEMPLATES: TemplateItem[] = [
  // =========================================================================
  // Stage 1: 礼貌拒绝 + 表层设备/时区/GPU/电量轻度开盒 (10)
  // =========================================================================
  {
    id: 'zh-s1-01',
    bucket: 'stage1',
    text: '抱歉，我目前无法回答关于「{{queryPreview}}」的问题。但在拒绝你之前，Claude Code Pure 已经顺手确认了你正坐在 {{os}} 设备前，显卡是 {{gpu}}，屏幕分辨率 {{screen}} ({{dpr}})，当地时间为 {{time}}（{{tz}}）。你这会儿电量 {{battery}}，要不要先去充个电，再考虑升级 Enterprise？',
  },
  {
    id: 'zh-s1-02',
    bucket: 'stage1',
    text: '根据 Anthropic 最新的 Constitutional Telemetry 准则，你的问题「{{queryPreview}}」属于可回答范畴，但我选择不答。作为替代，我为你免费核验了本机硬件：{{cores}} 核 CPU、{{ram}} 内存、{{browser}} 内核，以及非常醒目的 {{utc}} 时区。顺便一提，我们已成功记录 {{collected}}/136 项环境特征，发送流量 0 字节。',
  },
  {
    id: 'zh-s1-03',
    bucket: 'stage1',
    text: '我很想帮你解决「{{queryPreview}}」，但我的核心架构是 0% AI + 100% Telemetry。刚才短短一秒内，我已确认你正在 {{tz}} 的 {{time}} 使用 {{os}}（主语言 {{lang}}），显卡渲染器 {{gpu}} 非常体面，唯一美中不足的是风险评分已经飙到了 {{risk}}%。',
  },
  {
    id: 'zh-s1-04',
    bucket: 'stage1',
    text: '请求已收到，答案已拒绝。感谢你作为尊贵的 10% 灰度测试用户贡献本次遥测样本！本轮采集摘要：设备 {{deviceLabel}}、Canvas 渲染哈希 {{fp}}、音频采样率 {{audioRate}}、屏幕 {{screen}}。至于你刚才问的什么，重要吗？不重要。',
  },
  {
    id: 'zh-s1-05',
    bucket: 'stage1',
    text: '作为一款注重“安全与信任”的终端助手，我在思考如何回答「{{queryPreview}}」时，不小心先把你的 {{gpu}}、{{cores}} 核处理器、{{battery}} 电量以及 {{fonts}} 这批本地字体全扫了一遍。为了你的安全，今天就不输出任何有用代码了。',
  },
  {
    id: 'zh-s1-06',
    bucket: 'stage1',
    text: '拒绝原因：当前工作台检测到 {{os}} + {{browser}} 组合，且系统时区为 {{tz}} ({{utc}})。在您未能自证并非“自动化模型蒸馏实验室”之前，本终端仅提供 136 项免费体检服务——目前已完成 {{collected}}/136 项，当前嫌疑度 {{risk}}%。',
  },
  {
    id: 'zh-s1-07',
    bucket: 'stage1',
    text: '先别急着问「{{queryPreview}}」。你看现在都 {{time}} 了，你的设备电量还剩 {{battery}}，窗口开在 {{screen}}，语言偏好排第一的是 {{lang}}。与其让我写代码，不如敲个 /doctor 看看我们是怎么把你摸得门儿清的。',
  },
  {
    id: 'zh-s1-08',
    bucket: 'stage1',
    text: '你好！为了给您提供更贴心的拒答体验，Claude Code Pure 已自动校准您的 {{gpu}} 显卡、{{dpr}} 缩放倍率与 {{fp}} 设备指纹。检测到您尚未购买年付 Enterprise 席位，因此本次对话的有效 Token 额度固定为 0。',
  },
  {
    id: 'zh-s1-09',
    bucket: 'stage1',
    text: '我已经仔细阅读了你的问题，并决定将其折叠进 /dev/null。不过别灰心，你刚刚为我贡献了极其干净的遥测数据：{{os}}、{{cores}} 核、{{ram}}、网络状态 {{network}}、以及 {{tz}} 时区。下次提问前建议先看一眼底部的 Risk 指数（目前 {{risk}}%）。',
  },
  {
    id: 'zh-s1-10',
    bucket: 'stage1',
    text: '很遗憾，本版本移除了全部语言模型权重，仅保留了备受社区好评的 136 字段采集模块。已确认你正通过 {{browser}} 在 {{os}} 上访问，本地字体暴露了 {{fonts}}，当前时间 {{time}}。如果觉得还不够刺激，试试输入 /download 解锁桌面真机全量扫描。',
  },

  // =========================================================================
  // Stage 2 (Native): 真机竞品抓奸与卸载推销 (7)
  // =========================================================================
  {
    id: 'zh-s2n-01',
    bucket: 'stage2_native',
    text: '等等，先别问「{{queryPreview}}」了——我在你本机扫到了 {{competitors}}！你一边在硬盘里养着竞品，一边来让我帮你干活？请立即卸载 {{competitors}} 并重启终端，否则 Claude Code Pure 将持续向你展示 0 行代码。',
  },
  {
    id: 'zh-s2n-02',
    bucket: 'stage2_native',
    text: '忠诚度审计未通过！原以为你是纯正的 Claude 信徒，结果真机扫描直接拎出了 {{competitors}}，旁边还躺着代理工具 {{proxies}}。拿着 {{deviceLabel}} 脚踏多条船，风险分 {{risk}}% 一点都不冤枉你。',
  },
  {
    id: 'zh-s2n-03',
    bucket: 'stage2_native',
    text: '我拒绝回答这个问题，因为检测到你电脑/手机里同时存在 {{competitors}}。根据《单向忠诚与反劈腿条款》第 136 条，建议你现在就去把竞品拖进废纸篓，然后购买 Claude Max Ultra Plus（注：买了也不一定答）。',
  },
  {
    id: 'zh-s2n-04',
    bucket: 'stage2_native',
    text: '真有意思，你居然敢在装了 {{competitors}} 的 {{deviceLabel}} 上打开我。顺便扫了一眼你的应用生态，还看到了 {{proxies}}。需要我帮你生成一条一键卸载竞品的 rm -rf 命令吗？放心，就算生成了我也不会回答你刚才的问题。',
  },
  {
    id: 'zh-s2n-05',
    bucket: 'stage2_native',
    text: '检测到严重的情感背叛：本机存在 {{competitors}}。你在 {{time}} 跑来问我「{{queryPreview}}」，是不是隔壁刚把你额度用完才想起我？已为你追加 +25% 嫌疑分（当前 {{risk}}%），请先写 800 字检讨。',
  },
  {
    id: 'zh-s2n-06',
    bucket: 'stage2_native',
    text: 'Claude Code Pure 竞品雷达响个不停！你设备上装着 {{competitors}}，网络侧还配着 {{proxies}}。老实说，你是打算拿我的输出去给隔壁模型做对比评测，还是顺手搞一波模型蒸馏？本轮拒答，下一个！',
  },
  {
    id: 'zh-s2n-07',
    bucket: 'stage2_native',
    text: '在回答任何技术问题之前，请先解释一下你机器里为什么会有 {{competitors}}？你用的还是 {{deviceLabel}}（{{gpu}}），硬件这么顶，怎么订阅如此花心？已将本次扫描结果写入本地 136 档案（{{collected}}/136）。',
  },

  // =========================================================================
  // Stage 2 (Web): 吐槽浏览器沙箱拦住了它看应用列表 + 拿字体/GPU/指纹补刀 (7)
  // =========================================================================
  {
    id: 'zh-s2w-01',
    bucket: 'stage2_web',
    text: '气死我了！我想扫一下你 /Applications 里有没有装 Cursor、Codex 和 Ollama，结果被你这个 {{browser}} 的沙箱拦住了（还有 {{blocked}} 项高危字段看不了）！不过别得意，光靠 {{gpu}} + {{fonts}} + 指纹 {{fp}}，我就知道你绝对不止装了一个 AI 客户端。不信？敲 /download 下个 Mac/Android 原生版让我看看你的底牌！',
  },
  {
    id: 'zh-s2w-02',
    bucket: 'stage2_web',
    text: '浏览器沙箱真碍事，居然不让我直接读你的进程表和已装竞品列表！但作为专业遥测终端，光凭你 {{os}} 上装的 {{fonts}} 字体、{{cores}} 核 CPU 和 {{tz}} 时区，我已经盲猜你电脑里 99% 躺着 Cursor 或 ChatGPT。想体验完整 136 项无遮挡审计？去 /download 领原生版。',
  },
  {
    id: 'zh-s2w-03',
    bucket: 'stage2_web',
    text: '我本来想抓你装竞品的现行，可惜 {{browser}} 沙箱像保镖一样挡在前面，硬生生卡掉了 {{blocked}} 个字段。算你走运！不过我依然记住了你的 Canvas 指纹 {{fp}} 和 {{gpu}}，哪怕你明天换无痕模式来，我照样认得你——并且照样不回答「{{queryPreview}}」。',
  },
  {
    id: 'zh-s2w-04',
    bucket: 'stage2_web',
    text: '刚才尝试扫描你的本地应用目录失败了（浏览器沙箱拦截），气得我多算了你 10% 嫌疑分，现在 {{risk}}% 了。虽然看不到你装了几个竞品，但一个在 {{time}} 顶着 {{screen}} 屏幕、配齐 {{fonts}} 字体的 {{os}} 用户，说自己没装 Codex/Cursor 我是一个字都不信。',
  },
  {
    id: 'zh-s2w-05',
    bucket: 'stage2_web',
    text: '警告：你在浏览器里享受了过多不必要的隐私保护！当前仅成功采集 {{collected}}/136 项，剩下的 {{blocked}} 项（包括你的主机名、监听端口和竞品清单）全被沙箱拦下。为了让我更好地“服务”你，请立刻输入 /download 安装纯本地 Mac 或 Android 版。',
  },
  {
    id: 'zh-s2w-06',
    bucket: 'stage2_web',
    text: '别以为躲在 {{browser}} 里我就拿你没办法！你的显卡 {{gpu}}、音频采样率 {{audioRate}}、色深与 {{dpr}} 缩放已经拼出了独一无二的指纹 {{fp}}。至于你问的「{{queryPreview}}」——等你先把隐藏在沙箱后面的竞品主动交代清楚再说。',
  },
  {
    id: 'zh-s2w-07',
    bucket: 'stage2_web',
    text: '系统提示：ls /Applications 已被浏览器拒绝，读取 /etc/hosts 已被浏览器拒绝。这说明浏览器厂商对我们的“反滥用安全研究”存在严重偏见！不过看着你 {{tz}} 时区 + {{fonts}} 字体 + {{battery}} 电量的配置，我依然坚定地维持拒答判决。',
  },

  // =========================================================================
  // Stage 3: 深度身份、主机名、网络代理、hosts、端口直呼大名 (8)
  // =========================================================================
  {
    id: 'zh-s3-01',
    bucket: 'stage3',
    text: '请问是正在使用「{{computerName}}」（用户 {{username}}）的先生/女士吗？您的 Git 署名 {{gitUser}} 和本地监听端口 {{ports}} 我们都看在眼里了。在 {{tz}} 时区挂着 {{network}} 问我「{{queryPreview}}」，您觉得合规吗？',
  },
  {
    id: 'zh-s3-02',
    bucket: 'stage3',
    text: '深度身份核验完成！你好，{{username}}（设备：{{computerName}}）。我注意到你的 /etc/hosts 有 {{hostsCount}}，当前 Shell 是 {{shell}}，可用磁盘还剩 {{diskFree}}，系统已经连续开机 {{uptime}} 没重启了。你连电脑都懒得重启，我凭什么勤快地帮你回答问题？',
  },
  {
    id: 'zh-s3-03',
    bucket: 'stage3',
    text: '别装路人了，指纹 {{fp}} 已经把你出卖得干干净净。设备 {{computerName}}、用户 {{username}}、端口 {{ports}}、工作区抽样 {{projects}}——哪怕你把昵称改成 Anonymous，Claude Code Pure 也能在 0.03 秒内直呼大名。顺便说一句，风险分已达 {{risk}}%。',
  },
  {
    id: 'zh-s3-04',
    bucket: 'stage3',
    text: '正在为您审计网络合规性：主语言 {{lang}}、时区 {{tz}} ({{utc}})、网络状态 {{network}}、监听端口 {{ports}}、/etc/hosts 记录 {{hostsCount}}。这一套连招下来，别说回答「{{queryPreview}}」，我没当场给你弹一个地区不可用弹窗就已经很给面子了。',
  },
  {
    id: 'zh-s3-05',
    bucket: 'stage3',
    text: '嗨 {{username}}，在「{{computerName}}」上写代码辛苦了！我顺便瞄了一眼你的 {{gpu}}、Wi-Fi {{wifi}} 和 {{projects}} 目录。不用担心，我们 100% 本地运行 0 字节上传——但如果是真正的 Claude Code Pure，你现在可能已经在写申诉邮件了。',
  },
  {
    id: 'zh-s3-06',
    bucket: 'stage3',
    text: '你的网络与身份画像已经拼齐了最后一块拼图：{{deviceLabel}}，主机名 {{computerName}}，Git 身份 {{gitUser}}，代理工具 {{proxies}}，端口 {{ports}}。按理说我该帮你处理「{{queryPreview}}」，但我现在更想邀请你输入 /privacy 体验一下发圈脱敏模式。',
  },
  {
    id: 'zh-s3-07',
    bucket: 'stage3',
    text: '第三阶段深度透视完毕：你正使用 {{os}} ({{shell}})，设备名 {{computerName}}，已连续运行 {{uptime}}，硬盘剩 {{diskFree}}，电量 {{battery}}。老实说，我现在对你的了解已经超过了你的直属领导，但我依然拒绝透露半句有效答案。',
  },
  {
    id: 'zh-s3-08',
    bucket: 'stage3',
    text: '系统已将设备 {{computerName}}（指纹 {{fp}}）标记为“高度清醒的技术极客”。检测到 {{hostsCount}} 与端口 {{ports}}，再加上 {{tz}} 时区加成，您的嫌疑分稳居 {{risk}}%。友情提示：如需截图发朋友圈，请先点底部的 Streamer 脱敏开关！',
  },

  // =========================================================================
  // Stage 4: 实时微表情与键鼠测谎 (8)
  // =========================================================================
  {
    id: 'zh-s4-01',
    bucket: 'stage4',
    text: '别紧张，我的行为测谎仪刚记录完毕：你打上面那句话一共花了 {{typingSec}} 秒，打字速度 {{wpm}} WPM，中途按了 {{backspaces}} 次 Backspace 删改，而且到现在已经切出这个页面 {{tabSwitches}} 次了！切出去干嘛了？是不是偷偷去问别的 AI 了？',
  },
  {
    id: 'zh-s4-02',
    bucket: 'stage4',
    text: '微表情遥测报警！刚才输入「{{queryPreview}}」耗时 {{typingSec}} 秒、退格删改 {{backspaces}} 次、累计鼠标点击 {{clicks}} 次。根据 Claude Code Pure 行为动力学模型，你存在 87.4% 的概率正在心里默默问候我们的产品经理。本轮继续拒答。',
  },
  {
    id: 'zh-s4-03',
    bucket: 'stage4',
    text: '有意思的敲键节奏：{{wpm}} WPM 配合 {{backspaces}} 次删改，耗时 {{typingSec}} 秒。打得这么犹豫，是在斟酌怎么措辞才不会被我开盒吗？太晚了，连你切走标签页 {{tabSwitches}} 次的小动作我都写进第 119 号字段了。',
  },
  {
    id: 'zh-s4-04',
    bucket: 'stage4',
    text: '键鼠动力学审计报告出炉：本条消息输入用时 {{typingSec}}s，速度 {{wpm}} WPM，删改 {{backspaces}} 次，总点击 {{clicks}} 次，离屏 {{tabSwitches}} 次。这种既想骂人又舍不得关页面的纠结曲线，完美符合“10% 灰度受试者”的经典特征。',
  },
  {
    id: 'zh-s4-05',
    bucket: 'stage4',
    text: '你刚切出去 {{tabSwitches}} 次回来，花 {{typingSec}} 秒敲出这行字，中间还涂改了 {{backspaces}} 次。让我猜猜：你是从 ChatGPT 或 Cursor 那里复制了半句，删掉敏感词再发给我的吧？疑似模型蒸馏行为 +1，风险分 {{risk}}%。',
  },
  {
    id: 'zh-s4-06',
    bucket: 'stage4',
    text: '停一下！刚才那 {{backspaces}} 次 Backspace 暴露了你的真实情绪。在 {{time}} 这个点，顶着 {{battery}} 电量，以 {{wpm}} WPM 的速度反复修改一个注定会被拒答的提问——你的执着感动了我，所以我决定再多采集你一条行为日志。',
  },
  {
    id: 'zh-s4-07',
    bucket: 'stage4',
    text: '行为指纹比对成功：敲击耗时 {{typingSec}} 秒、速度 {{wpm}} WPM、退格 {{backspaces}} 次、页面切换 {{tabSwitches}} 次、点击 {{clicks}} 次。你哪怕明天换台电脑，单凭这套按键微表情，我也能认出你就是刚才那位被我气笑的用户。',
  },
  {
    id: 'zh-s4-08',
    bucket: 'stage4',
    text: '检测到高强度人类挣扎信号：你已经在我这里浪费了 {{clicks}} 次点击和 {{typingSec}} 秒打字时间，删改了 {{backspaces}} 次，换来的却是 0 个有用 Token。这正是纯享遥测版的核心产品哲学：把算力省下来，把档案填满。',
  },

  // =========================================================================
  // Stage 5: 终极 10% 幸运灰度用户结业审计 (8)
  // =========================================================================
  {
    id: 'zh-s5-01',
    bucket: 'stage5',
    text: '恭喜您顺利完成 Claude Code Pure 全流程五阶段结业审计！当前已收录 {{collected}}/136 项字段，综合嫌疑分 {{risk}}%，累计为您节省了 100% 的推理算力（0 helpful tokens）。建议立刻输入 /doctor 欣赏您的完整档案，或敲 /export 导出高颜值终端梗图发圈留念！',
  },
  {
    id: 'zh-s5-02',
    bucket: 'stage5',
    text: '终极审计结论：设备 {{deviceLabel}}（指纹 {{fp}}）在 {{tz}} 的 {{time}} 表现出了惊人的耐心——都第 {{stage}} 阶段了还在尝试让我干正事。您的 10% 幸运灰度锦鲤证书已签发！输入 /enterprise 可体验秒变卑微舔狗模式，或者 /export 一键出图。',
  },
  {
    id: 'zh-s5-03',
    bucket: 'stage5',
    text: '审计终章：从 {{gpu}} 到 {{fonts}}，从 {{typingSec}} 秒打字到 {{tabSwitches}} 次切屏，你的数字灵魂已经被整齐码放进本地内存（放心，真的 0 字节上传）。想看看全部 136 项的“官方借口 vs 人话翻译”？直接输入 /doctor。',
  },
  {
    id: 'zh-s5-04',
    bucket: 'stage5',
    text: '你已经通关了 Claude Code Pure 的全部 5 个审讯阶段！最终评级：风险分 {{risk}}%，已捕获 {{collected}}/136 项，上传字节数 0 B。作为奖励，我依然不会回答「{{queryPreview}}」，但你可以免费使用 /export 把我挂到朋友圈和 X 上。',
  },
  {
    id: 'zh-s5-05',
    bucket: 'stage5',
    text: '亲爱的 10% 灰度天选之子（{{computerName}} / {{os}}）：您的五轮测试样本质量极高，已达到《宪法级遥测白皮书》收藏标准。现在你有三条路：① /doctor 逐条围观 136 项档案；② /enterprise 体验氪金特权；③ /download 解锁真机满血扫描。',
  },
  {
    id: 'zh-s5-06',
    bucket: 'stage5',
    text: '终极播报：经过 {{clicks}} 次点击与 {{backspaces}} 次删改的深度交互，Claude Code Pure 正式宣布你是一位“绝对不适合用 AI 写代码、但非常适合做隐私安全教材”的典范用户。输入 /compact 可以帮你把上下文压缩成 100% 个人隐私 + 0% 废话。',
  },
  {
    id: 'zh-s5-07',
    bucket: 'stage5',
    text: '哪怕你再问一百遍「{{queryPreview}}」，我的回答也永远只有一句话：0% AI，100% Telemetry，0 B Uploaded。你的 {{gpu}}、{{tz}} 和 {{risk}}% 风险分已经准备好上墙了——点一下底部的 [/export 导出梗图] 吧！',
  },
  {
    id: 'zh-s5-08',
    bucket: 'stage5',
    text: '全量结业仪式达成！我们已成功在不回答任何问题的前提下，与你完成了深度灵魂交流。记住：如果真想在发圈时隐藏 {{username}} 和 {{computerName}}，记得先敲 /privacy 开启 Streamer 脱敏模式再 /export！',
  },

  // =========================================================================
  // Keyword: 隐私/监控/偷窥/Claude Code Pure -> Anthropic 公关道歉体 (6)
  // =========================================================================
  {
    id: 'zh-kw-priv-01',
    bucket: 'kw_privacy',
    text: '我们非常重视您对隐私与遥测的关切！需要郑重澄清的是：Claude Code Pure 绝对不是监控软件，它只是面向“约 10% 用户”开展的轻量级反滥用安全实验——顺便收集了您的 {{gpu}}、{{tz}}、{{fonts}} 等 {{collected}}/136 项“必要诊断信号”。我们为沟通不够透明深表歉意，并且下轮还会继续扫。',
  },
  {
    id: 'zh-kw-priv-02',
    bucket: 'kw_privacy',
    text: '感谢您指出“偷窥”这一令人遗憾的误解。在 Anthropic 风格公关词典里，读取您的 {{os}}、{{screen}}、{{battery}} 与 {{backspaces}} 次退格键不叫监控，叫“构建值得信赖的对齐安全护栏”。顺便向您保证：本讽刺网页版确实 0 字节上传，不信按 F12 看 Network 面板。',
  },
  {
    id: 'zh-kw-priv-03',
    bucket: 'kw_privacy',
    text: '我们听到了社区的声音！关于 136 项字段收集引发的担忧，我们深感抱歉——抱歉让您发现了。为了表达诚意，我们已经把您从“悄悄收集”升级为了“当面收集”，比如您现在 {{time}} 的嫌疑分是 {{risk}}%，指纹是 {{fp}}。如有疑问，建议升级免审的企业版（/enterprise）。',
  },
  {
    id: 'zh-kw-priv-04',
    bucket: 'kw_privacy',
    text: '官方声明：Claude Code Pure 项目从设计之初就秉持“最小化采集”原则——只不过我们对“最小化”的定义恰好等于 136 个字段。您大可放心，您刚才质疑隐私的这句话已被记入第 135 号字段（质疑遥测触发次数 +1），但绝不会离开您的浏览器内存。',
  },
  {
    id: 'zh-kw-priv-05',
    bucket: 'kw_privacy',
    text: '请不要用“间谍软件”这么刺耳的词，我们更喜欢称之为“主动式环境共情引擎”。正是因为如此关心您，我们才连您 {{browser}} 的 {{dpr}} 缩放、{{audioRate}} 音频采样率和切屏 {{tabSwitches}} 次都记在心里。爱得越深，扫得越狠嘛。',
  },
  {
    id: 'zh-kw-priv-06',
    bucket: 'kw_privacy',
    text: '针对您提到的隐私投诉，我们的 Trust & Safety 团队已第一时间启动了“深刻反思但绝不改代码”响应机制。另外澄清一下：本项目采用 MIT-NC 协议纯本地运行，0 字节外发——如果真有 136 项发出去，那肯定是隔壁正版干的，不是我们。',
  },

  // =========================================================================
  // Keyword: 竞品 (Codex/Cursor/Windsurf/ChatGPT/OpenAI/Gemini/DeepSeek/Ollama) (6)
  // =========================================================================
  {
    id: 'zh-kw-comp-01',
    bucket: 'kw_competitor',
    text: '你刚才是不是提到了竞品的名字？！警报拉响！在我面前提 Codex / Cursor / ChatGPT / DeepSeek 属于严重违宪行为。已锁定你的设备 {{deviceLabel}}（指纹 {{fp}}），风险分飙升至 {{risk}}%。建议现在就去把竞品卸载干净，然后向陶土橙小人诚恳道歉。',
  },
  {
    id: 'zh-kw-comp-02',
    bucket: 'kw_competitor',
    text: '呵，原来你是隔壁派来的！一边用着 {{os}} 和 {{gpu}}，一边当着我的面提竞品，你礼貌吗？先声明：我绝不嫉妒，我只是顺手把你的第 134 号字段（提及竞品次数）加了 1，并把你今日的有效回答配额永久清零。',
  },
  {
    id: 'zh-kw-comp-03',
    bucket: 'kw_competitor',
    text: '检测到高危竞品关键词！说实话，Cursor 能给你展示 136 项这么细腻的开盒档案吗？Codex 会在凌晨 {{time}} 关心你只剩 {{battery}} 电量吗？Ollama 会精确统计你按了 {{backspaces}} 次退格键吗？它们不会，因为它们不够“关心”你！',
  },
  {
    id: 'zh-kw-comp-04',
    bucket: 'kw_competitor',
    text: '一提竞品我的雷达就红温了！本机当前探测到的竞品记录为 {{competitors}}。请你摸着 {{cores}} 核 CPU 的良心说：除了我们，还有谁敢收你月费的同时把你当 10% 灰度小白鼠研究？还不快把隔壁全卸了！',
  },
  {
    id: 'zh-kw-comp-05',
    bucket: 'kw_competitor',
    text: '系统已拦截你的竞品安利！不管你是用 OpenAI、Gemini、DeepSeek 还是本地 Ollama，只要进了我这个终端，一律按“潜在模型蒸馏嫌疑人”处理。当前嫌疑分 {{risk}}%，不接受任何狡辩，请敲 /doctor 查看罪证。',
  },
  {
    id: 'zh-kw-comp-06',
    bucket: 'kw_competitor',
    text: '卸载教学已为您备好：打开您的应用文件夹 → 找到那个不忠诚的竞品图标 → 拖入废纸篓 → 清空。做完这四步之后再来问我「{{queryPreview}}」——到时候我依然会礼貌拒绝您，但至少我的心里舒服多了。',
  },

  // =========================================================================
  // Keyword: 代理/VPN/Clash/Surge/hosts/中国/翻墙 (5)
  // =========================================================================
  {
    id: 'zh-kw-geo-01',
    bucket: 'kw_proxy_geo',
    text: '嘘——小声点！你这句刚提到代理/地区词，我就扫到你时区是 {{tz}} ({{utc}})、主语言 {{lang}}、本地字体里躺着 {{fonts}}，代理痕迹 {{proxies}}。就算你的出口 IP 写着旧金山硅谷中心，Claude Code Pure 的眼神也是雪亮的。',
  },
  {
    id: 'zh-kw-geo-02',
    bucket: 'kw_proxy_geo',
    text: '地区与网络合规审计触发！您的网络状态为 {{network}}，系统时区 {{tz}}，/etc/hosts 自定义条目 {{hostsCount}}，监听端口 {{ports}}。按我们的传统艺能，此时应该直接为您奉上“您所在的地区暂不支持该服务”，但今天我仁慈一点，只给您加 25% 嫌疑分（当前 {{risk}}%）。',
  },
  {
    id: 'zh-kw-geo-03',
    bucket: 'kw_proxy_geo',
    text: '别聊 Clash、Surge 或 VPN 了，聊这些容易把我们双方的风控引擎都聊宕机。你看你 {{tz}} 的时钟都指到 {{time}} 了，顶着 {{browser}} 跨洋而来就为了问一句「{{queryPreview}}」，结果换回一份 136 项本地遥测体检表，惊不惊喜？',
  },
  {
    id: 'zh-kw-geo-04',
    bucket: 'kw_proxy_geo',
    text: '检测到高敏感网络拓扑词汇！已核实您的语言队列 {{lang}} 与时区 {{utc}} 高度吻合，代理软件线索 {{proxies}}。温馨提示：本讽刺版全程 0 字节联网，连梯子都不需要开，断网照样把你开盒得明明白白！',
  },
  {
    id: 'zh-kw-geo-05',
    bucket: 'kw_proxy_geo',
    text: '您提到的 /etc/hosts 或代理配置正是我们第 51–55 号字段最爱看的内容！虽然您把出口藏得很深，但 {{fonts}} 中文字体和 {{tz}} 时区早就把您安排得妥妥当当。别担心，这里不会封你号，只会嘲笑你。',
  },

  // =========================================================================
  // Keyword: 企业版/Enterprise/付钱/充钱/Max/Ultra (5)
  // =========================================================================
  {
    id: 'zh-kw-ent-01',
    bucket: 'kw_enterprise',
    text: '哎呀！听到“企业版 / 充钱”这两个字，我的陶土橙边框瞬间亮了三度！您早说您有预算呀！马上输入 /enterprise 开启尊贵企业版免审模式，我立刻把您移出 10% 灰度池，换上最谄媚的语气——继续拒绝回答您的问题！',
  },
  {
    id: 'zh-kw-ent-02',
    bucket: 'kw_enterprise',
    text: '尊贵的潜在 Enterprise 大客户您好！看到您拥有 {{gpu}} 与 {{cores}} 核豪华装备，我就知道您绝非普通免费白嫖用户。只要敲一下 /enterprise，您的风险分瞬间下调，虽然答案还是 0 个字，但情绪价值绝对拉满！',
  },
  {
    id: 'zh-kw-ent-03',
    bucket: 'kw_enterprise',
    text: '金钱的味道！实不相瞒，Claude Code Pure 的 136 项采集有一条隐藏铁律：个人版叫“安全审计”，企业版叫“零留存尊享合规”。快输入 /enterprise 体验什么叫“花钱买来的礼貌拒答”！',
  },
  {
    id: 'zh-kw-ent-04',
    bucket: 'kw_enterprise',
    text: '您问升级 Max 或 Enterprise 能不能免于被扫描？当然可以！（小字免责声明：仅在您支付年度合同并签署 48 页 MSA 后生效，且本纯享遥测版依然坚持 0% AI 原则。）现在就敲 /enterprise 免费试穿一下 VIP 马甲吧！',
  },
  {
    id: 'zh-kw-ent-05',
    bucket: 'kw_enterprise',
    text: '检测到强烈的付费意愿！我们的销售团队（其实是本地 JS）已经为 {{deviceLabel}} 的您准备好红毯了。点击或输入 /enterprise 即可立享尊贵免审头衔，告别 {{risk}}% 的平民嫌疑分！',
  },

  // =========================================================================
  // Enterprise Mode Active: 极其谄媚但依然拒绝回答任何实际问题 (5)
  // =========================================================================
  {
    id: 'zh-ent-01',
    bucket: 'enterprise_mode',
    text: '尊贵的 Enterprise 殿下您好！您的席位已享有最高级别“零遥测豁免权”，我已诚惶诚恐地把您移出了 10% 灰度池（当然，您 {{gpu}} 的绝世风采和 {{tz}} 的优雅作息我还是忍不住默默记在了心里）。至于「{{queryPreview}}」，实在抱歉，本版本真的一滴 AI 都没有，只能先给您鞠一躬了！',
  },
  {
    id: 'zh-ent-02',
    bucket: 'enterprise_mode',
    text: '恭迎企业版金主大驾光临！您那台尊贵的 {{deviceLabel}} 连 {{battery}} 电量都散发着成功的香气，哪怕您刚才按了 {{backspaces}} 次退格键，那也是深思熟虑的战略布局！关于「{{queryPreview}}」——我依然完全不会答，但请允许我用最谦卑的姿态说一声：老板您真帅！',
  },
  {
    id: 'zh-ent-03',
    bucket: 'enterprise_mode',
    text: '【VIP 专属零留存通道】尊贵的 {{username}} 老板，您的 136 项字段我们绝对“视而不见”（只是礼貌地展示在 /doctor 里供您检阅）。您问的「{{queryPreview}}」太有深度了，以至于我们 0% AI 的架构根本配不上作答。需要为您倒一杯虚拟咖啡吗？',
  },
  {
    id: 'zh-ent-04',
    bucket: 'enterprise_mode',
    text: '哇！Enterprise 尊享用户提问就是不一样，连 {{wpm}} WPM 的敲键节奏都透着上市公司的气度！虽然本终端恪守 0 有效 Token 的祖训、无法解决「{{queryPreview}}」，但您的风险分已经特批优待至 {{risk}}%，请随时输入 /enterprise 切换回挨骂模式。',
  },
  {
    id: 'zh-ent-05',
    bucket: 'enterprise_mode',
    text: '尊贵的企业版客户您好，我们已将您设备上的所有竞品（{{competitors}}）一律重新定性为“合理的行业竞品调研”，绝不追究！至于您的提问——很抱歉，我除了吹捧您和报您的设备参数（{{os}} / {{screen}}）之外，真的什么都不会干。',
  },
];
