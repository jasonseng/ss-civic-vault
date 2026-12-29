import { useState } from 'react';
import { getRegisteredChapterEntry, type ChapterModuleProps } from '../chapters/chapterRegistry';
import {
  CHAPTER_7_FINALE,
  resolveCopy,
  type ChapterStoryArc,
  type DifficultyMode,
} from '../data/storyData';
import { toUpperDifficulty, type StudentSubmissionData } from '../types/simulation';
import { recordFinaleChoice, unlockVaultKey } from '../utils/vaultProgress';
import { CutscenePlayer } from './CutscenePlayer';

export interface ChamberRoomShellProps {
  arc: ChapterStoryArc;
  difficulty: DifficultyMode;
  initialPhase?: 'pre' | 'play' | 'post' | 'finale';
  onExitToHub: () => void;
  onOpenExporter: (payload: {
    chapterNum?: number;
    chapterTitle?: string;
    score?: number;
    maxScore?: number;
    reflectionPrompt?: string;
    keyLabel?: string;
    endingBadge?: string | null;
    submission?: StudentSubmissionData;
  }) => void;
}

function DefaultChamberTrial({ arc, difficulty, onComplete }: ChapterModuleProps) {
  const questions = arc.defaultTrial.questions;
  const [qIdx, setQIdx] = useState(0);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [score, setScore] = useState(0);

  const q = questions[qIdx];
  const selectedOpt = q.options.find((o) => o.id === selectedId) ?? null;

  const handleSelect = (optionId: string, isCorrect: boolean) => {
    if (selectedId) return;
    setSelectedId(optionId);
    if (isCorrect) {
      setScore((prev) => prev + 1);
    }
  };

  const handleNext = () => {
    if (qIdx + 1 < questions.length) {
      setQIdx((prev) => prev + 1);
      setSelectedId(null);
      return;
    }
    onComplete({ score, maxScore: questions.length });
  };

  return (
    <section className="trial-card" aria-labelledby="chamber-trial-heading">
      <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.5rem' }}>
        <span className="status-chip status-chip--gold">
          Check {qIdx + 1} / {questions.length}
        </span>
        <span className="status-chip status-chip--muted">{arc.keyMeta.label}</span>
      </div>

      <h2 id="chamber-trial-heading" className="trial-card__title">
        {resolveCopy(arc.defaultTrial.title, difficulty)}
      </h2>

      <p style={{ margin: 0, color: 'var(--paper-muted)', fontSize: '0.92rem' }}>
        {resolveCopy(arc.defaultTrial.brief, difficulty)}
      </p>

      <p className="trial-card__prompt">{resolveCopy(q.prompt, difficulty)}</p>

      <div className="trial-options">
        {q.options.map((opt) => {
          const isChosen = selectedId === opt.id;
          const stateClass = selectedId
            ? opt.isCorrect
              ? 'trial-option--correct'
              : isChosen
                ? 'trial-option--wrong'
                : ''
            : '';
          return (
            <button
              key={opt.id}
              type="button"
              className={`trial-option ${stateClass}`}
              disabled={Boolean(selectedId)}
              onClick={() => handleSelect(opt.id, opt.isCorrect)}
            >
              <strong>{resolveCopy(opt.label, difficulty)}</strong>
            </button>
          );
        })}
      </div>

      {selectedOpt && (
        <div
          className={`trial-feedback ${selectedOpt.isCorrect ? '' : 'trial-feedback--wrong'}`}
          role="status"
        >
          <strong>{selectedOpt.isCorrect ? 'SEAL CRACKED: ' : 'HOLD UP: '}</strong>
          {resolveCopy(selectedOpt.feedback, difficulty)}
        </div>
      )}

      <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '0.25rem' }}>
        <button
          type="button"
          className="btn-noir btn-noir--cyan"
          disabled={!selectedId}
          onClick={handleNext}
        >
          {qIdx + 1 < questions.length ? 'Next Security Check' : `Shatter Seal ${arc.chapterNum}`}
        </button>
      </div>
    </section>
  );
}

type ChamberPhase = 'pre' | 'play' | 'post' | 'finale' | 'solo_bad_end' | 'true_end';

