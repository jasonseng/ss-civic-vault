import type { DifficultyMode } from '../data/storyData';

export type CastId = 'rina' | 'devon' | 'aisha' | 'marcus' | 'weijie';

export interface CastMemberInfo {
  id: CastId;
  name: string;
  archetype: string;
  accentHex: string;
  shortTag: string;
  bio: Record<DifficultyMode, string>;
}

export interface CastSilhouetteCardProps {
  member: CastMemberInfo;
  mode?: 'portrait' | 'dossier';
  difficulty?: DifficultyMode;
  className?: string;
}

function renderCastSilhouetteSvg(id: CastId, accentHex: string) {
  switch (id) {
    case 'rina':
      return (
        <>
          <polygon points="10,140 16,66 42,40 118,40 144,66 150,140" fill="#0b0c10" />
          {/* Blazer shoulders */}
          <polygon points="24,140 34,94 64,82 80,104 96,82 126,94 136,140" fill="#171b26" stroke={accentHex} strokeWidth="2.5" />
          {/* Sharp lapel & tie */}
          <polygon points="64,82 80,126 96,82 88,80 80,98 72,80" fill="#f4f1ea" />
          <polygon points="77,92 83,92 84,126 80,134 76,126" fill={accentHex} />
          {/* Head & bob haircut */}
          <polygon points="56,42 104,42 110,74 102,88 80,93 58,88 50,74" fill="#0d1017" stroke={accentHex} strokeWidth="2" />
          <polygon points="52,40 108,40 114,68 106,62 96,46 66,46 54,60 48,70" fill="#f4f1ea" />
          {/* Geometric glasses */}
          <polygon points="58,64 76,64 74,72 60,72" fill="none" stroke={accentHex} strokeWidth="2.2" />
          <polygon points="84,64 102,64 100,72 86,72" fill="none" stroke={accentHex} strokeWidth="2.2" />
          <line x1="76" y1="67" x2="84" y2="67" stroke={accentHex} strokeWidth="2" />
          {/* Statute binder held angled */}
          <polygon points="98,98 134,90 140,138 104,140" fill="#090b10" stroke="#f4f1ea" strokeWidth="1.8" />
          <line x1="108" y1="108" x2="128" y2="103" stroke={accentHex} strokeWidth="2" />
          <line x1="110" y1="116" x2="130" y2="111" stroke={accentHex} strokeWidth="2" />
        </>
      );
    case 'devon':
      return (
        <>
          <polygon points="16,140 28,88 58,76 80,88 102,76 132,88 144,140" fill="#171b26" stroke={accentHex} strokeWidth="2.5" />
          {/* High-collar tactical vest */}
          <polygon points="50,74 62,62 80,82 98,62 110,74 100,138 60,138" fill="#0c0e14" stroke={accentHex} strokeWidth="2" />
          <polygon points="78,94 82,94 82,138 78,138" fill={accentHex} />
          {/* Head & angular hair */}
          <polygon points="58,36 102,36 104,68 80,82 56,68" fill="#0d1017" stroke="#f4f1ea" strokeWidth="2" />
          <polygon points="54,38 72,22 104,30 110,48 92,42 64,44 52,52" fill={accentHex} />
          {/* Tactical visor strip */}
          <polygon points="61,54 99,54 96,61 64,61" fill="#f4f1ea" />
          <polygon points="72,56 88,56 86,59 74,59" fill="#0b0c10" />
          {/* Scale/chess diamond emblem */}
          <polygon points="116,102 126,112 116,122 106,112" fill="none" stroke={accentHex} strokeWidth="2" />
          <circle cx="116" cy="112" r="2.5" fill="#f4f1ea" />
        </>
      );
    case 'aisha':
      return (
        <>
          {/* Draped geometric headscarf silhouette */}
          <polygon points="36,140 34,88 46,42 80,26 114,42 126,88 124,140" fill="#131922" stroke={accentHex} strokeWidth="2.5" />
          <polygon points="50,46 80,34 110,46 114,82 80,96 46,82" fill="#0b0c10" stroke="#f4f1ea" strokeWidth="1.8" />
          {/* Inner face contour shadow */}
          <polygon points="60,50 100,50 98,74 80,84 62,74" fill="#18222a" />
          {/* Expressive geometric eyes */}
          <polygon points="64,61 75,59 74,64 65,65" fill={accentHex} />
          <polygon points="85,59 96,61 95,65 86,64" fill={accentHex} />
          {/* Community comms scarf & mic line */}
          <polygon points="24,140 34,98 80,108 126,98 136,140" fill="#162126" stroke={accentHex} strokeWidth="2" />
          <path d="M58,86 Q44,104 68,124" fill="none" stroke="#f4f1ea" strokeWidth="2.2" />
          <circle cx="69" cy="124" r="4" fill={accentHex} />
          {/* Signal arcs */}
          <path d="M122,42 Q132,50 126,60" fill="none" stroke={accentHex} strokeWidth="2" />
          <path d="M129,36 Q143,48 134,66" fill="none" stroke={accentHex} strokeWidth="1.6" />
        </>
      );
    case 'marcus':
      return (
        <>
          {/* Upturned jacket collar & crossed stance */}
          <polygon points="18,140 26,86 46,68 62,92 98,92 114,68 134,86 142,140" fill="#17161e" stroke={accentHex} strokeWidth="2.5" />
          {/* Crossed arms geometric bars */}
          <polygon points="30,112 128,100 132,124 34,136" fill="#0d0e14" stroke="#f4f1ea" strokeWidth="2" />
          <polygon points="32,102 126,118 122,138 28,122" fill="#1f1b24" stroke={accentHex} strokeWidth="2" />
          {/* Head & spiked hair */}
          <polygon points="58,42 102,42 104,74 80,86 56,74" fill="#0b0c10" stroke="#f4f1ea" strokeWidth="1.8" />
          <polygon points="48,46 58,24 72,34 82,18 92,34 108,24 114,48 96,42 64,42" fill="#f4f1ea" />
          {/* Skeptic narrowed gaze & diagonal scar accent */}
          <polygon points="62,56 76,58 75,62 62,60" fill={accentHex} />
          <polygon points="84,58 98,55 98,59 85,62" fill={accentHex} />
          <line x1="94" y1="64" x2="100" y2="75" stroke={accentHex} strokeWidth="2" />
        </>
      );
    case 'weijie':
      return (
        <>
          {/* Trench coat silhouette */}
          <polygon points="20,140 28,80 56,64 104,64 132,80 140,140" fill="#111714" stroke={accentHex} strokeWidth="2.5" />
          <polygon points="52,66 80,104 108,66 96,60 80,86 64,60" fill="#0b0c10" stroke="#f4f1ea" strokeWidth="1.6" />
          {/* Glowing keycard lanyard */}
          <path d="M68,72 L80,114 L92,72" fill="none" stroke={accentHex} strokeWidth="2" />
          <rect x="71" y="112" width="18" height="22" fill="#0b0c10" stroke={accentHex} strokeWidth="2" />
          <line x1="75" y1="119" x2="85" y2="119" stroke="#f4f1ea" strokeWidth="2" />
          <line x1="75" y1="125" x2="83" y2="125" stroke={accentHex} strokeWidth="2" />
          {/* Head partially shadowed / redacted bar over eyes */}
          <polygon points="58,34 102,34 104,68 80,80 56,68" fill="#0b0c10" stroke="#f4f1ea" strokeWidth="1.8" />
          <polygon points="52,36 68,22 106,28 112,46 94,40 62,42" fill="#1e2721" stroke={accentHex} strokeWidth="1.6" />
          <rect x="52" y="51" width="56" height="11" fill="#050608" stroke={accentHex} strokeWidth="1.8" />
          <line x1="56" y1="56.5" x2="104" y2="56.5" stroke={accentHex} strokeWidth="2" strokeDasharray="6 4" />
        </>
      );
  }
}

