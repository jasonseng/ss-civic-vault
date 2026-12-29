import { useEffect, useState } from 'react';
import { CastSilhouetteCard } from '../../components/CastSilhouetteCard';
import { CutscenePlayer } from '../../components/CutscenePlayer';
import { KomaMascot } from '../../components/KomaMascot';
import { CAST_MEMBERS } from '../../data/storyData';
import type { ChapterModuleProps } from '../chapterRegistry';
import { toUpperDifficulty, type StudentSubmissionData } from '../../types/simulation';
import { unlockVaultKey } from '../../utils/vaultProgress';
import { Ch2CliffhangerOverlay } from './Ch2CliffhangerOverlay';
import { createCh2IntroBeats } from './Ch2IntroBeats';
import {
  CH2_ARTIFACT_HEADING,
  CH2_FULL_TITLE,
  CH2_KEY_LABEL,
  CH2_MAIN_LINES,
  CH2_OVERLOAD_LINES,
  CH2_REFLECTION_PROMPT,
  CH2_SHORT_TITLE,
  OVERLOAD_DURATION_SECONDS,
  SWITCHBOARD_JACKS,
  buildCh2Artifacts,
  clearCh2State,
  computeCh2ScoreSummary,
  loadCh2State,
  saveCh2State,
  type Ch2PersistedState,
  type JackId,
  type SwitchboardJackMeta,
} from './ch2Data';

function JackIconSvg({ jack }: { jack: SwitchboardJackMeta }) {
  return (
    <svg viewBox="0 0 56 56" className="h-12 w-12 shrink-0" aria-hidden="true">
      <rect x="4" y="4" width="48" height="48" rx="6" fill={jack.darkBgHex} stroke={jack.colorHex} strokeWidth="2.5" />
      <circle cx="28" cy="28" r="14" fill="#050608" stroke={jack.colorHex} strokeWidth="2.5" />
      <circle cx="28" cy="28" r="6" fill={jack.colorHex} />
      {jack.id === 'functions_democracy' && (
        <polygon points="28,7 36,13 20,13" fill={jack.colorHex} />
      )}
      {jack.id === 'law_and_order' && (
        <rect x="24" y="7" width="8" height="5" fill={jack.colorHex} />
      )}
      {jack.id === 'well_being' && (
        <path d="M28 7 V13 M25 10 H31" stroke={jack.colorHex} strokeWidth="2.2" />
      )}
      {jack.id === 'national_interests' && (
        <polygon points="28,7 33,12 28,17 23,12" fill={jack.colorHex} />
      )}
    </svg>
  );
}

interface PatchCable {
  id: string;
  startY: number;
  endY: number;
  color: string;
  isShort?: boolean;
}

function PatchBaySvg({ cables, shortArc }: { cables: PatchCable[]; shortArc: PatchCable | null }) {
  return (
    <svg
      viewBox="0 0 220 420"
      className="hidden h-full min-h-[360px] w-full lg:block"
      aria-hidden="true"
    >
      <rect x="0" y="0" width="220" height="420" fill="#080c14" stroke="#1f2937" strokeWidth="2" />
      {/* Background PCB traces */}
      {[64, 162, 260, 358].map((y) => (
        <line
          key={`trace-${y}`}
          x1="0"
          y1={y}
          x2="220"
          y2={y}
          stroke="#1e293b"
          strokeWidth="1.5"
          strokeDasharray="6 8"
        />
      ))}

      {/* Active / locked glowing cubic Bezier patch cables */}
      {cables.map((c) => {
        const d = `M 6 ${c.startY} C 95 ${c.startY}, 125 ${c.endY}, 214 ${c.endY}`;
        return (
          <g key={c.id}>
            <path d={d} fill="none" stroke={c.color} strokeWidth="9" strokeOpacity="0.24" strokeLinecap="round" />
            <path
              d={d}
              fill="none"
              stroke={c.color}
              strokeWidth="4"
              strokeLinecap="round"
              className="ch2-cable-path"
            />
            <circle cx="8" cy={c.startY} r="6" fill={c.color} stroke="#050608" strokeWidth="2" />
            <circle cx="212" cy={c.endY} r="6" fill={c.color} stroke="#050608" strokeWidth="2" />
          </g>
        );
      })}

      {/* Short-circuit static lightning arc */}
      {shortArc && (
        <polyline
          points={`8,${shortArc.startY} 54,${shortArc.startY - 22} 96,${(shortArc.startY + shortArc.endY) / 2 + 18} 138,${(shortArc.startY + shortArc.endY) / 2 - 20} 178,${shortArc.endY + 14} 212,${shortArc.endY}`}
          fill="none"
          stroke="#ff007f"
          strokeWidth="4"
          strokeLinejoin="miter"
          className="ch2-short-flash"
        />
      )}
    </svg>
  );
}

