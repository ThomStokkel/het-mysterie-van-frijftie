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

const INK = '#261913';

/**
 * Renders Professor Layton / Level-5 inspired cel-shaded illustrations for every character.
 * - `variant="portrait"`: circular brass medallion portrait for HUD, flip watch, shop & map cards.
 * - `variant="bust"`: tall uncropped half-body illustration for visual-novel dialogues and title poster.
 */
export function CharacterPortrait({
  character,
  size = 96,
  className = '',
  showDetectiveOutfit = false,
  frameColor,
  variant = 'portrait',
}: CharacterPortraitProps) {
  if (variant === 'bust') {
    return (
      <div
        className={`character-bust ${className}`}
        style={{
          width: size,
          height: size * 1.15,
        }}
        role="img"
        aria-label={character}
      >
        <LaytonCharacterSvg
          character={character}
          showDetectiveOutfit={showDetectiveOutfit}
          isBust
        />
      </div>
    );
  }

  const defaultBorder =
    character === 'cookie'
      ? '#c99038'
      : character === 'gedroogde_cookie'
        ? '#964522'
        : character === 'frijftie'
          ? '#d8aa2c'
          : '#a87d3d';

  return (
    <div
      className={`character-portrait ${className}`}
      style={{
        width: size,
        height: size,
        borderColor: frameColor ?? defaultBorder,
      }}
      role="img"
      aria-label={character}
    >
      <LaytonCharacterSvg
        character={character}
        showDetectiveOutfit={showDetectiveOutfit}
        isBust={false}
      />
    </div>
  );
}

