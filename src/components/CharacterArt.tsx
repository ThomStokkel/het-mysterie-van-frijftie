import { CharacterId } from '../types/game';
import { assetUrl } from '../utils/assetUrl';

interface CharacterPortraitProps {
  character: CharacterId;
  size?: number;
  className?: string;
  showDetectiveOutfit?: boolean;
  frameColor?: string;
}

export function CharacterPortrait({
  character,
  size = 96,
  className = '',
  showDetectiveOutfit = false,
  frameColor,
}: CharacterPortraitProps) {
  const isPhoto =
    character === 'cookie' ||
    character === 'gedroogde_cookie' ||
    character === 'frijftie';

  const defaultBorder =
    character === 'cookie'
      ? '#d89b43'
      : character === 'gedroogde_cookie'
        ? '#9d4c26'
        : character === 'frijftie'
          ? '#e4b732'
          : '#a87b3c';

  return (
    <div
      className={`character-portrait ${className}`}
      style={{
        width: size,
        height: size,
        borderColor: frameColor ?? defaultBorder,
      }}
    >
      {isPhoto ? (
        <div className="portrait-photo-wrap">
          <img
            src={assetUrl(`assets/characters/${character}.jpg`)}
            alt={character}
            className="portrait-photo"
            draggable={false}
          />
          {showDetectiveOutfit &&
            (character === 'cookie' || character === 'gedroogde_cookie') && (
              <svg
                className="portrait-hat-overlay"
                viewBox="0 0 100 100"
                aria-hidden="true"
              >
                {/* Cozy Professor Layton-style brown bowler/detective hat */}
                <ellipse cx="52" cy="24" rx="28" ry="6.5" fill="#4f3320" stroke="#2a190f" strokeWidth="2" />
                <path
                  d="M32 23 C33 6, 71 6, 72 23 Z"
                  fill="#6e472b"
                  stroke="#2a190f"
                  strokeWidth="2"
                />
                <rect x="33" y="18" width="38" height="4.5" rx="2" fill="#c98e2b" />
                {/* Little plaid scarf ribbon at bottom */}
                <path
                  d="M28 84 Q50 92 74 83 L72 95 Q50 100 30 94 Z"
                  fill="#9e2f2b"
                  stroke="#471311"
                  strokeWidth="1.5"
                />
                <path d="M36 86 L38 96 M50 88 L50 97 M64 85 L62 95" stroke="#f0c86e" strokeWidth="1.5" opacity="0.85" />
              </svg>
            )}
        </div>
      ) : (
        <IllustratedSvgPortrait character={character} />
      )}
    </div>
  );
}

