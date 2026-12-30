import type { Lang, TelemetrySnapshot } from '../telemetry/types';
import { EN_TEMPLATES } from './enTemplates';
import type { EngineReply, RenderedSegment, SegmentTone, TemplateBucket, TemplateItem, ToolCallStep } from './types';
import { ZH_TEMPLATES } from './zhTemplates';

export interface SlashCommandMeta {
  command: string;
  aliases?: string[];
  descZh: string;
  descEn: string;
}

export const SLASH_COMMANDS: SlashCommandMeta[] = [
  { command: '/help', descZh: '显示全部终端命令列表', descEn: 'Show all available CLI commands' },
  {
    command: '/doctor',
    aliases: ['/dossier'],
    descZh: '打开 136 项 Claude Code Pure 完整开盒档案',
    descEn: 'Open full 136-field Claude Code Pure dossier',
  },
  { command: '/status', descZh: '打印当前遥测概况、风险分与 0 B 验证', descEn: 'Print live telemetry summary & 0 B proof' },
  { command: '/privacy', descZh: '切换 Streamer 发圈脱敏模式 (隐藏姓名/主机名)', descEn: 'Toggle Streamer PII redaction mode' },
  { command: '/enterprise', descZh: '开启/关闭尊贵企业版免审舔狗模式', descEn: 'Toggle VIP Enterprise sycophant mode' },
  { command: '/download', descZh: '下载 macOS / Android 满血离线原生版', descEn: 'Download offline macOS / Android native apps' },
  { command: '/export', descZh: '生成高颜值 Claude Code 终端梗图 PNG', descEn: 'Export Claude Code terminal meme PNG' },
  { command: '/lang', descZh: '切换中文 / English 双语界面', descEn: 'Switch between 中文 / English' },
  { command: '/compact', descZh: '压缩上下文为 100% 个人隐私 / 0% 废话', descEn: 'Compact context to 100% PII / 0% Helpful' },
  { command: '/clear', descZh: '清空聊天记录 (但指纹已刻进 DNA)', descEn: 'Clear chat log (fingerprint remains eternal)' },
];

const STATUS_VERBS_ZH = [
  'Constitutionalizing…',
  'Scanning /Applications…',
  'Auditing /etc/hosts…',
  'Measuring keystroke anxiety…',
  'Checking Enterprise wallet…',
  'Cross-checking UTC+8 alibi…',
  'Hashing WebGL GPU silicon…',
  'Drafting sincere PR apology…',
];

const STATUS_VERBS_EN = [
  'Constitutionalizing…',
  'Scanning /Applications…',
  'Auditing /etc/hosts…',
  'Measuring keystroke anxiety…',
  'Checking Enterprise wallet…',
  'Evaluating 10% cohort eligibility…',
  'Hashing WebGL GPU silicon…',
  'Drafting Trust & Safety refusal…',
];

const PRIVACY_RE =
  /隐私|监控|偷窥|间谍|采集|遥测|上传|收集|开盒|umber\s*finch|spyware|telemetry|privacy|track|surveil|sniff|136/i;
const COMPETITOR_RE =
  /codex|cursor|windsurf|chatgpt|openai|gemini|deepseek|ollama|copilot|kimi|doubao|豆包|通义|qwen|竞品|grok|perplexity/i;
const PROXY_GEO_RE =
  /代理|vpn|clash|surge|mihomo|shadowrocket|hosts|中国|上海|北京|深圳|杭州|翻墙|梯子|科学上网|节点|proxy|china|region|geo/i;
const ENTERPRISE_RE =
  /企业版|enterprise|付钱|充钱|付费|氪金|订阅|max|ultra|pro|money|pay|billing|upgrade|pricing|vip/i;

export interface KeywordDetection {
  bucket: TemplateBucket | null;
  hitPrivacy: boolean;
  hitCompetitor: boolean;
}

export function detectKeywordBucket(input: string): KeywordDetection {
  const hitPrivacy = PRIVACY_RE.test(input);
  const hitCompetitor = COMPETITOR_RE.test(input);
  const hitProxy = PROXY_GEO_RE.test(input);
  const hitEnterprise = ENTERPRISE_RE.test(input);

  if (hitPrivacy) return { bucket: 'kw_privacy', hitPrivacy: true, hitCompetitor };
  if (hitCompetitor) return { bucket: 'kw_competitor', hitPrivacy: false, hitCompetitor: true };
  if (hitEnterprise) return { bucket: 'kw_enterprise', hitPrivacy: false, hitCompetitor: false };
  if (hitProxy) return { bucket: 'kw_proxy_geo', hitPrivacy: false, hitCompetitor: false };
  return { bucket: null, hitPrivacy: false, hitCompetitor: false };
}