/**
 * Vintage polaroid photo strip for the Notebook so Seipher can still admire the real plushie photos.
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

function LaytonCharacterSvg({
  character,
  showDetectiveOutfit,
  isBust,
}: {
  character: CharacterId;
  showDetectiveOutfit: boolean;
  isBust: boolean;
}) {
  const viewBox = isBust ? '0 0 180 207' : '15 12 150 150';

  return (
    <svg
      viewBox={viewBox}
      className="w-full h-full"
      style={{ display: 'block', overflow: 'visible' }}
      preserveAspectRatio="xMidYMax meet"
    >
      {!isBust && <MedallionBackdrop character={character} />}
      {character === 'seipher' && <SeipherArt />}
      {character === 'cookie' && <CookieBearArt showDetectiveOutfit={showDetectiveOutfit} />}
      {character === 'gedroogde_cookie' && (
        <GedroogdeCookieLionArt showDetectiveOutfit={showDetectiveOutfit} />
      )}
      {character === 'frijftie' && <FrijftieArt />}
      {character === 'npc_panda' && <PandaArt />}
      {character === 'npc_konijn' && <KonijnArt />}
      {character === 'npc_egel' && <EgelArt />}
      {character === 'npc_uil' && <UilArt />}
      {character === 'npc_muis' && <MuisArt />}
    </svg>
  );
}

function MedallionBackdrop({ character }: { character: CharacterId }) {
  const bg =
    character === 'cookie'
      ? '#f3e2c2'
      : character === 'gedroogde_cookie'
        ? '#e9d1b2'
        : character === 'frijftie'
          ? '#f6eac8'
          : character === 'seipher'
            ? '#dce4e0'
            : '#e8dcc6';
  const rim =
    character === 'cookie'
      ? '#d8b47c'
      : character === 'gedroogde_cookie'
        ? '#c7976b'
        : character === 'seipher'
          ? '#9db3ad'
          : '#c7b08e';

  return (
    <g>
      <rect x="0" y="0" width="180" height="207" fill={bg} />
      <circle cx="90" cy="88" r="68" fill="none" stroke={rim} strokeWidth="2.5" opacity="0.65" />
      <circle cx="90" cy="88" r="59" fill="none" stroke={rim} strokeWidth="1" strokeDasharray="4 4" opacity="0.6" />
    </g>
  );
}

/* -------------------------------------------------------------------------- */
/* SEIPHER — Luke Triton-inspired 8-year-old boy with shoulder-length dark    */
/* blonde hair, red bow tie, Victorian vest, green shopkeeper apron & glass.  */
/* -------------------------------------------------------------------------- */
function SeipherArt() {
  return (
    <g strokeLinecap="round" strokeLinejoin="round">
      {/* Back shoulder-length dark blonde hair */}
      <path
        d="M52 72 C42 96, 38 122, 46 144 C56 138, 63 128, 64 112 L116 112 C117 128, 124 138, 134 144 C142 122, 138 96, 128 72 Z"
        fill="#8e6d36"
        stroke={INK}
        strokeWidth="3"
      />
      {/* Shadow layer inside back hair */}
      <path
        d="M52 118 C48 126, 48 135, 52 140 L128 140 C132 135, 132 126, 128 118 Z"
        fill="#6b4f22"
        opacity="0.65"
      />

      {/* Torso / Victorian cream shirt + brown vest + green apron */}
      <path
        d="M42 207 C44 158, 56 136, 90 136 C124 136, 136 158, 138 207 Z"
        fill="#f2eadb"
        stroke={INK}
        strokeWidth="3.2"
      />
      {/* Victorian sleeves */}
      <path d="M46 148 C34 164, 30 185, 32 207 L56 207 L56 154 Z" fill="#3a6b9e" stroke={INK} strokeWidth="3" />
      <path d="M134 148 C146 164, 150 185, 148 207 L124 207 L124 154 Z" fill="#3a6b9e" stroke={INK} strokeWidth="3" />
      {/* Jacket cel shadow */}
      <path d="M35 190 L56 190 L56 207 L32 207 Z" fill="#284c73" />
      <path d="M124 190 L145 190 L148 207 L124 207 Z" fill="#284c73" />
      {/* Warm brown waistcoat under apron */}
      <path d="M64 138 L90 156 L116 138 L124 207 L56 207 Z" fill="#6b432b" stroke={INK} strokeWidth="2.8" />
      {/* Crisp white collar */}
      <path d="M72 136 L90 152 L108 136 L102 128 L78 128 Z" fill="#fffaf0" stroke={INK} strokeWidth="2.5" />
      {/* Forest green shopkeeper apron */}
      <path d="M65 160 L115 160 L122 207 L58 207 Z" fill="#3b6346" stroke={INK} strokeWidth="2.8" />
      <path d="M66 156 L69 138 M114 156 L111 138" stroke="#7d5230" strokeWidth="5" />
      <path d="M66 156 L69 138 M114 156 L111 138" stroke={INK} strokeWidth="1.4" />
      {/* Apron pocket with brass coins */}
      <rect x="74" y="177" width="32" height="19" rx="3" fill="#2e4f37" stroke={INK} strokeWidth="2" />
      <circle cx="83" cy="177" r="5" fill="#e8b842" stroke={INK} strokeWidth="1.8" />
      <circle cx="91" cy="174" r="5" fill="#f7d56e" stroke={INK} strokeWidth="1.8" />
      <circle cx="98" cy="177" r="4.5" fill="#d9a12e" stroke={INK} strokeWidth="1.8" />
      {/* Iconic Luke-style red bow tie */}
      <g transform="translate(90 148)">
        <path d="M-2 -1 L-15 -8 L-15 8 Z" fill="#c73d31" stroke={INK} strokeWidth="2.3" />
        <path d="M2 -1 L15 -8 L15 8 Z" fill="#c73d31" stroke={INK} strokeWidth="2.3" />
        <rect x="-4" y="-4.5" width="8" height="9" rx="2.5" fill="#a1291f" stroke={INK} strokeWidth="2" />
      </g>

      {/* Neck */}
      <rect x="81" y="114" width="18" height="22" rx="6" fill="#ecc4a1" stroke={INK} strokeWidth="2.6" />
      <path d="M81 118 Q90 128 99 118 L99 124 Q90 132 81 124 Z" fill="#d1a079" />

      {/* Ears */}
      <ellipse cx="52" cy="86" rx="7" ry="10" fill="#f0c7a4" stroke={INK} strokeWidth="2.5" />
      <ellipse cx="128" cy="86" rx="7" ry="10" fill="#f0c7a4" stroke={INK} strokeWidth="2.5" />

      {/* Head (classic rounded Level-5 face contour) */}
      <path
        d="M54 78 C54 44, 126 44, 126 78 C126 110, 108 124, 90 124 C72 124, 54 110, 54 78 Z"
        fill="#f7d7b8"
        stroke={INK}
        strokeWidth="3"
      />
      {/* Cel-shaded cheek & chin shadow */}
      <path
        d="M58 98 C64 114, 77 121, 90 121 C103 121, 116 114, 122 98 C115 111, 102 117, 90 117 C78 117, 65 111, 58 98 Z"
        fill="#e0b28c"
        opacity="0.7"
      />
      {/* Subtle warm blush */}
      <ellipse cx="69" cy="96" rx="6" ry="3.2" fill="#dc8f7a" opacity="0.38" />
      <ellipse cx="111" cy="96" rx="6" ry="3.2" fill="#dc8f7a" opacity="0.38" />

      {/* Expressive Level-5 / Luke Triton oval dark eyes */}
      <ellipse cx="76" cy="85" rx="6.2" ry="7.8" fill="#ffffff" stroke={INK} strokeWidth="2.4" />
      <ellipse cx="104" cy="85" rx="6.2" ry="7.8" fill="#ffffff" stroke={INK} strokeWidth="2.4" />
      <ellipse cx="76.5" cy="85.5" rx="4.4" ry="5.8" fill="#231814" />
      <ellipse cx="104.5" cy="85.5" rx="4.4" ry="5.8" fill="#231814" />
      <circle cx="78.5" cy="82.5" r="1.9" fill="#ffffff" />
      <circle cx="106.5" cy="82.5" r="1.9" fill="#ffffff" />

      {/* Determined cheerful brows */}
      <path d="M68 72 Q76 69 83 73" fill="none" stroke="#5d421d" strokeWidth="2.8" />
      <path d="M97 73 Q104 69 112 72" fill="none" stroke="#5d421d" strokeWidth="2.8" />

      {/* Small Layton nose & confident smile */}
      <path d="M90 92 L88 98 L91 99" fill="none" stroke="#a06c48" strokeWidth="1.9" />
      <path d="M80 107 Q90 113 100 107" fill="none" stroke={INK} strokeWidth="2.6" />

      {/* Layered dark blonde hair top + swooping Level-5 bangs + shoulder locks */}
      <path
        d="M50 86 C45 50, 62 30, 92 30 C118 30, 136 48, 130 86 C125 68, 114 57, 102 53 C95 66, 82 70, 72 60 C66 72, 56 76, 50 86 Z"
        fill="#a98849"
        stroke={INK}
        strokeWidth="3"
      />
      {/* Left & right shoulder-length framing hair strands */}
      <path
        d="M52 72 C45 96, 45 120, 52 138 C59 124, 60 104, 59 86 Z"
        fill="#b89656"
        stroke={INK}
        strokeWidth="2.6"
      />
      <path
        d="M128 72 C135 96, 135 120, 128 138 C121 124, 120 104, 121 86 Z"
        fill="#b89656"
        stroke={INK}
        strokeWidth="2.6"
      />
      {/* Hair cel-shade highlight ribbon */}
      <path
        d="M66 44 Q90 36 114 46"
        fill="none"
        stroke="#dcc082"
        strokeWidth="4.5"
        opacity="0.7"
      />
      {/* Cute cowlick on top */}
      <path d="M84 31 Q90 21 98 28" fill="none" stroke={INK} strokeWidth="2.6" />

      {/* Brass magnifying glass raised cheerfully at side */}
      <g transform="translate(138 158) rotate(18)">
        <rect x="-4" y="13" width="8" height="28" rx="3" fill="#6b4226" stroke={INK} strokeWidth="2.4" />
        <circle cx="0" cy="0" r="15" fill="#cbe5e3" fillOpacity="0.65" stroke="#c8922c" strokeWidth="5" />
        <circle cx="0" cy="0" r="17.5" fill="none" stroke={INK} strokeWidth="2" />
        <path d="M-7 -6 Q0 -11 7 -5" fill="none" stroke="#ffffff" strokeWidth="2.6" opacity="0.85" />
      </g>
    </g>
  );
}

