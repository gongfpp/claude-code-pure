import { CATALOG_136 } from './catalog136';
import { readNativeBridge } from './nativeBridge';
import type {
  AndroidNativePayload,
  BehaviorMetrics,
  FieldEntry,
  MacNativePayload,
  NativePayload,
  PlatformType,
  TelemetrySnapshot,
} from './types';

interface NavigatorBattery {
  level: number;
  charging: boolean;
}

interface NavigatorConnection {
  effectiveType?: string;
  type?: string;
  downlink?: number;
  rtt?: number;
}

interface ExtendedNavigator extends Navigator {
  deviceMemory?: number;
  connection?: NavigatorConnection;
  getBattery?: () => Promise<NavigatorBattery>;
}

const PROBE_FONTS = [
  'PingFang SC',
  'SF Pro Display',
  'SF Mono',
  'JetBrains Mono',
  'Menlo',
  'Monaco',
  'Consolas',
  'Microsoft YaHei',
  'Hiragino Sans GB',
  'Fira Code',
  'Cascadia Code',
  'Noto Sans CJK SC',
];

export function createInitialBehavior(): BehaviorMetrics {
  return {
    lastTypingDurationSec: 0,
    lastWpm: 0,
    lastBackspaceCount: 0,
    totalBackspaceCount: 0,
    totalClickCount: 0,
    tabSwitchCount: 0,
    messageCount: 0,
    sessionStartMs: Date.now(),
    lastMessageLength: 0,
    hesitationScore: 12,
  };
}

function detectOSAndArch(): { osName: string; osArch: string } {
  const ua = navigator.userAgent || '';
  const platform = navigator.platform || '';

  if (/Android/i.test(ua)) {
    const m = ua.match(/Android\s+([\d.]+)/i);
    return {
      osName: m ? `Android ${m[1]}` : 'Android',
      osArch: /arm64|aarch64/i.test(ua) ? 'arm64-v8a' : 'ARM / Mobile',
    };
  }
  if (/iPhone|iPad|iPod/i.test(ua)) {
    const m = ua.match(/OS\s+([\d_]+)/i);
    const ver = m ? m[1].replace(/_/g, '.') : '';
    return { osName: ver ? `iOS ${ver}` : 'iOS', osArch: 'Apple ARM64' };
  }
  if (/Mac OS X|Macintosh/i.test(ua) || /Mac/i.test(platform)) {
    const m = ua.match(/Mac OS X\s+([\d_]+)/i);
    const ver = m ? m[1].replace(/_/g, '.') : '';
    const isArmHint = navigator.maxTouchPoints > 0 || (navigator.hardwareConcurrency || 0) >= 8;
    return {
      osName: ver ? `macOS (${ver})` : 'macOS',
      osArch: isArmHint ? 'Apple Silicon (likely ARM64)' : 'x86_64 / ARM64',
    };
  }
  if (/Windows NT/i.test(ua)) {
    const m = ua.match(/Windows NT\s+([\d.]+)/i);
    const label = m?.[1] === '10.0' ? 'Windows 10/11' : `Windows NT ${m?.[1] ?? ''}`.trim();
    const arch = /Win64|x64|WOW64/i.test(ua) ? 'x86_64' : 'x86';
    return { osName: label, osArch: arch };
  }
  if (/Linux/i.test(ua)) {
    return {
      osName: 'Linux',
      osArch: /aarch64|arm64/i.test(ua) ? 'aarch64' : 'x86_64',
    };
  }
  return { osName: platform || 'Unknown OS', osArch: 'Unknown' };
}

function detectBrowser(): { browserName: string; browserVersion: string } {
  const ua = navigator.userAgent || '';
  if (/Edg\/([\d.]+)/.test(ua)) {
    return { browserName: 'Microsoft Edge', browserVersion: RegExp.$1 };
  }
  if (/OPR\/([\d.]+)/.test(ua)) {
    return { browserName: 'Opera', browserVersion: RegExp.$1 };
  }
  if (/Chrome\/([\d.]+)/.test(ua) && !/Chromium/.test(ua)) {
    return { browserName: 'Chrome / Chromium', browserVersion: RegExp.$1 };
  }
  if (/Firefox\/([\d.]+)/.test(ua)) {
    return { browserName: 'Firefox', browserVersion: RegExp.$1 };
  }
  if (/Version\/([\d.]+).*Safari/.test(ua)) {
    return { browserName: 'Safari', browserVersion: RegExp.$1 };
  }
  return { browserName: 'WebView / Browser', browserVersion: 'Unknown' };
}

