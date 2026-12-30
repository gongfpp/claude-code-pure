import React, { useMemo, useState } from 'react';
import { CATEGORY_META } from '../telemetry/types';
import type { FieldCategory, Lang, TelemetrySnapshot } from '../telemetry/types';
import { getDisplayFieldValue } from '../templates/engine';

interface DossierModalProps {
  open: boolean;
  onClose: () => void;
  snapshot: TelemetrySnapshot;
  lang: Lang;
  streamerMode: boolean;
  onToggleStreamer: () => void;
  onOpenDownload: () => void;
}

export const DossierModal: React.FC<DossierModalProps> = ({
  open,
  onClose,
  snapshot,
  lang,
  streamerMode,
  onToggleStreamer,
  onOpenDownload,
}) => {
  const [category, setCategory] = useState<'all' | FieldCategory>('all');
  const [statusFilter, setStatusFilter] = useState<'all' | 'collected' | 'blocked'>('all');
  const [search, setSearch] = useState('');

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return snapshot.fields.filter((f) => {
      if (category !== 'all' && f.category !== category) return false;
      if (statusFilter === 'collected' && f.status === 'blocked_by_sandbox') return false;
      if (statusFilter === 'blocked' && f.status !== 'blocked_by_sandbox') return false;
      if (!q) return true;
      return (
        String(f.id).includes(q) ||
        f.key.toLowerCase().includes(q) ||
        f.nameZh.toLowerCase().includes(q) ||
        f.nameEn.toLowerCase().includes(q) ||
        f.plainTruthZh.toLowerCase().includes(q) ||
        f.plainTruthEn.toLowerCase().includes(q) ||
        (f.value && f.value.toLowerCase().includes(q))
      );
    });
  }, [snapshot.fields, category, statusFilter, search]);

  if (!open) return null;

  return (
    <div className="cc-modal-backdrop" onClick={onClose} role="dialog" aria-modal="true" aria-label="Claude Code Pure 136 Dossier">
      <div className="cc-modal cc-modal-wide" onClick={(e) => e.stopPropagation()}>
        <div className="cc-modal-header">
          <div>
            <div className="cc-modal-title">
              /doctor — Claude Code Pure 136-Field Dossier{' '}
              <span className="cc-val-orange">
                ({snapshot.collectedCount}/{snapshot.totalCatalogCount})
              </span>
            </div>
            <div className="cc-modal-sub">
              {lang === 'zh'
                ? `合规风险分 ${snapshot.riskScore}% · 沙箱拦截 ${snapshot.blockedCount} 项 · 0 B 外发`
                : `Compliance risk ${snapshot.riskScore}% · ${snapshot.blockedCount} sandbox-blocked · 0 B sent`}
            </div>
          </div>
          <div className="cc-modal-actions">
            <button
              type="button"
              className={`cc-small-btn ${streamerMode ? 'is-active-green' : ''}`}
              onClick={onToggleStreamer}
            >
              {lang === 'zh'
                ? `脱敏: ${streamerMode ? 'ON' : 'OFF'}`
                : `Redact: ${streamerMode ? 'ON' : 'OFF'}`}
            </button>
            <button type="button" className="cc-close-btn" onClick={onClose}>
              [ESC / ×]
            </button>
          </div>
        </div>

        <div className="cc-dossier-controls">
          <input
            type="text"
            className="cc-dossier-search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder={
              lang === 'zh'
                ? '搜索 136 项字段名、key、借口或实测值…'
                : 'Search 136 fields by name, key, excuse, or live value…'
            }
          />
          <div className="cc-status-pills">
            {(['all', 'collected', 'blocked'] as const).map((st) => (
              <button
                key={st}
                type="button"
                className={`cc-pill ${statusFilter === st ? 'is-active' : ''}`}
                onClick={() => setStatusFilter(st)}
              >
                {st === 'all'
                  ? lang === 'zh'
                    ? `全部 (${snapshot.totalCatalogCount})`
                    : `All (${snapshot.totalCatalogCount})`
                  : st === 'collected'
                    ? lang === 'zh'
                      ? `已捕获 (${snapshot.collectedCount})`
                      : `Captured (${snapshot.collectedCount})`
                    : lang === 'zh'
                      ? `沙箱拦截 (${snapshot.blockedCount})`
                      : `Blocked (${snapshot.blockedCount})`}
              </button>
            ))}
          </div>
        </div>

        <div className="cc-cat-tabs">
          <button
            type="button"
            className={`cc-cat-tab ${category === 'all' ? 'is-active' : ''}`}
            onClick={() => setCategory('all')}
          >
            {lang === 'zh' ? '全部 (136)' : 'All (136)'}
          </button>
          {CATEGORY_META.map((cat) => (
            <button
              key={cat.id}
              type="button"
              className={`cc-cat-tab ${category === cat.id ? 'is-active' : ''}`}
              onClick={() => setCategory(cat.id)}
            >
              {lang === 'zh' ? cat.shortZh : cat.shortEn}
            </button>
          ))}
        </div>

        {snapshot.platform === 'web' && (
          <div className="cc-dossier-banner">
            <span>
              {lang === 'zh'
                ? `现代浏览器顽固地拦截了 ${snapshot.blockedCount} 项深度系统、竞品与端口指标。`
                : `Your browser obstinately blocked ${snapshot.blockedCount} deep system, rival-app, and port signals.`}
            </span>
            <button
              type="button"
              className="cc-link-cmd"
              onClick={() => {
                onClose();
                onOpenDownload();
              }}
            >
              {lang === 'zh' ? '获取 macOS / Android 完整版 →' : 'Get macOS / Android Client →'}
            </button>
          </div>
        )}

        <div className="cc-dossier-list">
          {filtered.map((f) => {
            const isBlocked = f.status === 'blocked_by_sandbox';
            const displayVal = getDisplayFieldValue(
              f.value,
              f.sensitive,
              streamerMode,
              lang,
              f.redactedValueZh,
              f.redactedValueEn,
            );

            return (
              <div key={f.id} className={`cc-field-card ${isBlocked ? 'is-blocked' : 'is-collected'}`}>
                <div className="cc-field-top">
                  <div className="cc-field-title">
                    <span className="cc-field-id">#{String(f.id).padStart(3, '0')}</span>{' '}
                    <span className="cc-field-name">{lang === 'zh' ? f.nameZh : f.nameEn}</span>{' '}
                    <code className="cc-field-key">{f.key}</code>
                  </div>
                  <span className={`cc-field-status ${isBlocked ? 'st-blocked' : f.status === 'behavioral_live' ? 'st-live' : 'st-ok'}`}>
                    {isBlocked
                      ? lang === 'zh'
                        ? 'SANDBOX BLOCKED'
                        : 'SANDBOX BLOCKED'
                      : f.status === 'behavioral_live'
                        ? 'LIVE'
                        : 'CAPTURED'}
                  </span>
                </div>

                <div className="cc-field-value-row">
                  <span className="cc-field-label">{lang === 'zh' ? '实测值:' : 'Value:'}</span>{' '}
                  <span className={isBlocked ? 'cc-val-red' : 'cc-val-amber'}>{displayVal}</span>
                </div>

                <div className="cc-field-meta-grid">
                  <div className="cc-meta-line">
                    <span className="cc-meta-tag cc-tag-pr">
                      {lang === 'zh' ? '官方措辞' : 'Official Rationale'}
                    </span>{' '}
                    <span className="cc-muted">
                      {lang === 'zh' ? f.officialExcuseZh : f.officialExcuseEn}
                    </span>
                  </div>
                  <div className="cc-meta-line">
                    <span className="cc-meta-tag cc-tag-truth">
                      {lang === 'zh' ? '通俗释义' : 'Plain Meaning'}
                    </span>{' '}
                    <span className="cc-truth-text">
                      {lang === 'zh' ? f.plainTruthZh : f.plainTruthEn}
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
          {filtered.length === 0 && (
            <div className="cc-empty-state">
              {lang === 'zh' ? '没有匹配的字段。' : 'No matching fields.'}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
