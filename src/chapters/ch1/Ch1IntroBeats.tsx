import { CastSilhouetteCard } from '../../components/CastSilhouetteCard';
import { CAST_MEMBERS, type CutsceneBeat } from '../../data/storyData';
import type { DifficultyModeUpper } from '../../types/simulation';

function SlashIntroStage() {
  return (
    <div className="relative flex min-h-[320px] flex-col items-center justify-center overflow-hidden bg-[#0a0a0f] px-6 py-10">
      {/* Diagonal neon magenta ink trail + fountain pen nib SVG */}
      <svg
        viewBox="0 0 840 260"
        className="pointer-events-none absolute inset-0 h-full w-full"
        role="img"
        aria-label="Fountain pen nib slashing diagonally with neon magenta ink trail"
      >
        <title>Neon magenta fountain pen slash</title>
        <defs>
          <filter id="ch1-slash-glow" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="5" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>
        <line x1="0" y1="220" x2="840" y2="28" stroke="#181c28" strokeWidth="2" />
        <path
          d="M -20 40 Q 240 120 420 142 T 860 228"
          fill="none"
          stroke="#ff007f"
          strokeWidth="12"
          strokeLinecap="round"
          filter="url(#ch1-slash-glow)"
          className="ch1-ink-trail"
        />
        <path
          d="M -10 52 Q 250 132 430 150 T 850 236"
          fill="none"
          stroke="#ffffff"
          strokeWidth="2.5"
          strokeLinecap="round"
          className="ch1-ink-trail"
          opacity="0.85"
        />
        {/* Ink droplets */}
        <circle cx="240" cy="96" r="5" fill="#ff007f" />
        <circle cx="512" cy="176" r="7" fill="#ff007f" />
        <circle cx="640" cy="198" r="4" fill="#00e5cc" />

        {/* Stylized angular fountain pen nib */}
        <g transform="translate(420 130)" className="ch1-nib-slash">
          <polygon
            points="0,0 -26,-62 -10,-94 10,-94 26,-62"
            fill="#f4f1ea"
            stroke="#050608"
            strokeWidth="3.5"
          />
          <polygon points="0,0 -10,-52 10,-52" fill="#ff007f" opacity="0.8" />
          <line x1="0" y1="0" x2="0" y2="-48" stroke="#050608" strokeWidth="3" />
          <circle cx="0" cy="-48" r="5" fill="#050608" />
        </g>
      </svg>

      <div className="relative z-10 flex flex-col items-center gap-3 text-center">
        <span className="border-2 border-[#00e5cc] bg-[#062623] px-3 py-1 font-mono text-xs font-bold tracking-[0.2em] text-[#00e5cc] uppercase">
          Sub-Level B7 · Opening Sequence
        </span>
        <div className="border-4 border-[#f4f1ea] bg-[#ff007f] px-6 py-3 shadow-[6px_6px_0_#050608]">
          <h2 className="m-0 font-['Chakra_Petch',sans-serif] text-2xl font-bold tracking-wider text-white uppercase sm:text-4xl">
            CHAMBER 01: THE REGISTRATION HALL
          </h2>
        </div>
      </div>
    </div>
  );
}

