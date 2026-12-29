import React from 'react';
import type { Lang } from '../telemetry/types';

interface DownloadModalProps {
  open: boolean;
  onClose: () => void;
  lang: Lang;
}

const MAC_DMG_URL =
  'https://github.com/gongfpp/claude-telemetry/releases/latest/download/Claude-Telemetry-macOS.dmg';
const ANDROID_APK_URL =
  'https://github.com/gongfpp/claude-telemetry/releases/latest/download/Claude-Telemetry-Android.apk';
const GITHUB_REPO_URL = 'https://github.com/gongfpp/claude-telemetry';

export const DownloadModal: React.FC<DownloadModalProps> = ({ open, onClose, lang }) => {
  if (!open) return null;

  return (
    <div className="cc-modal-backdrop" onClick={onClose} role="dialog" aria-modal="true" aria-label="Download Native Clients">
      <div className="cc-modal" onClick={(e) => e.stopPropagation()}>
        <div className="cc-modal-header">
          <div>
            <div className="cc-modal-title">/download — {lang === 'zh' ? '解锁完整 136 字段真机离线客户端' : 'Unlock All 136 Fields — Offline Native Clients'}</div>
            <div className="cc-modal-sub">
              {lang === 'zh'
                ? '浏览器沙箱挡住了 90+ 项真机扫描？下载 100% 离线原生版，零联网、零上传、开源可审计。'
                : 'Browser sandbox blocking 90+ system scans? Get our 100% offline native clients — zero network, open-source.'}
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
              ? 'Android 版连 INTERNET 权限都没有（系统级铁证离线）'
              : 'Android APK requests ZERO INTERNET permission (OS-enforced offline)'}
          </div>
          <div className="cc-proof-badge">
            <span className="cc-green-dot">●</span>{' '}
            {lang === 'zh'
              ? 'macOS 版纯本地 WKWebView + Swift 只读探针，0 字节外发请求'
              : 'macOS app runs 100% local WKWebView + read-only Swift probes, 0 B outbound'}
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
              ↓ Download Claude-Telemetry-macOS.dmg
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
              ↓ Download Claude-Telemetry-Android.apk
            </a>
          </div>
        </div>

        <div className="cc-dl-footer">
          <span className="cc-muted">
            {lang === 'zh' ? '开源协议：MIT-NC (MIT + No Claude)' : 'Open-Source License: MIT-NC (MIT + No Claude)'}
          </span>
          <a className="cc-link-cmd" href={GITHUB_REPO_URL} target="_blank" rel="noopener noreferrer">
            github.com/gongfpp/claude-telemetry ↗
          </a>
        </div>
      </div>
    </div>
  );
};