export function ChamberRoomShell({
  arc,
  difficulty,
  initialPhase = 'pre',
  onExitToHub,
  onOpenExporter,
}: ChamberRoomShellProps) {
  const [phase, setPhase] = useState<ChamberPhase>(initialPhase);
  const [result, setResult] = useState<{ score: number; maxScore: number }>({
    score: arc.defaultTrial.questions.length,
    maxScore: arc.defaultTrial.questions.length,
  });

  const entry = getRegisteredChapterEntry(arc.chapterNum);
  const ActiveTrial = entry?.component ?? DefaultChamberTrial;
  const difficultyMode = toUpperDifficulty(difficulty);

  if (entry?.selfContainedLifecycle) {
    const SelfContained = entry.component;
    return (
      <SelfContained
        arc={arc}
        difficulty={difficulty}
        difficultyMode={difficultyMode}
        onComplete={(payload) => {
          setResult({ score: payload.score, maxScore: payload.maxScore });
          unlockVaultKey(arc.chapterNum);
        }}
        onSubmitData={(submission) => {
          onOpenExporter({ submission });
          onExitToHub();
        }}
        onExit={onExitToHub}
      />
    );
  }

  const handleTrialComplete = (payload: { score: number; maxScore: number }) => {
    setResult({ score: payload.score, maxScore: payload.maxScore });
    // Contract call: unlocks key, dossier memo, and Ch 4 mid-season twist flag
    unlockVaultKey(arc.chapterNum);
    setPhase('post');
  };

  const handleFinaleChoice = (choiceId: string) => {
    if (choiceId === 'solo_golden_pass') {
      recordFinaleChoice('solo_trap_previewed');
      setPhase('solo_bad_end');
      return;
    }
    recordFinaleChoice('escaped_together');
    setPhase('true_end');
  };

  const openChapterExport = (endingBadge: string | null) => {
    onOpenExporter({
      chapterNum: arc.chapterNum,
      chapterTitle: `Ch ${arc.chapterNum}: ${arc.chamberCodename}`,
      score: result.score,
      maxScore: result.maxScore,
      reflectionPrompt: resolveCopy(arc.defaultTrial.reflectionPrompt, difficulty),
      keyLabel: arc.keyMeta.exportLabel,
      endingBadge,
    });
  };

  return (
    <div className="app-shell chamber-shell">
      <header className="chamber-shell__topbar">
        <div>
          <span className="brand-eyebrow">
            Chamber 0{arc.chapterNum} · {arc.issue}
          </span>
          <h1 className="brand-title" style={{ fontSize: 'clamp(1.25rem, 2.3vw, 1.75rem)' }}>
            {arc.chamberCodename}
          </h1>
          <p className="brand-subtitle">{arc.syllabusTitle}</p>
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem' }}>
          <span className="status-chip status-chip--muted">
            {difficulty === 'g1' ? 'G1 SIMPLIFIED' : 'G2-G3 STANDARD'}
          </span>
          <button type="button" className="btn-noir" onClick={() => setPhase('pre')}>
            Replay Hook
          </button>
          <button type="button" className="btn-noir" onClick={onExitToHub}>
            Back to Vault Door
          </button>
        </div>
      </header>

      <main>
        <ActiveTrial
          arc={arc}
          difficulty={difficulty}
          onComplete={handleTrialComplete}
          onExit={onExitToHub}
        />
      </main>

      {phase === 'pre' && (
        <CutscenePlayer
          title={`CHAMBER 0${arc.chapterNum} // PRE-ROOM HOOK`}
          beats={arc.preRoomHook}
          difficulty={difficulty}
          skippable
          skipLabel="Skip Hook"
          completeLabel="Enter Chamber"
          onComplete={() => setPhase('play')}
          onSkip={() => setPhase('play')}
        />
      )}

      {phase === 'post' && (
        <CutscenePlayer
          title={`SEAL 0${arc.chapterNum} SHATTERED // CLIFFHANGER`}
          beats={arc.postRoomCliffhanger}
          difficulty={difficulty}
          skippable
          skipLabel="Skip to Next Step"
          completeLabel={arc.isFinale ? 'Proceed to Final Choice' : 'Export Classroom PNG'}
          onComplete={() => {
            if (arc.isFinale) {
              setPhase('finale');
            } else {
              openChapterExport(null);
              onExitToHub();
            }
          }}
          onSkip={() => {
            if (arc.isFinale) {
              setPhase('finale');
            } else {
              openChapterExport(null);
              onExitToHub();
            }
          }}
        />
      )}

      {phase === 'finale' && (
        <CutscenePlayer
          title="CHAPTER 7 // FINALE CHOICE"
          beats={[
            {
              id: 'finale-prompt',
              speaker: 'koma',
              komaMood: 'glitch',
              flashBanner: 'FINAL VERDICT · GOLDEN PASS VS. FREEDOM TOGETHER',
              text: CHAPTER_7_FINALE.prompt,
            },
          ]}
          difficulty={difficulty}
          skippable={false}
          choicesPrompt={CHAPTER_7_FINALE.prompt}
          choices={CHAPTER_7_FINALE.choices}
          onChoiceSelect={handleFinaleChoice}
          onComplete={() => undefined}
        />
      )}

      {phase === 'solo_bad_end' && (
        <CutscenePlayer
          title="BAD END PREVIEW // SOLO GOLDEN PASS"
          beats={CHAPTER_7_FINALE.soloBadEndBeats}
          difficulty={difficulty}
          skippable
          skipLabel="Rewind Choice"
          completeLabel="Rewind to Finale Choice"
          onComplete={() => setPhase('finale')}
          onSkip={() => setPhase('finale')}
        />
      )}

      {phase === 'true_end' && (
        <CutscenePlayer
          title="TRUE END // ESCAPED"
          beats={CHAPTER_7_FINALE.trueEndBeats}
          difficulty={difficulty}
          skippable
          skipLabel="Export ESCAPED PNG"
          completeLabel="Export ESCAPED PNG"
          onComplete={() => {
            openChapterExport('ESCAPED');
            onExitToHub();
          }}
          onSkip={() => {
            openChapterExport('ESCAPED');
            onExitToHub();
          }}
        />
      )}
    </div>
  );
}
