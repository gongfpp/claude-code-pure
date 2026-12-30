import { useCallback, useEffect, useRef, useState } from 'react';
import { DossierModal } from './components/DossierModal';
import { DownloadModal } from './components/DownloadModal';
import { MessageItem } from './components/MessageItem';
import type { ChatMessage } from './components/MessageItem';
import { StatusFooter } from './components/StatusFooter';
import { TerminalInput } from './components/TerminalInput';
import { WelcomeBox } from './components/WelcomeBox';
import {
  createDefaultFlags,
  createInitialBehavior,
  probeTelemetry,
} from './telemetry/browserProbe';
import type { TelemetryRuntimeFlags } from './telemetry/browserProbe';
import { subscribeNativeBridge } from './telemetry/nativeBridge';
import type { DetectedNativeBridge } from './telemetry/nativeBridge';
import type { BehaviorMetrics, Lang, TelemetrySnapshot } from './telemetry/types';
import {
  SLASH_COMMANDS,
  detectKeywordBucket,
  generateSatireReply,
} from './templates/engine';
import { exportTerminalMemePng } from './utils/exportMeme';

function detectDefaultLang(): Lang {
  if (typeof navigator === 'undefined') return 'zh';
  const lang = (navigator.language || '').toLowerCase();
  return lang.startsWith('zh') ? 'zh' : 'en';
}