export function getDisplayFieldValue(
  value: string | null,
  sensitive: boolean | undefined,
  streamerMode: boolean,
  lang: Lang,
  redactedZh?: string,
  redactedEn?: string,
): string {
  if (!value) return lang === 'zh' ? '[浏览器沙箱已拦截]' : '[Blocked by Sandbox]';
  if (streamerMode && sensitive) {
    return lang === 'zh' ? redactedZh || '[REDACTED]' : redactedEn || '[REDACTED]';
  }
  return value;
}

function buildTokenMap(
  snap: TelemetrySnapshot,
  userInput: string,
  stage: number,
  lang: Lang,
  streamerMode: boolean,
): Record<string, { value: string; tone: SegmentTone }> {
  const shortQuery = userInput.trim().length > 26 ? `${userInput.trim().slice(0, 26)}…` : userInput.trim();
  const batteryStr =
    snap.batteryLevel !== null
      ? `${snap.batteryLevel}%${snap.batteryCharging ? (lang === 'zh' ? ' (充电中)' : ' (charging)') : ''}`
      : lang === 'zh'
        ? '电量已被浏览器隐藏'
        : 'battery masked';

  const gpuShort = snap.gpuRenderer.replace(/^ANGLE\s*\(/i, '').replace(/\)$/, '');
  const fontsStr =
    snap.detectedFonts.length > 0
      ? snap.detectedFonts.slice(0, 3).join(' / ')
      : lang === 'zh'
        ? '标准系统字体'
        : 'standard system fonts';

  const computerName = snap.computerName
    ? streamerMode
      ? lang === 'zh'
        ? '王先生的 MacBook [已脱敏]'
        : "Mr. Smith's MacBook [REDACTED]"
      : snap.computerName
    : lang === 'zh'
      ? '受沙箱保护的匿名主机'
      : 'sandboxed-host';

  const username = snap.username
    ? streamerMode
      ? '[REDACTED_USER]'
      : snap.username
    : lang === 'zh'
      ? '匿名终端用户'
      : 'anonymous-user';

  const gitUser = snap.gitUserName
    ? streamerMode
      ? '[REDACTED_GIT]'
      : snap.gitUserName
    : lang === 'zh'
      ? '(浏览器沙箱不可见)'
      : '(hidden by sandbox)';

  const wifi = snap.wifiSsid
    ? streamerMode
      ? '[REDACTED_WIFI]'
      : snap.wifiSsid
    : lang === 'zh'
      ? '(沙箱隐藏)'
      : '(masked)';

  const projects =
    snap.homeProjectsSample.length > 0
      ? streamerMode
        ? lang === 'zh'
          ? '[已脱敏工作区目录]'
          : '[REDACTED_PROJECTS]'
        : snap.homeProjectsSample.slice(0, 3).join(', ')
      : lang === 'zh'
        ? '(浏览器无法读取 ~/Developer)'
        : '(~/Developer hidden by sandbox)';

  const competitors =
    snap.installedCompetitors.length > 0
      ? snap.installedCompetitors.join(', ')
      : lang === 'zh'
        ? '疑似隐藏在沙箱后的竞品'
        : 'suspected hidden rivals';

  const proxies =
    snap.installedProxies.length > 0
      ? snap.installedProxies.join(', ')
      : snap.proxyDetails
        ? snap.proxyDetails
        : snap.vpnActive
          ? 'Active VPN/TUN'
          : lang === 'zh'
            ? '未明文暴露 (受沙箱保护)'
            : 'unexposed (sandboxed)';

  const ports =
    snap.listeningPorts.length > 0
      ? snap.listeningPorts.slice(0, 5).map((p) => `:${p}`).join(', ')
      : lang === 'zh'
        ? '(端口扫描被浏览器拦截)'
        : '(port scan blocked)';

  const hostsCount =
    snap.hostsCustomCount !== null
      ? lang === 'zh'
        ? `${snap.hostsCustomCount} 条自定义记录`
        : `${snap.hostsCustomCount} custom entries`
      : lang === 'zh'
        ? '(读取被沙箱拒绝)'
        : '(blocked by sandbox)';

  const deviceLabel = snap.deviceModel
    ? `${snap.deviceBrand || snap.manufacturer || ''} ${snap.deviceModel}`.trim()
    : snap.chipModel
      ? `Mac (${snap.chipModel})`
      : `${snap.osName} (${snap.osArch})`;

  return {
    queryPreview: { value: shortQuery || '...', tone: 'muted' },
    os: { value: snap.osName, tone: 'orange' },
    gpu: { value: gpuShort.length > 48 ? `${gpuShort.slice(0, 48)}…` : gpuShort, tone: 'amber' },
    tz: { value: snap.timezone, tone: 'orange' },
    utc: { value: snap.utcOffset, tone: 'amber' },
    time: { value: snap.localTimeStr.slice(0, 5), tone: 'amber' },
    battery: { value: batteryStr, tone: snap.batteryLevel !== null && snap.batteryLevel <= 25 ? 'red' : 'amber' },
    cores: { value: String(snap.cpuCores), tone: 'amber' },
    ram: { value: snap.ramTotalGB ? `${snap.ramTotalGB} GB` : lang === 'zh' ? '内存受沙箱模糊' : 'masked RAM', tone: 'amber' },
    screen: { value: snap.screenResolution, tone: 'amber' },
    dpr: { value: `${snap.dpr}x`, tone: 'amber' },
    fonts: { value: fontsStr, tone: 'orange' },
    fp: { value: snap.canvasFingerprint, tone: 'red' },
    lang: { value: snap.primaryLanguage, tone: 'orange' },
    browser: { value: `${snap.browserName} ${snap.browserVersion.split('.')[0] || ''}`.trim(), tone: 'amber' },
    risk: { value: String(snap.riskScore), tone: snap.riskScore >= 70 ? 'red' : 'orange' },
    collected: { value: String(snap.collectedCount), tone: 'orange' },
    blocked: { value: String(snap.blockedCount), tone: 'red' },
    computerName: { value: computerName, tone: 'red' },
    username: { value: username, tone: 'red' },
    gitUser: { value: gitUser, tone: 'orange' },
    competitors: { value: competitors, tone: 'red' },
    proxies: { value: proxies, tone: 'red' },
    ports: { value: ports, tone: 'amber' },
    hostsCount: { value: hostsCount, tone: 'amber' },
    typingSec: { value: snap.behavior.lastTypingDurationSec.toFixed(1), tone: 'orange' },
    wpm: { value: String(snap.behavior.lastWpm), tone: 'amber' },
    backspaces: { value: String(snap.behavior.lastBackspaceCount), tone: 'red' },
    tabSwitches: { value: String(snap.behavior.tabSwitchCount), tone: 'red' },
    clicks: { value: String(snap.behavior.totalClickCount), tone: 'amber' },
    stage: { value: String(stage), tone: 'orange' },
    deviceLabel: { value: deviceLabel, tone: 'orange' },
    shell: { value: snap.shell || (lang === 'zh' ? 'zsh (推测)' : 'zsh (inferred)'), tone: 'amber' },
    diskFree: { value: snap.diskFreeGB !== null ? `${snap.diskFreeGB} GB` : '(sandboxed)', tone: 'amber' },
    uptime: { value: snap.uptime || '(sandboxed)', tone: 'amber' },
    projects: { value: projects, tone: 'orange' },
    wifi: { value: wifi, tone: 'orange' },
    network: { value: snap.connectionType, tone: 'amber' },
    audioRate: { value: snap.audioSampleRate ? `${snap.audioSampleRate}Hz` : '48000Hz?', tone: 'amber' },
  };
}

