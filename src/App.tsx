import { useState } from 'react';
import { ChamberRoomShell } from './components/ChamberRoomShell';
import { ClassroomExporter } from './components/ClassroomExporter';
import { CutscenePlayer } from './components/CutscenePlayer';
import { TeacherOverrideModal } from './components/TeacherOverrideModal';
import { VaultDoorHub } from './components/VaultDoorHub';
import {
  CHAPTER_STORY_ARCS,
  PROLOGUE_BRIEFING,
  SERIES_TITLE,
  resolveCopy,
} from './data/storyData';
import { formatKeyLabel, useVaultProgress } from './utils/vaultProgress';

interface ExportModalState {
  chapterNum?: number;
  chapterTitle: string;
  score?: number;
  maxScore?: number;
  reflectionPrompt?: string;
  keyLabel?: string;
  endingBadge?: string | null;
}

export function App() {
  const {
    progress,
    difficulty,
    setDifficulty,
    setVaultChamberUnlocked,
    unlockAllVaultKeys,
    markPrologueSeen,
    resetVaultProgress,
  } = useVaultProgress();

  const [activeChapter, setActiveChapter] = useState<{
    chapterNum: number;
    initialPhase: 'pre' | 'finale';
  } | null>(null);
  const [showPrologue, setShowPrologue] = useState<boolean>(() => !progress.prologueSeen);
  const [showTeacherModal, setShowTeacherModal] = useState(false);
  const [exportState, setExportState] = useState<ExportModalState | null>(null);

  const activeArc = activeChapter
    ? CHAPTER_STORY_ARCS.find((a) => a.chapterNum === activeChapter.chapterNum) ?? null
    : null;

  const handleClosePrologue = () => {
    markPrologueSeen();
    setShowPrologue(false);
  };

  const handleExportFromHub = (chapterNum?: number) => {
    if (chapterNum) {
      const arc = CHAPTER_STORY_ARCS.find((a) => a.chapterNum === chapterNum);
      if (!arc) return;
      setExportState({
        chapterNum,
        chapterTitle: `Ch ${chapterNum}: ${arc.chamberCodename}`,
        reflectionPrompt: resolveCopy(arc.defaultTrial.reflectionPrompt, difficulty),
        keyLabel: progress.unlockedKeys.includes(chapterNum)
          ? formatKeyLabel(chapterNum)
          : undefined,
        endingBadge: progress.endingBadge,
      });
      return;
    }

    const latestKey =
      progress.unlockedKeys.length > 0 ? Math.max(...progress.unlockedKeys) : undefined;
    setExportState({
      chapterTitle: SERIES_TITLE,
      reflectionPrompt:
        difficulty === 'g1'
          ? 'What clue from Wei Jie or KOMA surprised you most so far?'
          : 'Synthesise one key takeaway from your progress across The Civic Vault so far.',
      keyLabel: latestKey ? formatKeyLabel(latestKey) : `0/7 SEALS SHATTERED · IN PROGRESS`,
      endingBadge: progress.endingBadge,
    });
  };

  return (
    <>
      {activeArc && activeChapter ? (
        <ChamberRoomShell
          arc={activeArc}
          difficulty={difficulty}
          initialPhase={activeChapter.initialPhase}
          onExitToHub={() => setActiveChapter(null)}
          onOpenExporter={(payload) => setExportState(payload)}
        />
      ) : (
        <VaultDoorHub
          progress={progress}
          difficulty={difficulty}
          onDifficultyChange={setDifficulty}
          onReplayPrologue={() => setShowPrologue(true)}
          onEnterChamber={(chapterNum) =>
            setActiveChapter({ chapterNum, initialPhase: 'pre' })
          }
          onExportChapter={handleExportFromHub}
          onOpenTeacherOverride={() => setShowTeacherModal(true)}
          onLaunchFinale={() => setActiveChapter({ chapterNum: 7, initialPhase: 'finale' })}
        />
      )}

      {showPrologue && (
        <CutscenePlayer
          title="KOMA BRIEFING // PROLOGUE"
          beats={PROLOGUE_BRIEFING}
          difficulty={difficulty}
          skippable
          skipLabel="Skip Briefing"
          completeLabel="Enter The Civic Vault"
          onComplete={handleClosePrologue}
          onSkip={handleClosePrologue}
        />
      )}

      {showTeacherModal && (
        <TeacherOverrideModal
          progress={progress}
          onToggleChamber={setVaultChamberUnlocked}
          onUnlockAll={unlockAllVaultKeys}
          onLaunchFinale={() => setActiveChapter({ chapterNum: 7, initialPhase: 'finale' })}
          onResetAll={resetVaultProgress}
          onClose={() => setShowTeacherModal(false)}
        />
      )}

      {exportState && (
        <ClassroomExporter
          chapterTitle={exportState.chapterTitle}
          chapterNum={exportState.chapterNum}
          score={exportState.score}
          maxScore={exportState.maxScore}
          difficulty={difficulty}
          reflectionPrompt={exportState.reflectionPrompt}
          keyLabel={exportState.keyLabel}
          endingBadge={exportState.endingBadge}
          unlockedKeysCount={progress.unlockedKeys.length}
          onClose={() => setExportState(null)}
        />
      )}
    </>
  );
}

export default App;
