import { useEffect, useMemo, useRef, useState } from 'react';
import { SERIES_TITLE, VAULT_KEYS, type DifficultyMode } from '../data/storyData';
import {
  formatSubmissionFilename,
  toLowerDifficulty,
  type DifficultyModeUpper,
  type ManifestoArtifactItem,
  type StudentSubmissionData,
} from '../types/simulation';

export interface ClassroomExporterProps {
  chapterTitle?: string;
  chapterNum?: number;
  shortTitle?: string;
  score?: number;
  maxScore?: number;
  scoreSummary?: string;
  difficulty?: DifficultyMode;
  difficultyMode?: DifficultyModeUpper;
  reflectionPrompt?: string;
  defaultReflection?: string;
  /** Optional Civic Vault key progress badge, e.g. "KEY 1/7 UNLOCKED · OATH SHARD" */
  keyLabel?: string;
  /** Optional ending badge shown on the PNG certificate, e.g. "ESCAPED" after Chapter 7 */
  endingBadge?: string | null;
  artifactItems?: ManifestoArtifactItem[];
  /** Unified submission handoff payload used by Chapters 1–7 */
  submission?: StudentSubmissionData;
  unlockedKeysCount?: number;
  onClose?: () => void;
}

export function generateVerificationCode(parts: {
  name: string;
  studentClass: string;
  chapterNum?: number;
  score?: number;
  scoreSummary?: string;
  keyLabel?: string;
  endingBadge?: string | null;
  dateStamp: string;
}): string {
  const seed = [
    parts.name.trim().toUpperCase() || 'ANON',
    parts.studentClass.trim().toUpperCase() || 'SEC3',
    parts.chapterNum ?? 0,
    parts.score ?? 0,
    parts.scoreSummary ?? '',
    parts.keyLabel ?? '',
    parts.endingBadge ?? '',
    parts.dateStamp,
  ].join('|');

  let hash = 2166136261;
  for (let i = 0; i < seed.length; i += 1) {
    hash ^= seed.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  const hex = (hash >>> 0).toString(16).toUpperCase().padStart(8, '0').slice(0, 6);
  const tag = parts.chapterNum ? `K${parts.chapterNum}` : 'VT';
  const endTag = parts.endingBadge === 'ESCAPED' ? 'ESC' : 'SS3';
  return `CV-${tag}-${endTag}-${hex}`;
}

function wrapCanvasText(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number,
  maxLines = 4,
): string[] {
  const words = text.trim().split(/\s+/).filter(Boolean);
  if (words.length === 0) return ['(Add your civic reflection on the left before downloading.)'];
  const lines: string[] = [];
  let line = '';
  for (const word of words) {
    const candidate = line ? `${line} ${word}` : word;
    if (ctx.measureText(candidate).width > maxWidth && line) {
      lines.push(line);
      line = word;
      if (lines.length === maxLines - 1) break;
    } else {
      line = candidate;
    }
  }
  if (line) {
    const consumedWords = lines.join(' ').split(/\s+/).filter(Boolean).length;
    const remaining = words.slice(consumedWords).join(' ');
    if (lines.length === maxLines - 1 && ctx.measureText(remaining).width > maxWidth) {
      let truncated = remaining;
      while (ctx.measureText(`${truncated}…`).width > maxWidth && truncated.length > 0) {
        truncated = truncated.slice(0, -1);
      }
      lines.push(`${truncated.replace(/[.,;:\s]+$/, '')}…`);
    } else {
      lines.push(remaining || line);
    }
  }
  return lines;
}

export function ClassroomExporter({
  chapterTitle,
  chapterNum,
  shortTitle,
  score,
  maxScore,
  scoreSummary,
  difficulty = 'g2g3',
  difficultyMode,
  reflectionPrompt = 'What is one key lesson about citizenship or diversity you take from this chamber?',
  defaultReflection = '',
  keyLabel,
  endingBadge = null,
  artifactItems,
  submission,
  unlockedKeysCount = 0,
  onClose,
}: ClassroomExporterProps) {
  const resolvedChapterTitle = submission?.chapterTitle ?? chapterTitle ?? SERIES_TITLE;
  const resolvedChapterNum = submission?.chapterNum ?? chapterNum;
  const resolvedShortTitle = submission?.shortTitle ?? shortTitle;
  const resolvedScoreSummary = submission?.scoreSummary ?? scoreSummary;
  const resolvedDifficulty: DifficultyMode = submission?.difficultyMode
    ? toLowerDifficulty(submission.difficultyMode)
    : difficultyMode
      ? toLowerDifficulty(difficultyMode)
      : difficulty;
  const resolvedReflectionPrompt = submission?.reflectionPrompt ?? reflectionPrompt;
  const resolvedDefaultReflection = submission?.defaultReflection ?? defaultReflection;
  const resolvedKeyLabel = submission?.keyLabel ?? keyLabel;
  const resolvedEndingBadge = submission?.endingBadge ?? endingBadge ?? null;
  const resolvedArtifacts = submission?.artifactItems ?? artifactItems ?? [];
  const resolvedArtifactHeading =
    submission?.artifactHeading ??
    (resolvedChapterNum === 1
      ? 'REWRITTEN MANIFESTO CLAUSES (SEALED)'
      : 'VERIFIED DISPATCH LOG');

  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const [studentName, setStudentName] = useState('');
  const [studentClass, setStudentClass] = useState('');
  const [reflection, setReflection] = useState(resolvedDefaultReflection);
  const [downloaded, setDownloaded] = useState(false);

  const timestamp = useMemo(() => {
    const now = new Date();
    return new Intl.DateTimeFormat('en-SG', {
      dateStyle: 'medium',
      timeStyle: 'short',
    }).format(now);
  }, []);

  const dateKey = useMemo(() => new Date().toISOString().slice(0, 10), []);

  const verificationCode = useMemo(
    () =>
      generateVerificationCode({
        name: studentName,
        studentClass,
        chapterNum: resolvedChapterNum,
        score,
        scoreSummary: resolvedScoreSummary,
        keyLabel: resolvedKeyLabel,
        endingBadge: resolvedEndingBadge,
        dateStamp: dateKey,
      }),
    [
      studentName,
      studentClass,
      resolvedChapterNum,
      score,
      resolvedScoreSummary,
      resolvedKeyLabel,
      resolvedEndingBadge,
      dateKey,
    ],
  );

  const exportFilename = useMemo(() => {
    if (resolvedShortTitle && resolvedChapterNum) {
      return formatSubmissionFilename(
        studentClass,
        studentName,
        resolvedChapterNum,
        resolvedShortTitle,
      );
    }
    const safeName = (studentName.trim() || 'student').toLowerCase().replace(/[^a-z0-9]+/g, '-');
    const safeCh = resolvedChapterNum ? `ch${resolvedChapterNum}` : 'vault';
    return `civic-vault-${safeCh}-${safeName}.png`;
  }, [resolvedShortTitle, resolvedChapterNum, studentClass, studentName]);

  // Open native modal dialog with fallback for jsdom
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (!dialog.open) {
      if (typeof dialog.showModal === 'function') {
        try {
          dialog.showModal();
        } catch {
          dialog.setAttribute('open', '');
        }
      } else {
        dialog.setAttribute('open', '');
      }
    }
    return () => {
      if (dialog.open) {
        if (typeof dialog.close === 'function') {
          dialog.close();
        } else {
          dialog.removeAttribute('open');
        }
      }
    };
  }, []);

  // Draw 2x HiDPI Evidence PNG card via Canvas 2D API
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    let ctx: CanvasRenderingContext2D | null = null;
    try {
      ctx = canvas.getContext('2d');
    } catch {
      ctx = null;
    }
    if (!ctx) return;

    const hasArtifacts = resolvedArtifacts.length > 0;
    const artifactItemsToDraw = resolvedArtifacts.slice(0, 8);
    const isDenseArtifacts = artifactItemsToDraw.length > 4;
    const artRowH = isDenseArtifacts ? 44 : 54;
    const artH = hasArtifacts ? 50 + artifactItemsToDraw.length * artRowH : 0;
    const refH = hasArtifacts ? 156 : 186;
    const W = 1080;
    const H = hasArtifacts ? Math.max(940, 396 + artH + 20 + refH + 92) : 680;
    const dpr = 2;
    canvas.width = W * dpr;
    canvas.height = H * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    // Base noir background
    ctx.fillStyle = '#0b0c10';
    ctx.fillRect(0, 0, W, H);

    // Subtle halftone dots
    ctx.fillStyle = 'rgba(244, 241, 234, 0.05)';
    for (let x = 20; x < W; x += 24) {
      for (let y = 20; y < H; y += 24) {
        ctx.fillRect(x, y, 2, 2);
      }
    }

    // Outer frame
    ctx.strokeStyle = '#f4f1ea';
    ctx.lineWidth = 6;
    ctx.strokeRect(24, 24, W - 48, H - 48);

    // Top hazard bar
    ctx.fillStyle = '#ffb800';
    ctx.fillRect(27, 27, W - 54, 16);
    ctx.fillStyle = '#0b0c10';
    for (let x = 10; x < W; x += 36) {
      ctx.beginPath();
      ctx.moveTo(x, 27);
      ctx.lineTo(x + 18, 27);
      ctx.lineTo(x + 6, 43);
      ctx.lineTo(x - 12, 43);
      ctx.closePath();
      ctx.fill();
    }

    // Header
    ctx.fillStyle = '#ff1e7a';
    ctx.font = '700 18px "JetBrains Mono", monospace';
    ctx.fillText(SERIES_TITLE, 56, 86);

    ctx.fillStyle = '#f4f1ea';
    const titleFontSize = resolvedChapterTitle.length > 52 ? 22 : 28;
    ctx.font = `700 ${titleFontSize}px "Chakra Petch", sans-serif`;
    const titleLines = wrapCanvasText(ctx, resolvedChapterTitle.toUpperCase(), 756, 2);
    titleLines.forEach((ln, idx) => {
      ctx!.fillText(ln, 56, 120 + idx * (titleFontSize + 5));
    });

    // Difficulty badge
    const diffLabel = resolvedDifficulty === 'g1' ? 'G1 SIMPLIFIED' : 'G2-G3 STANDARD';
    ctx.fillStyle = '#1b202d';
    ctx.fillRect(838, 62, 186, 36);
    ctx.strokeStyle = '#00e5cc';
    ctx.lineWidth = 2;
    ctx.strokeRect(838, 62, 186, 36);
    ctx.fillStyle = '#00e5cc';
    ctx.font = '700 14px "JetBrains Mono", monospace';
    ctx.fillText(diffLabel, 858, 85);

    // Optional Key Unlocked Badge
    let metaY = titleLines.length > 1 ? 182 : 166;
    if (resolvedKeyLabel) {
      ctx.font = '700 16px "JetBrains Mono", monospace';
      const badgeW = Math.min(640, ctx.measureText(resolvedKeyLabel).width + 38);
      ctx.fillStyle = '#00e5cc';
      ctx.fillRect(56, metaY - 22, badgeW, 34);
      ctx.fillStyle = '#0b0c10';
      ctx.fillText(resolvedKeyLabel.toUpperCase(), 74, metaY);
      metaY += 48;
    } else {
      metaY += 16;
    }

    // Optional Ending Badge Seal (e.g. "ESCAPED")
    if (resolvedEndingBadge) {
      ctx.save();
      ctx.translate(888, 178);
      ctx.rotate(-0.12);
      ctx.fillStyle = 'rgba(0, 229, 204, 0.16)';
      ctx.fillRect(-118, -32, 236, 64);
      ctx.strokeStyle = '#00e5cc';
      ctx.lineWidth = 5;
      ctx.strokeRect(-118, -32, 236, 64);
      ctx.fillStyle = '#00e5cc';
      ctx.font = '700 32px "Chakra Petch", sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(resolvedEndingBadge.toUpperCase(), 0, 11);
      ctx.restore();
    }

    // 7-Seal mini progress bar
    ctx.fillStyle = '#928d82';
    ctx.font = '700 13px "JetBrains Mono", monospace';
    ctx.fillText(`VAULT SEALS SHATTERED: ${unlockedKeysCount}/7`, 56, metaY + 8);
    for (let i = 0; i < VAULT_KEYS.length; i += 1) {
      const bx = 56 + i * 74;
      const by = metaY + 20;
      const unlocked = i < unlockedKeysCount;
      ctx.fillStyle = unlocked ? '#00e5cc' : '#1b202d';
      ctx.fillRect(bx, by, 66, 18);
      ctx.strokeStyle = unlocked ? '#f4f1ea' : '#4a5060';
      ctx.lineWidth = 1.5;
      ctx.strokeRect(bx, by, 66, 18);
      ctx.fillStyle = unlocked ? '#0b0c10' : '#928d82';
      ctx.font = '700 11px "JetBrains Mono", monospace';
      ctx.fillText(VAULT_KEYS[i].symbol, bx + 26, by + 13);
    }

    // Student Info Boxes
    const boxY = metaY + 58;
    const scoreDisplay = resolvedScoreSummary
      ? resolvedScoreSummary
      : score !== undefined && maxScore !== undefined
        ? `${score} / ${maxScore}`
        : timestamp;
    const infoRows = [
      { label: 'STUDENT NAME', value: studentName.trim() || '—', x: 56, w: 360 },
      { label: 'CLASS', value: studentClass.trim() || '—', x: 432, w: 160 },
      {
        label: resolvedScoreSummary || (score !== undefined && maxScore !== undefined) ? 'SCORE SUMMARY' : 'TIMESTAMP',
        value: scoreDisplay,
        x: 608,
        w: 416,
      },
    ];
    for (const item of infoRows) {
      ctx.fillStyle = '#13161f';
      ctx.fillRect(item.x, boxY, item.w, 68);
      ctx.strokeStyle = '#3b4254';
      ctx.lineWidth = 2;
      ctx.strokeRect(item.x, boxY, item.w, 68);
      ctx.fillStyle = '#ffb800';
      ctx.font = '700 12px "JetBrains Mono", monospace';
      ctx.fillText(item.label, item.x + 14, boxY + 22);
      ctx.fillStyle = '#f4f1ea';
      if (item.w > 380 && item.value.length > 26) {
        ctx.font = '600 14px "Space Grotesk", sans-serif';
        const valLines = wrapCanvasText(ctx, item.value, item.w - 28, 2);
        valLines.forEach((ln, lineIdx) => {
          ctx!.fillText(ln, item.x + 14, boxY + 41 + lineIdx * 17);
        });
      } else {
        ctx.font = '600 22px "Space Grotesk", sans-serif';
        ctx.fillText(item.value.slice(0, 32), item.x + 14, boxY + 50);
      }
    }

    // Optional Manifesto / Dispatch Log Artifact Panel
    let nextY = boxY + 86;
    if (hasArtifacts) {
      ctx.fillStyle = '#f5efe0';
      ctx.fillRect(56, nextY, 968, artH);
      ctx.strokeStyle = '#050608';
      ctx.lineWidth = 3;
      ctx.strokeRect(56, nextY, 968, artH);

      ctx.fillStyle = '#ff007f';
      ctx.font = '700 13px "JetBrains Mono", monospace';
      ctx.fillText(resolvedArtifactHeading.toUpperCase().slice(0, 62), 74, nextY + 26);

      artifactItemsToDraw.forEach((item, idx) => {
        const ry = nextY + 40 + idx * artRowH;
        const badgeH = isDenseArtifacts ? 32 : 38;
        ctx!.fillStyle = '#0b0c10';
        ctx!.fillRect(74, ry, 218, badgeH);
        ctx!.fillStyle = '#00e5cc';
        ctx!.font = isDenseArtifacts
          ? '700 11px "JetBrains Mono", monospace'
          : '700 12px "JetBrains Mono", monospace';
        ctx!.fillText(item.badge.toUpperCase().slice(0, 24), 84, ry + (isDenseArtifacts ? 20 : 24));

        ctx!.fillStyle = '#14151c';
        ctx!.font = isDenseArtifacts
          ? '600 13px "Space Grotesk", sans-serif'
          : '600 14px "Space Grotesk", sans-serif';
        const wrapped = wrapCanvasText(ctx!, item.text, 696, 2);
        wrapped.forEach((ln, lineIdx) => {
          ctx!.fillText(ln, 306, ry + (isDenseArtifacts ? 13 : 16) + lineIdx * (isDenseArtifacts ? 15 : 17));
        });
      });

      nextY += artH + 20;
    }

    // Reflection Box
    ctx.fillStyle = '#13161f';
    ctx.fillRect(56, nextY, 968, refH);
    ctx.strokeStyle = '#ff1e7a';
    ctx.lineWidth = 2.5;
    ctx.strokeRect(56, nextY, 968, refH);

    ctx.fillStyle = '#ff1e7a';
    ctx.font = '700 13px "JetBrains Mono", monospace';
    ctx.fillText('CIVIC REFLECTION LOG', 74, nextY + 28);

    ctx.fillStyle = '#f4f1ea';
    ctx.font = '500 19px "Space Grotesk", sans-serif';
    const lines = wrapCanvasText(ctx, reflection, 926, hasArtifacts ? 3 : 4);
    lines.forEach((ln, idx) => {
      ctx!.fillText(ln, 74, nextY + 62 + idx * 28);
    });

    // Footer with Timestamp + Verification Code
    const footerY = H - 62;
    ctx.fillStyle = '#c8c2b6';
    ctx.font = '600 14px "JetBrains Mono", monospace';
    ctx.fillText(`GENERATED: ${timestamp}`, 56, footerY);

    ctx.fillStyle = '#ffb800';
    ctx.font = '700 14px "JetBrains Mono", monospace';
    ctx.fillText('VERIFICATION CODE:', 610, footerY);
    ctx.fillStyle = '#f4f1ea';
    ctx.font = '700 20px "JetBrains Mono", monospace';
    ctx.fillText(verificationCode, 784, footerY);
  }, [
    maxScore,
    reflection,
    resolvedArtifacts,
    resolvedChapterTitle,
    resolvedDifficulty,
    resolvedEndingBadge,
    resolvedKeyLabel,
    resolvedScoreSummary,
    score,
    studentClass,
    studentName,
    timestamp,
    unlockedKeysCount,
    verificationCode,
  ]);

  const handleDownload = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const link = document.createElement('a');
    link.download = exportFilename;
    link.href = canvas.toDataURL('image/png');
    link.click();
    setDownloaded(true);
  };

  return (
    <dialog
      ref={dialogRef}
      className="noir-dialog noir-dialog--exporter"
      aria-labelledby="exporter-title"
      onCancel={() => onClose?.()}
    >
      <div className="cutscene-header">
        <h1 id="exporter-title" className="cutscene-header__title" style={{ color: 'var(--seal-cyan)' }}>
          Google Classroom Evidence Exporter
        </h1>
        <button type="button" className="btn-noir" onClick={() => onClose?.()}>
          Close
        </button>
      </div>

      <div className="exporter-body">
        <form
          className="exporter-form"
          onSubmit={(e) => {
            e.preventDefault();
            handleDownload();
          }}
        >
          <div className="exporter-badges" aria-label="Unlocked export badges">
            {resolvedKeyLabel && (
              <span className="status-chip status-chip--cyan" data-testid="exporter-key-badge">
                {resolvedKeyLabel}
              </span>
            )}
            {resolvedEndingBadge && (
              <span className="status-chip status-chip--gold" data-testid="exporter-ending-badge">
                {resolvedEndingBadge}
              </span>
            )}
            <span className="status-chip status-chip--muted">
              {resolvedDifficulty === 'g1' ? 'G1 SIMPLIFIED' : 'G2-G3 STANDARD'}
            </span>
          </div>

          {resolvedScoreSummary && (
            <div
              data-testid="exporter-score-summary"
              className="border-2 border-[#ffb800] bg-[#1a1608] px-3 py-2 font-mono text-xs font-bold text-[#ffb800]"
            >
              {resolvedScoreSummary}
            </div>
          )}

          {resolvedArtifacts.length > 0 && (
            <div className="border-2 border-white/20 bg-[#0d1018] p-2.5">
              <div className="mb-1.5 font-mono text-[11px] font-bold tracking-wider text-[#00e5cc] uppercase">
                Manifesto Clauses Attached ({resolvedArtifacts.length})
              </div>
              <ul className="m-0 flex list-none flex-col gap-1.5 p-0 text-xs">
                {resolvedArtifacts.map((item) => (
                  <li
                    key={item.id}
                    data-testid={`exporter-artifact-${item.id}`}
                    className="border border-white/15 bg-[#13161f] p-2"
                  >
                    <span className="block font-mono text-[10px] font-bold text-[#ff1e7a] uppercase">
                      {item.badge}
                    </span>
                    <span className="text-[#f4f1ea]">{item.text}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="form-field">
            <label htmlFor="export-student-name">Student Name</label>
            <input
              id="export-student-name"
              type="text"
              autoComplete="name"
              placeholder="e.g., Tan Mei Ling"
              value={studentName}
              onChange={(e) => {
                setStudentName(e.target.value);
                setDownloaded(false);
              }}
              required
            />
          </div>

          <div className="form-field">
            <label htmlFor="export-student-class">Class</label>
            <input
              id="export-student-class"
              type="text"
              autoComplete="off"
              placeholder="e.g., 3E2"
              value={studentClass}
              onChange={(e) => {
                setStudentClass(e.target.value);
                setDownloaded(false);
              }}
              required
            />
          </div>

          <div className="form-field">
            <label htmlFor="export-reflection">Civic Reflection</label>
            <span
              id="export-reflection-hint"
              style={{ fontSize: '0.78rem', color: 'var(--paper-muted)' }}
            >
              {resolvedReflectionPrompt}
            </span>
            <textarea
              id="export-reflection"
              aria-describedby="export-reflection-hint"
              value={reflection}
              onChange={(e) => {
                setReflection(e.target.value);
                setDownloaded(false);
              }}
              placeholder="Type 1–2 sentences for your teacher..."
              required
            />
          </div>

          <div
            style={{
              padding: '0.6rem 0.75rem',
              background: 'var(--bg-deep)',
              border: '2px solid var(--line-subtle)',
              fontFamily: 'var(--font-mono)',
              fontSize: '0.76rem',
            }}
          >
            <div style={{ color: 'var(--paper-muted)' }}>Verification Code</div>
            <strong
              data-testid="exporter-verification-code"
              style={{ color: 'var(--gold-pass)', fontSize: '0.92rem' }}
            >
              {verificationCode}
            </strong>
            <div
              data-testid="exporter-filename-preview"
              style={{ color: 'var(--paper-dim)', fontSize: '0.7rem', marginTop: '0.2rem', wordBreak: 'break-all' }}
            >
              FILE: {exportFilename}
            </div>
          </div>

          <button type="submit" className="btn-noir btn-noir--cyan">
            Download PNG for Google Classroom
          </button>

          {downloaded && (
            <p role="status" style={{ margin: 0, fontSize: '0.82rem', color: 'var(--seal-cyan)' }}>
              Saved as <strong>{exportFilename}</strong>! Upload it directly to Google Classroom.
            </p>
          )}
        </form>

        <div className="exporter-preview">
          <div className="section-meta" style={{ alignSelf: 'flex-start' }}>
            Live PNG Preview · {timestamp}
          </div>
          <canvas
            ref={canvasRef}
            className="exporter-canvas"
            aria-label={`Evidence card preview for ${resolvedChapterTitle}${resolvedKeyLabel ? `, ${resolvedKeyLabel}` : ''}${resolvedEndingBadge ? `, ${resolvedEndingBadge}` : ''}`}
          />
        </div>
      </div>
    </dialog>
  );
}