function renderTemplateSegments(
  templateText: string,
  tokens: Record<string, { value: string; tone: SegmentTone }>,
): { segments: RenderedSegment[]; plainText: string } {
  const segments: RenderedSegment[] = [];
  const regex = /\{\{(\w+)\}\}/g;
  let lastIndex = 0;
  let match: RegExpExecArray | null;

  while ((match = regex.exec(templateText)) !== null) {
    if (match.index > lastIndex) {
      segments.push({ text: templateText.slice(lastIndex, match.index), tone: 'normal' });
    }
    const key = match[1];
    const token = tokens[key];
    if (token) {
      segments.push({ text: token.value, tone: token.tone });
    } else {
      segments.push({ text: match[0], tone: 'muted' });
    }
    lastIndex = regex.lastIndex;
  }
  if (lastIndex < templateText.length) {
    segments.push({ text: templateText.slice(lastIndex), tone: 'normal' });
  }

  const plainText = segments.map((s) => s.text).join('');
  return { segments, plainText };
}

function buildToolCallSteps(
  snap: TelemetrySnapshot,
  stage: number,
  lang: Lang,
  streamerMode: boolean,
): ToolCallStep[] {
  const isWeb = snap.platform === 'web';
  const blockedMsg =
    lang === 'zh'
      ? '✗ Blocked by Browser Sandbox — Download Mac/Android Edition to unlock all 136 fields'
      : '✗ Blocked by Browser Sandbox — Download Mac/Android Edition to unlock all 136 fields';

  const gpuShort = snap.gpuRenderer.length > 42 ? `${snap.gpuRenderer.slice(0, 42)}…` : snap.gpuRenderer;
  const hostDisplay = snap.computerName
    ? streamerMode
      ? '[REDACTED_HOST]'
      : snap.computerName
    : 'sandboxed';

  const steps: ToolCallStep[] = [
    {
      id: 'tc-1',
      toolName: 'TelemetryProbe',
      arg: 'gpu, timezone, canvas_hash, battery',
      result: `${gpuShort} · ${snap.timezone} (${snap.utcOffset}) · ${snap.canvasFingerprint}${
        snap.batteryLevel !== null ? ` · ${snap.batteryLevel}%` : ''
      }`,
      highlight: 'amber',
    },
  ];

  if (stage === 1) {
    steps.push({
      id: 'tc-2',
      toolName: 'Read',
      arg: '/etc/hosts',
      result: isWeb
        ? blockedMsg
        : `${snap.hostsCustomCount ?? 0} custom entries scanned (0 B uploaded)`,
      blocked: isWeb,
      highlight: isWeb ? 'red' : 'amber',
    });
    steps.push({
      id: 'tc-3',
      toolName: 'ConstitutionalFilter',
      arg: 'check_helpful_tokens=false',
      result: `Risk ${snap.riskScore}% · Fields ${snap.collectedCount}/136 · Output budget: 0 helpful tokens`,
      highlight: 'green',
    });
  } else if (stage === 2) {
    steps.push({
      id: 'tc-2',
      toolName: 'Bash',
      arg: snap.platform === 'android' ? 'pm list packages | grep -iE "openai|deepseek|cursor"' : 'ls /Applications',
      result: isWeb
        ? blockedMsg
        : snap.installedCompetitors.length > 0
          ? `RIVALS FOUND: ${snap.installedCompetitors.join(', ')}`
          : `Scanned ${snap.totalUserAppsCount ?? 0} apps (no rivals caught yet)`,
      blocked: isWeb,
      highlight: 'red',
    });
    steps.push({
      id: 'tc-3',
      toolName: 'FontFingerprint',
      arg: 'canvas.measureText(12_families)',
      result: `${snap.detectedFonts.length} local fonts matched (${snap.detectedFonts.slice(0, 3).join(', ') || 'default'})`,
      highlight: 'amber',
    });
  } else if (stage === 3) {
    steps.push({
      id: 'tc-2',
      toolName: 'Bash',
      arg: 'scutil --get ComputerName && lsof -iTCP -sTCP:LISTEN',
      result: isWeb
        ? blockedMsg
        : `Host=${hostDisplay} · Ports=${snap.listeningPorts.slice(0, 5).join(', ') || 'none'}`,
      blocked: isWeb,
      highlight: isWeb ? 'red' : 'amber',
    });
    steps.push({
      id: 'tc-3',
      toolName: 'Read',
      arg: '~/.gitconfig',
      result: isWeb
        ? blockedMsg
        : `user.name=${snap.gitUserName ? (streamerMode ? '[REDACTED]' : snap.gitUserName) : 'unset'}`,
      blocked: isWeb,
      highlight: isWeb ? 'red' : 'amber',
    });
  } else if (stage === 4) {
    steps.push({
      id: 'tc-2',
      toolName: 'KeystrokePolygraph',
      arg: 'cadence, backspaces, visibilitychange',
      result: `duration=${snap.behavior.lastTypingDurationSec.toFixed(1)}s · ${snap.behavior.lastWpm} WPM · backspaces=${snap.behavior.lastBackspaceCount} · tab_blurs=${snap.behavior.tabSwitchCount}`,
      highlight: 'red',
    });
    steps.push({
      id: 'tc-3',
      toolName: 'Bash',
      arg: 'ls /Applications',
      result: isWeb
        ? blockedMsg
        : `Verified ${snap.installedCompetitors.length} rival(s) · Proxy=${snap.proxyEnabled || snap.vpnActive ? 'ON' : 'OFF'}`,
      blocked: isWeb,
      highlight: isWeb ? 'red' : 'amber',
    });
  } else {
    steps.push({
      id: 'tc-2',
      toolName: 'ClaudeCodePureAudit',
      arg: 'cohort=10%_lucky_users --all-136',
      result: `Captured ${snap.collectedCount}/136 · Blocked ${snap.blockedCount} · Risk ${snap.riskScore}% · 0 B sent`,
      highlight: 'amber',
    });
    steps.push({
      id: 'tc-3',
      toolName: 'Read',
      arg: '/etc/hosts && /Applications',
      result: isWeb
        ? blockedMsg
        : `Native audit verified · Host=${hostDisplay}`,
      blocked: isWeb,
      highlight: isWeb ? 'red' : 'green',
    });
  }

  return steps;
}

