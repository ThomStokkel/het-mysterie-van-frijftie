import { FormType } from '../../types/game';
import { BrassGear, INK, SteamCloud } from './laytonSvgParts';

export function MuseumScene({ form, hasLantern }: { form: FormType; hasLantern: boolean }) {
  return (
    <svg viewBox="0 0 1600 900" className="scene-svg" preserveAspectRatio="xMidYMid slice">
      <defs>
        <linearGradient id="musWallL" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#3c2f2d" />
          <stop offset="100%" stopColor="#6b4e3c" />
        </linearGradient>
        <radialGradient id="towerBeam" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#ffe58c" stopOpacity={hasLantern ? 0.85 : 0.22} />
          <stop offset="100%" stopColor="#d98c2e" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="1600" height="900" fill="url(#musWallL)" />
      {/* Grand arched glass dome roof */}
      <path d="M180 0 Q800 185 1420 0 Z" fill="#9fb5b4" fillOpacity="0.45" stroke={INK} strokeWidth="4" />
      <g stroke={INK} strokeWidth="3.5" opacity="0.7">
        <line x1="800" y1="0" x2="800" y2="95" />
        <line x1="480" y1="0" x2="540" y2="70" />
        <line x1="1120" y1="0" x2="1060" y2="70" />
      </g>

      {/* Mahogany museum alcoves */}
      <g stroke={INK} strokeWidth="3.5">
        <rect x="64" y="100" width="286" height="440" rx="14" fill="#4f3526" />
        <rect x="430" y="96" width="400" height="410" rx="16" fill="#6b4e38" />
        <rect x="895" y="96" width="265" height="410" rx="16" fill="#4f3526" />
      </g>

      {/* Brass glass vitrine with vintage wind-up train */}
      <g stroke={INK} strokeWidth="3">
        <rect x="505" y="210" width="250" height="175" rx="8" fill="#a8c9c9" fillOpacity="0.48" stroke="#c99536" strokeWidth="6" />
        <rect x="548" y="315" width="154" height="36" rx="8" fill="#9e3c2f" />
        <rect x="642" y="280" width="40" height="36" fill="#c99536" />
        <circle cx="574" cy="355" r="14" fill="#3b312d" /><circle cx="678" cy="355" r="14" fill="#3b312d" />
      </g>

      {/* Antique cuckoo clock */}
      <g stroke={INK} strokeWidth="3">
        <rect x="975" y="175" width="108" height="156" rx="10" fill="#7d4c2a" />
        <circle cx="1029" cy="238" r="32" fill="#f3e4c2" />
        <line x1="1029" y1="238" x2="1029" y2="218" strokeWidth="3" />
        <line x1="1029" y1="238" x2="1044" y2="245" strokeWidth="3" />
      </g>

      {/* Perspective floor & burgundy velvet carpet */}
      <rect x="0" y="560" width="1600" height="340" fill="#5c3e2b" stroke={INK} strokeWidth="3.5" />
      <path d="M510 560 L1090 560 L1260 900 L340 900 Z" fill="#822d28" stroke="#d9a845" strokeWidth="7" />

      {/* Cellar crates left (P09) */}
      <g transform="translate(160 520)" className={form === 'gedroogde_cookie' ? 'subtle-rattle' : ''} stroke={INK} strokeWidth="3.2">
        <rect x="0" y="30" width="154" height="132" rx="6" fill="#8c5a32" />
        <line x1="0" y1="30" x2="154" y2="162" stroke="#52331b" strokeWidth="4" />
        <rect x="132" y="75" width="124" height="106" rx="6" fill="#a36c3f" />
      </g>

      {/* Antique Music Box pedestal (center — P10) */}
      <g transform="translate(830 520)" stroke={INK} strokeWidth="3.2">
        <rect x="-76" y="30" width="152" height="152" rx="6" fill="#633e24" />
        <rect x="-64" y="-32" width="128" height="64" rx="8" fill="#c98e2b" />
        <circle cx="0" cy="0" r="18" fill="#f7de8c" />
      </g>

      {/* Monumental round Brass Vault Tower Door (right) */}
      <g transform="translate(1312 456)" stroke={INK} strokeWidth="3.5">
        <circle cx="0" cy="0" r="245" fill="url(#towerBeam)" stroke="none" />
        <path d="M-112 220 L-112 -85 Q0 -195 112 -85 L112 220 Z" fill={hasLantern ? '#5c4636' : '#1f1816'} stroke="#c99536" strokeWidth="8" />
        <BrassGear x={0} y={-8} r={54} teeth={10} fill={hasLantern ? '#d49e38' : '#7a5c32'} />
      </g>

      <SteamCloud x={100} y={860} scale={1.35} />
      <SteamCloud x={1505} y={860} scale={1.35} flip />
    </svg>
  );
}
