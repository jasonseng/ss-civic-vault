import { useId } from 'react';
export { CastSilhouetteCard } from './CastSilhouetteCard';
export type { CastId, CastMemberInfo, CastSilhouetteCardProps } from './CastSilhouetteCard';

export type KomaMood = 'smirk' | 'glitch' | 'alarmed' | 'defeated';

export interface KomaMascotProps {
  mood: KomaMood;
  size?: number;
  className?: string;
  decorative?: boolean;
}

const MOOD_LABELS: Record<KomaMood, string> = {
  smirk: 'KOMA — Cyber-Merlion Warden (smirking)',
  glitch: 'KOMA — Cyber-Merlion Warden (glitching)',
  alarmed: 'KOMA — Cyber-Merlion Warden (alarmed)',
  defeated: 'KOMA — Cyber-Merlion Warden (defeated)',
};

export function KomaMascot({
  mood,
  size = 180,
  className = '',
  decorative = false,
}: KomaMascotProps) {
  const uid = useId().replace(/:/g, '');
  const glowFilterId = `koma-glow-${uid}`;
  const clipLeftId = `koma-left-${uid}`;
  const clipRightId = `koma-right-${uid}`;

  const maneTransform = mood === 'defeated' ? 'translate(0 7) scale(1 0.94)' : undefined;

  return (
    <svg
      viewBox="0 0 220 220"
      width={size}
      height={size}
      className={`koma-svg koma-svg--${mood} ${className}`.trim()}
      data-koma-mood={mood}
      role={decorative ? undefined : 'img'}
      aria-hidden={decorative ? 'true' : undefined}
      aria-label={decorative ? undefined : MOOD_LABELS[mood]}
    >
      {!decorative && <title>{MOOD_LABELS[mood]}</title>}
      <defs>
        <filter id={glowFilterId} x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="3.4" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
        <clipPath id={clipLeftId}>
          <rect x="0" y="0" width="110" height="220" />
        </clipPath>
        <clipPath id={clipRightId}>
          <rect x="110" y="0" width="110" height="220" />
        </clipPath>
      </defs>

      {/* Alarm warning flare triangles behind mane */}
      {mood === 'alarmed' && (
        <g aria-hidden="true">
          <polygon points="18,46 38,24 44,58" fill="#ff3b30" />
          <polygon points="202,46 182,24 176,58" fill="#ffb800" />
          <polygon points="110,4 98,26 122,26" fill="#ff3b30" />
        </g>
      )}

      {/* Angular cyber-merlion mane silhouette */}
      <g transform={maneTransform}>
        {/* Left half (white chassis) */}
        <polygon
          points="110,20 74,34 46,24 48,62 22,82 40,108 26,138 56,154 66,188 110,176"
          fill="#f4f1ea"
          stroke="#050608"
          strokeWidth="4"
          strokeLinejoin="miter"
        />
        {/* Right half (ink-black chassis) */}
        <polygon
          points="110,20 146,34 174,24 172,62 198,82 180,108 194,138 164,154 154,188 110,176"
          fill="#0b0c10"
          stroke="#f4f1ea"
          strokeWidth="3.5"
          strokeLinejoin="miter"
        />

        {/* Faceted mane shard accents */}
        <polygon points="110,26 78,48 56,36 62,74" fill="#d8d3c8" opacity="0.9" />
        <polygon points="110,26 142,48 164,36 158,74" fill="#1d2230" />
        <polygon points="36,84 62,92 48,118" fill="#c8c2b6" />
        <polygon points="184,84 158,92 172,118" fill="#171b26" stroke="#ff1e7a" strokeWidth="1.2" />

        {/* Central armored merlion head */}
        <polygon
          points="110,44 72,62 62,102 74,148 110,164"
          fill="#f4f1ea"
          stroke="#050608"
          strokeWidth="3.5"
        />
        <polygon
          points="110,44 148,62 158,102 146,148 110,164"
          fill="#0f1118"
          stroke="#f4f1ea"
          strokeWidth="2.5"
        />

        {/* Center split seam with magenta core line */}
        <line x1="110" y1="20" x2="110" y2="196" stroke="#050608" strokeWidth="5" />
        <line x1="110" y1="30" x2="110" y2="164" stroke="#ff1e7a" strokeWidth="1.8" />

        {/* Merlion Cyber-Scale Collar Plate */}
        <polygon
          points="66,166 110,178 110,204 72,196 56,180"
          fill="#e2ddd3"
          stroke="#050608"
          strokeWidth="3.5"
        />
        <polygon
          points="154,166 110,178 110,204 148,196 164,180"
          fill="#151822"
          stroke="#f4f1ea"
          strokeWidth="2.5"
        />
        <polyline points="72,182 84,190 96,184 108,192" fill="none" stroke="#050608" strokeWidth="2.5" />
        <polyline points="112,192 124,184 136,190 148,182" fill="none" stroke="#00e5cc" strokeWidth="2.2" />
      </g>

      {/* Left Eye (White side) */}
      {mood === 'smirk' && (
        <g>
          <polygon points="72,88 100,94 98,104 74,98" fill="#0b0c10" />
          <polygon points="78,92 94,95 92,100 80,97" fill="#00e5cc" />
          <line x1="70" y1="84" x2="103" y2="92" stroke="#0b0c10" strokeWidth="4" />
        </g>
      )}
      {mood === 'glitch' && (
        <g>
          <polygon points="72,88 102,84 98,103 74,100" fill="#0b0c10" />
          <rect x="76" y="90" width="22" height="5" fill="#00e5cc" />
          <rect x="71" y="96" width="18" height="4" fill="#ff1e7a" />
        </g>
      )}
      {mood === 'alarmed' && (
        <g>
          <polygon points="69,82 103,82 101,109 71,109" fill="#0b0c10" stroke="#ff3b30" strokeWidth="2.5" />
          <circle cx="86" cy="95.5" r="7" fill="#f4f1ea" />
          <circle cx="86" cy="95.5" r="2.8" fill="#0b0c10" />
        </g>
      )}
      {mood === 'defeated' && (
        <g stroke="#0b0c10" strokeWidth="4.5" strokeLinecap="square">
          <line x1="74" y1="86" x2="98" y2="108" />
          <line x1="98" y1="86" x2="74" y2="108" />
        </g>
      )}

      {/* Right Eye & Glowing Neon-Magenta Monocle (Black side) */}
      <g filter={mood === 'defeated' ? undefined : `url(#${glowFilterId})`}>
        {/* Monocle frame */}
        <polygon
          points="120,76 154,76 164,95 154,114 120,114 114,95"
          fill={mood === 'defeated' ? 'rgba(255, 30, 122, 0.14)' : 'rgba(255, 30, 122, 0.28)'}
          stroke="#ff1e7a"
          strokeWidth={mood === 'alarmed' ? '4.2' : '3.5'}
        />
        {/* Monocle chain */}
        <polyline
          points="164,95 178,108 174,132 162,152"
          fill="none"
          stroke="#ff1e7a"
          strokeWidth="2.2"
          strokeDasharray={mood === 'defeated' ? '3 5' : '4 3'}
        />
        {/* Reticle pupil inside monocle */}
        {mood === 'smirk' && (
          <>
            <polygon points="124,90 152,90 148,102 128,102" fill="#ff1e7a" />
            <line x1="138" y1="78" x2="138" y2="112" stroke="#ffffff" strokeWidth="1.5" opacity="0.7" />
            <line x1="118" y1="95" x2="158" y2="95" stroke="#ffffff" strokeWidth="1.5" opacity="0.7" />
          </>
        )}
        {mood === 'glitch' && (
          <>
            <polygon points="120,86 156,82 150,96 126,98" fill="#ff1e7a" />
            <polygon points="128,98 158,100 152,108 122,105" fill="#00e5cc" />
          </>
        )}
        {mood === 'alarmed' && (
          <>
            <circle cx="138" cy="95" r="10" fill="none" stroke="#ffb800" strokeWidth="2.5" />
            <circle cx="138" cy="95" r="4" fill="#ffffff" />
          </>
        )}
        {mood === 'defeated' && (
          <>
            {/* Diagonal crack across monocle */}
            <polyline
              points="122,78 136,94 130,101 148,113"
              fill="none"
              stroke="#f4f1ea"
              strokeWidth="2.8"
            />
            <line x1="149" y1="81" x2="136" y2="94" stroke="#f4f1ea" strokeWidth="2" />
            <circle cx="138" cy="96" r="3" fill="#ff1e7a" opacity="0.45" />
          </>
        )}
      </g>

      {/* Angular Merlion Snout & Expression Mouth */}
      <polygon points="110,106 98,122 110,126 122,122" fill="#0b0c10" stroke="#f4f1ea" strokeWidth="1.5" />

      {mood === 'smirk' && (
        <g>
          <polygon points="78,132 110,138 144,126 138,144 110,150 84,142" fill="#050608" stroke="#f4f1ea" strokeWidth="1.8" />
          {/* Cocky fangs */}
          <polygon points="90,134 97,144 103,136" fill="#f4f1ea" />
          <polygon points="122,134 128,145 135,129" fill="#ff1e7a" />
        </g>
      )}
      {mood === 'glitch' && (
        <g>
          <polyline
            points="76,140 88,130 100,144 110,128 122,146 134,132 146,142"
            fill="none"
            stroke="#ff1e7a"
            strokeWidth="4"
          />
          <polyline
            points="78,143 92,133 106,146 118,132 132,148 144,135"
            fill="none"
            stroke="#00e5cc"
            strokeWidth="2"
          />
        </g>
      )}
      {mood === 'alarmed' && (
        <g>
          <polygon points="82,128 138,128 144,152 76,152" fill="#050608" stroke="#ff3b30" strokeWidth="2.8" />
          <polygon points="88,128 96,138 104,128 112,138 120,128 128,138 134,128" fill="#f4f1ea" />
          <polygon points="90,152 98,142 106,152 114,142 122,152 130,142" fill="#f4f1ea" />
        </g>
      )}
      {mood === 'defeated' && (
        <g>
          {/* Unhinged drooping jaw */}
          <polygon points="84,136 134,140 128,158 88,152" fill="#050608" stroke="#928d82" strokeWidth="2.2" />
          <line x1="89" y1="143" x2="128" y2="147" stroke="#928d82" strokeWidth="2" strokeDasharray="5 4" />
          {/* Vent smoke wisps */}
          <polygon points="154,60 166,46 174,52 162,68" fill="#c8c2b6" opacity="0.55" />
          <polygon points="168,36 182,22 188,30 174,44" fill="#c8c2b6" opacity="0.35" />
        </g>
      )}

      {/* Horizontal glitch slice bars */}
      {mood === 'glitch' && (
        <g aria-hidden="true">
          <rect x="10" y="64" width="200" height="5" fill="#ff1e7a" opacity="0.72" />
          <rect x="28" y="114" width="174" height="4" fill="#00e5cc" opacity="0.78" />
          <rect x="8" y="156" width="90" height="4" fill="#00e5cc" opacity="0.65" clipPath={`url(#${clipLeftId})`} />
          <rect x="116" y="42" width="92" height="4" fill="#ff1e7a" opacity="0.65" clipPath={`url(#${clipRightId})`} />
        </g>
      )}
    </svg>
  );
}