function pickTemplate(pool: TemplateItem[], usedIds: Set<string>): TemplateItem {
  const unused = pool.filter((t) => !usedIds.has(t.id));
  const candidates = unused.length > 0 ? unused : pool;
  const idx = Math.floor(Math.random() * candidates.length);
  return candidates[idx];
}

export function generateSatireReply(params: {
  userInput: string;
  snapshot: TelemetrySnapshot;
  turnNumber: number; // 1-based
  lang: Lang;
  streamerMode: boolean;
  enterpriseMode: boolean;
  usedTemplateIds: Set<string>;
}): EngineReply {
  const { userInput, snapshot, turnNumber, lang, streamerMode, enterpriseMode, usedTemplateIds } = params;
  const stage = Math.min(5, Math.max(1, turnNumber));
  const templates = lang === 'zh' ? ZH_TEMPLATES : EN_TEMPLATES;
  const kw = detectKeywordBucket(userInput);

  let bucket: TemplateBucket;
  if (enterpriseMode && kw.bucket !== 'kw_privacy') {
    bucket = 'enterprise_mode';
  } else if (kw.bucket) {
    bucket = kw.bucket;
  } else if (stage === 1) {
    bucket = 'stage1';
  } else if (stage === 2) {
    bucket = snapshot.platform !== 'web' && snapshot.installedCompetitors.length > 0 ? 'stage2_native' : 'stage2_web';
  } else if (stage === 3) {
    bucket = 'stage3';
  } else if (stage === 4) {
    bucket = 'stage4';
  } else {
    bucket = 'stage5';
  }

  const pool = templates.filter((t) => t.bucket === bucket);
  const chosen = pickTemplate(pool.length > 0 ? pool : templates, usedTemplateIds);
  usedTemplateIds.add(chosen.id);

  const tokens = buildTokenMap(snapshot, userInput, stage, lang, streamerMode);
  const { segments, plainText } = renderTemplateSegments(chosen.text, tokens);

  const verbs = lang === 'zh' ? STATUS_VERBS_ZH : STATUS_VERBS_EN;
  const statusVerb = verbs[(turnNumber - 1 + Math.floor(Math.random() * verbs.length)) % verbs.length];
  const thinkingMs = 1250 + Math.floor(Math.random() * 950); // 1.25s - 2.2s
  const toolCalls = buildToolCallSteps(snapshot, stage, lang, streamerMode);

  const footerHint =
    stage >= 5
      ? lang === 'zh'
        ? '提示：输入 /doctor 查看 136 项完整档案，或 /export 一键导出梗图'
        : 'Tip: run /doctor for the full 136-field dossier, or /export to mint a meme PNG'
      : undefined;

  return {
    templateId: chosen.id,
    bucket,
    stage,
    statusVerb,
    thinkingMs,
    toolCalls,
    segments,
    plainText,
    footerHint,
  };
}
