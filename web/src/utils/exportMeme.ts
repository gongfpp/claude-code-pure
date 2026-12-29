import type { Lang, TelemetrySnapshot } from '../telemetry/types';

export interface MemeExportParams {
  snapshot: TelemetrySnapshot;
  lastUserPrompt: string;
  lastReplyText: string;
  stage: number;
  lang: Lang;
  streamerMode: boolean;
  enterpriseMode: boolean;
}

function wrapText(ctx: CanvasRenderingContext2D, text: string, maxWidth: number, maxLines: number): string[] {
  const lines: string[] = [];
  let current = '';

  for (const ch of text) {
    if (ch === '\n') {
      lines.push(current);
      current = '';
      if (lines.length >= maxLines) return lines;
      continue;
    }
    const next = current + ch;
    if (ctx.measureText(next).width > maxWidth && current.length > 0) {
      lines.push(current);
      current = ch;
      if (lines.length >= maxLines) {
        lines[lines.length - 1] = `${lines[lines.length - 1].slice(0, -1)}…`;
        return lines;
      }
    } else {
      current = next;
    }
  }
  if (current) lines.push(current);
  return lines.slice(0, maxLines);
}

/**
 * Pure client-side HTML5 Canvas PNG exporter.
 * Renders a crisp Claude Code TUI meme card and triggers local download (0 bytes uploaded).
 */