/* -------------------------------------------------------------------------- */
/* COOKIE (the honey plush bear) — Drawn in Professor Layton cel-shaded style */
/* with iconic small top hat & orange waistcoat (inspired by Layton!).        */
/* -------------------------------------------------------------------------- */
function CookieBearArt({ showDetectiveOutfit }: { showDetectiveOutfit: boolean }) {
  return (
    <g strokeLinecap="round" strokeLinejoin="round">
      {/* Shoulders: Victorian brown trenchcoat + Layton orange shirt */}
      <path
        d="M40 207 C44 152, 60 132, 90 132 C120 132, 136 152, 140 207 Z"
        fill="#5a3b2e"
        stroke={INK}
        strokeWidth="3.2"
      />
      {/* Orange shirt center */}
      <path d="M70 136 L110 136 L114 207 L66 207 Z" fill="#d96b34" stroke={INK} strokeWidth="2.8" />
      <path d="M90 144 L90 207" stroke="#853914" strokeWidth="2" />
      {[156, 174, 192].map((y) => (
        <circle key={y} cx="90" cy={y} r="2.5" fill="#f5e7cf" stroke={INK} strokeWidth="1.2" />
      ))}
      {/* Coat lapels */}
      <path d="M68 134 L82 162 L64 176 L54 148 Z" fill="#422a20" stroke={INK} strokeWidth="2.5" />
      <path d="M112 134 L98 162 L116 176 L126 148 Z" fill="#422a20" stroke={INK} strokeWidth="2.5" />

      {showDetectiveOutfit && (
        <g>
          <path d="M56 136 Q90 156 124 136 L120 152 Q90 169 60 152 Z" fill="#9c2e28" stroke={INK} strokeWidth="2.4" />
          <path d="M104 148 L112 184 L98 186 L94 152 Z" fill="#9c2e28" stroke={INK} strokeWidth="2.4" />
          <path d="M72 145 L70 155 M90 150 L90 160 M108 145 L110 155" stroke="#f0c869" strokeWidth="2" />
        </g>
      )}

      {/* Fluffy bear ears */}
      <circle cx="54" cy="64" r="16" fill="#df9b4f" stroke={INK} strokeWidth="3" />
      <circle cx="55" cy="65" r="8.5" fill="#bd7934" />
      <circle cx="126" cy="64" r="16" fill="#df9b4f" stroke={INK} strokeWidth="3" />
      <circle cx="125" cy="65" r="8.5" fill="#bd7934" />

      {/* Fluffy honey bear head */}
      <path
        d="M44 96 C40 60, 62 46, 90 46 C118 46, 140 60, 136 96 C134 126, 114 138, 90 138 C66 138, 46 126, 44 96 Z"
        fill="#e5a356"
        stroke={INK}
        strokeWidth="3.2"
      />
      {/* Cel-shadow under right cheek & chin */}
      <path
        d="M48 108 C54 126, 70 135, 90 135 C110 135, 126 126, 132 108 C122 122, 108 128, 90 128 C72 128, 58 122, 48 108 Z"
        fill="#c27d35"
      />
      {/* Fluffy cheek tufts */}
      <path d="M44 98 L39 104 L46 108" fill="#e5a356" stroke={INK} strokeWidth="2.4" />
      <path d="M136 98 L141 104 L134 108" fill="#e5a356" stroke={INK} strokeWidth="2.4" />

      {/* Cream plush muzzle (faithful to real Cookie!) */}
      <ellipse cx="90" cy="108" rx="23" ry="17" fill="#f7f1e6" stroke={INK} strokeWidth="2.6" />
      {/* Stitched brown plush nose */}
      <path d="M81 100 Q90 95 99 100 Q96 109 90 110 Q84 109 81 100 Z" fill="#824c28" stroke={INK} strokeWidth="2.2" />
      <path d="M90 110 L90 116 M82 117 Q90 122 98 117" fill="none" stroke={INK} strokeWidth="2.2" />

      {/* Sparkly plush eyes (Layton-inked!) */}
      <circle cx="71" cy="84" r="8.2" fill="#1e1512" stroke={INK} strokeWidth="2" />
      <circle cx="109" cy="84" r="8.2" fill="#1e1512" stroke={INK} strokeWidth="2" />
      <circle cx="71" cy="84" r="5.5" fill="#2b1e16" />
      <circle cx="109" cy="84" r="5.5" fill="#2b1e16" />
      <circle cx="73.5" cy="81" r="2.6" fill="#fff" />
      <circle cx="111.5" cy="81" r="2.6" fill="#fff" />
      <circle cx="69" cy="87" r="1.2" fill="#f5d47a" />
      <circle cx="107" cy="87" r="1.2" fill="#f5d47a" />
      {/* Gentle arched brows */}
      <path d="M62 72 Q70 68 78 72" fill="none" stroke="#854e1d" strokeWidth="2.5" />
      <path d="M102 72 Q110 68 118 72" fill="none" stroke="#854e1d" strokeWidth="2.5" />

      {/* Iconic Professor Layton Top Hat! */}
      <g transform="translate(90 48)">
        <ellipse cx="0" cy="4" rx="34" ry="7.5" fill="#462e24" stroke={INK} strokeWidth="3" />
        <path
          d="M-21 4 L-23 -32 C-23 -37, 23 -37, 23 -32 L21 4 Z"
          fill="#57392d"
          stroke={INK}
          strokeWidth="3"
        />
        <rect x="-22" y="-6" width="44" height="7" fill="#c73d31" stroke={INK} strokeWidth="2" />
        <path d="M-15 -29 L-14 -8" stroke="#7c5646" strokeWidth="3.5" opacity="0.5" />
      </g>
    </g>
  );
}