export function CastSilhouetteCard({
  member,
  mode = 'dossier',
  difficulty = 'g2g3',
  className = '',
}: CastSilhouetteCardProps) {
  const svgContent = (
    <svg
      viewBox="0 0 160 140"
      width="100%"
      height="100%"
      role="img"
      aria-label={`${member.name} — ${member.archetype} silhouette`}
      className="cast-silhouette-svg"
    >
      <title>{`${member.name} (${member.archetype})`}</title>
      <rect x="0" y="0" width="160" height="140" fill="#0f1219" />
      <polygon points="0,0 78,0 44,140 0,140" fill={member.accentHex} fillOpacity="0.14" />
      <line x1="0" y1="120" x2="160" y2="86" stroke={member.accentHex} strokeOpacity="0.22" strokeWidth="1.5" />
      {renderCastSilhouetteSvg(member.id, member.accentHex)}
      <text
        x="8"
        y="16"
        fill={member.accentHex}
        fontSize="10"
        fontWeight="700"
        fontFamily="JetBrains Mono, monospace"
        letterSpacing="1.2"
      >
        {member.shortTag}
      </text>
    </svg>
  );

  if (mode === 'portrait') {
    return (
      <div
        className={`cutscene-portrait-frame ${className}`}
        style={{ width: '100%', aspectRatio: '160 / 140', border: `2px solid ${member.accentHex}` }}
      >
        {svgContent}
      </div>
    );
  }

  return (
    <article
      className={`cast-card ${className}`}
      style={{ borderColor: member.accentHex }}
      data-cast-id={member.id}
    >
      <div className="cast-card__art">{svgContent}</div>
      <div>
        <h3 className="cast-card__name">{member.name}</h3>
        <div className="cast-card__role" style={{ color: member.accentHex }}>
          {member.archetype}
        </div>
      </div>
      <p className="cast-card__bio">{member.bio[difficulty]}</p>
    </article>
  );
}
