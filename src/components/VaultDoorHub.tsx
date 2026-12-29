import {
  CHAPTER_4_TWIST_BANNER,
  CHAPTER_STORY_ARCS,
  LOCKDOWN_COUNTDOWN_LABEL,
  SERIES_TITLE,
  VAULT_KEYS,
  resolveCopy,
  type DifficultyMode,
} from '../data/storyData';
import type { VaultProgressState } from '../utils/vaultProgress';
import { KomaMascot, type KomaMood } from './KomaMascot';
import { WeiJieDossierDrawer } from './WeiJieDossierDrawer';

export interface VaultDoorHubProps {
  progress: VaultProgressState;
  difficulty: DifficultyMode;
  onDifficultyChange: (mode: DifficultyMode) => void;
  onReplayPrologue: () => void;
  onEnterChamber: (chapterNum: number) => void;
  onExportChapter: (chapterNum?: number) => void;
  onOpenTeacherOverride: () => void;
  onLaunchFinale: () => void;
}

function getKomaHubMood(progress: VaultProgressState): KomaMood {
  if (progress.endingBadge === 'ESCAPED') return 'defeated';
  if (progress.unlockedKeys.length >= 6) return 'alarmed';
  if (progress.twistRevealed) return 'glitch';
  return 'smirk';
}

function getRingSegmentPath(
  cx: number,
  cy: number,
  innerR: number,
  outerR: number,
  startDeg: number,
  endDeg: number,
): string {
  const rad = (deg: number) => ((deg - 90) * Math.PI) / 180;
  const x1 = cx + outerR * Math.cos(rad(startDeg));
  const y1 = cy + outerR * Math.sin(rad(startDeg));
  const x2 = cx + outerR * Math.cos(rad(endDeg));
  const y2 = cy + outerR * Math.sin(rad(endDeg));
  const x3 = cx + innerR * Math.cos(rad(endDeg));
  const y3 = cy + innerR * Math.sin(rad(endDeg));
  const x4 = cx + innerR * Math.cos(rad(startDeg));
  const y4 = cy + innerR * Math.sin(rad(startDeg));
  return [
    `M ${x1.toFixed(2)} ${y1.toFixed(2)}`,
    `A ${outerR} ${outerR} 0 0 1 ${x2.toFixed(2)} ${y2.toFixed(2)}`,
    `L ${x3.toFixed(2)} ${y3.toFixed(2)}`,
    `A ${innerR} ${innerR} 0 0 0 ${x4.toFixed(2)} ${y4.toFixed(2)}`,
    'Z',
  ].join(' ');
}

