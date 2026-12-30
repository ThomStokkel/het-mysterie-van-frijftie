import { CharacterId } from '../types/game';
import { assetUrl } from '../utils/assetUrl';

interface CharacterPortraitProps {
  character: CharacterId;
  size?: number;
  className?: string;
  showDetectiveOutfit?: boolean;
  frameColor?: string;
  variant?: 'portrait' | 'bust';
}

const ANIME_PNG_CHARACTERS = new Set<CharacterId>([
  'cookie',
  'gedroogde_cookie',
  'seipher',
  'frijftie',
  'npc_panda',
  'npc_konijn',
]);

const INK = '#261913';

/**
 * Renders generated Japanese anime / Professor Layton and the New World of Steam
 * transparent PNG sprites for the 4 main heroes + Panda & Konijn, with crisp
 * cel-shaded Level-5 SVG fallbacks for the 3 minor NPCs (egel, uil, muis).
 */
export function CharacterPortrait({
  character,
  size = 96,
  className = '',
  showDetectiveOutfit = false,
  frameColor,
  variant = 'portrait',
}: CharacterPortraitProps) {
  const hasAnimePng = ANIME_PNG_CHARACTERS.has(character);

  if (variant === 'bust') {
    return (
      <div
        className={`character-bust ${className}`}
        style={{ width: size, height: size }}
        role="img"
        aria-label={character}
      >
        {hasAnimePng ? (
          <div className="anime-bust-wrap">
            <img
              src={assetUrl(`assets/anime/${character}.png`)}
              alt={character}
              className="anime-sprite-img"
              draggable={false}
            />
            {showDetectiveOutfit &&
              (character === 'cookie' || character === 'gedroogde_cookie') && (
                <span className="detective-badge" title="Detective-outfit actief!">
                  ★
                </span>
              )}
          </div>
        ) : (
          <svg
            viewBox="0 0 180 207"
            className="w-full h-full"
            style={{ display: 'block', overflow: 'visible' }}
            preserveAspectRatio="xMidYMax meet"
          >
            {character === 'npc_egel' && <EgelArt />}
            {character === 'npc_uil' && <UilArt />}
            {character === 'npc_muis' && <MuisArt />}
          </svg>
        )}
      </div>
    );
  }

  const defaultBorder =
    character === 'cookie'
      ? '#d49a3a'
      : character === 'gedroogde_cookie'
        ? '#9c4520'
        : character === 'frijftie'
          ? '#e5b832'
          : '#b0823c';

  const bgGrad =
    character === 'cookie'
      ? 'radial-gradient(circle at 35% 30%, #fff4dc, #e5c38b)'
      : character === 'gedroogde_cookie'
        ? 'radial-gradient(circle at 35% 30%, #fbe8d0, #c98e62)'
        : character === 'seipher'
          ? 'radial-gradient(circle at 35% 30%, #edf5f3, #a9c4bf)'
          : 'radial-gradient(circle at 35% 30%, #fcf4e0, #d9c095)';

  return (
    <div
      className={`character-portrait ${className}`}
      style={{
        width: size,
        height: size,
        borderColor: frameColor ?? defaultBorder,
        background: bgGrad,
      }}
      role="img"
      aria-label={character}
    >
      {hasAnimePng ? (
        <img
          src={assetUrl(`assets/anime/${character}.png`)}
          alt={character}
          className="anime-portrait-img"
          draggable={false}
        />
      ) : (
        <svg viewBox="15 20 150 150" className="w-full h-full" style={{ display: 'block' }}>
          {character === 'npc_egel' && <EgelArt />}
          {character === 'npc_uil' && <UilArt />}
          {character === 'npc_muis' && <MuisArt />}
        </svg>
      )}
    </div>
  );
}

/**
 * Vintage polaroid photo card for the Notebook so Seipher can always admire the real plushie photos.
 */
export function RealPlushPhotoCard({
  character,
  label,
}: {
  character: 'cookie' | 'gedroogde_cookie' | 'frijftie';
  label: string;
}) {
  return (
    <figure className="polaroid-card">
      <div className="polaroid-img-wrap">
        <img
          src={assetUrl(`assets/characters/${character}.jpg`)}
          alt={label}
          className="polaroid-img"
          draggable={false}
        />
      </div>
      <figcaption className="polaroid-caption">{label}</figcaption>
    </figure>
  );
}

