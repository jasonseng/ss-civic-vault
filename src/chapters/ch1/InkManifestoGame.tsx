import { useEffect, useState } from 'react';
import { CastSilhouetteCard } from '../../components/CastSilhouetteCard';
import { CutscenePlayer } from '../../components/CutscenePlayer';
import { KomaMascot } from '../../components/KomaMascot';
import { CAST_MEMBERS } from '../../data/storyData';
import type { ChapterModuleProps } from '../chapterRegistry';
import { toUpperDifficulty, type StudentSubmissionData } from '../../types/simulation';
import { unlockVaultKey } from '../../utils/vaultProgress';
import { Ch1CliffhangerOverlay } from './Ch1CliffhangerOverlay';
import { createCh1IntroBeats } from './Ch1IntroBeats';
import {
  CH1_FULL_TITLE,
  CH1_KEY_LABEL,
  CH1_REFLECTION_PROMPT,
  CH1_ROUNDS,
  CH1_SHORT_TITLE,
  INKWELL_BOTTLES,
  buildCh1Artifacts,
  clearCh1State,
  computeCh1Accuracy,
  loadCh1State,
  saveCh1State,
  type Ch1PersistedState,
  type InkwellBottleMeta,
  type InkwellId,
} from './ch1Data';

function InkwellBottleSvg({ bottle, selected }: { bottle: InkwellBottleMeta; selected: boolean }) {
  return (
    <svg
      viewBox="0 0 64 72"
      className="h-16 w-14 shrink-0"
      aria-hidden="true"
    >
      {/* Bottle cap & neck */}
      <rect x="22" y="4" width="20" height="10" rx="2" fill="#f4f1ea" stroke="#050608" strokeWidth="2.5" />
      <rect x="20" y="14" width="24" height="10" fill="#1b202d" stroke={bottle.colorHex} strokeWidth="2" />
      {/* Faceted glass body */}
      <polygon
        points="14,24 50,24 58,42 54,66 10,66 6,42"
        fill={bottle.darkBgHex}
        stroke={selected ? '#f4f1ea' : bottle.colorHex}
        strokeWidth={selected ? '3' : '2.2'}
      />
      {/* Glowing liquid fill */}
      <polygon
        points="11,42 53,42 50,62 14,62"
        fill={bottle.colorHex}
        fillOpacity="0.82"
      />
      {/* Liquid surface sheen */}
      <line x1="12" y1="42" x2="52" y2="42" stroke="#ffffff" strokeWidth="2" strokeOpacity="0.7" />
      {/* G1 internal symbol cue */}
      {bottle.id === 'legal_status' && (
        <path d="M32 45 L40 49 V55 C40 58 32 61 32 61 C32 61 24 58 24 55 V49 Z" fill="#0b0c10" fillOpacity="0.65" />
      )}
      {bottle.id === 'sense_of_identity' && (
        <path d="M32 59 L25 52 A4 4 0 0 1 32 48 A4 4 0 0 1 39 52 Z" fill="#0b0c10" fillOpacity="0.65" />
      )}
      {bottle.id === 'shared_values' && (
        <>
          <circle cx="28" cy="52" r="5" fill="none" stroke="#0b0c10" strokeWidth="2.2" />
          <circle cx="36" cy="52" r="5" fill="none" stroke="#0b0c10" strokeWidth="2.2" />
        </>
      )}
      {bottle.id === 'civic_participation' && (
        <polygon points="32,44 35,51 42,51 36,55 38,61 32,57 26,61 28,55 22,51 29,51" fill="#0b0c10" fillOpacity="0.65" />
      )}
      {/* Specular glass edge */}
      <line x1="15" y1="30" x2="12" y2="54" stroke="#ffffff" strokeOpacity="0.35" strokeWidth="2" />
    </svg>
  );
}