/* -------------------------------------------------------------------------- */
/* GEDROOGDE COOKIE (the dark-maned plush lion) — Drawn in Layton steampunk   */
/* style with fluffy dark mane, brass goggles & brave explorer coat!          */
/* -------------------------------------------------------------------------- */
function GedroogdeCookieLionArt({ showDetectiveOutfit }: { showDetectiveOutfit: boolean }) {
  return (
    <g strokeLinecap="round" strokeLinejoin="round">
      {/* Shoulders: Adventurer waistcoat + green cravat + brass strap */}
      <path
        d="M36 207 C40 150, 58 130, 90 130 C122 130, 140 150, 144 207 Z"
        fill="#44625a"
        stroke={INK}
        strokeWidth="3.2"
      />
      <path d="M70 136 L110 136 L116 207 L64 207 Z" fill="#efe4ce" stroke={INK} strokeWidth="2.6" />
      <path d="M58 134 L122 207" stroke="#6b3b22" strokeWidth="10" />
      <path d="M58 134 L122 207" stroke={INK} strokeWidth="2" />
      <rect x="85" y="164" width="14" height="14" rx="2" fill="#d9a132" stroke={INK} strokeWidth="2.2" />

      {showDetectiveOutfit && (
        <path d="M52 138 Q90 158 128 138 L124 154 Q90 172 56 154 Z" fill="#9c2e28" stroke={INK} strokeWidth="2.5" />
      )}

      {/* Magnificent dark chocolate plush mane (faithful to real Gedroogde Cookie!) */}
      <path
        d="M30 100 C24 72, 38 42, 62 34 C72 20, 108 20, 118 34 C142 42, 156 72, 150 100 C156 122, 138 148, 116 146 C106 156, 74 156, 64 146 C42 148, 24 122, 30 100 Z"
        fill="#5e2f18"
        stroke={INK}
        strokeWidth="3.4"
      />
      {/* Mane cel-shaded inner locks */}
      <path
        d="M38 106 C38 126, 54 142, 72 144 C82 148, 98 148, 108 144 C126 142, 142 126, 142 106 C132 124, 116 135, 90 135 C64 135, 48 124, 38 106 Z"
        fill="#3e1d0d"
      />
      {/* Lion ears peeking from mane */}
      <ellipse cx="48" cy="68" rx="9" ry="12" transform="rotate(-18 48 68)" fill="#e3ad68" stroke={INK} strokeWidth="2.6" />
      <ellipse cx="132" cy="68" rx="9" ry="12" transform="rotate(18 132 68)" fill="#e3ad68" stroke={INK} strokeWidth="2.6" />

      {/* Golden-tan lion face */}
      <path
        d="M54 92 C52 60, 68 50, 90 50 C112 50, 128 60, 126 92 C124 118, 108 130, 90 130 C72 130, 56 118, 54 92 Z"
        fill="#e7b26d"
        stroke={INK}
        strokeWidth="3"
      />
      {/* Cream muzzle */}
      <ellipse cx="90" cy="108" rx="22" ry="16" fill="#faf4e8" stroke={INK} strokeWidth="2.6" />
      <path d="M80 99 Q90 94 100 99 Q96 108 90 109 Q84 108 80 99 Z" fill="#7d4323" stroke={INK} strokeWidth="2.2" />
      <path d="M90 109 L90 115 M82 115 Q90 122 98 115" fill="none" stroke={INK} strokeWidth="2.4" />

      {/* Brave sparkly eyes */}
      <circle cx="72" cy="84" r="8" fill="#1e1512" stroke={INK} strokeWidth="2" />
      <circle cx="108" cy="84" r="8" fill="#1e1512" stroke={INK} strokeWidth="2" />
      <circle cx="74.5" cy="81" r="2.6" fill="#fff" />
      <circle cx="110.5" cy="81" r="2.6" fill="#fff" />
      {/* Confident heroic eyebrows */}
      <path d="M62 71 L80 75" stroke="#4f2612" strokeWidth="3.2" />
      <path d="M118 71 L100 75" stroke="#4f2612" strokeWidth="3.2" />

      {/* Brass Steampunk Goggles (direct nod to New World of Steam reference!) */}
      <g transform="translate(90 54)">
        <rect x="-36" y="-4" width="72" height="9" rx="3" fill="#633a22" stroke={INK} strokeWidth="2.2" />
        <circle cx="-17" cy="0" r="13" fill="#a8d1cf" stroke="#c8922c" strokeWidth="5" />
        <circle cx="17" cy="0" r="13" fill="#a8d1cf" stroke="#c8922c" strokeWidth="5" />
        <circle cx="-17" cy="0" r="15.5" fill="none" stroke={INK} strokeWidth="2" />
        <circle cx="17" cy="0" r="15.5" fill="none" stroke={INK} strokeWidth="2" />
        <path d="M-23 -5 Q-17 -10 -11 -4" fill="none" stroke="#fff" strokeWidth="2.4" opacity="0.85" />
        <path d="M11 -5 Q17 -10 23 -4" fill="none" stroke="#fff" strokeWidth="2.4" opacity="0.85" />
      </g>
    </g>
  );
}

