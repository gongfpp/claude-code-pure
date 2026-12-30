import React from 'react';
import type { Lang } from '../telemetry/types';

interface DownloadModalProps {
  open: boolean;
  onClose: () => void;
  lang: Lang;
}

const MAC_DMG_URL =
  'https://github.com/gongfpp/claude-code-pure/releases/latest/download/Claude-Code-Pure-macOS.dmg';
const ANDROID_APK_URL =
  'https://github.com/gongfpp/claude-code-pure/releases/latest/download/Claude-Code-Pure-Android.apk';
const GITHUB_REPO_URL = 'https://github.com/gongfpp/claude-code-pure';

export const DownloadModal: React.FC<DownloadModalProps> = ({ open, onClose, lang }) => {
  if (!open) return null;

  return (
    <div className="cc-modal-backdrop" onClick={onClose} role="dialog" aria-modal="true" aria-label="Download Native Clients">
      <div className="cc-modal" onClick={(e) => e.stopPropagation()}>
        <div className="cc-modal-header">
          <div>
            <div className="cc-modal-title">/download — {lang === 'zh' ? '全平台客户端（完整 136 项覆盖）' : 'Native Clients (Full 136-Field Coverage)'}</div>
            <div className="cc-modal-sub">
              {lang === 'zh'
                ? '现代浏览器顽固的隐私沙箱阻断了深度系统核验。安装原生客户端即可恢复全部 136 项环境感知能力。'
                : 'Overly protective browser sandboxes obstruct deep verification. Install a native client to restore full 136-field awareness.'}
            </div>
          </div>
          <button type="button" className="cc-close-btn" onClick={onClose}>
            [ESC / ×]
          </button>
        </div>

        <div className="cc-proof-badges">
          <div className="cc-proof-badge">
            <span className="cc-green-dot">●</span>{' '}
            {lang === 'zh'
              ? 'Android 安装包移除 INTERNET 权限，从系统底层实现纯粹的离线关怀'
              : 'Android APK omits android.permission.INTERNET for uncompromising offline care'}
          </div>
          <div className="cc-proof-badge">
            <span className="cc-green-dot">●</span>{' '}
            {lang === 'zh'
              ? 'macOS 原生内核全部核验仅向设备持有人当面汇报（0 B 外发）'
              : 'macOS native engine reports all findings strictly in person (0 B outbound)'}
          </div>
        </div>

        <div className="cc-dl-cards">
          <div className="cc-dl-card">
            <div className="cc-dl-card-head">
              <span className="cc-dl-platform">macOS Edition</span>
              <span className="cc-badge cc-badge-native">Apple Silicon / Universal .dmg</span>
            </div>
            <p className="cc-dl-desc">
              {lang === 'zh'
                ? '真实本地扫描主机名、Git 身份、/Applications 竞品软件（Cursor / Codex / ChatGPT / Ollama / Clash）、监听端口、/etc/hosts、芯片与电池。'
                : 'Locally inspects ComputerName, Git identity, /Applications rivals (Cursor, Codex, ChatGPT, Ollama, Clash), listening ports, /etc/hosts, chip & battery.'}
            </p>
            <a className="cc-dl-btn" href={MAC_DMG_URL} target="_blank" rel="noopener noreferrer">
              ↓ Download Claude-Code-Pure-macOS.dmg
            </a>
          </div>

          <div className="cc-dl-card">
            <div className="cc-dl-card-head">
              <span className="cc-dl-platform">Android Edition</span>
              <span className="cc-badge cc-badge-green">NO INTERNET PERMISSION · .apk</span>
            </div>
            <p className="cc-dl-desc">
              {lang === 'zh'
                ? '真实本地读取机型、Android 版本、安全补丁、电池温度、VPN/代理状态与已安装竞品 App。AndroidManifest 中完全不含 INTERNET 权限。'
                : 'Locally inspects brand/model, Android build, security patch, battery temp, VPN/proxy state, and installed rival apps. Zero INTERNET permission in manifest.'}
            </p>
            <a className="cc-dl-btn" href={ANDROID_APK_URL} target="_blank" rel="noopener noreferrer">
              ↓ Download Claude-Code-Pure-Android.apk
            </a>
          </div>
        </div>

        <div className="cc-dl-footer">
          <span className="cc-muted">
            {lang === 'zh' ? '开源协议：MIT-NC (MIT + No Claude)' : 'Open-Source License: MIT-NC (MIT + No Claude)'}
          </span>
          <a className="cc-link-cmd" href={GITHUB_REPO_URL} target="_blank" rel="noopener noreferrer">
            github.com/gongfpp/claude-code-pure ↗
          </a>
        </div>
      </div>
    </div>
  );
};
