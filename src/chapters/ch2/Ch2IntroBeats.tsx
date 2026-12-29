import { CastSilhouetteCard } from '../../components/CastSilhouetteCard';
import { CAST_MEMBERS, type CutsceneBeat } from '../../data/storyData';
import type { DifficultyModeUpper } from '../../types/simulation';

function BlackoutDispatchStage() {
  return (
    <div className="relative flex min-h-[320px] flex-col items-center justify-center overflow-hidden bg-[#0b0f19] px-6 py-10">
      {/* Pulsing red dispatch lamps + dual-trace oscilloscope waveform */}
      <div className="absolute top-5 right-6 left-6 flex items-center justify-between">
        {[0, 1, 2].map((idx) => (
          <div key={idx} className="flex items-center gap-2">
            <svg width="26" height="26" viewBox="0 0 28 28" className="ch2-lamp-pulse" aria-hidden="true">
              <circle cx="14" cy="14" r="11" fill="#ff3b30" fillOpacity="0.25" />
              <circle cx="14" cy="14" r="6.5" fill="#ff3b30" stroke="#f4f1ea" strokeWidth="1.5" />
            </svg>
            <span className="hidden font-mono text-[10px] font-bold tracking-widest text-[#ff3b30] uppercase sm:inline">
              Grid Fault 0{idx + 1}
            </span>
          </div>
        ))}
      </div>

      <svg
        viewBox="0 0 840 200"
        className="pointer-events-none absolute inset-x-0 top-1/2 h-44 w-full -translate-y-1/2"
        role="img"
        aria-label="Dual-trace oscilloscope waveform during blackout dispatch"
      >
        <title>Blackout oscilloscope waveform</title>
        <line x1="0" y1="100" x2="840" y2="100" stroke="#1f2937" strokeWidth="2" />
        <line x1="0" y1="50" x2="840" y2="50" stroke="#111827" strokeWidth="1" strokeDasharray="6 6" />
        <line x1="0" y1="150" x2="840" y2="150" stroke="#111827" strokeWidth="1" strokeDasharray="6 6" />
        <path
          d="M0 100 L60 100 L82 40 L108 160 L132 76 L158 124 L190 100 L270 100 L292 26 L318 176 L342 62 L370 132 L405 100 L495 100 L520 44 L548 158 L576 74 L604 128 L640 100 L720 100 L746 34 L772 168 L800 84 L840 100"
          fill="none"
          stroke="#00f0ff"
          strokeWidth="3.5"
          strokeLinejoin="round"
          className="ch2-oscilloscope"
        />
        <path
          d="M0 100 Q70 50 140 100 T280 100 T420 100 T560 100 T700 100 T840 100"
          fill="none"
          stroke="#ff007f"
          strokeWidth="2.2"
          opacity="0.7"
        />
      </svg>

      <div className="relative z-10 flex flex-col items-center gap-3 text-center">
        <span className="border-2 border-[#facc15] bg-[#2b2406] px-3 py-1 font-mono text-xs font-bold tracking-[0.2em] text-[#facc15] uppercase">
          Sub-Level B7 · Emergency Dispatch
        </span>
        <div className="border-4 border-[#00f0ff] bg-[#0b0f19]/95 px-6 py-3 shadow-[6px_6px_0_#ff007f]">
          <h2 className="m-0 font-['Chakra_Petch',sans-serif] text-2xl font-bold tracking-wider text-[#f4f1ea] uppercase sm:text-4xl">
            CHAMBER 02: THE BLACKOUT SWITCHBOARD
          </h2>
        </div>
      </div>
    </div>
  );
}

