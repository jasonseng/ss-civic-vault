import { useEffect, useRef } from 'react';
import { CHAPTER_STORY_ARCS } from '../data/storyData';
import type { VaultProgressState } from '../utils/vaultProgress';

export interface TeacherOverrideModalProps {
  progress: VaultProgressState;
  onToggleChamber: (chapterNum: number, unlocked: boolean) => void;
  onUnlockAll: () => void;
  onLaunchFinale: () => void;
  onResetAll: () => void;
  onClose: () => void;
}

export function TeacherOverrideModal({
  progress,
  onToggleChamber,
  onUnlockAll,
  onLaunchFinale,
  onResetAll,
  onClose,
}: TeacherOverrideModalProps) {
  const dialogRef = useRef<HTMLDialogElement | null>(null);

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

  return (
    <dialog
      ref={dialogRef}
      className="noir-dialog noir-dialog--teacher"
      aria-labelledby="teacher-override-title"
      onCancel={() => onClose()}
    >
      <div className="cutscene-header">
        <h1
          id="teacher-override-title"
          className="cutscene-header__title"
          style={{ color: 'var(--gold-pass)' }}
        >
          Teacher Override · Classroom Projection
        </h1>
        <button type="button" className="btn-noir" onClick={onClose}>
          Close
        </button>
      </div>

      <div className="teacher-body">
        <p style={{ margin: 0, fontSize: '0.88rem', color: 'var(--paper-muted)' }}>
          Toggle individual chamber seals on or off during live classroom lessons. Toggling Chamber 4
          immediately triggers the <strong>&ldquo;THE GOLDEN PASS IS A TRAP&rdquo;</strong> reveal
          banner. Changes persist locally under <code>ss_trials_vault_progress</code>.
        </p>

        <div className="teacher-list">
          {CHAPTER_STORY_ARCS.map((arc) => {
            const isUnlocked = progress.unlockedKeys.includes(arc.chapterNum);
            return (
              <div key={arc.chapterNum} className="teacher-row">
                <div className="teacher-row__info">
                  <span className="teacher-row__title">
                    Ch {arc.chapterNum}: {arc.chamberCodename}
                  </span>
                  <span className="teacher-row__key">{arc.keyMeta.label}</span>
                </div>
                <button
                  type="button"
                  className={`btn-noir ${isUnlocked ? 'btn-noir--cyan' : ''}`}
                  aria-pressed={isUnlocked}
                  onClick={() => onToggleChamber(arc.chapterNum, !isUnlocked)}
                >
                  {isUnlocked ? 'Shattered' : 'Locked'}
                </button>
              </div>
            );
          })}
        </div>

        <div className="teacher-actions">
          <button type="button" className="btn-noir btn-noir--gold" onClick={onUnlockAll}>
            Unlock All 7 Chambers
          </button>
          <button
            type="button"
            className="btn-noir btn-noir--magenta"
            onClick={() => {
              onClose();
              onLaunchFinale();
            }}
          >
            Preview Ch 7 Finale Choice
          </button>
          <button type="button" className="btn-noir btn-noir--danger" onClick={onResetAll}>
            Reset All Progress
          </button>
        </div>
      </div>
    </dialog>
  );
}
