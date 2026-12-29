import { useEffect, useMemo, useRef, useState } from 'react';
import {
  CAST_MEMBERS,
  getSpeakerMeta,
  resolveCopy,
  type CutsceneBeat,
  type DifficultyMode,
  type LocalizedCopy,
} from '../data/storyData';
import { CastSilhouetteCard } from './CastSilhouetteCard';
import { KomaMascot } from './KomaMascot';
import { toLowerDifficulty, type DifficultyModeUpper } from '../types/simulation';

export interface CutsceneChoiceOption {
  id: string;
  tag?: string;
  label: string;
  description?: LocalizedCopy | string;
  tone?: 'gold' | 'cyan' | 'magenta';
}

export interface CutscenePlayerProps {
  title: string;
  beats: CutsceneBeat[];
  difficulty?: DifficultyMode;
  difficultyMode?: DifficultyModeUpper;
  skippable?: boolean;
  skipLabel?: string;
  completeLabel?: string;
  choicesPrompt?: LocalizedCopy | string;
  choices?: CutsceneChoiceOption[];
  onChoiceSelect?: (choiceId: string) => void;
  onComplete: () => void;
  onSkip?: () => void;
}

export function CutscenePlayer({
  title,
  beats,
  difficulty = 'g2g3',
  difficultyMode,
  skippable = true,
  skipLabel = 'Skip Briefing',
  completeLabel = 'Continue',
  choicesPrompt,
  choices,
  onChoiceSelect,
  onComplete,
  onSkip,
}: CutscenePlayerProps) {
  const resolvedDifficulty = difficultyMode ? toLowerDifficulty(difficultyMode) : difficulty;
  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const [beatIndex, setBeatIndex] = useState(0);
  const [typedCount, setTypedCount] = useState(0);

  const safeBeats = useMemo<CutsceneBeat[]>(
    () =>
      beats.length > 0
        ? beats
        : [
            {
              id: 'empty-fallback',
              speaker: 'koma',
              komaMood: 'smirk',
              text: 'Transmission complete.',
            },
          ],
    [beats],
  );

  const currentBeat = safeBeats[Math.min(beatIndex, safeBeats.length - 1)];
  const fullText = resolveCopy(currentBeat.text, resolvedDifficulty);
  const isLastBeat = beatIndex >= safeBeats.length - 1;
  const isTyping = typedCount < fullText.length;
  const showChoices = Boolean(isLastBeat && !isTyping && choices && choices.length > 0);
  const speakerMeta = getSpeakerMeta(currentBeat.speaker);

  // Open native modal dialog cleanly with fallback for jsdom / older environments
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

  // Typewriter progression (instant under reduced-motion preference or empty customStage beats)
  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced || fullText.length === 0 || currentBeat.customStage) {
      setTypedCount(fullText.length);
      return;
    }

    setTypedCount(0);
    const timer = window.setInterval(() => {
      setTypedCount((prev) => {
        if (prev + 2 >= fullText.length) {
          window.clearInterval(timer);
          return fullText.length;
        }
        return prev + 2;
      });
    }, 18);
    return () => window.clearInterval(timer);
  }, [beatIndex, fullText, currentBeat.customStage]);

  const handleAdvance = () => {
    if (isTyping) {
      setTypedCount(fullText.length);
      return;
    }
    if (isLastBeat) {
      if (!showChoices) {
        onComplete();
      }
      return;
    }
    setBeatIndex((idx) => idx + 1);
  };

  const handleSkip = () => {
    if (onSkip) {
      onSkip();
    } else {
      onComplete();
    }
  };

  const handleCancel = (e: React.SyntheticEvent<HTMLDialogElement>) => {
    e.preventDefault();
    if (skippable) {
      handleSkip();
    }
  };

  const displayedText = fullText.slice(0, typedCount);

  return (
    <dialog
      ref={dialogRef}
      className="noir-dialog noir-dialog--cutscene"
      aria-labelledby="cutscene-title"
      onCancel={handleCancel}
    >
      <div className="cutscene-header">
        <h1 id="cutscene-title" className="cutscene-header__title">
          {title}
        </h1>
        <div className="cutscene-header__meta">
          <span className="status-chip status-chip--muted">
            {resolvedDifficulty === 'g1' ? 'G1 SIMPLIFIED' : 'G2-G3 STANDARD'}
          </span>
          {skippable && (
            <button type="button" className="btn-noir" onClick={handleSkip}>
              {skipLabel}
            </button>
          )}
        </div>
      </div>

      {currentBeat.customStage ? (
        <div className="min-h-[300px] bg-[#0a0a0f]">{currentBeat.customStage}</div>
      ) : (
        <div className="cutscene-stage">
          <div className="cutscene-portrait">
            {currentBeat.speaker === 'koma' ? (
              <KomaMascot mood={currentBeat.komaMood ?? 'smirk'} size={172} />
            ) : (
              <CastSilhouetteCard
                member={CAST_MEMBERS[currentBeat.speaker]}
                mode="portrait"
                difficulty={resolvedDifficulty}
              />
            )}
            <span
              className="vault-ring-status"
              style={{ borderColor: speakerMeta.accentHex, color: speakerMeta.accentHex }}
            >
              {speakerMeta.role}
            </span>
          </div>

          <div className="cutscene-dialogue">
            {currentBeat.flashBanner && (
              <div className="cutscene-flash-banner" role="alert">
                {currentBeat.flashBanner}
              </div>
            )}

            <div
              className="cutscene-speaker"
              style={{ backgroundColor: speakerMeta.accentHex, color: '#0b0c10' }}
            >
              {currentBeat.speakerLabel ?? speakerMeta.name}
            </div>

            <p className="cutscene-text" aria-live="polite">
              {displayedText}
              {isTyping && <span aria-hidden="true">▌</span>}
            </p>

            {currentBeat.keyRewardLabel && (
              <div className="cutscene-attachment">
                <span className="cutscene-attachment__label">Vault Cipher Unlocked</span>
                <strong>{currentBeat.keyRewardLabel}</strong>
              </div>
            )}

            {currentBeat.memoUnlockTitle && currentBeat.memoUnlockSnippet && (
              <div className="cutscene-attachment cutscene-attachment--memo">
                <span className="cutscene-attachment__label">
                  Wei Jie&apos;s Redacted Dossier Updated · {currentBeat.memoUnlockTitle}
                </span>
                <span>{resolveCopy(currentBeat.memoUnlockSnippet, resolvedDifficulty)}</span>
              </div>
            )}
          </div>
        </div>
      )}

      {showChoices && choices && (
        <div
          className="cutscene-choices"
          role="group"
          aria-label={choicesPrompt ? resolveCopy(choicesPrompt, resolvedDifficulty) : 'Finale choice'}
        >
          {choicesPrompt && (
            <div
              style={{
                gridColumn: '1 / -1',
                fontFamily: 'var(--font-mono)',
                fontSize: '0.82rem',
                color: 'var(--gold-pass)',
                fontWeight: 700,
                textTransform: 'uppercase',
              }}
            >
              {resolveCopy(choicesPrompt, resolvedDifficulty)}
            </div>
          )}
          {choices.map((choice) => (
            <button
              key={choice.id}
              type="button"
              className={`cutscene-choice-btn ${
                choice.tone === 'cyan' ? 'cutscene-choice-btn--cyan' : 'cutscene-choice-btn--gold'
              }`}
              onClick={() => onChoiceSelect?.(choice.id)}
            >
              {choice.tag && (
                <span
                  className="cutscene-choice-btn__tag"
                  style={{ color: choice.tone === 'cyan' ? 'var(--seal-cyan)' : 'var(--gold-pass)' }}
                >
                  {choice.tag}
                </span>
              )}
              <span className="cutscene-choice-btn__label">{choice.label}</span>
              {choice.description && (
                <span className="cutscene-choice-btn__desc">
                  {resolveCopy(choice.description, resolvedDifficulty)}
                </span>
              )}
            </button>
          ))}
        </div>
      )}

      <div className="cutscene-footer">
        <div className="beat-pips" aria-label={`Line ${beatIndex + 1} of ${safeBeats.length}`}>
          {safeBeats.map((b, i) => (
            <span
              key={b.id}
              className={`beat-pip ${
                i < beatIndex ? 'beat-pip--done' : i === beatIndex ? 'beat-pip--active' : ''
              }`}
            />
          ))}
          <span
            style={{
              marginLeft: '0.5rem',
              fontFamily: 'var(--font-mono)',
              fontSize: '0.75rem',
              color: 'var(--paper-muted)',
            }}
          >
            {beatIndex + 1} / {safeBeats.length}
          </span>
        </div>

        <div style={{ display: 'flex', gap: '0.55rem' }}>
          {beatIndex > 0 && (
            <button
              type="button"
              className="btn-noir"
              onClick={() => setBeatIndex((idx) => Math.max(0, idx - 1))}
            >
              Back
            </button>
          )}
          {!showChoices && (
            <button
              type="button"
              className="btn-noir btn-noir--magenta"
              onClick={handleAdvance}
              autoFocus
            >
              {isTyping
                ? 'Reveal Line'
                : currentBeat.ctaLabel ?? (isLastBeat ? completeLabel : 'Next Line')}
            </button>
          )}
        </div>
      </div>
    </dialog>
  );
}