function Ch2CastSplashGrid({ difficultyMode }: { difficultyMode: DifficultyModeUpper }) {
  const lowerDiff = difficultyMode === 'G1' ? 'g1' : 'g2g3';
  const cards = [
    {
      member: CAST_MEMBERS.devon,
      tilt: '-rotate-1',
      quote:
        difficultyMode === 'G1'
          ? 'Blame the courts! Just flip any switch and get us out!'
          : 'Blame the courts for the supply outage! Just flip a switch and get us out!',
    },
    {
      member: CAST_MEMBERS.rina,
      tilt: 'rotate-1',
      quote:
        difficultyMode === 'G1'
          ? 'No! Mixing up Parliament, police, and courts will blow the fuses!'
          : 'No—mixing up legislative, executive, and judicial mandates will blow the fuses.',
    },
    {
      member: CAST_MEMBERS.aisha,
      tilt: '-rotate-1',
      quote:
        difficultyMode === 'G1'
          ? 'Stay calm! Check which team actually owns each job.'
          : 'We need calm coordination. Check which agency actually owns each crisis.',
    },
    {
      member: CAST_MEMBERS.weijie,
      tilt: 'rotate-1',
      quote:
        difficultyMode === 'G1'
          ? 'The wiring map is hidden in the second row of jacks. Patch it right!'
          : "The wiring diagram isn't gone—it's hidden in the second jack row. Patch it right.",
    },
  ];

  return (
    <div className="bg-[#0b0f19] p-4 sm:p-6">
      <div className="mb-3 flex items-center justify-between gap-2">
        <span className="font-mono text-xs font-bold tracking-[0.16em] text-[#00f0ff] uppercase">
          Blackout Reaction · 4 Voices On The Line
        </span>
        <span className="font-mono text-[11px] text-[#c8c2b6] uppercase">
          {difficultyMode === 'G1' ? 'G1 Simplified' : 'G2-G3 Standard'}
        </span>
      </div>
      <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
        {cards.map(({ member, tilt, quote }) => (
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
            <p
              className="m-0 border-l-2 pl-2 text-xs leading-snug text-[#f4f1ea]"
              style={{ borderColor: member.accentHex }}
            >
              &ldquo;{quote}&rdquo;
            </p>
          </article>
        ))}
      </div>
    </div>
  );
}

function Ch2TitleSlamStage() {
  return (
    <div className="ch1-screen-shake relative flex min-h-[320px] flex-col items-center justify-center overflow-hidden bg-[#0b0f19] px-6 py-10 text-center">
      <div
        className="pointer-events-none absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            'repeating-linear-gradient(-45deg, #facc15 0 16px, transparent 16px 32px)',
        }}
      />
      <div className="relative z-10 flex max-w-2xl flex-col items-center gap-4">
        <span className="border-2 border-[#00f0ff] bg-[#07222b] px-3 py-1 font-mono text-xs font-bold tracking-[0.2em] text-[#00f0ff] uppercase">
          Cipher Target · Key 2/7: Mandate Core
        </span>
        <div className="border-4 border-[#f4f1ea] bg-[#0b0f19] px-6 py-5 shadow-[8px_8px_0_#00f0ff]">
          <h2 className="m-0 font-['Chakra_Petch',sans-serif] text-3xl leading-tight font-bold tracking-wide text-[#f4f1ea] uppercase sm:text-4xl">
            CASE 02: REWIRE THE MANDATE
          </h2>
        </div>
        <p className="m-0 max-w-lg font-mono text-xs text-[#c8c2b6]">
          Route 6 ringing crisis lines to the right Chapter 2 Switchboard Jacks, then survive the
          Parliamentary Overload Sprint!
        </p>
      </div>
    </div>
  );
}

export function createCh2IntroBeats(difficultyMode: DifficultyModeUpper): CutsceneBeat[] {
  return [
    {
      id: 'ch2-intro-1',
      speaker: 'koma',
      komaMood: 'glitch',
      text: '',
      customStage: <BlackoutDispatchStage />,
    },
    {
      id: 'ch2-intro-2',
      speaker: 'koma',
      komaMood: 'glitch',
      text: {
        g1: 'Oops! Power tripped and I mixed up ALL the switchboard labels! Route the crises fast—or lose your Golden Pass points!',
        g2g3: "Oops! Did Lock #2's power grid just trip? Every alarm in the Citadel is screaming at once, and I scrambled all the patch labels! Route the crises fast—or watch your Golden Pass score burn down to zero.",
      },
    },
    {
      id: 'ch2-intro-3',
      speaker: 'devon',
      text: '',
      customStage: <Ch2CastSplashGrid difficultyMode={difficultyMode} />,
    },
    {
      id: 'ch2-intro-4',
      speaker: 'weijie',
      text: '',
      ctaLabel: 'OPEN THE LINES',
      customStage: <Ch2TitleSlamStage />,
    },
  ];
}
