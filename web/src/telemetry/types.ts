export type PlatformType = 'web' | 'macos' | 'android';

export type Lang = 'zh' | 'en';

export type FieldCategory =
  | 'hardware'
  | 'os_identity'
  | 'network_proxy'
  | 'apps_competitors'
  | 'security_integrity'
  | 'behavioral';

export type FieldStatus = 'collected' | 'blocked_by_sandbox' | 'behavioral_live';

export interface CatalogFieldDef {
  id: number; // 1..136
  key: string;
  category: FieldCategory;
  nameZh: string;
  nameEn: string;
  officialExcuseZh: string;
  officialExcuseEn: string;
  plainTruthZh: string;
  plainTruthEn: string;
}

export interface FieldEntry extends CatalogFieldDef {
  status: FieldStatus;
  value: string | null;
  sensitive?: boolean;
  redactedValueZh?: string;
  redactedValueEn?: string;
}

export interface BehaviorMetrics {
  lastTypingDurationSec: number;
  lastWpm: number;
  lastBackspaceCount: number;
  totalBackspaceCount: number;
  totalClickCount: number;
  tabSwitchCount: number;
  messageCount: number;
  sessionStartMs: number;
  lastMessageLength: number;
  hesitationScore: number; // 0..100
}

export interface MacNativePayload {
  platform?: 'macos';
  computerName?: string;
  username?: string;
  fullName?: string;
  gitUserName?: string;
  gitUserEmail?: string;
  chipModel?: string;
  cpuCores?: number;
  ramGB?: number;
  diskFreeGB?: number;
  diskTotalGB?: number;
  osVersion?: string;
  uptime?: string;
  batteryLevel?: number;
  batteryCharging?: boolean;
  displays?: string[];
  shell?: string;
  devRuntimes?: string[];
  homeProjectsSample?: string[];
  installedCompetitors?: string[];
  installedProxies?: string[];
  installedSocialApps?: string[];
  installedBrowsers?: string[];
  proxyEnabled?: boolean;
  proxyDetails?: string;
  listeningPorts?: number[];
  hostsCustomCount?: number;
  wifiSsid?: string;
  sipEnabled?: boolean;
  fileVaultEnabled?: boolean;
  firewallEnabled?: boolean;
  sshKeysCount?: number;
  claudeInstalled?: boolean;
  totalAppsCount?: number;
  extraFields?: Record<string, string | number | boolean | string[]>;
}

export interface AndroidNativePayload {
  platform?: 'android';
  deviceBrand?: string;
  deviceModel?: string;
  manufacturer?: string;
  androidVersion?: string;
  sdkInt?: number;
  securityPatch?: string;
  cpuAbi?: string;
  cpuCores?: number;
  ramTotalGB?: number;
  ramAvailGB?: number;
  storageFreeGB?: number;
  storageTotalGB?: number;
  batteryLevel?: number;
  batteryCharging?: boolean;
  batteryTempC?: number;
  vpnActive?: boolean;
  proxyHost?: string;
  networkType?: string;
  installedCompetitors?: string[];
  installedProxies?: string[];
  installedSocialApps?: string[];
  totalUserAppsCount?: number;
  noInternetPermissionVerified?: boolean;
  adbEnabled?: boolean;
  developerOptionsEnabled?: boolean;
  rootedSuspected?: boolean;
  screenRefreshRate?: number;
  locale?: string;
  timezone?: string;
  extraFields?: Record<string, string | number | boolean | string[]>;
}

export type NativePayload = MacNativePayload | AndroidNativePayload;

export interface TelemetrySnapshot {
  platform: PlatformType;
  nativeConnected: boolean;
  // Hardware & Display
  osName: string;
  osArch: string;
  browserName: string;
  browserVersion: string;
  cpuCores: number;
  deviceMemoryGB: number | null;
  gpuRenderer: string;
  gpuVendor: string;
  screenResolution: string;
  viewportSize: string;
  dpr: number;
  colorDepth: number;
  p3Gamut: boolean;
  darkMode: boolean;
  maxTouchPoints: number;
  // Time & Locale
  timezone: string;
  utcOffset: string;
  utcOffsetHours: number;
  localTimeStr: string;
  localHour: number;
  languages: string[];
  primaryLanguage: string;
  // Power & Network
  batteryLevel: number | null; // 0..100
  batteryCharging: boolean | null;
  batteryTempC: number | null;
  connectionType: string;
  downlinkMbps: number | null;
  rttMs: number | null;
  online: boolean;
  // Fingerprints & Fonts
  canvasFingerprint: string;
  audioSampleRate: number | null;
  detectedFonts: string[];
  // Native-enriched identity & system
  computerName: string | null;
  username: string | null;
  gitUserName: string | null;
  chipModel: string | null;
  ramTotalGB: number | null;
  diskFreeGB: number | null;
  uptime: string | null;
  displays: string[];
  shell: string | null;
  devRuntimes: string[];
  homeProjectsSample: string[];
  deviceBrand: string | null;
  deviceModel: string | null;
  manufacturer: string | null;
  androidVersion: string | null;
  securityPatch: string | null;
  cpuAbi: string | null;
  // Native-enriched network & security
  proxyEnabled: boolean | null;
  proxyDetails: string | null;
  vpnActive: boolean | null;
  listeningPorts: number[];
  hostsCustomCount: number | null;
  wifiSsid: string | null;
  noInternetPermissionVerified: boolean | null;
  // Native-enriched apps
  installedCompetitors: string[];
  installedProxies: string[];
  installedSocialApps: string[];
  totalUserAppsCount: number | null;
  // Behavior
  behavior: BehaviorMetrics;
  // Computed scores & full 136 catalog
  fields: FieldEntry[];
  collectedCount: number;
  blockedCount: number;
  totalCatalogCount: number; // always 136
  riskScore: number; // 0..99
  riskReasonsZh: string[];
  riskReasonsEn: string[];
  bytesSent: number; // ALWAYS 0
}

export interface CategoryMeta {
  id: FieldCategory;
  nameZh: string;
  nameEn: string;
  shortZh: string;
  shortEn: string;
}

export const CATEGORY_META: CategoryMeta[] = [
  {
    id: 'hardware',
    nameZh: '硬件与设备指纹',
    nameEn: 'Hardware & Device',
    shortZh: '硬件 (24)',
    shortEn: 'Hardware (24)',
  },
  {
    id: 'os_identity',
    nameZh: '系统与用户身份',
    nameEn: 'OS & User Identity',
    shortZh: '身份 (22)',
    shortEn: 'Identity (22)',
  },
  {
    id: 'network_proxy',
    nameZh: '网络、代理与端口',
    nameEn: 'Network, Proxy & Ports',
    shortZh: '网络 (24)',
    shortEn: 'Network (24)',
  },
  {
    id: 'apps_competitors',
    nameZh: '软件与竞品雷达',
    nameEn: 'Installed Apps & Competitors',
    shortZh: '竞品 (22)',
    shortEn: 'Apps (22)',
  },
  {
    id: 'security_integrity',
    nameZh: '安全、证书与防护',
    nameEn: 'Security & Integrity',
    shortZh: '安全 (22)',
    shortEn: 'Security (22)',
  },
  {
    id: 'behavioral',
    nameZh: '键鼠与行为微表情',
    nameEn: 'Behavioral & Input Telemetry',
    shortZh: '行为 (22)',
    shortEn: 'Behavior (22)',
  },
];