function CastSplashGrid({ difficultyMode }: { difficultyMode: DifficultyModeUpper }) {
  const lowerDiff = difficultyMode === 'G1' ? 'g1' : 'g2g3';
  const entries = [
    {
      member: CAST_MEMBERS.rina,
      tilt: '-rotate-1',
      quote:
        difficultyMode === 'G1'
          ? "No duties? That's not being a citizen—it's just a free pass!"
          : "Wait… a contract with no duties isn't citizenship. That's just a subscription.",
    },
    {
      member: CAST_MEMBERS.devon,
      tilt: 'rotate-1',
      quote:
        difficultyMode === 'G1'
          ? 'Read the small print later! I want that Golden Pass.'
          : 'Who cares? Read the fine print later. I want the Golden Pass.',
    },
    {
      member: CAST_MEMBERS.aisha,
      tilt: '-rotate-1',
      quote:
        difficultyMode === 'G1'
          ? 'No way! If nobody helps, this whole place falls apart.'
          : 'No way. If nobody pulls their weight, this dome collapses.',
    },
    {
      member: CAST_MEMBERS.weijie,
      tilt: 'rotate-1',
      quote:
        difficultyMode === 'G1'
          ? "Don't sign it! Four lines in that contract are fake."
          : "Don't sign it. Look under the margin—four clauses were forged.",
    },
  ];

  return (
    <div className="bg-[#0a0a0f] p-4 sm:p-6">
      <div className="mb-3 flex items-center justify-between gap-2">
        <span className="font-mono text-xs font-bold tracking-[0.16em] text-[#ffb800] uppercase">
          Cohort Reaction · 4 Voices On Record
        </span>
        <span className="font-mono text-[11px] text-[#c8c2b6] uppercase">
          {difficultyMode === 'G1' ? 'G1 Simplified' : 'G2-G3 Standard'}
        </span>
      </div>
      <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
        {entries.map(({ member, tilt, quote }) => (
          <article
            key={member.id}
            className={`flex flex-col gap-2 border-3 bg-[#13161f] p-2.5 shadow-[4px_4px_0_#050608] ${tilt}`}
            style={{ borderColor: member.accentHex }}
          >
            <CastSilhouetteCard member={member} mode="portrait" difficulty={lowerDiff} />
            <div>
              <div className="font-['Chakra_Petch',sans-serif] text-base font-bold text-[#f4f1ea] uppercase">
                {member.name}
              </div>
              <div
                className="font-mono text-[10px] font-bold tracking-wider uppercase"
                style={{ color: member.accentHex }}
              >
                {member.archetype}
              </div>
            </div>
            <p className="m-0 border-l-2 pl-2 text-xs leading-snug text-[#f4f1ea]" style={{ borderColor: member.accentHex }}>
              &ldquo;{quote}&rdquo;
            </p>
          </article>
        ))}
      </div>
    </div>
  );
}

function TitleSlamStage() {
  return (
    <div className="ch1-screen-shake relative flex min-h-[320px] flex-col items-center justify-center overflow-hidden bg-[#0a0a0f] px-6 py-10 text-center">
      <div
        className="pointer-events-none absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            'repeating-linear-gradient(-45deg, #ff007f 0 18px, transparent 18px 36px)',
        }}
      />
      <div className="relative z-10 flex max-w-2xl flex-col items-center gap-4">
        <span className="border-2 border-[#ffb800] bg-[#1a1506] px-3 py-1 font-mono text-xs font-bold tracking-[0.2em] text-[#ffb800] uppercase">
          Cipher Target · Key 1/7: Oath Shard
        </span>
        <div className="border-4 border-[#f4f1ea] bg-[#0b0c10] px-6 py-5 shadow-[8px_8px_0_#ff007f]">
          <h2 className="m-0 font-['Chakra_Petch',sans-serif] text-3xl leading-tight font-bold tracking-wide text-[#f4f1ea] uppercase sm:text-4xl">
            CASE 01: WHO WRITES THE CITIZEN&apos;S OATH?
          </h2>
        </div>
        <p className="m-0 max-w-lg font-mono text-xs text-[#c8c2b6]">
          Slash all 4 forged clauses on KOMA&apos;s contract and rewrite them using the true
          Chapter 1 inkwells.
        </p>
      </div>
    </div>
  );
}

export function createCh1IntroBeats(difficultyMode: DifficultyModeUpper): CutsceneBeat[] {
  return [
    {
      id: 'ch1-intro-1',
      speaker: 'koma',
      komaMood: 'smirk',
      text: '',
      customStage: <SlashIntroStage />,
    },
    {
      id: 'ch1-intro-2',
      speaker: 'koma',
      komaMood: 'smirk',
      text: {
        g1: 'Welcome to Lock #1! Sign my Zero-Obligation Pass right here—keep EVERY perk with ZERO duties! First signature wins bonus points for the Golden Pass!',
        g2g3: 'Welcome to Lock #1, candidates! Sign my Zero-Obligation Pass right here, and boom—you keep every perk of citizenship with zero strings attached. First signature wins bonus points toward the Golden Pass!',
      },
    },
    {
      id: 'ch1-intro-3',
      speaker: 'rina',
      text: '',
      customStage: <CastSplashGrid difficultyMode={difficultyMode} />,
    },
    {
      id: 'ch1-intro-4',
      speaker: 'weijie',
      text: '',
      ctaLabel: 'PICK UP THE PEN',
      customStage: <TitleSlamStage />,
    },
  ];
}