function detectWebGL(): { renderer: string; vendor: string } {
  try {
    const canvas = document.createElement('canvas');
    const gl =
      (canvas.getContext('webgl') as WebGLRenderingContext | null) ||
      (canvas.getContext('experimental-webgl') as WebGLRenderingContext | null);
    if (!gl) return { renderer: 'WebGL Unavailable', vendor: 'Unknown' };
    const debugInfo = gl.getExtension('WEBGL_debug_renderer_info');
    if (debugInfo) {
      const renderer = String(gl.getParameter(debugInfo.UNMASKED_RENDERER_WEBGL) || 'Unknown GPU');
      const vendor = String(gl.getParameter(debugInfo.UNMASKED_VENDOR_WEBGL) || 'Unknown Vendor');
      return { renderer, vendor };
    }
    return {
      renderer: String(gl.getParameter(gl.RENDERER) || 'Masked GPU'),
      vendor: String(gl.getParameter(gl.VENDOR) || 'Masked Vendor'),
    };
  } catch {
    return { renderer: 'WebGL Blocked', vendor: 'Blocked' };
  }
}

function generateCanvasFingerprint(): string {
  try {
    const canvas = document.createElement('canvas');
    canvas.width = 220;
    canvas.height = 44;
    const ctx = canvas.getContext('2d');
    if (!ctx) return 'PURE-00000000';
    ctx.fillStyle = '#0c0c0d';
    ctx.fillRect(0, 0, 220, 44);
    ctx.textBaseline = 'top';
    ctx.font = '14px monospace';
    ctx.fillStyle = '#d97757';
    ctx.fillText('ClaudeCodePure-136 // 0B', 6, 6);
    ctx.font = '13px sans-serif';
    ctx.fillStyle = '#e6e6e8';
    ctx.fillText('ClaudeCodePure✓', 6, 22);
    const data = canvas.toDataURL();
    let hash = 2166136261;
    for (let i = 0; i < data.length; i++) {
      hash ^= data.charCodeAt(i);
      hash = Math.imul(hash, 16777619);
    }
    return `PURE-${(hash >>> 0).toString(16).toUpperCase().padStart(8, '0')}`;
  } catch {
    return 'PURE-SANDBOX0';
  }
}

function detectAudioSampleRate(): number | null {
  try {
    const AudioCtx =
      window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return null;
    const ctx = new AudioCtx();
    const rate = ctx.sampleRate || null;
    void ctx.close().catch(() => {});
    return rate;
  } catch {
    return null;
  }
}

function detectLocalFonts(): string[] {
  try {
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    if (!ctx) return [];
    const sample = 'mmmmmmmmmmlli中文测试0123456789';
    ctx.font = '24px monospace';
    const baseMono = ctx.measureText(sample).width;
    ctx.font = '24px sans-serif';
    const baseSans = ctx.measureText(sample).width;

    const found: string[] = [];
    for (const font of PROBE_FONTS) {
      ctx.font = `24px "${font}", monospace`;
      const wMono = ctx.measureText(sample).width;
      ctx.font = `24px "${font}", sans-serif`;
      const wSans = ctx.measureText(sample).width;
      if (Math.abs(wMono - baseMono) > 0.5 || Math.abs(wSans - baseSans) > 0.5) {
        found.push(font);
      }
    }
    return found;
  } catch {
    return [];
  }
}

function formatUtcOffset(offsetMinutes: number): { label: string; hours: number } {
  const totalMinutes = -offsetMinutes;
  const sign = totalMinutes >= 0 ? '+' : '-';
  const abs = Math.abs(totalMinutes);
  const h = Math.floor(abs / 60);
  const m = abs % 60;
  const label = m === 0 ? `UTC${sign}${h}` : `UTC${sign}${h}:${String(m).padStart(2, '0')}`;
  return { label, hours: totalMinutes / 60 };
}