function IllustratedSvgPortrait({ character }: { character: Exclude<CharacterId, 'cookie' | 'gedroogde_cookie' | 'frijftie'> }) {
  switch (character) {
    case 'seipher':
      // 8-year-old boy with shoulder-length dark blonde hair, shopkeeper apron & brass magnifying glass
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full" role="img" aria-label="Seipher">
          <defs>
            <radialGradient id="seipherBg" cx="50%" cy="40%" r="65%">
              <stop offset="0%" stopColor="#fdf3dc" />
              <stop offset="72%" stopColor="#f0dcb4" />
              <stop offset="100%" stopColor="#c79e63" />
            </radialGradient>
            <linearGradient id="darkBlondeHair" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#bfa062" />
              <stop offset="50%" stopColor="#9c7a3e" />
              <stop offset="100%" stopColor="#725425" />
            </linearGradient>
            <linearGradient id="apronGrad" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#456c4d" />
              <stop offset="100%" stopColor="#2e4a34" />
            </linearGradient>
          </defs>
          <rect width="120" height="120" fill="url(#seipherBg)" />
          {/* Back shoulder-length dark blonde hair */}
          <path
            d="M32 48 C27 64, 24 84, 30 100 C36 96, 40 90, 40 78 L80 78 C80 90, 84 96, 90 100 C96 84, 93 64, 88 48 Z"
            fill="url(#darkBlondeHair)"
            stroke="#4c3618"
            strokeWidth="2.2"
          />
          {/* Shoulders / cream shirt */}
          <path
            d="M24 120 C26 95, 42 86, 60 86 C78 86, 94 95, 96 120 Z"
            fill="#f7efe0"
            stroke="#4c3618"
            strokeWidth="2.2"
          />
          {/* Forest green shopkeeper apron */}
          <path
            d="M40 90 L80 90 L86 120 L34 120 Z"
            fill="url(#apronGrad)"
            stroke="#223526"
            strokeWidth="2"
          />
          <path d="M45 86 L47 96 M75 86 L73 96" stroke="#6c4d2e" strokeWidth="4" strokeLinecap="round" />
          {/* Apron pocket with shiny gold coins */}
          <rect x="46" y="102" width="28" height="14" rx="4" fill="#3a5c41" stroke="#223526" strokeWidth="1.5" />
          <circle cx="53" cy="103" r="4" fill="#f3c64b" stroke="#8a6213" strokeWidth="1.2" />
          <circle cx="60" cy="101" r="4" fill="#ffe07d" stroke="#8a6213" strokeWidth="1.2" />
          <circle cx="67" cy="103" r="3.8" fill="#e9b436" stroke="#8a6213" strokeWidth="1.2" />
          {/* Neck */}
          <rect x="52" y="75" width="16" height="14" rx="6" fill="#f4cfb0" stroke="#6e4b30" strokeWidth="1.8" />
          {/* Ears */}
          <ellipse cx="34" cy="59" rx="5" ry="7" fill="#f2c7a4" stroke="#6e4b30" strokeWidth="1.6" />
          <ellipse cx="86" cy="59" rx="5" ry="7" fill="#f2c7a4" stroke="#6e4b30" strokeWidth="1.6" />
          {/* Face */}
          <ellipse cx="60" cy="57" rx="26" ry="27" fill="#fae0c6" stroke="#6e4b30" strokeWidth="2.2" />
          {/* Warm rosy cheeks */}
          <ellipse cx="44" cy="65" rx="5.5" ry="3.2" fill="#e89b87" opacity="0.45" />
          <ellipse cx="76" cy="65" rx="5.5" ry="3.2" fill="#e89b87" opacity="0.45" />
          {/* Friendly bright eyes */}
          <ellipse cx="50" cy="56" rx="4.2" ry="5" fill="#2f2218" />
          <ellipse cx="70" cy="56" rx="4.2" ry="5" fill="#2f2218" />
          <circle cx="51.4" cy="54.2" r="1.6" fill="#ffffff" />
          <circle cx="71.4" cy="54.2" r="1.6" fill="#ffffff" />
          {/* Eyebrows */}
          <path d="M44 48 Q50 45 55 48" fill="none" stroke="#6e5126" strokeWidth="2.2" strokeLinecap="round" />
          <path d="M65 48 Q70 45 76 48" fill="none" stroke="#6e5126" strokeWidth="2.2" strokeLinecap="round" />
          {/* Cute nose & big friendly smile */}
          <path d="M60 59 Q58 63 60.5 64" fill="none" stroke="#8a5a3a" strokeWidth="1.6" strokeLinecap="round" />
          <path d="M51 69 Q60 76 69 69" fill="none" stroke="#6e4228" strokeWidth="2.3" strokeLinecap="round" />
          {/* Layered dark blonde hair top + side locks reaching shoulders */}
          <path
            d="M32 54 C30 34, 42 21, 60 21 C78 21, 90 34, 88 54 C84 42, 76 37, 68 35 C62 43, 52 46, 44 41 C39 46, 36 51, 32 54 Z"
            fill="url(#darkBlondeHair)"
            stroke="#4c3618"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          {/* Left & right shoulder-length framing hair strands */}
          <path
            d="M33 48 C29 63, 28 80, 34 94 C38 84, 38 69, 37 56 Z"
            fill="#a98749"
            stroke="#4c3618"
            strokeWidth="1.8"
          />
          <path
            d="M87 48 C91 63, 92 80, 86 94 C82 84, 82 69, 83 56 Z"
            fill="#a98749"
            stroke="#4c3618"
            strokeWidth="1.8"
          />
          {/* Subtle sunlit hair highlight */}
          <path d="M44 29 Q60 24 76 31" fill="none" stroke="#e4c887" strokeWidth="2.5" strokeLinecap="round" opacity="0.6" />
          {/* Small brass magnifying glass in right corner */}
          <g transform="translate(88 86) rotate(22)">
            <line x1="0" y1="8" x2="0" y2="26" stroke="#6e4728" strokeWidth="5" strokeLinecap="round" />
            <circle cx="0" cy="0" r="10" fill="#dff4f2" fillOpacity="0.65" stroke="#c8922c" strokeWidth="3.2" />
            <path d="M-4 -4 Q0 -7 4 -3" fill="none" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" />
          </g>
        </svg>
      );

    case 'npc_panda':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full" role="img" aria-label="Opa Pandabeer">
          <rect width="120" height="120" fill="#efe3c9" />
          <path d="M22 120 C25 94, 42 84, 60 84 C78 84, 95 94, 98 120 Z" fill="#f7f3eb" stroke="#3a332d" strokeWidth="2.4" />
          {/* Cozy scarf */}
          <path d="M35 84 Q60 96 85 84 L82 99 Q60 107 38 99 Z" fill="#9c4237" stroke="#4d1e18" strokeWidth="2" />
          <circle cx="38" cy="34" r="13" fill="#322d29" stroke="#1e1a17" strokeWidth="2" />
          <circle cx="82" cy="34" r="13" fill="#322d29" stroke="#1e1a17" strokeWidth="2" />
          <ellipse cx="60" cy="60" rx="31" ry="28" fill="#fbf7ef" stroke="#3a332d" strokeWidth="2.4" />
          <ellipse cx="47" cy="56" rx="10" ry="8" transform="rotate(-14 47 56)" fill="#35302c" />
          <ellipse cx="73" cy="56" rx="10" ry="8" transform="rotate(14 73 56)" fill="#35302c" />
          <circle cx="48" cy="56" r="3.4" fill="#1a1614" />
          <circle cx="72" cy="56" r="3.4" fill="#1a1614" />
          <circle cx="49" cy="54.8" r="1.2" fill="#fff" />
          <circle cx="73" cy="54.8" r="1.2" fill="#fff" />
          {/* Round golden glasses */}
          <circle cx="47" cy="56" r="10.5" fill="none" stroke="#c8942c" strokeWidth="2.2" />
          <circle cx="73" cy="56" r="10.5" fill="none" stroke="#c8942c" strokeWidth="2.2" />
          <line x1="57.5" y1="56" x2="62.5" y2="56" stroke="#c8942c" strokeWidth="2.2" />
          <ellipse cx="60" cy="66" rx="5.5" ry="4" fill="#2d2621" />
          <path d="M52 74 Q60 80 68 74" fill="none" stroke="#3a332d" strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      );

    case 'npc_konijn':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full" role="img" aria-label="Bakker Konijn">
          <rect width="120" height="120" fill="#f7e8cb" />
          {/* Ears */}
          <ellipse cx="42" cy="30" rx="10" ry="26" transform="rotate(-12 42 30)" fill="#e8d6be" stroke="#5a4531" strokeWidth="2.2" />
          <ellipse cx="42" cy="31" rx="5" ry="18" transform="rotate(-12 42 31)" fill="#ebb5ae" />
          <ellipse cx="78" cy="30" rx="10" ry="26" transform="rotate(12 78 30)" fill="#e8d6be" stroke="#5a4531" strokeWidth="2.2" />
          <ellipse cx="78" cy="31" rx="5" ry="18" transform="rotate(12 78 31)" fill="#ebb5ae" />
          {/* Body */}
          <path d="M26 120 C30 92, 46 84, 60 84 C74 84, 90 92, 94 120 Z" fill="#fffaf2" stroke="#5a4531" strokeWidth="2.2" />
          <circle cx="60" cy="64" r="26" fill="#eedfc9" stroke="#5a4531" strokeWidth="2.2" />
          {/* Chef hat */}
          <path d="M38 42 C30 30, 44 16, 60 20 C76 16, 90 30, 82 42 Z" fill="#fffdf8" stroke="#857058" strokeWidth="2" />
          <rect x="42" y="38" width="36" height="9" rx="3" fill="#fff" stroke="#857058" strokeWidth="1.8" />
          {/* Eyes & rosy cheeks */}
          <circle cx="50" cy="61" r="4" fill="#2e2118" />
          <circle cx="70" cy="61" r="4" fill="#2e2118" />
          <circle cx="51" cy="59.5" r="1.4" fill="#fff" />
          <circle cx="71" cy="59.5" r="1.4" fill="#fff" />
          <ellipse cx="42" cy="69" rx="5" ry="3" fill="#ec9f96" opacity="0.55" />
          <ellipse cx="78" cy="69" rx="5" ry="3" fill="#ec9f96" opacity="0.55" />
          {/* Nose with flour dab */}
          <ellipse cx="60" cy="67" rx="5" ry="3.6" fill="#c9746f" />
          <circle cx="62" cy="66" r="1.7" fill="#fff" opacity="0.9" />
          <path d="M52 75 Q60 81 68 75" fill="none" stroke="#5a4531" strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      );

    case 'npc_egel':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full" role="img" aria-label="Egeltje Prikkel">
          <rect width="120" height="120" fill="#e7efe2" />
          {/* Soft plush spikes */}
          <path
            d="M22 68 L18 52 L32 48 L30 32 L46 36 L52 22 L64 34 L78 24 L80 40 L96 36 L92 52 L104 60 L92 72 L96 90 L24 90 Z"
            fill="#805737"
            stroke="#442c1a"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <ellipse cx="60" cy="68" rx="28" ry="24" fill="#f1d5b4" stroke="#5a3b22" strokeWidth="2.2" />
          <circle cx="49" cy="63" r="3.8" fill="#2b1e14" />
          <circle cx="71" cy="63" r="3.8" fill="#2b1e14" />
          <circle cx="50" cy="61.5" r="1.3" fill="#fff" />
          <circle cx="72" cy="61.5" r="1.3" fill="#fff" />
          <ellipse cx="42" cy="70" rx="4.5" ry="2.8" fill="#e89a90" opacity="0.5" />
          <ellipse cx="78" cy="70" rx="4.5" ry="2.8" fill="#e89a90" opacity="0.5" />
          <ellipse cx="60" cy="71" rx="4.5" ry="3.5" fill="#3a2518" />
          <path d="M53 79 Q60 83 67 79" fill="none" stroke="#5a3b22" strokeWidth="2" strokeLinecap="round" />
          <path d="M36 90 Q60 100 84 90 L88 120 L32 120 Z" fill="#c77f3c" stroke="#5a3b22" strokeWidth="2" />
        </svg>
      );

    case 'npc_uil':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full" role="img" aria-label="Professor Oehoe">
          <rect width="120" height="120" fill="#e4d9c3" />
          <path d="M24 120 C26 88, 42 78, 60 78 C78 78, 94 88, 96 120 Z" fill="#6b4e38" stroke="#332216" strokeWidth="2.2" />
          {/* Bow tie */}
          <path d="M46 92 L60 98 L46 104 Z M74 92 L60 98 L74 104 Z" fill="#8f2d2a" stroke="#421210" strokeWidth="1.6" />
          <circle cx="60" cy="98" r="4" fill="#c98e2b" />
          {/* Ear tufts */}
          <path d="M30 42 L26 20 L48 34 Z M90 42 L94 20 L72 34 Z" fill="#6b4e38" stroke="#332216" strokeWidth="2" />
          <ellipse cx="60" cy="58" rx="30" ry="31" fill="#7d5b42" stroke="#332216" strokeWidth="2.4" />
          {/* Facial discs */}
          <circle cx="47" cy="55" r="14" fill="#f3e5c9" stroke="#4a3322" strokeWidth="1.6" />
          <circle cx="73" cy="55" r="14" fill="#f3e5c9" stroke="#4a3322" strokeWidth="1.6" />
          <circle cx="47" cy="55" r="6" fill="#d99d2a" stroke="#332216" strokeWidth="1.5" />
          <circle cx="73" cy="55" r="6" fill="#d99d2a" stroke="#332216" strokeWidth="1.5" />
          <circle cx="47" cy="55" r="3" fill="#1d1611" />
          <circle cx="73" cy="55" r="3" fill="#1d1611" />
          {/* Brass monocle */}
          <circle cx="73" cy="55" r="12" fill="none" stroke="#d9a536" strokeWidth="2.5" />
          <path d="M84 62 Q90 78 82 95" fill="none" stroke="#d9a536" strokeWidth="1.6" />
          {/* Beak */}
          <path d="M55 64 L65 64 L60 75 Z" fill="#dfa030" stroke="#5a390b" strokeWidth="1.6" />
        </svg>
      );

    case 'npc_muis':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full" role="img" aria-label="Opwind-Muis TikTak">
          <rect width="120" height="120" fill="#d9dfea" />
          {/* Gold wind-up key behind back */}
          <g transform="translate(88 76) rotate(28)">
            <rect x="-3" y="0" width="6" height="22" fill="#e5b43c" stroke="#785410" strokeWidth="1.8" />
            <circle cx="-7" cy="0" r="7" fill="none" stroke="#e5b43c" strokeWidth="4" />
            <circle cx="7" cy="0" r="7" fill="none" stroke="#e5b43c" strokeWidth="4" />
          </g>
          {/* Big round ears */}
          <circle cx="34" cy="40" r="17" fill="#9ca2ad" stroke="#454a54" strokeWidth="2.2" />
          <circle cx="34" cy="40" r="10" fill="#ebb8b8" />
          <circle cx="86" cy="40" r="17" fill="#9ca2ad" stroke="#454a54" strokeWidth="2.2" />
          <circle cx="86" cy="40" r="10" fill="#ebb8b8" />
          {/* Body */}
          <path d="M32 120 C34 94, 46 84, 60 84 C74 84, 86 94, 88 120 Z" fill="#b4bac4" stroke="#454a54" strokeWidth="2.2" />
          <ellipse cx="60" cy="64" rx="25" ry="23" fill="#b4bac4" stroke="#454a54" strokeWidth="2.2" />
          {/* Little clockmaker cap */}
          <path d="M44 46 L76 46 L68 29 L52 29 Z" fill="#465f82" stroke="#223044" strokeWidth="2" />
          <circle cx="60" cy="29" r="4" fill="#f0c243" />
          <circle cx="50" cy="61" r="4" fill="#222" />
          <circle cx="70" cy="61" r="4" fill="#222" />
          <circle cx="51" cy="59.5" r="1.4" fill="#fff" />
          <circle cx="71" cy="59.5" r="1.4" fill="#fff" />
          <ellipse cx="60" cy="70" rx="5" ry="3.8" fill="#df939b" />
          <path d="M44 70 L28 67 M44 73 L28 75 M76 70 L92 67 M76 73 L92 75" stroke="#454a54" strokeWidth="1.4" />
          <path d="M53 76 Q60 82 67 76" fill="none" stroke="#454a54" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
  }
}
