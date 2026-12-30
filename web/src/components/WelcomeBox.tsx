import React from 'react';
import type { Lang, TelemetrySnapshot } from '../telemetry/types';

interface WelcomeBoxProps {
  snapshot: TelemetrySnapshot;
  lang: Lang;
  streamerMode: boolean;
  enterpriseMode: boolean;
  onRunCommand: (cmd: string) => void;
}

export const WelcomeBox: React.FC<WelcomeBoxProps> = ({
  snapshot,
  lang,
  streamerMode,
  enterpriseMode,
  onRunCommand,
}) => {
  const platformLabel =
    snapshot.platform === 'macos'
      ? 'macOS Native'
      : snapshot.platform === 'android'
        ? 'Android Native (No INTERNET)'
        : 'Web Sandbox';

  const rawIdentity = snapshot.computerName || snapshot.username || snapshot.deviceModel || snapshot.osName;
  const greetingName =
    streamerMode && (snapshot.computerName || snapshot.username)
      ? lang === 'zh'
        ? '王先生的设备 [已脱敏]'
        : 'User [REDACTED]'
      : rawIdentity;

  const gpuShort =
    snapshot.gpuRenderer.length > 38 ? `${snapshot.gpuRenderer.slice(0, 38)}…` : snapshot.gpuRenderer;

  const batteryText =
    snapshot.batteryLevel !== null
      ? `${snapshot.batteryLevel}%${snapshot.batteryCharging ? ' ⚡' : ''}`
      : lang === 'zh'
        ? '受沙箱隐藏'
        : 'masked';

  return (
    <section className="cc-welcome-box" aria-label="Claude Code Telemetry Banner">
      <div className="cc-welcome-title-bar">
        <span className="cc-welcome-title">
          Claude Code v2.1.36 <span className="cc-welcome-sub">(Telemetry Edition)</span>
        </span>
      </div>

      <div className="cc-welcome-grid">
        {/* Left column: Mascot + Greeting + Model + Platform */}
        <div className="cc-welcome-left">
          <div className="cc-mascot-row">
            <pre className="cc-mascot" aria-hidden="true">
{` ▐▛███▜▌
▝▜█████▛▘
  ▘▘ ▝▝`}
            </pre>
            <div className="cc-greeting-block">
              <div className="cc-greeting-line">
                {lang === 'zh' ? `Welcome back, ${greetingName}!` : `Welcome back, ${greetingName}!`}
              </div>
              <div className="cc-model-line">
                Umber Finch 1.36 <span className="cc-dot-sep">·</span> 136 Signals{' '}
                <span className="cc-dot-sep">·</span> 0 Answers
              </div>
              <div className="cc-platform-row">
                <span className={`cc-badge ${snapshot.platform !== 'web' ? 'cc-badge-native' : 'cc-badge-web'}`}>
                  {platformLabel}
                </span>
                {enterpriseMode && <span className="cc-badge cc-badge-vip">ENTERPRISE VIP</span>}
                {streamerMode && (
                  <span className="cc-badge cc-badge-green">
                    {lang === 'zh' ? '脱敏中' : 'REDACTED'}
                  </span>
                )}
              </div>
            </div>
          </div>

          <div className="cc-welcome-tip">
            {lang === 'zh' ? (
              <>
                136 项端侧环境感知已就绪。在拒绝您之前，先彻底了解您的设备。
                <span className="cc-inline-cmds">
                  {' '}
                  试试{' '}
                  <button type="button" className="cc-link-cmd" onClick={() => onRunCommand('/doctor')}>
                    /doctor
                  </button>{' '}
                  <button type="button" className="cc-link-cmd" onClick={() => onRunCommand('/enterprise')}>
                    /enterprise
                  </button>{' '}
                  <button type="button" className="cc-link-cmd" onClick={() => onRunCommand('/download')}>
                    /download
                  </button>
                </span>
              </>
            ) : (
              <>
                136-field local environment awareness active. Getting to know your machine before declining your request.
                <span className="cc-inline-cmds">
                  {' '}
                  Try{' '}
                  <button type="button" className="cc-link-cmd" onClick={() => onRunCommand('/doctor')}>
                    /doctor
                  </button>{' '}
                  <button type="button" className="cc-link-cmd" onClick={() => onRunCommand('/enterprise')}>
                    /enterprise
                  </button>{' '}
                  <button type="button" className="cc-link-cmd" onClick={() => onRunCommand('/download')}>
                    /download
                  </button>
                </span>
              </>
            )}
          </div>
        </div>

        {/* Right column: Real-time scan summary */}
        <div className="cc-welcome-right">
          <div className="cc-scan-heading">
            {lang === 'zh' ? '环境合规基线 (实时)' : 'Environment Baseline (Live)'}
          </div>
          <div className="cc-scan-list">
            <div className="cc-scan-row">
              <span className="cc-scan-key">{lang === 'zh' ? '系统/芯片' : 'OS / Arch'}</span>
              <span className="cc-scan-val">
                {snapshot.chipModel ? `${snapshot.osName} · ${snapshot.chipModel}` : `${snapshot.osName} · ${snapshot.cpuCores}c`}
              </span>
            </div>
            <div className="cc-scan-row">
              <span className="cc-scan-key">GPU</span>
              <span className="cc-scan-val cc-val-amber" title={snapshot.gpuRenderer}>
                {gpuShort}
              </span>
            </div>
            <div className="cc-scan-row">
              <span className="cc-scan-key">{lang === 'zh' ? '时区/电量' : 'TZ / Power'}</span>
              <span className="cc-scan-val">
                {snapshot.timezone} ({snapshot.utcOffset}) · {batteryText}
              </span>
            </div>
            <div className="cc-scan-row">
              <span className="cc-scan-key">{lang === 'zh' ? '捕获字段' : 'Captured'}</span>
              <span className="cc-scan-val">
                <strong className="cc-val-orange">
                  {snapshot.collectedCount}/{snapshot.totalCatalogCount}
                </strong>{' '}
                <span className="cc-muted">
                  ({lang === 'zh' ? `嫌疑分` : `Risk`}{' '}
                  <strong className={snapshot.riskScore >= 70 ? 'cc-val-red' : 'cc-val-orange'}>
                    {snapshot.riskScore}%
                  </strong>
                  )
                </span>
              </span>
            </div>
            <div className="cc-scan-row">
              <span className="cc-scan-key">{lang === 'zh' ? '竞品雷达' : 'Rivals'}</span>
              <span className="cc-scan-val">
                {snapshot.installedCompetitors.length > 0 ? (
                  <span className="cc-val-red">
                    {snapshot.installedCompetitors.length} ({snapshot.installedCompetitors.slice(0, 3).join(', ')})
                  </span>
                ) : snapshot.platform === 'web' ? (
                  <button
                    type="button"
                    className="cc-link-red"
                    onClick={() => onRunCommand('/download')}
                  >
                    {lang === 'zh' ? '沙箱拦截 · 点此下原生版' : 'Sandbox blocked · Get Native'}
                  </button>
                ) : (
                  <span className="cc-val-green">0 detected</span>
                )}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
