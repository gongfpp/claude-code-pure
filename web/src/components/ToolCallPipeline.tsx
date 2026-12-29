import React, { useEffect, useState } from 'react';
import type { ToolCallStep } from '../templates/types';

const SPINNER_FRAMES = ['·', '✢', '✳', '✶', '✻', '✽'];

interface ToolCallPipelineProps {
  statusVerb: string;
  toolCalls: ToolCallStep[];
  collectedCount: number;
  isThinking: boolean;
  elapsedMs: number;
  onDownloadClick?: () => void;
}

export const ToolCallPipeline: React.FC<ToolCallPipelineProps> = ({
  statusVerb,
  toolCalls,
  collectedCount,
  isThinking,
  elapsedMs,
  onDownloadClick,
}) => {
  const [frameIdx, setFrameIdx] = useState(0);

  useEffect(() => {
    if (!isThinking) return;
    const timer = window.setInterval(() => {
      setFrameIdx((prev) => (prev + 1) % SPINNER_FRAMES.length);
    }, 110);
    return () => window.clearInterval(timer);
  }, [isThinking]);

  // Reveal tool calls progressively while thinking
  const visibleCount = isThinking
    ? Math.min(toolCalls.length, Math.max(1, Math.floor(elapsedMs / 420) + 1))
    : toolCalls.length;

  const secStr = (elapsedMs / 1000).toFixed(1);

  return (
    <div className="cc-pipeline">
      <div className="cc-thinking-header">
        <span className={`cc-spinner ${isThinking ? 'cc-spinner-active' : ''}`}>
          {isThinking ? SPINNER_FRAMES[frameIdx] : '✻'}
        </span>
        <span className="cc-status-verb">{statusVerb}</span>
        <span className="cc-thinking-meta">
          ({secStr}s · ↑ {collectedCount} fields · ↓ 0 helpful tokens)
        </span>
      </div>

      <div className="cc-tool-list">
        {toolCalls.slice(0, visibleCount).map((step) => (
          <div key={step.id} className="cc-tool-item">
            <div className="cc-tool-call-line">
              <span className="cc-tool-bullet">●</span>{' '}
              <span className="cc-tool-name">{step.toolName}</span>
              <span className="cc-tool-paren">(</span>
              <span className="cc-tool-arg">{step.arg}</span>
              <span className="cc-tool-paren">)</span>
            </div>
            <div
              className={`cc-tool-result-line ${
                step.blocked
                  ? 'cc-res-red'
                  : step.highlight === 'amber'
                    ? 'cc-res-amber'
                    : step.highlight === 'green'
                      ? 'cc-res-green'
                      : step.highlight === 'red'
                        ? 'cc-res-red'
                        : 'cc-res-muted'
              }`}
            >
              <span className="cc-tree-elbow">⎿</span>{' '}
              {step.blocked && onDownloadClick ? (
                <span>
                  {step.result}{' '}
                  <button type="button" className="cc-inline-dl-btn" onClick={onDownloadClick}>
                    [/download]
                  </button>
                </span>
              ) : (
                <span>{step.result}</span>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