/* -------------------------------------------------------------------------- */
/* FRIJFTIE — The lost beige lion comforter lovey with yellow ruffled collar, */
/* yellow-orange polka-dot blanket & iconic yellow ear tag + silver button!   */
/* -------------------------------------------------------------------------- */
function FrijftieArt() {
  return (
    <g strokeLinecap="round" strokeLinejoin="round">
      {/* Flowing yellow-and-orange polka-dot comforter blanket body */}
      <path
        d="M66 116 L44 188 Q74 176 90 198 Q106 176 136 188 L114 116 Z"
        fill="#f0be38"
        stroke={INK}
        strokeWidth="3"
      />
      <path
        d="M90 116 L90 198 Q106 176 136 188 L114 116 Z"
        fill="#e0892c"
        opacity="0.7"
      />
      {/* Polka dots on blanket */}
      <g fill="#d65f1e" opacity="0.82">
        <circle cx="68" cy="144" r="4.5" /><circle cx="80" cy="158" r="4" /><circle cx="60" cy="170" r="4.5" />
        <circle cx="108" cy="146" r="4.5" /><circle cx="118" cy="166" r="4" /><circle cx="98" cy="172" r="4" />
      </g>
      {/* Cute beige plush sleeves resting on blanket */}
      <path d="M68 116 Q50 132 58 150 Q68 148 76 132 Z" fill="#e5d5ba" stroke={INK} strokeWidth="2.6" />
      <path d="M112 116 Q130 132 122 150 Q112 148 104 132 Z" fill="#e5d5ba" stroke={INK} strokeWidth="2.6" />

      {/* Iconic bright yellow ruffled neck collar */}
      <path
        d="M56 112 Q66 126 78 116 Q90 129 102 116 Q114 126 124 112 Q118 104 90 106 Q62 104 56 112 Z"
        fill="#f5cb38"
        stroke={INK}
        strokeWidth="2.6"
      />

      {/* Short fluffy mane */}
      <circle cx="90" cy="76" r="34" fill="#ccb48c" stroke={INK} strokeWidth="2.8" />
      <circle cx="63" cy="52" r="10.5" fill="#e3d3b8" stroke={INK} strokeWidth="2.6" />
      <circle cx="117" cy="52" r="10.5" fill="#e3d3b8" stroke={INK} strokeWidth="2.6" />

      {/* Iconic yellow ear tag with silver button on left ear */}
      <g transform="translate(119 48) rotate(-14)">
        <rect x="0" y="-4" width="26" height="12" rx="2" fill="#f7c820" stroke={INK} strokeWidth="2.2" />
        <circle cx="4" cy="2" r="3.2" fill="#c9d0d6" stroke={INK} strokeWidth="1.4" />
      </g>

      {/* Soft beige lion face */}
      <ellipse cx="90" cy="78" rx="26" ry="25" fill="#efe2cb" stroke={INK} strokeWidth="2.8" />
      {/* Dark sweet eyes */}
      <circle cx="78" cy="72" r="3.8" fill={INK} />
      <circle cx="102" cy="72" r="3.8" fill={INK} />
      <circle cx="79.2" cy="70.8" r="1.2" fill="#fff" />
      <circle cx="103.2" cy="70.8" r="1.2" fill="#fff" />
      {/* Black plush nose & whisker dots */}
      <path d="M84 79 Q90 77 96 79 L90 86 Z" fill="#231914" stroke={INK} strokeWidth="1.5" />
      <path d="M90 86 L90 91 M82 91 Q90 95 98 91" fill="none" stroke={INK} strokeWidth="2" />
      <g fill={INK}>
        <circle cx="78" cy="86" r="1.3" /><circle cx="74" cy="89" r="1.3" /><circle cx="80" cy="90" r="1.3" />
        <circle cx="102" cy="86" r="1.3" /><circle cx="106" cy="89" r="1.3" /><circle cx="100" cy="90" r="1.3" />
      </g>
    </g>
  );
}