function WaxSealStampSvg({ colorHex }: { colorHex: string }) {
  return (
    <svg
      viewBox="0 0 140 140"
      className="ch1-wax-slam h-24 w-24 shrink-0 drop-shadow-[3px_4px_0_rgba(5,6,8,0.85)]"
      role="img"
      aria-label="SEALED wax stamp"
    >
      <title>SEALED!</title>
      <path
        d="M70 8 L85 18 L104 14 L112 31 L130 37 L128 56 L136 72 L124 87 L126 106 L108 114 L98 130 L80 126 L64 134 L49 124 L30 126 L23 108 L8 97 L14 78 L8 60 L20 46 L22 27 L40 21 L52 10 Z"
        fill={colorHex}
        stroke="#050608"
        strokeWidth="4"
      />
      <circle cx="70" cy="70" r="44" fill="none" stroke="#f4f1ea" strokeWidth="3" strokeDasharray="5 4" />
      <text
        x="70"
        y="76"
        textAnchor="middle"
        fill="#0b0c10"
        fontSize="20"
        fontWeight="700"
        fontFamily="Chakra Petch, sans-serif"
        letterSpacing="1.5"
      >
        SEALED!
      </text>
    </svg>
  );
}

function InkBlotSplatterSvg({ colorHex }: { colorHex: string }) {
  return (
    <svg viewBox="0 0 110 80" className="ch1-blot-splatter h-14 w-20 shrink-0" aria-hidden="true">
      <path
        d="M54 12 C62 2, 74 10, 70 22 C82 18, 96 28, 86 38 C100 44, 94 58, 79 54 C80 68, 66 74, 58 62 C48 74, 34 68, 38 56 C22 60, 12 48, 24 38 C12 28, 24 14, 38 22 C36 8, 48 4, 54 12 Z"
        fill={colorHex}
        stroke="#050608"
        strokeWidth="2.5"
      />
      <circle cx="14" cy="18" r="5" fill={colorHex} />
      <circle cx="96" cy="16" r="4" fill={colorHex} />
      <circle cx="98" cy="64" r="5" fill={colorHex} />
    </svg>
  );
}