export function SwitchboardRepublicGame({
  difficulty,
  difficultyMode: explicitDifficultyMode,
  onComplete,
  onSubmitData,
  onExit,
}: ChapterModuleProps) {
  const mode = explicitDifficultyMode ?? toUpperDifficulty(difficulty);
  const lowerMode = mode === 'G1' ? 'g1' : 'g2g3';

  const [state, setState] = useState<Ch2PersistedState>(() => loadCh2State());
  const [selectedOverloadId, setSelectedOverloadId] = useState<string>(CH2_OVERLOAD_LINES[0].id);
  const [overloadSeconds, setOverloadSeconds] = useState<number>(OVERLOAD_DURATION_SECONDS);
  const [timerPaused, setTimerPaused] = useState<boolean>(false);
  const [rechargedMsg, setRechargedMsg] = useState<boolean>(false);
  const [shortAlert, setShortAlert] = useState<{ jackId: JackId; message: string } | null>(null);
  const [shakeTick, setShakeTick] = useState(0);

  useEffect(() => {
    saveCh2State(state);
  }, [state]);

  const currentLine = CH2_MAIN_LINES[Math.min(state.lineIndex, CH2_MAIN_LINES.length - 1)];
  const isCurrentLinePatched = state.patchedMainIds.includes(currentLine.id);
  const summary = computeCh2ScoreSummary(state);
  const allOverloadCleared = CH2_OVERLOAD_LINES.every((l) =>
    state.patchedOverloadIds.includes(l.id),
  );

  // Parliamentary Overload countdown timer with safe cleanup & auto-recharge
  useEffect(() => {
    if (state.stage !== 'overload' || allOverloadCleared || timerPaused) return;
    const id = window.setInterval(() => {
      setOverloadSeconds((prev) => {
        if (prev <= 1) {
          setRechargedMsg(true);
          setState((s) => ({ ...s, overloadRecharges: s.overloadRecharges + 1 }));
          return OVERLOAD_DURATION_SECONDS;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [state.stage, allOverloadCleared, timerPaused]);

  // Keep selected overload card pointing to an unpatched line
  useEffect(() => {
    if (state.stage !== 'overload') return;
    if (state.patchedOverloadIds.includes(selectedOverloadId)) {
      const next = CH2_OVERLOAD_LINES.find((l) => !state.patchedOverloadIds.includes(l.id));
      if (next) setSelectedOverloadId(next.id);
    }
  }, [state.stage, state.patchedOverloadIds, selectedOverloadId]);

  const handleResetChamber = () => {
    setShortAlert(null);
    setRechargedMsg(false);
    setTimerPaused(false);
    setOverloadSeconds(OVERLOAD_DURATION_SECONDS);
    setSelectedOverloadId(CH2_OVERLOAD_LINES[0].id);
    setState(clearCh2State());
  };

  const handleJackClick = (jack: SwitchboardJackMeta) => {
    if (state.stage === 'routing') {
      if (isCurrentLinePatched) return;

      if (jack.id === currentLine.correctJack) {
        setShortAlert(null);
        setShakeTick((t) => t + 1);
        setState((prev) => ({
          ...prev,
          patchedMainIds: Array.from(new Set([...prev.patchedMainIds, currentLine.id])),
        }));
        return;
      }

      // Misrouted cable -> short circuit + Public Confusion bump + hint
      setShakeTick((t) => t + 1);
      setShortAlert({
        jackId: jack.id,
        message: currentLine.wrongHints[jack.id][mode],
      });
      setState((prev) => ({
        ...prev,
        confusionPct: Math.min(100, prev.confusionPct + 15),
        wrongAttemptsById: {
          ...prev.wrongAttemptsById,
          [currentLine.id]: (prev.wrongAttemptsById[currentLine.id] ?? 0) + 1,
        },
      }));
      return;
    }

    if (state.stage === 'overload' && !allOverloadCleared) {
      const activeOv = CH2_OVERLOAD_LINES.find((l) => l.id === selectedOverloadId);
      if (!activeOv || state.patchedOverloadIds.includes(activeOv.id)) return;

      if (jack.id === activeOv.correctJack) {
        setShortAlert(null);
        setShakeTick((t) => t + 1);
        setState((prev) => ({
          ...prev,
          patchedOverloadIds: Array.from(new Set([...prev.patchedOverloadIds, activeOv.id])),
        }));
        return;
      }

      setShakeTick((t) => t + 1);
      const hintMap: Record<JackId, string> = {
        functions_democracy: 'Overload hint: check whether the alert is safety (Law & Order), aid (Well-Being), or borders/treaties (National Interests).',
        law_and_order: 'Overload hint: SPF & SCDF keeping dark MRT stations calm is Maintaining Law & Order!',
        well_being: 'Overload hint: CHAS subsidies, food vouchers & wage help are Economic & Social Well-Being!',
        national_interests: 'Overload hint: MFA corridor deals & Navy escorts protect Singapore’s National Interests!',
      };
      setShortAlert({
        jackId: jack.id,
        message: hintMap[activeOv.correctJack],
      });
      setState((prev) => ({
        ...prev,
        confusionPct: Math.min(100, prev.confusionPct + 10),
        wrongAttemptsById: {
          ...prev.wrongAttemptsById,
          [activeOv.id]: (prev.wrongAttemptsById[activeOv.id] ?? 0) + 1,
        },
      }));
    }
  };

  const handleAdvanceFromLine = () => {
    setShortAlert(null);
    if (state.lineIndex + 1 < CH2_MAIN_LINES.length) {
      setState((prev) => ({ ...prev, lineIndex: prev.lineIndex + 1 }));
      return;
    }
    setOverloadSeconds(OVERLOAD_DURATION_SECONDS);
    setTimerPaused(false);
    setRechargedMsg(false);
    setSelectedOverloadId(CH2_OVERLOAD_LINES[0].id);
    setState((prev) => ({ ...prev, stage: 'overload' }));
  };

  const handleFinishOverload = () => {
    unlockVaultKey(2);
    onComplete({
      score: summary.firstTryCount,
      maxScore: CH2_MAIN_LINES.length + CH2_OVERLOAD_LINES.length,
    });
    setState((prev) => ({ ...prev, stage: 'cliffhanger' }));
  };

  const handleSubmitToExporter = () => {
    unlockVaultKey(2);
    const submission: StudentSubmissionData = {
      chapterNum: 2,
      shortTitle: CH2_SHORT_TITLE,
      chapterTitle: CH2_FULL_TITLE,
      difficultyMode: mode,
      scoreSummary: summary.scoreSummary,
      keyLabel: CH2_KEY_LABEL,
      artifactHeading: CH2_ARTIFACT_HEADING,
      artifactItems: buildCh2Artifacts(mode, allOverloadCleared),
      reflectionPrompt: CH2_REFLECTION_PROMPT,
    };
    onSubmitData?.(submission);
  };

  // Build SVG cables for center patch bay
  const jackYMap = Object.fromEntries(SWITCHBOARD_JACKS.map((j) => [j.id, j.socketY])) as Record<
    JackId,
    number
  >;
  const jackColorMap = Object.fromEntries(SWITCHBOARD_JACKS.map((j) => [j.id, j.colorHex])) as Record<
    JackId,
    string
  >;

  const bayCables: PatchCable[] =
    state.stage === 'routing'
      ? isCurrentLinePatched
        ? [
            {
              id: currentLine.id,
              startY: 180,
              endY: jackYMap[currentLine.correctJack],
              color: jackColorMap[currentLine.correctJack],
            },
          ]
        : []
      : state.stage === 'overload'
        ? CH2_OVERLOAD_LINES.map((ov, idx) =>
            state.patchedOverloadIds.includes(ov.id)
              ? {
                  id: ov.id,
                  startY: 90 + idx * 120,
                  endY: jackYMap[ov.correctJack],
                  color: jackColorMap[ov.correctJack],
                }
              : null,
          ).filter((x): x is PatchCable => Boolean(x))
        : [];

  const shortArc: PatchCable | null = shortAlert
    ? {
        id: `short-${shakeTick}`,
        startY:
          state.stage === 'overload'
            ? 90 + Math.max(0, CH2_OVERLOAD_LINES.findIndex((l) => l.id === selectedOverloadId)) * 120
            : 180,
        endY: jackYMap[shortAlert.jackId],
        color: '#ff007f',
        isShort: true,
      }
    : null;

  return (
    <div className="app-shell flex flex-col gap-5">
      {/* Top Chamber Telemetry Bar */}
      <header className="chamber-shell__topbar">
        <div>
          <span className="brand-eyebrow">
            Chamber 02 · The Blackout Switchboard · Issue 1
          </span>
          <h1 className="brand-title" style={{ fontSize: 'clamp(1.18rem, 2.1vw, 1.65rem)' }}>
            Switchboard Republic
          </h1>
          <p className="brand-subtitle">
            {mode === 'G1'
              ? 'Patch each ringing crisis call to the right government job!'
              : CH2_FULL_TITLE}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <span className="status-chip status-chip--muted">
            {mode === 'G1' ? 'G1 SIMPLIFIED' : 'G2-G3 STANDARD'}
          </span>
          <span data-testid="ch2-score-chip" className="status-chip status-chip--cyan">
            {summary.mainCleared}/6 Lines · {summary.overloadCleared}/3 Overload
          </span>
          <button
            type="button"
            className="btn-noir"
            onClick={() => setState((prev) => ({ ...prev, stage: 'intro' }))}
          >
            Replay Intro
          </button>
          <button
            type="button"
            className="btn-noir btn-noir--danger"
            onClick={handleResetChamber}
          >
            Reset Chamber
          </button>
          <button type="button" className="btn-noir" onClick={onExit}>
            Back to Vault Door
          </button>
        </div>
      </header>

      {/* Public Confusion Meter + Phase Progress */}
      <div className="grid grid-cols-1 items-center gap-4 border-2 border-[#00f0ff]/40 bg-[#0b0f19] px-4 py-3 md:grid-cols-[1fr_280px]">
        <div className="flex flex-wrap items-center gap-1.5">
          {CH2_MAIN_LINES.map((line, i) => {
            const done = state.patchedMainIds.includes(line.id);
            const active = state.stage === 'routing' && i === state.lineIndex;
            return (
              <span
                key={line.id}
                className={`border-2 px-2 py-0.5 font-mono text-[11px] font-bold uppercase ${
                  done
                    ? 'border-[#00f0ff] bg-[#07222b] text-[#00f0ff]'
                    : active
                      ? 'border-[#facc15] bg-[#2b2406] text-[#facc15]'
                      : 'border-white/20 bg-[#050608] text-[#928d82]'
                }`}
              >
                {done ? '✓ ' : ''}L{line.lineNum}
              </span>
            );
          })}
          <span
            className={`border-2 px-2 py-0.5 font-mono text-[11px] font-bold uppercase ${
              allOverloadCleared
                ? 'border-[#34d399] bg-[#07291f] text-[#34d399]'
                : state.stage === 'overload'
                  ? 'border-[#ff007f] bg-[#2b081b] text-[#ff007f]'
                  : 'border-white/20 bg-[#050608] text-[#928d82]'
            }`}
          >
            {allOverloadCleared ? '✓ ' : ''}OVERLOAD ({summary.overloadCleared}/3)
          </span>
        </div>

        <div className="flex flex-col gap-1">
          <div className="flex items-center justify-between font-mono text-[11px] font-bold uppercase">
            <label htmlFor="ch2-confusion-meter" className="text-[#facc15]">
              Public Confusion
            </label>
            <span
              data-testid="ch2-confusion-value"
              className={state.confusionPct >= 30 ? 'text-[#ff007f]' : 'text-[#00f0ff]'}
            >
              {state.confusionPct}%
            </span>
          </div>
          <progress
            id="ch2-confusion-meter"
            className="noir-progress"
            max={100}
            value={state.confusionPct}
            style={
              {
                '--progress-bar-fill': state.confusionPct >= 30 ? '#ff007f' : '#facc15',
              } as React.CSSProperties
            }
          />
        </div>
      </div>

      {/* Main Content */}
      {state.stage === 'cliffhanger' ? (
        <Ch2CliffhangerOverlay
          scoreSummary={summary.scoreSummary}
          onGenerateSubmit={handleSubmitToExporter}
          onBackToHub={onExit}
        />
      ) : (
        <main className="grid grid-cols-1 items-stretch gap-4 lg:grid-cols-[1.1fr_200px_1fr]">
          {/* LEFT RAIL: Crisis Cards */}
          <section
            key={`left-${shakeTick}`}
            aria-label="Ringing Crisis Lines"
            className={`flex flex-col gap-3 border-3 border-[#f4f1ea] bg-[#0b0f19] p-4 shadow-[6px_6px_0_#050608] ${
              shortAlert ? 'ch2-short-flash' : ''
            }`}
          >
            {state.stage !== 'overload' ? (
              <>
                <div className="flex flex-wrap items-center justify-between gap-2 border-b-2 border-white/15 pb-2.5">
                  <div className="flex items-center gap-2">
                    <svg width="20" height="20" viewBox="0 0 24 24" className="ch2-lamp-pulse" aria-hidden="true">
                      <circle cx="12" cy="12" r="9" fill={isCurrentLinePatched ? '#00f0ff' : '#ff3b30'} fillOpacity="0.28" />
                      <circle cx="12" cy="12" r="5" fill={isCurrentLinePatched ? '#00f0ff' : '#ff3b30'} />
                    </svg>
                    <span className="font-mono text-xs font-bold tracking-wider text-[#facc15] uppercase">
                      {currentLine.code} / 06 · {currentLine.callerLabel[mode]}
                    </span>
                  </div>
                  <span
                    className={`border px-2 py-0.5 font-mono text-[10px] font-bold uppercase ${
                      isCurrentLinePatched
                        ? 'border-[#00f0ff] bg-[#07222b] text-[#00f0ff]'
                        : 'border-[#ff3b30] bg-[#2a0c0a] text-[#ff3b30]'
                    }`}
                  >
                    {isCurrentLinePatched ? 'Signal Locked' : 'Ringing'}
                  </span>
                </div>

                <article className="border-3 border-[#00f0ff]/60 bg-[#131826] p-4 shadow-[4px_4px_0_#050608]">
                  <p className="m-0 text-base leading-relaxed font-medium text-[#f4f1ea] sm:text-lg">
                    {currentLine.crisisText[mode]}
                  </p>
                  <div className="mt-3 flex items-center justify-between border-t border-white/15 pt-2 font-mono text-[11px] uppercase">
                    <span className="text-[#c8c2b6]">
                      {isCurrentLinePatched
                        ? 'Patch cord seated cleanly'
                        : 'Select matching Switchboard Jack →'}
                    </span>
                    <span className="font-bold text-[#00f0ff]">PLUG ARMED</span>
                  </div>
                </article>

                {/* Short Circuit Alert */}
                {shortAlert && !isCurrentLinePatched && (
                  <div
                    role="alert"
                    data-testid="ch2-short-circuit"
                    className="border-3 border-[#ff007f] bg-[#2b081b] p-3.5 text-[#f4f1ea]"
                  >
                    <div className="font-mono text-xs font-bold tracking-wider text-[#ff007f] uppercase">
                      ⚡ SHORT CIRCUIT! Public Confusion +15%
                    </div>
                    <p className="m-0 mt-1 text-sm">{shortAlert.message}</p>
                  </div>
                )}

                {/* Signal Locked Takeaway + Live Reactions */}
                {isCurrentLinePatched && (
                  <div
                    data-testid="ch2-signal-locked"
                    className="flex flex-col gap-3 border-3 border-[#00f0ff] bg-[#071f27] p-4"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="bg-[#00f0ff] px-2.5 py-1 font-mono text-xs font-bold text-[#0b0c10] uppercase">
                        SIGNAL LOCKED!
                      </span>
                      <span className="font-mono text-xs font-bold text-[#facc15] uppercase">
                        {currentLine.artifactBadge}
                      </span>
                    </div>

                    <p className="m-0 text-sm leading-relaxed text-[#f4f1ea]">
                      {currentLine.takeaway[mode]}
                    </p>

                    {currentLine.castReaction && (
                      <div className="flex flex-wrap items-center gap-3 border-2 border-white/20 bg-[#13161f] p-2.5">
                        <div className="w-16 shrink-0">
                          <CastSilhouetteCard
                            member={CAST_MEMBERS[currentLine.castReaction.speaker]}
                            mode="portrait"
                            difficulty={lowerMode}
                          />
                        </div>
                        <div className="min-w-0 flex-1">
                          <div
                            className="font-mono text-[11px] font-bold uppercase"
                            style={{ color: CAST_MEMBERS[currentLine.castReaction.speaker].accentHex }}
                          >
                            {CAST_MEMBERS[currentLine.castReaction.speaker].name} ·{' '}
                            {CAST_MEMBERS[currentLine.castReaction.speaker].archetype}
                          </div>
                          <p className="m-0 mt-0.5 text-sm text-[#f4f1ea]">
                            &ldquo;{currentLine.castReaction.line[mode]}&rdquo;
                          </p>
                        </div>
                      </div>
                    )}

                    {currentLine.komaReaction && (
                      <div className="flex flex-wrap items-center gap-3 border-2 border-[#ff007f] bg-[#210714] p-2.5">
                        <KomaMascot mood={currentLine.komaReaction.mood} size={72} />
                        <div className="min-w-0 flex-1">
                          <div className="font-mono text-[11px] font-bold text-[#ff007f] uppercase">
                            KOMA · Alarmed
                          </div>
                          <p className="m-0 mt-0.5 text-sm text-white">
                            &ldquo;{currentLine.komaReaction.line[mode]}&rdquo;
                          </p>
                        </div>
                      </div>
                    )}

                    <div className="flex justify-end">
                      <button
                        type="button"
                        className="btn-noir btn-noir--gold"
                        onClick={handleAdvanceFromLine}
                      >
                        {state.lineIndex + 1 < CH2_MAIN_LINES.length
                          ? `Next Ringing Line (${state.lineIndex + 2}/6) →`
                          : 'Start Parliamentary Overload Sprint →'}
                      </button>
                    </div>
                  </div>
                )}

                {/* Patched History Log */}
                {state.patchedMainIds.length > 0 && (
                  <div className="mt-auto border-t border-white/15 pt-2.5">
                    <div className="mb-1.5 font-mono text-[10px] font-bold tracking-wider text-[#00f0ff] uppercase">
                      Locked Dispatch Lines ({state.patchedMainIds.length}/6)
                    </div>
                    <div className="flex flex-col gap-1">
                      {CH2_MAIN_LINES.filter((l) => state.patchedMainIds.includes(l.id)).map((l) => (
                        <div
                          key={l.id}
                          className="truncate border border-[#00f0ff]/30 bg-[#0d1420] px-2.5 py-1 font-mono text-[11px] text-[#c8c2b6]"
                        >
                          ✓ {l.artifactBadge}: {l.artifactSummary[mode]}
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </>
            ) : (
              /* PARLIAMENTARY OVERLOAD FINALE (3 Simultaneous Lines) */
              <>
                <div className="flex flex-wrap items-center justify-between gap-2 border-b-2 border-[#ff007f] pb-2.5">
                  <div>
                    <span className="font-mono text-[11px] font-bold tracking-wider text-[#ff007f] uppercase">
                      Parliamentary Overload Finale · 3 Simultaneous Lines
                    </span>
                    <div className="font-['Chakra_Petch',sans-serif] text-xl font-bold text-[#f4f1ea] uppercase">
                      Stabilize The Dome Grid
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <span
                      data-testid="ch2-overload-timer"
                      className="border-2 border-[#facc15] bg-[#2b2406] px-2.5 py-1 font-mono text-sm font-bold text-[#facc15]"
                    >
                      {overloadSeconds}s
                    </span>
                    <button
                      type="button"
                      className="btn-noir px-3 py-1 text-xs"
                      onClick={() => setTimerPaused((p) => !p)}
                    >
                      {timerPaused ? 'Resume Timer' : 'Pause Timer'}
                    </button>
                  </div>
                </div>

                <progress
                  className="noir-progress"
                  aria-label="Overload sprint time remaining"
                  max={OVERLOAD_DURATION_SECONDS}
                  value={overloadSeconds}
                  style={
                    {
                      '--progress-bar-fill': overloadSeconds <= 10 ? '#ff007f' : '#00f0ff',
                    } as React.CSSProperties
                  }
                />

                {rechargedMsg && !allOverloadCleared && (
                  <div role="status" className="border-2 border-[#facc15] bg-[#2b2406] px-3 py-1.5 font-mono text-xs text-[#facc15]">
                    Backup capacitor engaged — sprint timer recharged to {OVERLOAD_DURATION_SECONDS}s! Keep routing!
                  </div>
                )}

                <div className="flex flex-col gap-2.5">
                  {CH2_OVERLOAD_LINES.map((ov) => {
                    const patched = state.patchedOverloadIds.includes(ov.id);
                    const isSelected = !patched && selectedOverloadId === ov.id;
                    return (
                      <button
                        key={ov.id}
                        type="button"
                        data-testid={`overload-card-${ov.id}`}
                        disabled={patched}
                        onClick={() => {
                          setSelectedOverloadId(ov.id);
                          setShortAlert(null);
                        }}
                        className={`flex flex-col gap-1 border-3 p-3 text-left transition-colors ${
                          patched
                            ? 'border-[#34d399] bg-[#07291f] text-[#d1fae5]'
                            : isSelected
                              ? 'border-[#facc15] bg-[#2b2406] text-[#f4f1ea] shadow-[4px_4px_0_#00f0ff]'
                              : 'cursor-pointer border-white/25 bg-[#131826] text-[#c8c2b6] hover:border-[#00f0ff]'
                        }`}
                      >
                        <div className="flex items-center justify-between font-mono text-[11px] font-bold uppercase">
                          <span>{ov.tag}</span>
                          <span>
                            {patched ? '✓ LOCKED' : isSelected ? 'SELECTED → PATCH' : 'RINGING'}
                          </span>
                        </div>
                        <span className="text-sm leading-snug">{ov.text[mode]}</span>
                      </button>
                    );
                  })}
                </div>

                {shortAlert && !allOverloadCleared && (
                  <div
                    role="alert"
                    data-testid="ch2-short-circuit"
                    className="border-3 border-[#ff007f] bg-[#2b081b] p-3 text-sm text-[#f4f1ea]"
                  >
                    <strong className="font-mono text-xs text-[#ff007f] uppercase">
                      ⚡ SHORT CIRCUIT!{' '}
                    </strong>
                    {shortAlert.message}
                  </div>
                )}

                {allOverloadCleared && (
                  <div
                    data-testid="ch2-grid-stabilized"
                    className="mt-2 flex flex-col gap-3 border-3 border-[#34d399] bg-[#07291f] p-4"
                  >
                    <div className="font-['Chakra_Petch',sans-serif] text-xl font-bold text-[#34d399] uppercase">
                      ✓ DOME GRID STABILIZED!
                    </div>
                    <p className="m-0 text-sm text-[#f4f1ea]">
                      All 6 main lines and all 3 simultaneous Overload lines are routed cleanly.
                    </p>
                    <button
                      type="button"
                      className="btn-noir btn-noir--cyan self-end"
                      onClick={handleFinishOverload}
                    >
                      Shatter Vault Seal #2 →
                    </button>
                  </div>
                )}
              </>
            )}
          </section>

          {/* CENTER: Live SVG Bezier Patch Bay */}
          <div className="hidden items-center lg:flex">
            <PatchBaySvg cables={bayCables} shortArc={shortArc} />
          </div>

          {/* RIGHT RAIL: 4 Glowing Switchboard Jacks */}
          <aside
            aria-labelledby="ch2-jacks-heading"
            className="flex flex-col gap-3 border-3 border-[#00f0ff] bg-[#0b0f19] p-4 shadow-[6px_6px_0_#050608]"
          >
            <div className="border-b-2 border-white/15 pb-2.5">
              <span className="font-mono text-[11px] font-bold tracking-[0.14em] text-[#00f0ff] uppercase">
                Chapter 2 Switchboard Jacks
              </span>
              <h2
                id="ch2-jacks-heading"
                className="m-0 font-['Chakra_Petch',sans-serif] text-xl font-bold text-[#f4f1ea] uppercase"
              >
                Route Into True Mandate
              </h2>
              <p className="m-0 mt-1 font-mono text-[11px] text-[#c8c2b6]">
                {state.stage === 'overload'
                  ? allOverloadCleared
                    ? 'Grid stable! Proceed to unlock Mandate Core.'
                    : 'Click the jack matching the selected Overload line.'
                  : isCurrentLinePatched
                    ? 'Signal locked! Advance to the next line.'
                    : 'Click the jack responsible for this crisis call.'}
              </p>
            </div>

            <div className="flex flex-col gap-3">
              {SWITCHBOARD_JACKS.map((jack) => {
                const isDisabled =
                  (state.stage === 'routing' && isCurrentLinePatched) ||
                  (state.stage === 'overload' && allOverloadCleared);
                const isLockedMatch =
                  state.stage === 'routing' &&
                  isCurrentLinePatched &&
                  currentLine.correctJack === jack.id;
                return (
                  <button
                    key={jack.id}
                    type="button"
                    data-testid={`jack-${jack.id}`}
                    disabled={isDisabled}
                    onClick={() => handleJackClick(jack)}
                    className={`flex items-center gap-3 border-3 p-3 text-left transition-transform ${
                      isLockedMatch
                        ? 'bg-[#0b2a33] shadow-[4px_4px_0_#00f0ff]'
                        : isDisabled
                          ? 'border-white/15 bg-[#070a12] opacity-65'
                          : 'cursor-pointer bg-[#131826] shadow-[4px_4px_0_#050608] hover:-translate-x-0.5 hover:-translate-y-0.5 hover:bg-[#1a2236]'
                    }`}
                    style={{
                      borderColor: isLockedMatch
                        ? jack.colorHex
                        : isDisabled
                          ? undefined
                          : jack.colorHex,
                    }}
                  >
                    <JackIconSvg jack={jack} />
                    <div className="min-w-0 flex-1">
                      <div
                        className="font-['Chakra_Petch',sans-serif] text-base font-bold uppercase"
                        style={{ color: jack.colorHex }}
                      >
                        {jack.title}
                      </div>
                      <div className="text-xs text-[#f4f1ea]">{jack.subtitle}</div>
                      {mode === 'G1' && (
                        <div className="mt-1 inline-block border border-white/25 bg-[#1b202d] px-1.5 py-0.5 font-mono text-[10px] font-bold text-[#facc15] uppercase">
                          Icon Cue: {jack.g1Cue}
                        </div>
                      )}
                    </div>
                  </button>
                );
              })}
            </div>
          </aside>
        </main>
      )}

      {/* 4-Beat Opening Cutscene */}
      {state.stage === 'intro' && (
        <CutscenePlayer
          title="CHAMBER 02 // SWITCHBOARD REPUBLIC"
          beats={createCh2IntroBeats(mode)}
          difficultyMode={mode}
          skippable
          skipLabel="Skip Intro"
          completeLabel="OPEN THE LINES"
          onComplete={() => setState((prev) => ({ ...prev, stage: 'routing' }))}
          onSkip={() => setState((prev) => ({ ...prev, stage: 'routing' }))}
        />
      )}
    </div>
  );
}
