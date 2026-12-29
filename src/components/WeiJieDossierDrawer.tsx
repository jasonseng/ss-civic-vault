import {
  CAST_LIST,
  CHAPTER_STORY_ARCS,
  resolveCopy,
  type DifficultyMode,
} from '../data/storyData';
import type { VaultProgressState } from '../utils/vaultProgress';
import { CastSilhouetteCard } from './CastSilhouetteCard';

export interface WeiJieDossierDrawerProps {
  progress: VaultProgressState;
  difficulty: DifficultyMode;
  defaultOpen?: boolean;
}

export function WeiJieDossierDrawer({
  progress,
  difficulty,
  defaultOpen = false,
}: WeiJieDossierDrawerProps) {
  const decodedCount = progress.unlockedMemos.length;

  return (
    <details className="dossier-drawer" open={defaultOpen || undefined}>
      <summary className="dossier-drawer__summary">
        <span className="dossier-drawer__lead">Wei Jie&apos;s Redacted Dossier</span>
        <span className={`status-chip ${decodedCount === 7 ? 'status-chip--cyan' : 'status-chip--gold'}`}>
          {decodedCount} / 7 Clues Decoded
        </span>
      </summary>

      <div className="dossier-drawer__body">
        <section aria-labelledby="dossier-memos-heading">
          <div className="section-header">
            <h2 id="dossier-memos-heading" className="section-title">
              Recovered Archive Memos
            </h2>
            <span className="section-meta">
              {difficulty === 'g1'
                ? 'Clear each room to unlock Wei Jie’s notes.'
                : 'Shatter Cipher Seals 1–7 to decrypt classified fragments.'}
            </span>
          </div>

          <div className="memo-grid">
            {CHAPTER_STORY_ARCS.map((arc) => {
              const isUnlocked = progress.unlockedMemos.includes(arc.chapterNum);
              return (
                <article
                  key={arc.redactedMemo.code}
                  className={`memo-card ${isUnlocked ? 'memo-card--unlocked' : 'memo-card--locked'}`}
                  data-memo-ch={arc.chapterNum}
                >
                  <div className="memo-card__header">
                    <span style={{ color: isUnlocked ? 'var(--cast-weijie)' : 'var(--paper-dim)' }}>
                      {arc.redactedMemo.code}
                    </span>
                    <span>{isUnlocked ? 'DECRYPTED' : 'REDACTED'}</span>
                  </div>
                  <h3 className="memo-card__title">
                    {isUnlocked
                      ? arc.redactedMemo.title
                      : `File #0${arc.chapterNum} · [CLASSIFIED]`}
                  </h3>
                  {isUnlocked ? (
                    <>
                      <p className="memo-card__body">
                        {resolveCopy(arc.redactedMemo.body, difficulty)}
                      </p>
                      <span
                        style={{
                          fontFamily: 'var(--font-mono)',
                          fontSize: '0.68rem',
                          color: 'var(--paper-dim)',
                        }}
                      >
                        LOGGED: {arc.redactedMemo.timestamp}
                      </span>
                    </>
                  ) : (
                    <>
                      <span className="memo-redacted-bar" aria-label="Redacted content">
                        ████████ CLASSIFIED · SEAL {arc.chapterNum} ████████
                      </span>
                      <p className="memo-card__body">
                        {resolveCopy(arc.redactedMemo.redactionHint, difficulty)}
                      </p>
                    </>
                  )}
                </article>
              );
            })}
          </div>
        </section>

        <section aria-labelledby="dossier-cast-heading">
          <div className="section-header">
            <h2 id="dossier-cast-heading" className="section-title">
              Trapped Cohort · 5 Cast Files
            </h2>
            <span className="section-meta">Recurring Civic Vault Silhouettes</span>
          </div>

          <div className="cast-grid">
            {CAST_LIST.map((member) => (
              <CastSilhouetteCard
                key={member.id}
                member={member}
                mode="dossier"
                difficulty={difficulty}
              />
            ))}
          </div>
        </section>
      </div>
    </details>
  );
}