function EgelArt() {
  return (
    <g strokeLinecap="round" strokeLinejoin="round">
      <path d="M44 207 C48 152, 64 134, 90 134 C116 134, 132 152, 136 207 Z" fill="#c77d38" stroke={INK} strokeWidth="3" />
      <path
        d="M40 100 L34 78 L54 72 L52 52 L72 58 L80 38 L94 54 L112 40 L114 62 L136 58 L130 78 L146 92 L130 108 L134 132 L46 132 Z"
        fill="#7a4f30"
        stroke={INK}
        strokeWidth="3"
      />
      <ellipse cx="90" cy="102" rx="36" ry="30" fill="#f2d6b6" stroke={INK} strokeWidth="2.8" />
      <circle cx="76" cy="96" r="4.5" fill={INK} /><circle cx="104" cy="96" r="4.5" fill={INK} />
      <circle cx="77.5" cy="94.5" r="1.5" fill="#fff" /><circle cx="105.5" cy="94.5" r="1.5" fill="#fff" />
      <ellipse cx="90" cy="106" rx="5.5" ry="4" fill={INK} />
      <path d="M81 115 Q90 120 99 115" fill="none" stroke={INK} strokeWidth="2.2" />
    </g>
  );
}

function UilArt() {
  return (
    <g strokeLinecap="round" strokeLinejoin="round">
      <path d="M38 207 C42 146, 58 128, 90 128 C122 128, 138 146, 142 207 Z" fill="#5b412e" stroke={INK} strokeWidth="3.2" />
      <path d="M72 146 L90 154 L72 162 Z M108 146 L90 154 L108 162 Z" fill="#9c2e28" stroke={INK} strokeWidth="2.2" />
      <circle cx="90" cy="154" r="5" fill="#d9a132" stroke={INK} strokeWidth="1.8" />
      <path d="M52 72 L46 42 L74 62 Z M128 72 L134 42 L106 62 Z" fill="#6b4b34" stroke={INK} strokeWidth="2.8" />
      <ellipse cx="90" cy="92" rx="38" ry="40" fill="#7d5940" stroke={INK} strokeWidth="3" />
      <circle cx="73" cy="88" r="17" fill="#f3e5c9" stroke={INK} strokeWidth="2.4" />
      <circle cx="107" cy="88" r="17" fill="#f3e5c9" stroke={INK} strokeWidth="2.4" />
      <circle cx="73" cy="88" r="7" fill="#d99d2a" stroke={INK} strokeWidth="2" />
      <circle cx="107" cy="88" r="7" fill="#d99d2a" stroke={INK} strokeWidth="2" />
      <circle cx="73" cy="88" r="3.2" fill={INK} /><circle cx="107" cy="88" r="3.2" fill={INK} />
      <circle cx="107" cy="88" r="15" fill="none" stroke="#d9a536" strokeWidth="3.2" />
      <path d="M121 96 Q128 118 118 140" fill="none" stroke="#d9a536" strokeWidth="2" />
      <path d="M84 99 L96 99 L90 114 Z" fill="#dfa030" stroke={INK} strokeWidth="2.2" />
    </g>
  );
}

function MuisArt() {
  return (
    <g strokeLinecap="round" strokeLinejoin="round">
      <g transform="translate(128 118) rotate(28)">
        <rect x="-4" y="0" width="8" height="28" fill="#e5b43c" stroke={INK} strokeWidth="2.2" />
        <circle cx="-9" cy="0" r="9" fill="none" stroke="#e5b43c" strokeWidth="5" />
        <circle cx="9" cy="0" r="9" fill="none" stroke="#e5b43c" strokeWidth="5" />
      </g>
      <circle cx="56" cy="64" r="20" fill="#9ca2ad" stroke={INK} strokeWidth="3" />
      <circle cx="56" cy="64" r="12" fill="#ebb8b8" />
      <circle cx="124" cy="64" r="20" fill="#9ca2ad" stroke={INK} strokeWidth="3" />
      <circle cx="124" cy="64" r="12" fill="#ebb8b8" />
      <path d="M46 207 C50 152, 66 136, 90 136 C114 136, 130 152, 134 207 Z" fill="#465f82" stroke={INK} strokeWidth="3" />
      <ellipse cx="90" cy="98" rx="32" ry="29" fill="#b4bac4" stroke={INK} strokeWidth="3" />
      <path d="M70 72 L110 72 L100 50 L80 50 Z" fill="#465f82" stroke={INK} strokeWidth="2.6" />
      <circle cx="90" cy="49" r="5" fill="#e8b842" stroke={INK} strokeWidth="1.8" />
      <circle cx="77" cy="94" r="4.8" fill={INK} /><circle cx="103" cy="94" r="4.8" fill={INK} />
      <circle cx="78.5" cy="92.2" r="1.5" fill="#fff" /><circle cx="104.5" cy="92.2" r="1.5" fill="#fff" />
      <ellipse cx="90" cy="105" rx="6" ry="4.5" fill="#df939b" stroke={INK} strokeWidth="2" />
      <path d="M70 105 L48 101 M70 109 L48 111 M110 105 L132 101 M110 109 L132 111" stroke={INK} strokeWidth="1.6" />
      <path d="M81 114 Q90 120 99 114" fill="none" stroke={INK} strokeWidth="2.2" />
    </g>
  );
}