export function VaultDoorHub({
  progress,
  difficulty,
  onDifficultyChange,
  onReplayPrologue,
  onEnterChamber,
  onExportChapter,
  onOpenTeacherOverride,
  onLaunchFinale,
}: VaultDoorHubProps) {
  const unlockedCount = progress.unlockedKeys.length;
  const komaMood = getKomaHubMood(progress);
  const highestUnlocked = unlockedCount > 0 ? Math.max(...progress.unlockedKeys) : 0;

  return (
    <div className="app-shell">
      <a href="#vault-main" className="skip-link visually-hidden">
        Skip to Master Vault Door
      </a>

      <header className="vault-header">
        <div className="brand-lockup">
          <span className="brand-eyebrow">Sub-Level B7 · Sec 3 Social Studies Escape Shell</span>
          <h1 className="brand-title">{SERIES_TITLE}</h1>
          <p className="brand-subtitle">
            {difficulty === 'g1'
              ? 'Break all 7 locks, read Wei Jie’s hidden notes, and escape together.'
              : 'Seven civic chambers. Seven Cipher Keys. One rigged Golden Pass contract.'}
          </p>
        </div>

        <div className="header-controls">
          <div className="difficulty-toggle" role="group" aria-label="Reading difficulty mode">
            <button
              type="button"
              className="difficulty-toggle__btn"
              aria-pressed={difficulty === 'g1'}
              onClick={() => onDifficultyChange('g1')}
            >
              G1 Simplified
            </button>
            <button
              type="button"
              className="difficulty-toggle__btn"
              aria-pressed={difficulty === 'g2g3'}
              onClick={() => onDifficultyChange('g2g3')}
            >
              G2-G3 Standard
            </button>
          </div>

          <button type="button" className="btn-noir btn-noir--magenta" onClick={onReplayPrologue}>
            KOMA Briefing
          </button>

          <button type="button" className="btn-noir" onClick={() => onExportChapter(undefined)}>
            Export PNG
          </button>

          <button
            type="button"
            className="btn-icon-subtle"
            aria-label="Teacher Override Settings"
            title="Teacher Override Settings"
            onClick={onOpenTeacherOverride}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path
                d="M12 8.5a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7Z"
                stroke="currentColor"
                strokeWidth="2"
              />
              <path
                d="m19.4 13.5 1.6-1.5-1.6-1.5-.3-2.2-2.1-.6-1.1-1.9-2.2.3L12 4.5 10.3 6.1l-2.2-.3-1.1 1.9-2.1.6-.3 2.2L3 12l1.6 1.5.3 2.2 2.1.6 1.1 1.9 2.2-.3L12 19.5l1.7-1.6 2.2.3 1.1-1.9 2.1-.6.3-2.2Z"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinejoin="round"
              />
            </svg>
          </button>
        </div>
      </header>

      <main id="vault-main" tabIndex={-1}>
        {progress.endingBadge === 'ESCAPED' && (
          <section className="escaped-banner" aria-label="Vault Escaped Status">
            <div>
              <span className="status-chip status-chip--cyan">TRUE END · ESCAPED</span>
              <h2 className="escaped-banner__title">MASTER VAULT BREACHED · ESCAPED</h2>
              <p className="escaped-banner__copy">
                {difficulty === 'g1'
                  ? 'All 7 locks are broken and your whole team is free! Export your ESCAPED badge for Google Classroom.'
                  : 'All seven Cipher Keys turned in unison. Clause 4B is shredded—export your verified ESCAPED PNG for Google Classroom.'}
              </p>
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem' }}>
              <button
                type="button"
                className="btn-noir btn-noir--cyan"
                onClick={() => onExportChapter(7)}
              >
                Export ESCAPED PNG
              </button>
              <button type="button" className="btn-noir" onClick={onLaunchFinale}>
                Replay Ch 7 Finale
              </button>
            </div>
          </section>
        )}

        {progress.twistRevealed && (
          <section className="twist-banner" role="region" aria-label="Mid-Season Twist Alert">
            <div>
              <div className="twist-banner__tag">
                Mid-Season Breach · Chapter 4 Twist Revealed
              </div>
              <h2 className="twist-banner__title">{CHAPTER_4_TWIST_BANNER.headline}</h2>
              <p className="twist-banner__copy">
                {resolveCopy(CHAPTER_4_TWIST_BANNER.subcopy, difficulty)}
              </p>
            </div>
            <span className="status-chip status-chip--magenta">Clause 4B Exposed</span>
          </section>
        )}

        {/* Master Vault Door Centerpiece */}
        <section className="vault-hero" aria-labelledby="vault-door-heading">
          <div className="vault-ring-stage">
            <svg
              viewBox="0 0 360 360"
              className="vault-ring-svg"
              role="img"
              aria-label={`7-Key Vault Progress Ring: ${unlockedCount} of 7 seals shattered`}
            >
              <title>{`Master Vault Ring — ${unlockedCount} of 7 seals shattered`}</title>
              {/* Outer steel casing */}
              <circle cx="180" cy="180" r="172" fill="#0d1018" stroke="#f4f1ea" strokeWidth="4" />
              <circle cx="180" cy="180" r="160" fill="none" stroke="#2c3345" strokeWidth="2" strokeDasharray="8 6" />

              {VAULT_KEYS.map((key, idx) => {
                const segSpan = 360 / 7;
                const gap = 5;
                const start = idx * segSpan + gap / 2;
                const end = (idx + 1) * segSpan - gap / 2;
                const midRad = (((start + end) / 2 - 90) * Math.PI) / 180;
                const labelR = 135;
                const lx = 180 + labelR * Math.cos(midRad);
                const ly = 180 + labelR * Math.sin(midRad);
                const isUnlocked = progress.unlockedKeys.includes(key.chapterNum);
                const isTwistKey = key.chapterNum === 4;

                return (
                  <g key={key.chapterNum}>
                    <path
                      d={getRingSegmentPath(180, 180, 114, 156, start, end)}
                      fill={
                        isUnlocked
                          ? isTwistKey
                            ? '#ff1e7a'
                            : '#00e5cc'
                          : '#1b202d'
                      }
                      stroke={isUnlocked ? '#f4f1ea' : isTwistKey ? '#ffb800' : '#434b5f'}
                      strokeWidth={isUnlocked ? '2.5' : '1.8'}
                    />
                    <text
                      x={lx}
                      y={ly + 4}
                      textAnchor="middle"
                      fill={isUnlocked ? '#0b0c10' : '#c8c2b6'}
                      fontSize="13"
                      fontWeight="700"
                      fontFamily="JetBrains Mono, monospace"
                    >
                      {key.symbol}
                    </text>
                  </g>
                );
              })}

              {/* Inner bezel bolts */}
              <circle cx="180" cy="180" r="106" fill="#07080c" stroke="#ffb800" strokeWidth="2.5" strokeDasharray="12 10" />
            </svg>

            <div className="vault-ring-core">
              <KomaMascot mood={komaMood} size={134} />
              <span
                className={`vault-ring-status ${
                  progress.endingBadge === 'ESCAPED'
                    ? 'vault-ring-status--cyan'
                    : 'vault-ring-status--magenta'
                }`}
              >
                {unlockedCount}/7 Seals · {komaMood.toUpperCase()}
              </span>
            </div>
          </div>

          <div className="vault-brief">
            <div className="vault-brief__kicker">
              <span className="status-chip status-chip--gold">Grand Prize Bait: Golden Pass</span>
              <span className="status-chip status-chip--cyan">
                {unlockedCount === 7 ? 'All Keys Ready' : `${7 - unlockedCount} Locks Remaining`}
              </span>
            </div>

            <h2 id="vault-door-heading" className="vault-brief__heading">
              {progress.endingBadge === 'ESCAPED'
                ? 'Freedom Won Together'
                : 'Master Vault Door Status'}
            </h2>

            <p className="vault-brief__copy">
              {difficulty === 'g1'
                ? 'Beat Chambers 1 to 7 to collect every Cipher Key. Each key breaks one lock on this ring and unlocks a secret note from Wei Jie!'
                : 'Clear Chambers 01–07 to shatter each mechanical seal on the Master Vault Door. Every Cipher Key decrypts one redacted memo from Wei Jie’s Archive Dossier.'}
            </p>

            <div className="vault-countdown" aria-label={`Lockdown timer ${LOCKDOWN_COUNTDOWN_LABEL}`}>
              <span>LOCKDOWN CLOCK</span>
              <span className="vault-countdown__digits">{LOCKDOWN_COUNTDOWN_LABEL}</span>
            </div>

            <div className="key-bar">
              <div className="key-bar__meta">
                <span>7-Key Progress Bar</span>
                <span>{unlockedCount} / 7 Shattered</span>
              </div>
              <ol className="key-bar__list">
                {VAULT_KEYS.map((key) => {
                  const unlocked = progress.unlockedKeys.includes(key.chapterNum);
                  return (
                    <li
                      key={key.chapterNum}
                      className={`key-bar__slot ${unlocked ? 'key-bar__slot--unlocked' : ''} ${
                        key.chapterNum === 4 ? 'key-bar__slot--twist' : ''
                      }`}
                    >
                      <span className="key-bar__num">
                        K{key.chapterNum} · {unlocked ? 'SHATTERED' : 'LOCKED'}
                      </span>
                      <span className="key-bar__name">{key.shortName}</span>
                    </li>
                  );
                })}
              </ol>
            </div>

            <div className="vault-brief__actions">
              <button
                type="button"
                className="btn-noir btn-noir--gold"
                onClick={() => onEnterChamber(Math.min(7, highestUnlocked + 1))}
              >
                {unlockedCount === 0
                  ? 'Start Chamber 01'
                  : unlockedCount === 7
                    ? 'Replay Chamber 07'
                    : `Continue to Chamber 0${Math.min(7, highestUnlocked + 1)}`}
              </button>
              <button type="button" className="btn-noir" onClick={onReplayPrologue}>
                Replay Prologue
              </button>
              {unlockedCount === 7 && (
                <button
                  type="button"
                  className="btn-noir btn-noir--magenta"
                  onClick={onLaunchFinale}
                >
                  Open Ch 7 Finale Choice
                </button>
              )}
            </div>
          </div>
        </section>

        {/* Collapsible Wei Jie's Redacted Dossier + 5 Cast Files */}
        <WeiJieDossierDrawer progress={progress} difficulty={difficulty} />

        {/* 7 Sealed Chambers Grid */}
        <section aria-labelledby="chambers-heading">
          <div className="section-header">
            <h2 id="chambers-heading" className="section-title">
              7 Sealed Chambers
            </h2>
            <span className="section-meta">
              MOE 2023 Sec 3 Social Studies · Issues 1 &amp; 2
            </span>
          </div>

          <div className="chambers-grid">
            {CHAPTER_STORY_ARCS.map((arc) => {
              const isShattered = progress.unlockedKeys.includes(arc.chapterNum);
              const isPlayable =
                arc.chapterNum === 1 ||
                isShattered ||
                progress.unlockedKeys.includes(arc.chapterNum - 1);

              const cardStateClass = isShattered
                ? 'chamber-card--unlocked'
                : isPlayable
                  ? 'chamber-card--ready'
                  : 'chamber-card--locked';

              return (
                <article
                  key={arc.chapterNum}
                  className={`chamber-card ${cardStateClass} ${
                    arc.hasMidSeasonTwist ? 'chamber-card--twist' : ''
                  }`}
                  data-chamber={arc.chapterNum}
                >
                  <div className="chamber-card__top">
                    <span className="chamber-card__num">
                      Chamber 0{arc.chapterNum} · {arc.issue.startsWith('Issue 1') ? 'Issue 1' : 'Issue 2'}
                    </span>
                    <span
                      className={`status-chip ${
                        isShattered
                          ? 'status-chip--cyan'
                          : isPlayable
                            ? 'status-chip--gold'
                            : 'status-chip--muted'
                      }`}
                    >
                      {isShattered ? 'Seal Shattered' : isPlayable ? 'Ready' : 'Sealed'}
                    </span>
                  </div>

                  <div>
                    <h3 className="chamber-card__codename">{arc.chamberCodename}</h3>
                    <p className="chamber-card__syllabus">{arc.syllabusTitle}</p>
                  </div>

                  <p style={{ margin: 0, fontSize: '0.88rem', color: 'var(--paper-bone)' }}>
                    {resolveCopy(arc.guidingQuestion, difficulty)}
                  </p>

                  {arc.hasMidSeasonTwist && (
                    <div className="chamber-card__twist-flag">
                      ★ Mid-Season Twist Chamber
                    </div>
                  )}
                  {arc.isFinale && (
                    <div className="chamber-card__twist-flag" style={{ color: 'var(--seal-cyan)' }}>
                      ★ Finale Choice · True End Unlocks ESCAPED
                    </div>
                  )}

                  <div className="chamber-card__key">
                    {isShattered ? arc.keyMeta.exportLabel : `Reward: ${arc.keyMeta.label}`}
                  </div>

                  <div className="chamber-card__actions">
                    <button
                      type="button"
                      className={`btn-noir ${isShattered ? '' : 'btn-noir--gold'}`}
                      disabled={!isPlayable}
                      onClick={() => onEnterChamber(arc.chapterNum)}
                    >
                      {isShattered ? 'Replay Chamber' : isPlayable ? 'Breach Chamber' : 'Locked'}
                    </button>

                    {isShattered && (
                      <button
                        type="button"
                        className="btn-noir btn-noir--cyan"
                        onClick={() => onExportChapter(arc.chapterNum)}
                      >
                        Classroom PNG
                      </button>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        </section>
      </main>

      <footer className="vault-footer">
        <span>Prompt 0 Master Shell · Local Persistence: ss_trials_vault_progress</span>
        <span>Zero external images · Inline SVG &amp; Canvas 2D Engine</span>
      </footer>
    </div>
  );
}
