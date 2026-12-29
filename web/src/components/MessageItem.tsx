import React from 'react';
import type { RenderedSegment, ToolCallStep } from '../templates/types';
import { ToolCallPipeline } from './ToolCallPipeline';

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant' | 'system';
  text?: string;
  segments?: RenderedSegment[];
  revealedChars?: number;
  isThinking?: boolean;
  thinkingElapsedMs?: number;
  statusVerb?: string;
  toolCalls?: ToolCallStep[];
  collectedAtTurn?: number;
  footerHint?: string;
  systemLines?: string[];
  compactProgress?: {
    label: string;
  };
}

interface MessageItemProps {
  message: ChatMessage;
  onDownloadClick: () => void;
}

function renderSlicedSegments(segments: RenderedSegment[], maxChars?: number): React.ReactNode {
  if (maxChars === undefined) {
    return segments.map((seg, i) => (
      <span key={i} className={`cc-seg cc-seg-${seg.tone}`}>
        {seg.text}
      </span>
    ));
  }

  let remaining = maxChars;
  const out: React.ReactNode[] = [];
  for (let i = 0; i < segments.length; i++) {
    if (remaining <= 0) break;
    const seg = segments[i];
    const slice = seg.text.slice(0, remaining);
    remaining -= slice.length;
    out.push(
      <span key={i} className={`cc-seg cc-seg-${seg.tone}`}>
        {slice}
      </span>,
    );
  }
  return out;
}

export const MessageItem: React.FC<MessageItemProps> = ({ message, onDownloadClick }) => {
  if (message.role === 'user') {
    return (
      <div className="cc-msg-user">
        <span className="cc-prompt-chevron">❯</span>
        <span className="cc-user-text">{message.text}</span>
      </div>
    );
  }

  if (message.role === 'system') {
    return (
      <div className="cc-msg-system">
        {message.compactProgress && (
          <div className="cc-compact-bar-wrap">
            <div className="cc-compact-bar-track">
              <div className="cc-compact-bar-fill" style={{ width: '100%' }} />
            </div>
            <div className="cc-compact-bar-label">{message.compactProgress.label}</div>
          </div>
        )}
        {message.systemLines?.map((line, idx) => (
          <div key={idx} className="cc-sys-line">
            {line}
          </div>
        ))}
      </div>
    );
  }

  // Assistant turn
  const totalLen = message.segments ? message.segments.reduce((acc, s) => acc + s.text.length, 0) : 0;
  const isStreaming =
    !message.isThinking && message.revealedChars !== undefined && message.revealedChars < totalLen;

  return (
    <div className="cc-msg-assistant">
      {message.toolCalls && message.statusVerb && (
        <ToolCallPipeline
          statusVerb={message.statusVerb}
          toolCalls={message.toolCalls}
          collectedCount={message.collectedAtTurn ?? 0}
          isThinking={Boolean(message.isThinking)}
          elapsedMs={message.thinkingElapsedMs ?? 0}
          onDownloadClick={onDownloadClick}
        />
      )}

      {!message.isThinking && message.segments && (
        <div className="cc-assistant-body">
          <span className="cc-assistant-bullet">●</span>
          <div className="cc-assistant-text">
            {renderSlicedSegments(message.segments, message.revealedChars)}
            {isStreaming && <span className="cc-caret">▊</span>}
            {!isStreaming && message.footerHint && (
              <div className="cc-reply-hint">{message.footerHint}</div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