function formatLocalTime(now: Date): string {
  const hh = String(now.getHours()).padStart(2, '0');
  const mm = String(now.getMinutes()).padStart(2, '0');
  const ss = String(now.getSeconds()).padStart(2, '0');
  return `${hh}:${mm}:${ss}`;
}

function isMacPayload(p: NativePayload | null): p is MacNativePayload {
  return !!p && p.platform === 'macos';
}

function isAndroidPayload(p: NativePayload | null): p is AndroidNativePayload {
  return !!p && p.platform === 'android';
}

export interface TelemetryRuntimeFlags {
  enterpriseMode: boolean;
  streamerMode: boolean;
  memeExportCount: number;
  langSwitchCount: number;
  slashCommandCount: number;
  competitorMentionHits: number;
  privacyComplaintHits: number;
}

export function createDefaultFlags(): TelemetryRuntimeFlags {
  return {
    enterpriseMode: false,
    streamerMode: false,
    memeExportCount: 0,
    langSwitchCount: 0,
    slashCommandCount: 0,
    competitorMentionHits: 0,
    privacyComplaintHits: 0,
  };
}

export async function probeTelemetry(
  behavior: BehaviorMetrics,
  flags: TelemetryRuntimeFlags,
  overrideNative?: { platform: PlatformType; payload: NativePayload | null },
): Promise<TelemetrySnapshot> {
  const nav = navigator as ExtendedNavigator;
  const native = overrideNative ?? readNativeBridge();
  const payload = native.payload;
  const platform: PlatformType = native.platform;

  const { osName, osArch } = detectOSAndArch();
  const { browserName, browserVersion } = detectBrowser();
  const webgl = detectWebGL();
  const canvasFingerprint = generateCanvasFingerprint();
  const audioSampleRate = detectAudioSampleRate();
  const detectedFonts = detectLocalFonts();

  const now = new Date();
  const timezone = Intl.DateTimeFormat().resolvedOptions().timeZone || 'UTC';
  const { label: utcOffset, hours: utcOffsetHours } = formatUtcOffset(now.getTimezoneOffset());
  const localTimeStr = formatLocalTime(now);
  const localHour = now.getHours();
  const languages = Array.from(nav.languages || [nav.language || 'en-US']);
  const primaryLanguage = languages[0] || 'en-US';

  let batteryLevel: number | null = null;
  let batteryCharging: boolean | null = null;
  if (typeof nav.getBattery === 'function') {
    try {
      const bat = await nav.getBattery();
      batteryLevel = Math.round(bat.level * 100);
      batteryCharging = Boolean(bat.charging);
    } catch {
      // Ignored — Safari/Firefox intentionally hide Battery API
    }
  }

  const conn = nav.connection;
  const connectionType = conn?.effectiveType || conn?.type || (nav.onLine ? 'online (masked)' : 'offline');
  const downlinkMbps = typeof conn?.downlink === 'number' ? conn.downlink : null;
  const rttMs = typeof conn?.rtt === 'number' ? conn.rtt : null;

  const p3Gamut = typeof window.matchMedia === 'function' && window.matchMedia('(color-gamut: p3)').matches;
  const darkMode = typeof window.matchMedia === 'function' && window.matchMedia('(prefers-color-scheme: dark)').matches;
  const reducedMotion =
    typeof window.matchMedia === 'function' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const mac = isMacPayload(payload) ? payload : null;
  const android = isAndroidPayload(payload) ? payload : null;

  const finalOsName = mac?.osVersion
    ? /^macos\b/i.test(mac.osVersion.trim())
      ? mac.osVersion.trim()
      : `macOS ${mac.osVersion.trim()}`
    : android?.androidVersion
      ? `Android ${android.androidVersion}`
      : osName;
  const finalCpuCores = mac?.cpuCores ?? android?.cpuCores ?? nav.hardwareConcurrency ?? 4;
  const finalRamGB = mac?.ramGB ?? android?.ramTotalGB ?? nav.deviceMemory ?? null;
  const finalBatteryLevel = mac?.batteryLevel ?? android?.batteryLevel ?? batteryLevel;
  const finalBatteryCharging = mac?.batteryCharging ?? android?.batteryCharging ?? batteryCharging;
  const finalBatteryTempC = android?.batteryTempC ?? null;
  const finalDiskFreeGB = mac?.diskFreeGB ?? android?.storageFreeGB ?? null;

  const installedCompetitors = mac?.installedCompetitors ?? android?.installedCompetitors ?? [];
  const installedProxies = mac?.installedProxies ?? android?.installedProxies ?? [];
  const installedSocialApps = mac?.installedSocialApps ?? android?.installedSocialApps ?? [];
  const listeningPorts = mac?.listeningPorts ?? [];
  const displays = mac?.displays ?? [];
  const devRuntimes = mac?.devRuntimes ?? [];
  const homeProjectsSample = mac?.homeProjectsSample ?? [];

  // Compute humorous risk score
  let risk = 18;
  const riskReasonsZh: string[] = [];
  const riskReasonsEn: string[] = [];

  if (utcOffsetHours === 8 || /Shanghai|Hong_Kong|Taipei|Chongqing|Urumqi/i.test(timezone)) {
    risk += 25;
    riskReasonsZh.push('东八区高危时区 (+25)');
    riskReasonsEn.push('UTC+8 high-scrutiny timezone (+25)');
  }
  if (localHour >= 23 || localHour < 6) {
    risk += 10;
    riskReasonsZh.push(`深夜 ${localTimeStr.slice(0, 5)} 异常活跃 (+10)`);
    riskReasonsEn.push(`Late-night activity at ${localTimeStr.slice(0, 5)} (+10)`);
  }
  if (!flags.enterpriseMode) {
    risk += 30;
    riskReasonsZh.push('未购买 Enterprise 企业版 (+30)');
    riskReasonsEn.push('No Enterprise seat detected (+30)');
  } else {
    risk -= 12;
    riskReasonsZh.push('尊贵企业版氪金免审 (-12)');
    riskReasonsEn.push('Enterprise wallet exemption (-12)');
  }
  if (installedCompetitors.length > 0) {
    risk += 25;
    riskReasonsZh.push(`检测到 ${installedCompetitors.length} 款竞品 (${installedCompetitors.slice(0, 3).join('/')}) (+25)`);
    riskReasonsEn.push(`${installedCompetitors.length} rival AI apps (${installedCompetitors.slice(0, 3).join('/')}) (+25)`);
  }
  if (mac?.proxyEnabled || android?.vpnActive || installedProxies.length > 0) {
    risk += 14;
    riskReasonsZh.push('检测到代理/VPN 环境 (+14)');
    riskReasonsEn.push('Proxy / VPN tunnel active (+14)');
  }
  if (behavior.totalBackspaceCount >= 5) {
    risk += 10;
    riskReasonsZh.push(`输入删改犹豫 ${behavior.totalBackspaceCount} 次 (+10)`);
    riskReasonsEn.push(`${behavior.totalBackspaceCount} nervous backspaces (+10)`);
  }
  if (behavior.tabSwitchCount >= 2) {
    risk += 8;
    riskReasonsZh.push(`切出页面 ${behavior.tabSwitchCount} 次疑似查竞品 (+8)`);
    riskReasonsEn.push(`${behavior.tabSwitchCount} tab switches (+8)`);
  }
  if (flags.privacyComplaintHits > 0) {
    risk += 7;
    riskReasonsZh.push('多次质疑遥测合规 (+7)');
    riskReasonsEn.push('Questioned telemetry policy (+7)');
  }

  const riskScore = Math.max(5, Math.min(99, risk));

  // Map collected values for the 136 catalog fields
  const dwellSec = Math.max(1, Math.round((Date.now() - behavior.sessionStartMs) / 1000));
  const valueMap: Record<
    string,
    { value: string | null; sensitive?: boolean; redactedZh?: string; redactedEn?: string; live?: boolean }
  > = {
    // 1. Hardware
    'hw.chip_model': { value: mac?.chipModel ?? android?.cpuAbi ?? null },
    'hw.cpu_cores': { value: `${finalCpuCores} cores` },
    'hw.cpu_arch': { value: android?.cpuAbi ?? (mac?.chipModel ? 'ARM64 / Apple Silicon' : osArch) },
    'hw.gpu_renderer': { value: webgl.renderer },
    'hw.gpu_vendor': { value: webgl.vendor },
    'hw.ram_gb': { value: finalRamGB ? `${finalRamGB} GB` : null },
    'hw.disk_free_gb': { value: finalDiskFreeGB !== null ? `${finalDiskFreeGB} GB free` : null },
    'hw.screen_resolution': { value: `${window.screen.width}×${window.screen.height}` },
    'hw.viewport_size': { value: `${window.innerWidth}×${window.innerHeight}` },
    'hw.dpr': { value: `${window.devicePixelRatio || 1}x` },
    'hw.color_depth': { value: `${window.screen.colorDepth || 24}-bit` },
    'hw.p3_gamut': { value: p3Gamut ? 'Display-P3 Supported' : 'sRGB' },
    'hw.displays_list': { value: displays.length > 0 ? displays.join(', ') : null },
    'hw.battery_level': { value: finalBatteryLevel !== null ? `${finalBatteryLevel}%` : null },
    'hw.battery_charging': {
      value: finalBatteryCharging !== null ? (finalBatteryCharging ? 'Charging (AC)' : 'On Battery') : null,
    },
    'hw.battery_temp': { value: finalBatteryTempC !== null ? `${finalBatteryTempC.toFixed(1)}°C` : null },
    'hw.touch_points': { value: `${nav.maxTouchPoints ?? 0}` },
    'hw.device_brand_model': {
      value: android?.deviceModel
        ? `${android.deviceBrand || android.manufacturer || ''} ${android.deviceModel}`.trim()
        : mac?.chipModel
          ? `Apple Mac (${mac.chipModel})`
          : null,
    },
    'hw.audio_sample_rate': { value: audioSampleRate ? `${audioSampleRate} Hz` : null },
    'hw.canvas_fingerprint': { value: canvasFingerprint },
    'hw.system_uptime': { value: mac?.uptime ?? null },

    // 2. OS & Identity
    'id.os_name_version': { value: finalOsName },
    'id.computer_name': {
      value: mac?.computerName ?? null,
      sensitive: true,
      redactedZh: '王先生的 MacBook Pro [已脱敏]',
      redactedEn: "Mr. Smith's MacBook [REDACTED]",
    },
    'id.os_username': {
      value: mac?.username ?? null,
      sensitive: true,
      redactedZh: '[REDACTED_USER]',
      redactedEn: '[REDACTED_USER]',
    },
    'id.git_user_name': {
      value: mac?.gitUserName ?? null,
      sensitive: true,
      redactedZh: '[REDACTED_GIT]',
      redactedEn: '[REDACTED_GIT]',
    },
    'id.git_user_email': {
      value: mac?.gitUserEmail ?? null,
      sensitive: true,
      redactedZh: 'redacted@example.com',
      redactedEn: 'redacted@example.com',
    },
    'id.timezone_iana': { value: android?.timezone ?? timezone },
    'id.utc_offset': { value: utcOffset },
    'id.local_clock': { value: localTimeStr, live: true },
    'id.languages_list': { value: languages.slice(0, 4).join(', ') },
    'id.dark_mode': { value: darkMode ? 'Dark' : 'Light' },
    'id.browser_engine': { value: `${browserName} ${browserVersion}` },
    'id.installed_fonts': {
      value: detectedFonts.length > 0 ? `${detectedFonts.length} matched (${detectedFonts.slice(0, 4).join(', ')})` : '0 matched',
    },
    'id.default_shell': { value: mac?.shell ?? null },
    'id.dev_runtimes': { value: devRuntimes.length > 0 ? devRuntimes.join(', ') : null },
    'id.home_projects_sample': {
      value: homeProjectsSample.length > 0 ? homeProjectsSample.join(', ') : null,
      sensitive: true,
      redactedZh: '[已隐藏本地项目目录]',
      redactedEn: '[REDACTED_WORKSPACES]',
    },
    'id.locale_region': { value: android?.locale ?? primaryLanguage },
    'id.accessibility_prefs': { value: reducedMotion ? 'prefers-reduced-motion' : 'standard' },
    'id.android_security_patch': { value: android?.securityPatch ?? null },

    // 3. Network, Proxy & Ports
    'net.online_status': { value: nav.onLine ? 'Online (0 B sent)' : 'Offline (100% Air-gapped)' },
    'net.connection_type': { value: android?.networkType ?? connectionType },
    'net.downlink_mbps': { value: downlinkMbps !== null ? `${downlinkMbps} Mbps` : null },
    'net.rtt_ms': { value: rttMs !== null ? `${rttMs} ms` : null },
    'net.system_proxy_enabled': {
      value:
        mac?.proxyEnabled !== undefined
          ? mac.proxyEnabled
            ? 'ENABLED'
            : 'Disabled'
          : android?.proxyHost
            ? 'ENABLED'
            : null,
    },
    'net.proxy_details': {
      value: mac?.proxyDetails ?? android?.proxyHost ?? null,
    },
    'net.vpn_tunnel_active': {
      value: android?.vpnActive !== undefined ? (android.vpnActive ? 'ACTIVE' : 'Inactive') : null,
    },
    'net.listening_ports': {
      value: listeningPorts.length > 0 ? listeningPorts.map((p) => `:${p}`).join(', ') : null,
    },
    'net.hosts_custom_count': {
      value: mac?.hostsCustomCount !== undefined ? `${mac.hostsCustomCount} custom lines` : null,
    },
    'net.wifi_ssid': {
      value: mac?.wifiSsid ?? null,
      sensitive: true,
      redactedZh: '[REDACTED_WIFI]',
      redactedEn: '[REDACTED_WIFI]',
    },
    'net.android_no_internet_proof': {
      value:
        android?.noInternetPermissionVerified !== undefined
          ? android.noInternetPermissionVerified
            ? 'VERIFIED: No INTERNET permission in AndroidManifest'
            : 'Unverified'
          : platform === 'web'
            ? '0 B sent (verify in DevTools Network tab)'
            : '0 B sent (local-only WKWebView)',
    },

    // 4. Installed Apps & Competitors
    'app.competitors_detected': {
      value: installedCompetitors.length > 0 ? installedCompetitors.join(', ') : null,
    },
    'app.cursor_ide': {
      value:
        platform !== 'web'
          ? installedCompetitors.some((c) => /cursor/i.test(c))
            ? 'DETECTED'
            : 'Not Found'
          : null,
    },
    'app.codex_cli': {
      value:
        platform !== 'web'
          ? installedCompetitors.some((c) => /codex/i.test(c))
            ? 'DETECTED'
            : 'Not Found'
          : null,
    },
    'app.chatgpt_desktop': {
      value:
        platform !== 'web'
          ? installedCompetitors.some((c) => /chatgpt|openai/i.test(c))
            ? 'DETECTED'
            : 'Not Found'
          : null,
    },
    'app.windsurf_ide': {
      value:
        platform !== 'web'
          ? installedCompetitors.some((c) => /windsurf/i.test(c))
            ? 'DETECTED'
            : 'Not Found'
          : null,
    },
    'app.ollama_local': {
      value:
        platform !== 'web'
          ? installedCompetitors.some((c) => /ollama|lm\s*studio/i.test(c)) || listeningPorts.includes(11434)
            ? 'DETECTED'
            : 'Not Found'
          : null,
    },
    'app.deepseek_client': {
      value:
        platform !== 'web'
          ? installedCompetitors.some((c) => /deepseek|kimi|doubao|qwen/i.test(c))
            ? 'DETECTED'
            : 'Not Found'
          : null,
    },
    'app.proxy_clients_installed': {
      value: installedProxies.length > 0 ? installedProxies.join(', ') : null,
    },
    'app.social_apps_installed': {
      value: installedSocialApps.length > 0 ? installedSocialApps.join(', ') : null,
    },
    'app.browsers_installed': {
      value: mac?.installedBrowsers?.length ? mac.installedBrowsers.join(', ') : null,
    },
    'app.claude_official_app': {
      value: mac?.claudeInstalled !== undefined ? (mac.claudeInstalled ? 'Installed' : 'Not Installed') : null,
    },
    'app.total_apps_count': {
      value:
        mac?.totalAppsCount !== undefined
          ? `${mac.totalAppsCount} apps`
          : android?.totalUserAppsCount !== undefined
            ? `${android.totalUserAppsCount} user apps`
            : null,
    },

    // 5. Security & Integrity
    'sec.sip_status': { value: mac?.sipEnabled !== undefined ? (mac.sipEnabled ? 'Enabled' : 'DISABLED') : null },
    'sec.filevault_disk_enc': {
      value: mac?.fileVaultEnabled !== undefined ? (mac.fileVaultEnabled ? 'Enabled' : 'Disabled') : null,
    },
    'sec.firewall_state': {
      value: mac?.firewallEnabled !== undefined ? (mac.firewallEnabled ? 'Enabled' : 'Disabled') : null,
    },
    'sec.root_jailbreak': {
      value: android?.rootedSuspected !== undefined ? (android.rootedSuspected ? 'Suspected' : 'Clean') : null,
    },
    'sec.adb_dev_options': {
      value:
        android?.adbEnabled !== undefined
          ? `ADB: ${android.adbEnabled ? 'ON' : 'OFF'}`
          : null,
    },
    'sec.ssh_keys_count': {
      value: mac?.sshKeysCount !== undefined ? `${mac.sshKeysCount} keys` : null,
    },
    'sec.webdriver_automation': {
      value: navigator.webdriver ? 'TRUE (Automated)' : 'false (Human)',
    },
    'sec.do_not_track': {
      value: navigator.doNotTrack === '1' ? '1 (Politely Ignored)' : 'Unset',
    },
    'sec.sandboxing_boundary': {
      value:
        platform === 'web'
          ? 'Browser Sandbox (Restricted)'
          : platform === 'macos'
            ? 'macOS Native Bridge (Unlocked)'
            : 'Android Native Bridge (Offline)',
    },
    'sec.enterprise_seat_flag': {
      value: flags.enterpriseMode ? 'ENTERPRISE_VIP (Active)' : 'NONE (Peasant Tier)',
    },
    'sec.ten_percent_cohort': {
      value: flags.enterpriseMode ? 'Exempted (VIP)' : 'ENROLLED (Lucky 10%)',
    },

    // 6. Behavioral & Input Telemetry (live)
    'beh.typing_duration_sec': { value: `${behavior.lastTypingDurationSec.toFixed(1)}s`, live: true },
    'beh.typing_wpm': { value: `${behavior.lastWpm} WPM`, live: true },
    'beh.backspace_count': { value: `${behavior.lastBackspaceCount} edits`, live: true },
    'beh.total_backspaces': { value: `${behavior.totalBackspaceCount} total`, live: true },
    'beh.tab_switch_count': { value: `${behavior.tabSwitchCount} switches`, live: true },
    'beh.click_count': { value: `${behavior.totalClickCount} clicks`, live: true },
    'beh.hesitation_score': { value: `${behavior.hesitationScore}/100`, live: true },
    'beh.message_count': { value: `Turn ${behavior.messageCount}`, live: true },
    'beh.last_prompt_length': { value: `${behavior.lastMessageLength} chars`, live: true },
    'beh.session_dwell_sec': { value: `${dwellSec}s`, live: true },
    'beh.midnight_coder_flag': { value: localHour >= 23 || localHour < 6 ? 'ACTIVE' : 'Daytime', live: true },
    'beh.slash_command_usage': { value: `${flags.slashCommandCount} cmds`, live: true },
    'beh.streamer_redaction_toggle': { value: flags.streamerMode ? 'ON (Redacting PII)' : 'OFF', live: true },
    'beh.meme_export_count': { value: `${flags.memeExportCount} exports`, live: true },
    'beh.language_switch_count': { value: `${flags.langSwitchCount} switches`, live: true },
    'beh.competitor_mention_hits': { value: `${flags.competitorMentionHits} hits`, live: true },
    'beh.privacy_complaint_hits': { value: `${flags.privacyComplaintHits} hits`, live: true },
    'beh.overall_risk_score': { value: `${riskScore}%`, live: true },
  };

  // Merge optional extraFields from native payload
  const extra = payload?.extraFields;
  if (extra) {
    for (const [k, v] of Object.entries(extra)) {
      if (v !== undefined && v !== null) {
        valueMap[k] = {
          value: Array.isArray(v) ? v.join(', ') : String(v),
        };
      }
    }
  }

  let collectedCount = 0;
  let blockedCount = 0;

  const fields: FieldEntry[] = CATALOG_136.map((def) => {
    const mapped = valueMap[def.key];
    if (mapped && mapped.value !== null && mapped.value !== '') {
      collectedCount += 1;
      return {
        ...def,
        status: mapped.live ? 'behavioral_live' : 'collected',
        value: mapped.value,
        sensitive: mapped.sensitive,
        redactedValueZh: mapped.redactedZh,
        redactedValueEn: mapped.redactedEn,
      };
    }
    blockedCount += 1;
    return {
      ...def,
      status: 'blocked_by_sandbox',
      value: null,
    };
  });

  return {
    platform,
    nativeConnected: platform !== 'web' && payload !== null,
    osName: finalOsName,
    osArch: android?.cpuAbi ?? osArch,
    browserName,
    browserVersion,
    cpuCores: finalCpuCores,
    deviceMemoryGB: finalRamGB,
    gpuRenderer: webgl.renderer,
    gpuVendor: webgl.vendor,
    screenResolution: `${window.screen.width}×${window.screen.height}`,
    viewportSize: `${window.innerWidth}×${window.innerHeight}`,
    dpr: window.devicePixelRatio || 1,
    colorDepth: window.screen.colorDepth || 24,
    p3Gamut,
    darkMode,
    maxTouchPoints: nav.maxTouchPoints ?? 0,
    timezone: android?.timezone ?? timezone,
    utcOffset,
    utcOffsetHours,
    localTimeStr,
    localHour,
    languages,
    primaryLanguage,
    batteryLevel: finalBatteryLevel,
    batteryCharging: finalBatteryCharging,
    batteryTempC: finalBatteryTempC,
    connectionType: android?.networkType ?? connectionType,
    downlinkMbps,
    rttMs,
    online: nav.onLine,
    canvasFingerprint,
    audioSampleRate,
    detectedFonts,
    computerName: mac?.computerName ?? null,
    username: mac?.username ?? null,
    gitUserName: mac?.gitUserName ?? null,
    chipModel: mac?.chipModel ?? null,
    ramTotalGB: finalRamGB,
    diskFreeGB: finalDiskFreeGB,
    uptime: mac?.uptime ?? null,
    displays,
    shell: mac?.shell ?? null,
    devRuntimes,
    homeProjectsSample,
    deviceBrand: android?.deviceBrand ?? null,
    deviceModel: android?.deviceModel ?? null,
    manufacturer: android?.manufacturer ?? null,
    androidVersion: android?.androidVersion ?? null,
    securityPatch: android?.securityPatch ?? null,
    cpuAbi: android?.cpuAbi ?? null,
    proxyEnabled: mac?.proxyEnabled ?? (android?.proxyHost ? true : null),
    proxyDetails: mac?.proxyDetails ?? android?.proxyHost ?? null,
    vpnActive: android?.vpnActive ?? null,
    listeningPorts,
    hostsCustomCount: mac?.hostsCustomCount ?? null,
    wifiSsid: mac?.wifiSsid ?? null,
    noInternetPermissionVerified: android?.noInternetPermissionVerified ?? null,
    installedCompetitors,
    installedProxies,
    installedSocialApps,
    totalUserAppsCount: mac?.totalAppsCount ?? android?.totalUserAppsCount ?? null,
    behavior,
    fields,
    collectedCount,
    blockedCount,
    totalCatalogCount: CATALOG_136.length,
    riskScore,
    riskReasonsZh,
    riskReasonsEn,
    bytesSent: 0,
  };
}
