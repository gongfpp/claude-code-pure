import React from 'react';
import type { Lang, TelemetrySnapshot } from '../telemetry/types';

interface StatusFooterProps {
  snapshot: TelemetrySnapshot;
  stage: number;
  lang: Lang;
  streamerMode: boolean;
  onToggleLang: () => void;
  onToggleStreamer: () => void;
  onOpenDoctor: () => void;
  onExportMeme: () => void;
  onOpenDownload: () => void;
}

export const StatusFooter: React.FC<StatusFooterProps> = ({
  snapshot,
  stage,
  lang,
  streamerMode,
  onToggleLang,
  onToggleStreamer,
  onOpenDoctor,
  onExportMeme,
  onOpenDownload,
}) => {
  return (
    <footer className="cc-footer">
      <div className="cc-footer-left">
        <span className="cc-zero-proof">
          <span className="cc-green-dot">●</span> 0 B sent · 100% Local
        </span>
        <span className="cc-footer-sep">│</span>
        <span className="cc-footer-metric">
          Fields:{' '}
          <strong className="cc-val-orange">
            {snapshot.collectedCount}/{snapshot.totalCatalogCount}
          </strong>
        </span>
        <span className="cc-footer-sep">│</span>
        <span className="cc-footer-metric">
          Risk:{' '}
          <strong className={snapshot.riskScore >= 70 ? 'cc-val-red' : 'cc-val-orange'}>
            {snapshot.riskScore}%
          </strong>
        </span>
        <span className="cc-footer-sep">│</span>
        <span className="cc-footer-metric">
          Stage <strong className="cc-val-amber">{stage}/5</strong>
        </span>
      </div>

      <div className="cc-footer-right">
        <button type="button" className="cc-footer-btn" onClick={onToggleLang}>
          [{lang === 'zh' ? 'EN/中' : '中/EN'}]
        </button>
        <button
          type="button"
          className={`cc-footer-btn ${streamerMode ? 'is-active-green' : ''}`}
          onClick={onToggleStreamer}
        >
          [{lang === 'zh' ? `Streamer脱敏: ${streamerMode ? 'ON' : 'OFF'}` : `Streamer: ${streamerMode ? 'ON' : 'OFF'}`}]
        </button>
        <button type="button" className="cc-footer-btn cc-btn-orange" onClick={onOpenDoctor}>
          [{lang === 'zh' ? '/doctor 136档案' : '/doctor 136 Dossier'}]
        </button>
        <button type="button" className="cc-footer-btn" onClick={onExportMeme}>
          [{lang === 'zh' ? '/export 导出梗图' : '/export Meme PNG'}]
        </button>
        <button type="button" className="cc-footer-btn" onClick={onOpenDownload}>
          [/download Mac/Android]
        </button>
        <a
          className="cc-footer-btn cc-footer-link"
          href="https://github.com/gongfpp/claude-telemetry"
          target="_blank"
          rel="noopener noreferrer"
        >
          [GitHub MIT-NC]
        </a>
      </div>
    </footer>
  );
};