/* -------------------------------------------------------------------------- */
/* VICTORIAN PLUSH NPCs (Consistent Level-5 cel-shaded inking!)               */
/* -------------------------------------------------------------------------- */
function PandaArt() {
  return (
    <g strokeLinecap="round" strokeLinejoin="round">
      <path d="M40 207 C44 150, 60 132, 90 132 C120 132, 136 150, 140 207 Z" fill="#6b5e50" stroke={INK} strokeWidth="3" />
      <path d="M58 134 Q90 154 122 134 L118 152 Q90 166 62 152 Z" fill="#8f362c" stroke={INK} strokeWidth="2.6" />
      <circle cx="54" cy="60" r="15" fill="#2f2926" stroke={INK} strokeWidth="3" />
      <circle cx="126" cy="60" r="15" fill="#2f2926" stroke={INK} strokeWidth="3" />
      <ellipse cx="90" cy="94" rx="40" ry="36" fill="#f7f1e3" stroke={INK} strokeWidth="3" />
      <ellipse cx="73" cy="90" rx="12" ry="9" transform="rotate(-14 73 90)" fill="#352f2c" />
      <ellipse cx="107" cy="90" rx="12" ry="9" transform="rotate(14 107 90)" fill="#352f2c" />
      <circle cx="74" cy="90" r="4" fill="#14100f" /><circle cx="106" cy="90" r="4" fill="#14100f" />
      <circle cx="75.5" cy="88.5" r="1.4" fill="#fff" /><circle cx="107.5" cy="88.5" r="1.4" fill="#fff" />
      <circle cx="73" cy="90" r="13.5" fill="none" stroke="#c8922c" strokeWidth="3" />
      <circle cx="107" cy="90" r="13.5" fill="none" stroke="#c8922c" strokeWidth="3" />
      <line x1="86.5" y1="90" x2="93.5" y2="90" stroke="#c8922c" strokeWidth="3" />
      <ellipse cx="90" cy="103" rx="6.5" ry="4.5" fill="#261f1b" />
      <path d="M80 113 Q90 120 100 113" fill="none" stroke={INK} strokeWidth="2.4" />
    </g>
  );
}

