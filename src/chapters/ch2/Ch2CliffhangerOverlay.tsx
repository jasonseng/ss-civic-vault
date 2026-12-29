import { KomaMascot } from '../../components/KomaMascot';
import { CH2_CLUE_TEXT, CH2_KEY_LABEL } from './ch2Data';

export interface Ch2CliffhangerOverlayProps {
  scoreSummary: string;
  onGenerateSubmit: () => void;
  onBackToHub: () => void;
}

export function Ch2CliffhangerOverlay({
  scoreSummary,
  onGenerateSubmit,
  onBackToHub,
}: Ch2CliffhangerOverlayProps) {
  return (
    <section
      aria-labelledby="ch2-cliffhanger-heading"
      className="mx-auto flex w-full max-w-5xl flex-col gap-6 rounded-sm border-4 border-[#00f0ff] bg-[#0b0f19] p-5 shadow-[10px_10px_0_rgba(0,240,255,0.3)] sm:p-8"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 border-b-2 border-white/15 pb-4">
        <div>
          <span className="font-mono text-xs font-bold tracking-[0.18em] text-[#00f0ff] uppercase">
            Chamber 02 Cleared · Grid Stabilized
          </span>
          <h2
            id="ch2-cliffhanger-heading"
            className="m-0 mt-1 font-['Chakra_Petch',sans-serif] text-2xl font-bold text-[#f4f1ea] uppercase sm:text-3xl"
          >
            Seal Shattered &amp; Dossier #2 Unlocked
          </h2>
        </div>
        <span
          data-testid="ch2-cliffhanger-score"
          className="border-2 border-[#facc15] bg-[#2b2406] px-3 py-1.5 font-mono text-xs font-bold text-[#facc15]"
        >
          {scoreSummary}
        </span>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* Card 1 — Vault Seal Shattered */}
        <article className="relative flex flex-col items-center justify-between gap-4 overflow-hidden border-3 border-[#00f0ff] bg-[#0e1726] p-6 text-center shadow-[6px_6px_0_#050608]">
          {/* Cyan arc-sparks */}
          <svg
            viewBox="0 0 280 280"
            className="ch1-spark-burst pointer-events-none absolute top-1/2 left-1/2 h-68 w-68 -translate-x-1/2 -translate-y-1/2 opacity-45"
            aria-hidden="true"
          >
            {[0, 45, 90, 135, 180, 225, 270, 315].map((angle) => (
              <polyline
                key={angle}
                points="140,140 132,90 148,66 136,24"
                fill="none"
                stroke={angle % 90 === 0 ? '#00f0ff' : '#facc15'}
                strokeWidth="3.5"
                transform={`rotate(${angle} 140 140)`}
              />
            ))}
          </svg>

          <span className="relative z-10 border-2 border-[#f4f1ea] bg-[#ff007f] px-3 py-1 font-mono text-[11px] font-bold tracking-[0.14em] text-white uppercase">
            Card 1 · Vault Seal Shattered
          </span>

          <div className="relative z-10">
            <KomaMascot mood="defeated" size={160} />
          </div>

          <div className="ch1-wax-slam relative z-10 my-4 flex flex-col gap-1 border-3 border-[#00f0ff] bg-[#07222b] px-5 py-3 shadow-[4px_4px_0_#050608]">
            <span className="font-mono text-xs font-bold tracking-[0.14em] text-[#00f0ff] uppercase">
              {CH2_KEY_LABEL}
            </span>
            <strong className="font-['Chakra_Petch',sans-serif] text-2xl font-bold text-[#f4f1ea] uppercase">
              MANDATE CORE
            </strong>
          </div>

          <p className="relative z-10 m-0 pt-2 font-mono text-xs text-[#c8c2b6]">
            KOMA&apos;s scrambled blackout failed. Lock #2 on the Master Vault Door is now
            shattered.
          </p>
        </article>

        {/* Card 2 — Wei Jie's Redacted Clue #2 */}
        <article className="ch1-torn-edge relative flex flex-col justify-between gap-4 border-3 border-[#a3e635] bg-[#f4efe1] p-6 pb-9 text-[#12131a] shadow-[6px_6px_0_#050608]">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b-2 border-dashed border-[#12131a]/40 pb-3">
            <span className="bg-[#12131a] px-2.5 py-1 font-mono text-[11px] font-bold tracking-[0.12em] text-[#a3e635] uppercase">
              Card 2 · Wei Jie&apos;s Redacted Clue #2
            </span>
            <span className="font-mono text-[11px] font-bold text-[#ff007f] uppercase">
              MEMO 02/07
            </span>
          </div>

          <div className="flex flex-col gap-3">
            <div className="flex flex-wrap gap-1.5 font-mono text-[11px]">
              <span className="bg-[#050608] px-2 py-0.5 text-[#050608] select-none" aria-hidden="true">
                POWER_RESTORED
              </span>
              <span className="border border-[#12131a] bg-[#facc15] px-2 py-0.5 font-bold text-[#12131a]">
                PRIORITY: CRITICAL
              </span>
              <span className="bg-[#050608] px-2 py-0.5 text-[#050608] select-none" aria-hidden="true">
                RATION_LOCK
              </span>
            </div>

            <blockquote
              data-testid="ch2-clue-memo"
              className="m-0 border-l-4 border-[#ff007f] bg-white/75 p-4 font-mono text-sm leading-relaxed font-semibold text-[#12131a]"
            >
              &ldquo;{CH2_CLUE_TEXT}&rdquo;
            </blockquote>

            <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-[#3b3933]">
              <span className="inline-block h-3 w-24 bg-[#050608]" aria-hidden="true" />
              <span>Added to Wei Jie&apos;s Dossier Drawer</span>
            </div>
          </div>

          <div className="border-t-2 border-dashed border-[#12131a]/40 pt-3 font-mono text-[11px] font-bold tracking-wider text-[#0f5132] uppercase">
            ✓ Synced to Home Hub Dossier · Next Stop: Chamber 03 (Ration Treasury)
          </div>
        </article>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
        <button type="button" className="btn-noir" onClick={onBackToHub}>
          Back to Vault Door
        </button>
        <button
          type="button"
          className="btn-noir btn-noir--cyan px-6 py-3 text-base"
          onClick={onGenerateSubmit}
        >
          GENERATE MY DISPATCH LOG &amp; SUBMIT
        </button>
      </div>
    </section>
  );
}
