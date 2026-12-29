import React, { useMemo, useRef, useState } from 'react';
import type { Lang } from '../telemetry/types';
import { SLASH_COMMANDS } from '../templates/engine';

interface TerminalInputProps {
  value: string;
  onChange: (next: string) => void;
  onSubmit: (text: string) => void;
  onKeyDownMetric: (key: string) => void;
  disabled: boolean;
  lang: Lang;
  history: string[];
  onQuickCommand: (cmd: string) => void;
}

export const TerminalInput: React.FC<TerminalInputProps> = ({
  value,
  onChange,
  onSubmit,
  onKeyDownMetric,
  disabled,
  lang,
  history,
  onQuickCommand,
}) => {
  const inputRef = useRef<HTMLInputElement>(null);
  const [historyIdx, setHistoryIdx] = useState<number>(-1);
  const [selectedSlashIdx, setSelectedSlashIdx] = useState<number>(0);

  const slashMatches = useMemo(() => {
    const trimmed = value.trimStart();
    if (!trimmed.startsWith('/')) return [];
    const q = trimmed.toLowerCase();
    return SLASH_COMMANDS.filter(
      (c) =>
        c.command.startsWith(q) ||
        (c.aliases && c.aliases.some((a) => a.startsWith(q))),
    );
  }, [value]);

  const showSlashPopup = slashMatches.length > 0 && !disabled;

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    onKeyDownMetric(e.key);

    if (showSlashPopup) {
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        setSelectedSlashIdx((prev) => (prev + 1) % slashMatches.length);
        return;
      }
      if (e.key === 'ArrowUp') {
        e.preventDefault();
        setSelectedSlashIdx((prev) => (prev - 1 + slashMatches.length) % slashMatches.length);
        return;
      }
      if (e.key === 'Tab') {
        e.preventDefault();
        const picked = slashMatches[selectedSlashIdx] || slashMatches[0];
        if (picked) onChange(picked.command);
        return;
      }
      if (e.key === 'Enter' && value.trim().length > 0 && value.trim().startsWith('/')) {
        const exact = slashMatches.find(
          (c) =>
            c.command === value.trim().toLowerCase() ||
            c.aliases?.includes(value.trim().toLowerCase()),
        );
        const picked = exact || slashMatches[selectedSlashIdx] || slashMatches[0];
        e.preventDefault();
        if (picked) {
          setHistoryIdx(-1);
          onSubmit(picked.command);
        }
        return;
      }
    }

    if (e.key === 'Enter') {
      e.preventDefault();
      if (!disabled && value.trim()) {
        setHistoryIdx(-1);
        onSubmit(value.trim());
      }
      return;
    }

    if (e.key === 'ArrowUp' && !showSlashPopup) {
      if (history.length === 0) return;
      e.preventDefault();
      const nextIdx = historyIdx === -1 ? history.length - 1 : Math.max(0, historyIdx - 1);
      setHistoryIdx(nextIdx);
      onChange(history[nextIdx]);
      return;
    }

    if (e.key === 'ArrowDown' && !showSlashPopup) {
      if (historyIdx === -1) return;
      e.preventDefault();
      if (historyIdx >= history.length - 1) {
        setHistoryIdx(-1);
        onChange('');
      } else {
        const nextIdx = historyIdx + 1;
        setHistoryIdx(nextIdx);
        onChange(history[nextIdx]);
      }
    }
  };

  return (
    <div className="cc-input-area">
      {/* Mobile quick terminal shortcut bar */}
      <div className="cc-mobile-bar" role="toolbar" aria-label="Quick CLI Commands">
        {['/doctor', '/privacy', '/download', '/lang', '/export'].map((cmd) => (
          <button
            key={cmd}
            type="button"
            className="cc-mobile-chip"
            onClick={() => onQuickCommand(cmd)}
          >
            {cmd}
          </button>
        ))}
      </div>

      {/* Slash command autocomplete popup */}
      {showSlashPopup && (
        <div className="cc-slash-popup" role="listbox" aria-label="Slash Commands">
          {slashMatches.map((item, idx) => (
            <button
              key={item.command}
              type="button"
              role="option"
              aria-selected={idx === selectedSlashIdx}
              className={`cc-slash-option ${idx === selectedSlashIdx ? 'is-selected' : ''}`}
              onMouseDown={(ev) => {
                ev.preventDefault();
                onSubmit(item.command);
              }}
            >
              <span className="cc-slash-cmd">{item.command}</span>
              <span className="cc-slash-desc">{lang === 'zh' ? item.descZh : item.descEn}</span>
            </button>
          ))}
        </div>
      )}

      <div className="cc-input-divider" />
      <div className="cc-input-row" onClick={() => inputRef.current?.focus()}>
        <span className="cc-input-chevron">❯</span>
        <input
          ref={inputRef}
          type="text"
          className="cc-input-field"
          value={value}
          disabled={disabled}
          onChange={(e) => {
            setSelectedSlashIdx(0);
            onChange(e.target.value);
          }}
          onKeyDown={handleKeyDown}
          placeholder={
            disabled
              ? lang === 'zh'
                ? 'Umber Finch 正在扫描您的设备指纹…'
                : 'Umber Finch is auditing your machine…'
              : lang === 'zh'
                ? '输入任意问题（反正不会答）或输入 / 查看命令…'
                : 'Ask anything (will not be answered) or type / for commands…'
          }
          autoComplete="off"
          autoCorrect="off"
          autoCapitalize="off"
          spellCheck={false}
          enterKeyHint="send"
        />
        <button
          type="button"
          className="cc-send-btn"
          disabled={disabled || !value.trim()}
          onClick={() => {
            if (!disabled && value.trim()) {
              setHistoryIdx(-1);
              onSubmit(value.trim());
            }
          }}
        >
          ↵
        </button>
      </div>
      <div className="cc-input-divider" />
    </div>
  );
};