function KonijnArt() {
  return (
    <g strokeLinecap="round" strokeLinejoin="round">
      <ellipse cx="66" cy="48" rx="12" ry="32" transform="rotate(-10 66 48)" fill="#e8d6be" stroke={INK} strokeWidth="2.8" />
      <ellipse cx="66" cy="49" rx="6" ry="22" transform="rotate(-10 66 49)" fill="#e3a9a1" />
      <ellipse cx="114" cy="48" rx="12" ry="32" transform="rotate(10 114 48)" fill="#e8d6be" stroke={INK} strokeWidth="2.8" />
      <ellipse cx="114" cy="49" rx="6" ry="22" transform="rotate(10 114 49)" fill="#e3a9a1" />
      <path d="M40 207 C46 150, 62 132, 90 132 C118 132, 134 150, 140 207 Z" fill="#f7efe2" stroke={INK} strokeWidth="3" />
      <path d="M68 136 L90 156 L112 136 L118 207 L62 207 Z" fill="#a85c38" stroke={INK} strokeWidth="2.4" />
      <ellipse cx="90" cy="98" rx="34" ry="32" fill="#eedfc9" stroke={INK} strokeWidth="3" />
      <path d="M62 72 C52 52, 70 36, 90 42 C110 36, 128 52, 118 72 Z" fill="#fffaf0" stroke={INK} strokeWidth="2.8" />
      <rect x="65" y="66" width="50" height="11" rx="3" fill="#fff" stroke={INK} strokeWidth="2.4" />
      <circle cx="77" cy="94" r="4.8" fill={INK} /><circle cx="103" cy="94" r="4.8" fill={INK} />
      <circle cx="78.5" cy="92.2" r="1.6" fill="#fff" /><circle cx="104.5" cy="92.2" r="1.6" fill="#fff" />
      <ellipse cx="90" cy="102" rx="6" ry="4.5" fill="#c76d66" stroke={INK} strokeWidth="1.8" />
      <circle cx="93" cy="100" r="2" fill="#fff" />
      <path d="M80 112 Q90 119 100 112" fill="none" stroke={INK} strokeWidth="2.4" />
    </g>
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