export function InkManifestoGame({
  difficulty,
  difficultyMode: explicitDifficultyMode,
  onComplete,
  onSubmitData,
  onExit,
}: ChapterModuleProps) {
  const mode = explicitDifficultyMode ?? toUpperDifficulty(difficulty);
  const lowerMode = mode === 'G1' ? 'g1' : 'g2g3';

  const [state, setState] = useState<Ch1PersistedState>(() => loadCh1State());
  const [activeBlot, setActiveBlot] = useState<{
    bottleId: InkwellId;
    colorHex: string;
    message: string;
  } | null>(null);
  const [distractorNote, setDistractorNote] = useState<string | null>(null);
  const [shakeTick, setShakeTick] = useState(0);

  useEffect(() => {
    saveCh1State(state);
  }, [state]);

  const currentRound = CH1_ROUNDS[Math.min(state.roundIndex, CH1_ROUNDS.length - 1)];
  const isRoundSealed = Boolean(state.sealedClauses[currentRound.id]);
  const correctBottle = INKWELL_BOTTLES.find((b) => b.id === currentRound.correctInkwell)!;
  const accuracy = computeCh1Accuracy(state);

  const handleResetChamber = () => {
    setActiveBlot(null);
    setDistractorNote(null);
    setState(clearCh1State());
  };

  const handleRedactClick = () => {
    if (state.isRedacted || isRoundSealed) return;
    setDistractorNote(null);
    setActiveBlot(null);
    setState((prev) => ({ ...prev, isRedacted: true }));
  };

  const handleSelectInkwell = (bottle: InkwellBottleMeta) => {
    if (!state.isRedacted || isRoundSealed) return;

    if (bottle.id === currentRound.correctInkwell) {
      setActiveBlot(null);
      setDistractorNote(null);
      setShakeTick((t) => t + 1);
      setState((prev) => {
        const hadWrong = (prev.wrongAttemptsPerRound[currentRound.id] ?? 0) > 0;
        return {
          ...prev,
          sealedClauses: { ...prev.sealedClauses, [currentRound.id]: true },
          firstTryWins: { ...prev.firstTryWins, [currentRound.id]: !hadWrong },
        };
      });
      return;
    }

    // Wrong inkwell: splatter + subtle shake + targeted hint + allow retry
    setShakeTick((t) => t + 1);
    setActiveBlot({
      bottleId: bottle.id,
      colorHex: bottle.colorHex,
      message: currentRound.wrongHints[bottle.id][mode],
    });
    setState((prev) => ({
      ...prev,
      wrongAttemptsPerRound: {
        ...prev.wrongAttemptsPerRound,
        [currentRound.id]: (prev.wrongAttemptsPerRound[currentRound.id] ?? 0) + 1,
      },
    }));
  };

  const handleAdvanceRound = () => {
    setActiveBlot(null);
    setDistractorNote(null);
    if (state.roundIndex + 1 < CH1_ROUNDS.length) {
      setState((prev) => ({
        ...prev,
        roundIndex: prev.roundIndex + 1,
        isRedacted: false,
      }));
      return;
    }

    // All 4 clauses sealed → unlock Vault Key #1 & Wei Jie's Memo 01/07
    unlockVaultKey(1);
    onComplete({
      score: accuracy.firstTryCount,
      maxScore: CH1_ROUNDS.length,
    });
    setState((prev) => ({ ...prev, stage: 'cliffhanger' }));
  };

  const handleSubmitToExporter = () => {
    unlockVaultKey(1);
    const submission: StudentSubmissionData = {
      chapterNum: 1,
      shortTitle: CH1_SHORT_TITLE,
      chapterTitle: CH1_FULL_TITLE,
      difficultyMode: mode,
      scoreSummary: accuracy.scoreSummary,
      keyLabel: CH1_KEY_LABEL,
      artifactItems: buildCh1Artifacts(mode),
      reflectionPrompt: CH1_REFLECTION_PROMPT,
    };
    onSubmitData?.(submission);
  };

  return (
    <div className="app-shell flex flex-col gap-5">
      {/* Top Chamber HUD */}
      <header className="chamber-shell__topbar">
        <div>
          <span className="brand-eyebrow">
            Chamber 01 · The Registration Hall · Issue 1
          </span>
          <h1 className="brand-title" style={{ fontSize: 'clamp(1.25rem, 2.3vw, 1.85rem)' }}>
            {CH1_FULL_TITLE}
          </h1>
          <p className="brand-subtitle">
            {mode === 'G1'
              ? 'Slash each fake line, then pick the matching Inkwell bottle to fix it!'
              : 'Identify KOMA’s forged citizenship clauses and rewrite them using MOE Chapter 1 principles.'}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <span className="status-chip status-chip--muted">
            {mode === 'G1' ? 'G1 SIMPLIFIED' : 'G2-G3 STANDARD'}
          </span>
          <span
            data-testid="ch1-accuracy-chip"
            className="status-chip status-chip--cyan"
          >
            {accuracy.sealedCount}/4 Sealed · {accuracy.accuracyPct}% 1st-Try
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

      {/* Progress Pips */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-2 border-white/20 bg-[#13161f] px-4 py-2.5">
        <div className="flex flex-wrap items-center gap-2">
          {CH1_ROUNDS.map((r, i) => {
            const done = Boolean(state.sealedClauses[r.id]);
            const active = state.stage === 'playing' && i === state.roundIndex;
            return (
              <span
                key={r.id}
                className={`border-2 px-2.5 py-1 font-mono text-[11px] font-bold uppercase ${
                  done
                    ? 'border-[#00e5cc] bg-[#062623] text-[#00e5cc]'
                    : active
                      ? 'border-[#ff007f] bg-[#2b081b] text-[#f4f1ea]'
                      : 'border-white/20 bg-[#0b0c10] text-[#928d82]'
                }`}
              >
                {done ? '✓ ' : ''}R{r.roundNum}: {r.badgeLabel}
              </span>
            );
          })}
        </div>
        <span className="font-mono text-[11px] text-[#ffb800] uppercase">
          Target: {CH1_KEY_LABEL}
        </span>
      </div>

      {/* Main Content */}
      {state.stage === 'cliffhanger' ? (
        <Ch1CliffhangerOverlay
          scoreSummary={accuracy.scoreSummary}
          onGenerateSubmit={handleSubmitToExporter}
          onBackToHub={onExit}
        />
      ) : (
        <main className="grid grid-cols-1 items-start gap-6 lg:grid-cols-[1.25fr_0.95fr]">
          {/* Left / Center: Slanted Citadel Registration Contract */}
          <section
            key={`contract-${shakeTick}`}
            aria-labelledby="ch1-contract-heading"
            className={`relative border-4 border-[#050608] bg-[#f5efe0] p-5 text-[#12131a] shadow-[8px_8px_0_#ff007f] sm:p-7 ${
              shakeTick > 0 ? 'ch1-screen-shake' : ''
            } lg:-rotate-1`}
          >
            {/* Parchment Header */}
            <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b-3 border-[#050608] pb-3">
              <div>
                <div className="font-mono text-[11px] font-bold tracking-[0.16em] text-[#ff007f] uppercase">
                  Citadel Registration Contract · Form B7-01
                </div>
                <h2
                  id="ch1-contract-heading"
                  className="m-0 font-['Chakra_Petch',sans-serif] text-2xl font-bold text-[#0b0c10] uppercase"
                >
                  {currentRound.clauseCode}: {currentRound.heading[mode]}
                </h2>
              </div>
              <span className="border-2 border-[#050608] bg-[#ffb800] px-2.5 py-1 font-mono text-[11px] font-bold uppercase">
                Round {currentRound.roundNum} / 4
              </span>
            </div>

            {/* Previously Sealed Clauses Mini Log */}
            {state.roundIndex > 0 && (
              <div className="mb-4 flex flex-col gap-1.5 border-2 border-dashed border-[#050608]/35 bg-[#ebe3d0] p-3">
                <div className="font-mono text-[10px] font-bold tracking-wider text-[#0f5132] uppercase">
                  Previously Sealed Clauses
                </div>
                {CH1_ROUNDS.slice(0, state.roundIndex).map((prevRound) => (
                  <div key={prevRound.id} className="text-xs leading-snug text-[#1c1d24]">
                    <strong className="font-mono text-[#0b0c10]">[{prevRound.badgeLabel}]</strong>{' '}
                    {prevRound.rewrittenClause[mode]}
                  </div>
                ))}
              </div>
            )}

            {/* Step 1 Prompt Banner */}
            {!isRoundSealed && (
              <div className="mb-3 flex flex-wrap items-center gap-2 font-mono text-xs font-bold uppercase">
                <span
                  className={`px-2 py-0.5 ${
                    state.isRedacted
                      ? 'bg-[#062623] text-[#00e5cc]'
                      : 'bg-[#ff007f] text-white'
                  }`}
                >
                  {state.isRedacted
                    ? 'STEP 2 · REWRITE'
                    : 'STEP 1 · REDACT'}
                </span>
                <span className="text-[#23242d]">
                  {state.isRedacted
                    ? 'Forgery slashed! Pick the matching Chapter 1 Inkwell bottle →'
                    : 'Click the forged phrase inside the clause below to slash it.'}
                </span>
              </div>
            )}

            {/* Active Clause Text with Clickable Segments */}
            <div className="relative border-3 border-[#050608] bg-white/85 p-4 text-base leading-relaxed font-medium text-[#12131a] sm:text-lg">
              {currentRound.segments.map((seg) => {
                if (seg.isForged) {
                  return (
                    <button
                      key={seg.id}
                      type="button"
                      data-testid="ch1-forged-phrase"
                      onClick={handleRedactClick}
                      disabled={isRoundSealed}
                      className={`relative mx-0.5 inline cursor-pointer border-2 px-1.5 py-0.5 text-left font-bold transition-colors ${
                        state.isRedacted || isRoundSealed
                          ? 'border-[#ff007f] bg-[#ff007f]/15 text-[#6b0d3d]'
                          : 'border-dashed border-[#ff007f] bg-[#fff0f6] text-[#12131a] hover:bg-[#ffe0ee]'
                      }`}
                    >
                      {seg.text[mode]}
                      {(state.isRedacted || isRoundSealed) && (
                        <svg
                          viewBox="0 0 400 32"
                          preserveAspectRatio="none"
                          className="pointer-events-none absolute inset-0 h-full w-full"
                          aria-hidden="true"
                        >
                          <line
                            x1="0"
                            y1="16"
                            x2="400"
                            y2="14"
                            stroke="#ff007f"
                            strokeWidth="6"
                            strokeLinecap="round"
                            className="ch1-strikethrough"
                          />
                        </svg>
                      )}
                    </button>
                  );
                }

                // In G2G3 mode, surrounding valid clauses act as interactive distractors
                if (mode === 'G2G3' && !isRoundSealed && !state.isRedacted && seg.distractorNote) {
                  return (
                    <button
                      key={seg.id}
                      type="button"
                      onClick={() => setDistractorNote(seg.distractorNote ?? null)}
                      className="inline cursor-pointer border-0 bg-transparent p-0 text-left font-medium text-[#12131a] hover:bg-[#ffb800]/20"
                    >
                      {seg.text[mode]}
                    </button>
                  );
                }

                return <span key={seg.id}>{seg.text[mode]}</span>;
              })}
            </div>

            {distractorNote && !state.isRedacted && (
              <div
                role="status"
                className="mt-3 border-l-4 border-[#ffb800] bg-[#fff8dc] px-3 py-2 font-mono text-xs text-[#2b2005]"
              >
                <strong>Check closer:</strong> {distractorNote}
              </div>
            )}

            {/* Wrong Ink Blot Splatter + Retry Hint */}
            {activeBlot && !isRoundSealed && (
              <div
                role="alert"
                data-testid="ch1-wrong-blot"
                className="mt-4 flex flex-wrap items-center gap-3 border-3 border-[#050608] bg-[#1b0b14] p-3 text-[#f4f1ea]"
              >
                <InkBlotSplatterSvg colorHex={activeBlot.colorHex} />
                <div className="min-w-0 flex-1">
                  <div className="font-mono text-xs font-bold text-[#ff007f] uppercase">
                    Ink Mismatch! Try another bottle
                  </div>
                  <p className="m-0 mt-1 text-sm text-[#f4f1ea]">{activeBlot.message}</p>
                </div>
              </div>
            )}

            {/* Correct Ink Sealed Overlay + Handwriting Line + Takeaway + Cast/KOMA Reactions */}
            {isRoundSealed && (
              <div
                data-testid="ch1-sealed-panel"
                className="mt-5 flex flex-col gap-4 border-3 border-[#050608] bg-[#0b0c10] p-4 text-[#f4f1ea]"
              >
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div className="min-w-0 flex-1">
                    <div className="font-mono text-[11px] font-bold tracking-[0.14em] uppercase" style={{ color: correctBottle.colorHex }}>
                      Rewritten Principle · {currentRound.badgeLabel}
                    </div>
                    <p
                      data-testid="ch1-rewritten-clause"
                      className="m-0 mt-1 font-['Space_Grotesk',sans-serif] text-base font-semibold leading-snug"
                      style={{ color: correctBottle.colorHex }}
                    >
                      {currentRound.rewrittenClause[mode]}
                    </p>
                    {/* Animated stroke-dasharray fountain pen flourish */}
                    <svg viewBox="0 0 420 18" className="mt-2 h-4 w-full" aria-hidden="true">
                      <path
                        d="M2 10 Q 90 2, 190 11 T 418 7"
                        fill="none"
                        stroke={correctBottle.colorHex}
                        strokeWidth="3.2"
                        strokeLinecap="round"
                        className="ch1-handwriting"
                      />
                    </svg>
                  </div>
                  <WaxSealStampSvg colorHex={correctBottle.colorHex} />
                </div>

                {/* 2-Sentence Textbook Takeaway */}
                <div className="border-l-4 border-[#00e5cc] bg-[#131a24] p-3 text-sm text-[#f4f1ea]">
                  <div className="mb-1 font-mono text-[11px] font-bold tracking-wider text-[#00e5cc] uppercase">
                    Textbook Takeaway
                  </div>
                  <p className="m-0">{currentRound.takeaway[mode]}</p>
                </div>

                {/* Cast Reaction Bubble */}
                <div className="flex flex-wrap items-center gap-3 border-2 border-white/20 bg-[#13161f] p-3">
                  <div className="w-20 shrink-0">
                    <CastSilhouetteCard
                      member={CAST_MEMBERS[currentRound.castReaction.speaker]}
                      mode="portrait"
                      difficulty={lowerMode}
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div
                      className="font-mono text-xs font-bold uppercase"
                      style={{ color: CAST_MEMBERS[currentRound.castReaction.speaker].accentHex }}
                    >
                      {CAST_MEMBERS[currentRound.castReaction.speaker].name} ·{' '}
                      {CAST_MEMBERS[currentRound.castReaction.speaker].archetype}
                    </div>
                    <p className="m-0 mt-1 text-sm text-[#f4f1ea]">
                      &ldquo;{currentRound.castReaction.line[mode]}&rdquo;
                    </p>
                  </div>
                </div>

                {/* KOMA Glitch Reaction (Round 1) */}
                {currentRound.komaReaction && (
                  <div className="flex flex-wrap items-center gap-3 border-2 border-[#ff007f] bg-[#210714] p-3">
                    <KomaMascot mood={currentRound.komaReaction.mood} size={76} />
                    <div className="min-w-0 flex-1">
                      <div className="font-mono text-xs font-bold text-[#ff007f] uppercase">
                        KOMA · Glitching
                      </div>
                      <p className="m-0 mt-1 text-sm text-white">
                        &ldquo;{currentRound.komaReaction.line[mode]}&rdquo;
                      </p>
                    </div>
                  </div>
                )}

                <div className="flex justify-end">
                  <button
                    type="button"
                    className="btn-noir btn-noir--cyan px-5 py-2.5"
                    onClick={handleAdvanceRound}
                  >
                    {state.roundIndex + 1 < CH1_ROUNDS.length
                      ? `Next Forged Clause (${state.roundIndex + 2}/4) →`
                      : 'Shatter Vault Seal #1 →'}
                  </button>
                </div>
              </div>
            )}
          </section>

          {/* Right / Bottom: 4-Bottle Neon Inkwell Palette */}
          <aside
            aria-labelledby="ch1-inkwell-heading"
            className="flex flex-col gap-3 border-3 border-[#f4f1ea] bg-[#13161f] p-4 shadow-[6px_6px_0_#050608]"
          >
            <div className="border-b-2 border-white/15 pb-2.5">
              <span className="font-mono text-[11px] font-bold tracking-[0.14em] text-[#ffb800] uppercase">
                Chapter 1 Inkwell Palette
              </span>
              <h2
                id="ch1-inkwell-heading"
                className="m-0 font-['Chakra_Petch',sans-serif] text-xl font-bold text-[#f4f1ea] uppercase"
              >
                Pick the True Attribute Ink
              </h2>
              <p className="m-0 mt-1 font-mono text-[11px] text-[#c8c2b6]">
                {state.isRedacted && !isRoundSealed
                  ? 'Pen loaded! Choose the bottle that fixes this clause.'
                  : isRoundSealed
                    ? state.roundIndex + 1 < CH1_ROUNDS.length
                      ? 'Clause sealed! Advance to the next forgery.'
                      : 'All 4 clauses sealed! Click Shatter Vault Seal #1 →'
                    : 'Locked until Step 1: click the forged phrase on the contract first.'}
              </p>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-1">
              {INKWELL_BOTTLES.map((bottle) => {
                const isSelectedCorrect = isRoundSealed && currentRound.correctInkwell === bottle.id;
                const isDisabled = !state.isRedacted || isRoundSealed;
                return (
                  <button
                    key={bottle.id}
                    type="button"
                    data-testid={`inkwell-${bottle.id}`}
                    disabled={isDisabled}
                    onClick={() => handleSelectInkwell(bottle)}
                    className={`flex items-center gap-3 border-3 p-3 text-left transition-transform ${
                      isSelectedCorrect
                        ? 'bg-[#0c2321] shadow-[4px_4px_0_#00e5cc]'
                        : isDisabled
                          ? 'border-white/15 bg-[#0b0c10] opacity-65'
                          : 'cursor-pointer bg-[#0d1018] shadow-[4px_4px_0_#050608] hover:-translate-x-0.5 hover:-translate-y-0.5 hover:bg-[#181e2c]'
                    }`}
                    style={{
                      borderColor: isSelectedCorrect
                        ? bottle.colorHex
                        : isDisabled
                          ? undefined
                          : bottle.colorHex,
                    }}
                  >
                    <InkwellBottleSvg bottle={bottle} selected={isSelectedCorrect} />
                    <div className="min-w-0 flex-1">
                      <div
                        className="font-['Chakra_Petch',sans-serif] text-base font-bold uppercase"
                        style={{ color: bottle.colorHex }}
                      >
                        {bottle.title}
                      </div>
                      <div className="text-xs text-[#f4f1ea]">{bottle.subtitle}</div>
                      {mode === 'G1' && (
                        <div className="mt-1 inline-block border border-white/25 bg-[#1b202d] px-1.5 py-0.5 font-mono text-[10px] font-bold text-[#ffb800] uppercase">
                          Icon Cue: {bottle.g1Cue}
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
          title="CHAMBER 01 // THE INK MANIFESTO"
          beats={createCh1IntroBeats(mode)}
          difficultyMode={mode}
          skippable
          skipLabel="Skip Intro"
          completeLabel="PICK UP THE PEN"
          onComplete={() => setState((prev) => ({ ...prev, stage: 'playing' }))}
          onSkip={() => setState((prev) => ({ ...prev, stage: 'playing' }))}
        />
      )}
    </div>
  );
}