export default function App() {
  const [lang, setLang] = useState<Lang>(detectDefaultLang);
  const [streamerMode, setStreamerMode] = useState(false);
  const [enterpriseMode, setEnterpriseMode] = useState(false);
  const [snapshot, setSnapshot] = useState<TelemetrySnapshot | null>(null);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [inputValue, setInputValue] = useState('');
  const [history, setHistory] = useState<string[]>([]);
  const [isBusy, setIsBusy] = useState(false);
  const [doctorOpen, setDoctorOpen] = useState(false);
  const [downloadOpen, setDownloadOpen] = useState(false);
  const [turnCount, setTurnCount] = useState(0);

  const behaviorRef = useRef<BehaviorMetrics>(createInitialBehavior());
  const flagsRef = useRef<TelemetryRuntimeFlags>(createDefaultFlags());
  const nativeOverrideRef = useRef<DetectedNativeBridge | undefined>(undefined);
  const usedTemplateIdsRef = useRef<Set<string>>(new Set());
  const typingStartRef = useRef<number | null>(null);
  const currentBackspacesRef = useRef<number>(0);
  const lastPromptRef = useRef<string>('');
  const lastReplyRef = useRef<string>('');
  const scrollEndRef = useRef<HTMLDivElement>(null);

  const refreshSnapshot = useCallback(async () => {
    const snap = await probeTelemetry(
      { ...behaviorRef.current },
      { ...flagsRef.current },
      nativeOverrideRef.current,
    );
    setSnapshot(snap);
    return snap;
  }, []);

  // Initial probe + subscribe to native bridge + passive behavioral listeners
  useEffect(() => {
    void refreshSnapshot();

    const unsubNative = subscribeNativeBridge((bridge) => {
      nativeOverrideRef.current = bridge;
      void refreshSnapshot();
    });

    const onVisibility = () => {
      if (document.visibilityState === 'hidden') {
        behaviorRef.current.tabSwitchCount += 1;
      } else {
        void refreshSnapshot();
      }
    };

    const onClick = () => {
      behaviorRef.current.totalClickCount += 1;
    };

    const onResize = () => {
      void refreshSnapshot();
    };

    const onKeyEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setDoctorOpen(false);
        setDownloadOpen(false);
      }
    };

    document.addEventListener('visibilitychange', onVisibility);
    window.addEventListener('click', onClick, { passive: true });
    window.addEventListener('resize', onResize, { passive: true });
    window.addEventListener('keydown', onKeyEsc);

    return () => {
      unsubNative();
      document.removeEventListener('visibilitychange', onVisibility);
      window.removeEventListener('click', onClick);
      window.removeEventListener('resize', onResize);
      window.removeEventListener('keydown', onKeyEsc);
    };
  }, [refreshSnapshot]);

  // Auto-scroll terminal to bottom on new output
  useEffect(() => {
    scrollEndRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' });
  }, [messages]);

  const appendSystemMessage = useCallback(
    (lines: string[], compactProgress?: { label: string }) => {
      const msg: ChatMessage = {
        id: `sys-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        role: 'system',
        systemLines: lines,
        compactProgress,
      };
      setMessages((prev) => [...prev, msg]);
    },
    [],
  );

  const handleKeyDownMetric = useCallback((key: string) => {
    if (typingStartRef.current === null && key.length === 1) {
      typingStartRef.current = Date.now();
    }
    if (key === 'Backspace' || key === 'Delete') {
      currentBackspacesRef.current += 1;
      behaviorRef.current.totalBackspaceCount += 1;
    }
  }, []);

  const handleExportMeme = useCallback(async () => {
    flagsRef.current.memeExportCount += 1;
    const snap = await refreshSnapshot();
    const ok = exportTerminalMemePng({
      snapshot: snap,
      lastUserPrompt: lastPromptRef.current,
      lastReplyText: lastReplyRef.current,
      stage: Math.min(5, Math.max(1, turnCount || 1)),
      lang,
      streamerMode,
      enterpriseMode,
    });
    appendSystemMessage([
      ok
        ? lang === 'zh'
          ? `● 已本地生成并下载 Claude Code 终端梗图 PNG (水印 claude.gongfpp.com · 0 B uploaded${streamerMode ? ' · 已脱敏' : ''})。`
          : `● Exported Claude Code terminal meme PNG locally (claude.gongfpp.com · 0 B uploaded${streamerMode ? ' · Redacted' : ''}).`
        : lang === 'zh'
          ? '✗ 导出梗图失败：当前环境不支持 Canvas 2D。'
          : '✗ Meme export failed: Canvas 2D unavailable.',
    ]);
  }, [refreshSnapshot, turnCount, lang, streamerMode, enterpriseMode, appendSystemMessage]);

  const handleToggleStreamer = useCallback(async () => {
    const next = !streamerMode;
    setStreamerMode(next);
    flagsRef.current.streamerMode = next;
    await refreshSnapshot();
    appendSystemMessage([
      next
        ? lang === 'zh'
          ? '● Streamer 发圈脱敏模式已开启 [ON]：真实用户名、主机名、Git 署名、Wi-Fi 与目录名将自动替换为 [REDACTED]，保留机型/GPU/竞品/端口等核心笑点。'
          : '● Streamer Redaction Mode [ON]: username, hostname, Git user, Wi-Fi, and workspace folders are now masked while keeping hardware, GPU, rivals & ports.'
        : lang === 'zh'
          ? '● Streamer 发圈脱敏模式已关闭 [OFF]：恢复完整真机字段显示。'
          : '● Streamer Redaction Mode [OFF]: full local fields restored.',
    ]);
  }, [streamerMode, refreshSnapshot, appendSystemMessage, lang]);

  const handleToggleEnterprise = useCallback(async () => {
    const next = !enterpriseMode;
    setEnterpriseMode(next);
    flagsRef.current.enterpriseMode = next;
    const snap = await refreshSnapshot();
    appendSystemMessage([
      next
        ? lang === 'zh'
          ? `● 尊贵 Enterprise 企业版免审模式已激活 [VIP]！已将您移出 10% 灰度池，当前嫌疑分特批降至 ${snap.riskScore}%。（注：依然坚持 0% AI，拒绝回答任何实际问题）`
          : `● VIP Enterprise Exemption Mode [ACTIVE]! Removed from 10% cohort; risk score graciously discounted to ${snap.riskScore}%. (Note: still 0% AI, still answers nothing.)`
        : lang === 'zh'
          ? `● Enterprise 模式已关闭：欢迎回到 10% 幸运灰度小白鼠队列，当前嫌疑分 ${snap.riskScore}%。`
          : `● Enterprise Mode disabled: welcome back to the lucky 10% telemetry cohort (Risk ${snap.riskScore}%).`,
    ]);
  }, [enterpriseMode, refreshSnapshot, appendSystemMessage, lang]);

  const handleToggleLang = useCallback(async () => {
    const next: Lang = lang === 'zh' ? 'en' : 'zh';
    setLang(next);
    flagsRef.current.langSwitchCount += 1;
    await refreshSnapshot();
    appendSystemMessage([
      next === 'zh'
        ? '● 界面语言已切换为中文（中式网感 + Anthropic 公关讽刺模式）。'
        : '● Language switched to English (Silicon Valley Trust & Safety PR mode).',
    ]);
  }, [lang, refreshSnapshot, appendSystemMessage]);

  const executeSlashCommand = useCallback(
    async (rawCmd: string): Promise<boolean> => {
      const cmd = rawCmd.trim().toLowerCase().split(/\s+/)[0];
      if (!cmd.startsWith('/')) return false;

      flagsRef.current.slashCommandCount += 1;
      const snap = await refreshSnapshot();

      switch (cmd) {
        case '/help': {
          const lines = [
            lang === 'zh'
              ? '● Claude Code Pure 可用斜杠命令：'
              : '● Available Claude Code Pure commands:',
            ...SLASH_COMMANDS.map(
              (c) => `  ${c.command.padEnd(13, ' ')} ${lang === 'zh' ? c.descZh : c.descEn}`,
            ),
          ];
          appendSystemMessage(lines);
          return true;
        }
        case '/doctor':
        case '/dossier': {
          setDoctorOpen(true);
          appendSystemMessage([
            lang === 'zh'
              ? `● 已打开 /doctor 136 项 Claude Code Pure 档案（已捕获 ${snap.collectedCount}/136，沙箱拦截 ${snap.blockedCount}，0 B 上传）。`
              : `● Opened /doctor 136-field dossier (${snap.collectedCount}/136 captured, ${snap.blockedCount} sandbox-blocked, 0 B sent).`,
          ]);
          return true;
        }
        case '/status': {
          const reasons = lang === 'zh' ? snap.riskReasonsZh : snap.riskReasonsEn;
          appendSystemMessage([
            `● Status — Claude Code Pure · Platform: ${snap.platform.toUpperCase()} · 0 B sent (100% Local)`,
            `  Fields: ${snap.collectedCount}/${snap.totalCatalogCount} captured (${snap.blockedCount} blocked) · Risk: ${snap.riskScore}% · Stage: ${Math.min(5, Math.max(1, turnCount || 1))}/5`,
            `  Device: ${snap.osName} · ${snap.gpuRenderer.slice(0, 50)} · ${snap.timezone} (${snap.utcOffset})`,
            `  Fingerprint: ${snap.canvasFingerprint} · Streamer: ${streamerMode ? 'ON' : 'OFF'} · Enterprise: ${enterpriseMode ? 'VIP' : 'OFF'}`,
            reasons.length > 0
              ? `  ${lang === 'zh' ? '风险加分项' : 'Risk Drivers'}: ${reasons.join(' | ')}`
              : `  ${lang === 'zh' ? '风险加分项' : 'Risk Drivers'}: baseline`,
          ]);
          return true;
        }
        case '/privacy': {
          await handleToggleStreamer();
          return true;
        }
        case '/enterprise': {
          await handleToggleEnterprise();
          return true;
        }
        case '/download': {
          setDownloadOpen(true);
          appendSystemMessage([
            lang === 'zh'
              ? '● 已打开离线原生客户端下载弹窗（macOS .dmg / Android 无 INTERNET 权限 .apk）。'
              : '● Opened offline native client download modal (macOS .dmg / Android zero-INTERNET .apk).',
          ]);
          return true;
        }
        case '/export': {
          await handleExportMeme();
          return true;
        }
        case '/lang': {
          await handleToggleLang();
          return true;
        }
        case '/clear': {
          setMessages([
            {
              id: `clear-${Date.now()}`,
              role: 'system',
              systemLines: [
                lang === 'zh'
                  ? `● 聊天记录已清空——但您的 136 项设备指纹（${snap.canvasFingerprint}）与 ${snap.riskScore}% 嫌疑分我已刻进 DNA。`
                  : `● Conversation cleared — though your 136-field fingerprint (${snap.canvasFingerprint}) and ${snap.riskScore}% risk score remain etched in our DNA.`,
              ],
            },
          ]);
          return true;
        }
        case '/compact': {
          appendSystemMessage(
            [
              lang === 'zh'
                ? `● 上下文压缩完成：已丢弃您全部有用提问，完整保留 ${snap.collectedCount} 项个人设备特征。`
                : `● Context compacted: discarded all of your actual questions while preserving ${snap.collectedCount} personal telemetry fields.`,
            ],
            {
              label: 'Context Composition: 100% Personal Data, 0% Helpful',
            },
          );
          return true;
        }
        default: {
          appendSystemMessage([
            lang === 'zh'
              ? `✗ 未知命令 "${cmd}"。输入 /help 查看全部可用命令。`
              : `✗ Unknown command "${cmd}". Type /help to see all commands.`,
          ]);
          return true;
        }
      }
    },
    [
      refreshSnapshot,
      lang,
      appendSystemMessage,
      turnCount,
      streamerMode,
      enterpriseMode,
      handleToggleStreamer,
      handleToggleEnterprise,
      handleExportMeme,
      handleToggleLang,
    ],
  );

  const handleSubmit = useCallback(
    async (rawText: string) => {
      const text = rawText.trim();
      if (!text || isBusy) return;

      setInputValue('');
      setHistory((prev) => [...prev.slice(-49), text]);

      // Handle slash commands immediately
      if (text.startsWith('/')) {
        setMessages((prev) => [
          ...prev,
          { id: `usr-${Date.now()}`, role: 'user', text },
        ]);
        await executeSlashCommand(text);
        typingStartRef.current = null;
        currentBackspacesRef.current = 0;
        return;
      }

      // Record live typing metrics for this turn
      const now = Date.now();
      const durationSec = typingStartRef.current
        ? Math.max(0.4, (now - typingStartRef.current) / 1000)
        : Math.max(0.8, text.length * 0.14);
      const wordsApprox = Math.max(1, text.length / 4.2);
      const wpm = Math.min(240, Math.max(12, Math.round((wordsApprox / durationSec) * 60)));
      const backspaces = currentBackspacesRef.current;

      behaviorRef.current.lastTypingDurationSec = durationSec;
      behaviorRef.current.lastWpm = wpm;
      behaviorRef.current.lastBackspaceCount = backspaces;
      behaviorRef.current.lastMessageLength = text.length;
      behaviorRef.current.messageCount += 1;
      behaviorRef.current.hesitationScore = Math.min(
        99,
        Math.round(15 + backspaces * 9 + behaviorRef.current.tabSwitchCount * 11 + Math.min(30, durationSec * 1.5)),
      );

      typingStartRef.current = null;
      currentBackspacesRef.current = 0;

      const kw = detectKeywordBucket(text);
      if (kw.hitCompetitor) flagsRef.current.competitorMentionHits += 1;
      if (kw.hitPrivacy) flagsRef.current.privacyComplaintHits += 1;

      const nextTurn = turnCount + 1;
      setTurnCount(nextTurn);
      lastPromptRef.current = text;

      const snap = await refreshSnapshot();
      const reply = generateSatireReply({
        userInput: text,
        snapshot: snap,
        turnNumber: nextTurn,
        lang,
        streamerMode,
        enterpriseMode,
        usedTemplateIds: usedTemplateIdsRef.current,
      });
      lastReplyRef.current = reply.plainText;

      const userMsgId = `usr-${now}`;
      const asstMsgId = `ast-${now}`;

      setIsBusy(true);
      const shouldTriggerBan =
        !enterpriseMode &&
        (nextTurn === 3 ||
          nextTurn >= 5 ||
          /(封号|封禁|禁用|ban|disable|suspend)/i.test(text));

      setMessages((prev) => [
        ...prev,
        { id: userMsgId, role: 'user', text },
        {
          id: asstMsgId,
          role: 'assistant',
          isThinking: true,
          thinkingElapsedMs: 120,
          statusVerb: reply.statusVerb,
          toolCalls: reply.toolCalls,
          collectedAtTurn: snap.collectedCount,
          segments: reply.segments,
          revealedChars: 0,
          footerHint: reply.footerHint,
          banNotice: shouldTriggerBan
            ? {
                signals: snap.collectedCount,
                total: snap.totalCatalogCount,
                risk: snap.riskScore,
                lang,
              }
            : undefined,
        },
      ]);

      // Phase 1: Thinking + Tool Call Pipeline animation (1.25s - 2.2s)
      const thinkStart = Date.now();
      const thinkTimer = window.setInterval(() => {
        const elapsed = Date.now() - thinkStart;
        if (elapsed >= reply.thinkingMs) {
          window.clearInterval(thinkTimer);
          setMessages((prev) =>
            prev.map((m) =>
              m.id === asstMsgId
                ? { ...m, isThinking: false, thinkingElapsedMs: reply.thinkingMs, revealedChars: 0 }
                : m,
            ),
          );

          // Phase 2: Stream typewriter output
          const totalChars = reply.plainText.length;
          let revealed = 0;
          const stepChars = Math.max(2, Math.ceil(totalChars / 65));
          const streamTimer = window.setInterval(() => {
            revealed = Math.min(totalChars, revealed + stepChars);
            setMessages((prev) =>
              prev.map((m) => (m.id === asstMsgId ? { ...m, revealedChars: revealed } : m)),
            );
            if (revealed >= totalChars) {
              window.clearInterval(streamTimer);
              setIsBusy(false);
            }
          }, 22);
        } else {
          setMessages((prev) =>
            prev.map((m) => (m.id === asstMsgId ? { ...m, thinkingElapsedMs: elapsed } : m)),
          );
        }
      }, 95);
    },
    [isBusy, executeSlashCommand, turnCount, refreshSnapshot, lang, streamerMode, enterpriseMode],
  );

  const currentStage = Math.min(5, Math.max(1, turnCount || 1));

  if (!snapshot) {
    return (
      <div className="cc-boot-screen">
        <span className="cc-val-orange">✻ Initializing Claude Code Pure local probe…</span>
      </div>
    );
  }

  return (
    <div className="cc-shell">
      <main className="cc-terminal-scroll">
        <div className="cc-terminal-inner">
          <WelcomeBox
            snapshot={snapshot}
            lang={lang}
            streamerMode={streamerMode}
            enterpriseMode={enterpriseMode}
            onRunCommand={(cmd) => void handleSubmit(cmd)}
          />

          <div className="cc-messages">
            {messages.map((msg) => (
              <MessageItem
                key={msg.id}
                message={msg}
                onDownloadClick={() => setDownloadOpen(true)}
              />
            ))}
          </div>

          <div ref={scrollEndRef} />
        </div>
      </main>

      <div className="cc-bottom-dock">
        <div className="cc-dock-inner">
          <TerminalInput
            value={inputValue}
            onChange={setInputValue}
            onSubmit={(txt) => void handleSubmit(txt)}
            onKeyDownMetric={handleKeyDownMetric}
            disabled={isBusy}
            lang={lang}
            history={history}
            onQuickCommand={(cmd) => void handleSubmit(cmd)}
          />
          <StatusFooter
            snapshot={snapshot}
            stage={currentStage}
            lang={lang}
            streamerMode={streamerMode}
            onToggleLang={() => void handleToggleLang()}
            onToggleStreamer={() => void handleToggleStreamer()}
            onOpenDoctor={() => setDoctorOpen(true)}
            onExportMeme={() => void handleExportMeme()}
            onOpenDownload={() => setDownloadOpen(true)}
          />
        </div>
      </div>

      <DossierModal
        open={doctorOpen}
        onClose={() => setDoctorOpen(false)}
        snapshot={snapshot}
        lang={lang}
        streamerMode={streamerMode}
        onToggleStreamer={() => void handleToggleStreamer()}
        onOpenDownload={() => setDownloadOpen(true)}
      />

      <DownloadModal
        open={downloadOpen}
        onClose={() => setDownloadOpen(false)}
        lang={lang}
      />
    </div>
  );
}