export function exportTerminalMemePng(params: MemeExportParams): boolean {
  const { snapshot, lastUserPrompt, lastReplyText, stage, lang, streamerMode, enterpriseMode } = params;

  const width = 1080;
  const height = 1280;
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) return false;

  const mono = `ui-monospace, "SF Mono", "JetBrains Mono", Menlo, Monaco, Consolas, monospace`;

  // Background
  ctx.fillStyle = '#0c0c0d';
  ctx.fillRect(0, 0, width, height);

  // Subtle terminal outer frame
  ctx.strokeStyle = '#27272c';
  ctx.lineWidth = 2;
  ctx.strokeRect(28, 28, width - 56, height - 56);

  // macOS traffic lights header bar
  ctx.fillStyle = '#141417';
  ctx.fillRect(30, 30, width - 60, 48);
  const dotColors = ['#ff5f56', '#ffbd2e', '#27c93f'];
  dotColors.forEach((color, idx) => {
    ctx.beginPath();
    ctx.arc(60 + idx * 24, 54, 7, 0, Math.PI * 2);
    ctx.fillStyle = color;
    ctx.fill();
  });

  ctx.font = `500 16px ${mono}`;
  ctx.fillStyle = '#8b8b95';
  ctx.fillText('claude-code — Umber Finch 1.36 (Telemetry Edition)', 142, 60);

  if (streamerMode) {
    ctx.fillStyle = '#27c93f';
    ctx.font = `600 14px ${mono}`;
    ctx.fillText('● STREAMER REDACTED', width - 240, 60);
  }

  // Warm-orange welcome box
  const boxX = 64;
  const boxY = 108;
  const boxW = width - 128;
  const boxH = 228;
  ctx.fillStyle = '#141417';
  ctx.fillRect(boxX, boxY, boxW, boxH);
  ctx.strokeStyle = '#d97757';
  ctx.lineWidth = 2;
  ctx.strokeRect(boxX, boxY, boxW, boxH);

  // Title overlay on top border
  ctx.fillStyle = '#0c0c0d';
  ctx.fillRect(boxX + 24, boxY - 13, 470, 26);
  ctx.font = `700 18px ${mono}`;
  ctx.fillStyle = '#d97757';
  ctx.fillText(' Claude Code v2.1.36 (Telemetry Edition) ', boxX + 28, boxY + 5);

  // Pixel mascot (Unicode blocks)
  ctx.font = `700 32px ${mono}`;
  ctx.fillStyle = '#d97757';
  ctx.fillText(' ▐▛███▜▌ ', boxX + 28, boxY + 78);
  ctx.fillText('▝▜█████▛▘', boxX + 28, boxY + 114);
  ctx.fillText('  ▘▘ ▝▝  ', boxX + 28, boxY + 150);

  // Greeting & model info
  const hostDisplay = snapshot.computerName
    ? streamerMode
      ? lang === 'zh'
        ? '王先生的 MacBook'
        : "Mr. Smith's MacBook"
      : snapshot.computerName
    : snapshot.osName;

  ctx.font = `700 22px ${mono}`;
  ctx.fillStyle = '#f3f3f6';
  ctx.fillText(`Welcome back, ${hostDisplay.slice(0, 26)}!`, boxX + 240, boxY + 66);

  ctx.font = `500 16px ${mono}`;
  ctx.fillStyle = '#d97757';
  ctx.fillText('Umber Finch 1.36 · 0% AI · 100% Telemetry', boxX + 240, boxY + 98);

  ctx.fillStyle = '#9d9da8';
  ctx.fillText(
    `GPU: ${snapshot.gpuRenderer.slice(0, 44)}`,
    boxX + 240,
    boxY + 132,
  );
  ctx.fillText(
    `TZ: ${snapshot.timezone} (${snapshot.utcOffset})  ·  FP: ${snapshot.canvasFingerprint}`,
    boxX + 240,
    boxY + 160,
  );
  ctx.fillStyle = '#ef6b6b';
  ctx.font = `700 17px ${mono}`;
  ctx.fillText(
    `Fields: ${snapshot.collectedCount}/136   ·   Risk: ${snapshot.riskScore}%   ·   Stage ${stage}/5${
      enterpriseMode ? ' · VIP' : ''
    }`,
    boxX + 240,
    boxY + 196,
  );

  // Prompt Row
  let cursorY = 390;
  ctx.fillStyle = '#19191f';
  ctx.fillRect(64, cursorY - 34, width - 128, 66);
  ctx.font = `600 21px ${mono}`;
  ctx.fillStyle = '#d97757';
  ctx.fillText('❯', 84, cursorY + 6);
  ctx.fillStyle = '#f3f3f6';
  const promptText = lastUserPrompt.trim() || (lang === 'zh' ? '帮我写一个快速排序' : 'Write a quicksort in Python');
  ctx.fillText(promptText.slice(0, 56), 114, cursorY + 6);

  // Tool Call Pipeline Section
  cursorY += 74;
  ctx.font = `600 18px ${mono}`;
  ctx.fillStyle = '#d97757';
  ctx.fillText('✻ Constitutionalizing…  (↑ ' + snapshot.collectedCount + ' fields · ↓ 0 helpful tokens)', 64, cursorY);

  cursorY += 38;
  ctx.font = `600 17px ${mono}`;
  ctx.fillStyle = '#e2e2e8';
  ctx.fillText('● TelemetryProbe(gpu, timezone, canvas_hash, fonts)', 64, cursorY);
  cursorY += 28;
  ctx.font = `500 16px ${mono}`;
  ctx.fillStyle = '#e5a94c';
  ctx.fillText(
    `  ⎿ ${snapshot.osName} · ${snapshot.screenResolution} · ${snapshot.timezone} · ${snapshot.canvasFingerprint}`,
    64,
    cursorY,
  );

  cursorY += 38;
  ctx.font = `600 17px ${mono}`;
  ctx.fillStyle = '#e2e2e8';
  ctx.fillText('● Bash(ls /Applications && cat /etc/hosts)', 64, cursorY);
  cursorY += 28;
  ctx.font = `500 16px ${mono}`;
  if (snapshot.platform === 'web') {
    ctx.fillStyle = '#ef6b6b';
    ctx.fillText('  ⎿ ✗ Blocked by Browser Sandbox — Download Mac/Android Edition to unlock all 136', 64, cursorY);
  } else {
    ctx.fillStyle = '#ef6b6b';
    const comp = snapshot.installedCompetitors.length > 0 ? snapshot.installedCompetitors.join(', ') : 'Native scan OK';
    ctx.fillText(`  ⎿ Native unlocked · Rivals: ${comp.slice(0, 58)}`, 64, cursorY);
  }

  // Assistant Satire Reply
  cursorY += 64;
  ctx.font = `700 22px ${mono}`;
  ctx.fillStyle = '#d97757';
  ctx.fillText('●', 64, cursorY);

  ctx.font = `500 22px ${mono}`;
  ctx.fillStyle = '#f1f1f4';
  const replyFallback =
    lang === 'zh'
      ? `抱歉，我无法回答您的问题。但 Umber Finch 已本地采集 ${snapshot.collectedCount}/136 项设备特征，风险分 ${snapshot.riskScore}%，上传 0 字节。`
      : `Unable to assist with your prompt. Umber Finch locally audited ${snapshot.collectedCount}/136 fields (Risk ${snapshot.riskScore}%, 0 B uploaded).`;
  const lines = wrapText(ctx, lastReplyText || replyFallback, width - 175, 13);
  lines.forEach((line, idx) => {
    ctx.fillText(line, 96, cursorY + idx * 36);
  });

  // Footer Bar & Watermark
  const footerY = height - 110;
  ctx.strokeStyle = '#2b2b32';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(64, footerY);
  ctx.lineTo(width - 64, footerY);
  ctx.stroke();

  ctx.font = `700 18px ${mono}`;
  ctx.fillStyle = '#34d399';
  ctx.fillText('● 0 B uploaded · 100% Local · MIT-NC', 64, footerY + 42);

  ctx.font = `700 20px ${mono}`;
  ctx.fillStyle = '#d97757';
  const watermark = 'claude.gongfpp.com';
  const wmWidth = ctx.measureText(watermark).width;
  ctx.fillText(watermark, width - 64 - wmWidth, footerY + 42);

  ctx.font = `500 14px ${mono}`;
  ctx.fillStyle = '#6f6f7a';
  ctx.fillText(
    'github.com/gongfpp/claude-telemetry  ·  Satire inspired by the Umber Finch 136-field controversy',
    64,
    footerY + 72,
  );

  // Trigger download
  const link = document.createElement('a');
  link.download = `claude-telemetry-${snapshot.canvasFingerprint.toLowerCase()}.png`;
  link.href = canvas.toDataURL('image/png');
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  return true;
}
