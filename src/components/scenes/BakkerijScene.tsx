import { FormType } from '../../types/game';
import { ArchWindow, BrassGear, INK, SteamCloud } from './laytonSvgParts';

export function BakkerijScene({ form }: { form: FormType }) {
  return (
    <svg viewBox="0 0 1600 900" className="scene-svg" preserveAspectRatio="xMidYMid slice">
      <defs>
        <linearGradient id="bakWallL" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#6b4a36" />
          <stop offset="100%" stopColor="#9e7453" />
        </linearGradient>
        <radialGradient id="bakOvenGlow" cx="50%" cy="60%" r="55%">
          <stop offset="0%" stopColor="#ffe18c" stopOpacity="0.9" />
          <stop offset="100%" stopColor="#d96b27" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="1600" height="900" fill="url(#bakWallL)" />
      {/* Copper steam pipes running along ceiling with brass pressure gauges */}
      <g stroke={INK} strokeWidth="3">
        <rect x="0" y="72" width="1600" height="22" fill="#b88446" />
        <rect x="180" y="0" width="24" height="210" fill="#a87439" />
        <rect x="1365" y="0" width="24" height="240" fill="#a87439" />
        <circle cx="520" cy="83" r="24" fill="#f5ebda" />
        <line x1="520" y1="83" x2="532" y2="70" stroke="#9c2e28" strokeWidth="3" />
      </g>
      {/* Heavy dark timber beams */}
      <g fill="#422a1c" stroke={INK} strokeWidth="3">
        <rect x="0" y="0" width="1600" height="44" />
        <rect x="52" y="44" width="46" height="580" />
        <rect x="1502" y="44" width="46" height="580" />
      </g>
      {/* Tall arched window overlooking steam town */}
      <ArchWindow x={950} y={120} w={210} h={280} glow="#c7d5ce" frame="#3d2719" />
      <BrassGear x={1015} y={240} r={42} teeth={8} fill="#b8a184" stroke="#635344" />

      {/* Apothecary shelves filled with cookie tins */}
      <g stroke={INK} strokeWidth="2.8">
        <rect x="130" y="212" width="420" height="22" fill="#4f311d" />
        <rect x="130" y="346" width="420" height="22" fill="#4f311d" />
        {[155, 232, 310, 392, 468].map((x, i) => (
          <rect
            key={x}
            x={x}
            y={144}
            width="54"
            height="68"
            rx="8"
            fill={['#d49b3c', '#4c7c76', '#a84438', '#e3bf66', '#8a5d3b'][i]}
          />
        ))}
        {/* Framed golden button portrait */}
        <rect x="595" y="175" width="118" height="132" rx="6" fill="#f3e6cb" stroke="#5a3820" strokeWidth="8" />
        <circle cx="654" cy="241" r="36" fill="#e8b842" />
        <circle cx="642" cy="229" r="4.5" fill="#704a10" /><circle cx="666" cy="229" r="4.5" fill="#704a10" />
        <circle cx="642" cy="253" r="4.5" fill="#704a10" /><circle cx="666" cy="253" r="4.5" fill="#704a10" />
      </g>

      {/* Checkered Victorian floor */}
      <rect x="0" y="590" width="1600" height="310" fill="#7d5c43" stroke={INK} strokeWidth="3.5" />
      <g fill="#c9b495" opacity="0.55">
        {[0, 320, 640, 960, 1280].map((x) => (
          <rect key={x} x={x} y={605} width="160" height="80" />
        ))}
        {[160, 480, 800, 1120, 1440].map((x) => (
          <rect key={x} x={x} y={685} width="160" height="90" />
        ))}
      </g>

      {/* Glowing Brick Steam Oven */}
      <g transform="translate(1340 220)" stroke={INK} strokeWidth="3.2">
        <rect x="0" y="0" width="210" height="340" rx="22" fill="#8f4a37" />
        <circle cx="105" cy="180" r="118" fill="url(#bakOvenGlow)" stroke="none" />
        <path d="M35 230 L35 162 Q105 94 175 162 L175 230 Z" fill="#f08f38" />
        <path d="M55 224 Q105 156 155 224 Z" fill="#ffe082" stroke="none" />
      </g>

      {/* Carved oak counter & antique brass scale */}
      <g stroke={INK} strokeWidth="3.2">
        <rect x="220" y="508" width="800" height="186" rx="8" fill="#75492c" />
        <rect x="204" y="486" width="832" height="34" rx="6" fill="#e8d2ad" />
        <g transform="translate(830 412)">
          <rect x="-11" y="-50" width="22" height="122" rx="4" fill="#d49e38" />
          <rect x="-82" y="-32" width="164" height="11" rx="5" fill="#e8b84a" />
          <path d="M-74 -21 L-96 28 L-52 28 Z M74 -21 L52 28 L96 28 Z" fill="none" stroke={INK} strokeWidth="2.5" />
          <ellipse cx="-74" cy="30" rx="36" ry="10" fill="#c7902c" />
          <ellipse cx="74" cy="30" rx="36" ry="10" fill="#c7902c" />
        </g>
      </g>

      {/* Cookie dough table (left foreground — P04) */}
      <g stroke={INK} strokeWidth="3.2">
        <rect x="175" y="618" width="335" height="125" rx="8" fill="#f0dfc0" />
        <rect x="242" y="642" width="120" height="82" rx="6" fill="#d48c4c" />
        <rect x="380" y="654" width="90" height="58" rx="6" fill="#b86b3a" />
      </g>

      {/* Tall carved wooden pantry cupboard (right — P05) */}
      <g transform="translate(1135 280)" className={form === 'gedroogde_cookie' ? 'subtle-rattle' : ''} stroke={INK} strokeWidth="3.2">
        <rect x="0" y="0" width="256" height="404" rx="10" fill="#5e3920" />
        <rect x="24" y="34" width="96" height="106" rx="5" fill="#825232" />
        <rect x="136" y="34" width="96" height="106" rx="5" fill="#825232" />
        <rect x="24" y="160" width="96" height="106" rx="5" fill="#825232" />
        <rect x="136" y="160" width="96" height="106" rx="5" fill="#825232" />
        <circle cx="102" cy="86" r="6" fill="#f0c34c" /><circle cx="154" cy="86" r="6" fill="#f0c34c" />
        <circle cx="102" cy="212" r="6" fill="#f0c34c" /><circle cx="154" cy="212" r="6" fill="#f0c34c" />
      </g>

      <SteamCloud x={110} y={856} scale={1.35} />
      <SteamCloud x={1500} y={856} scale={1.35} flip />
    </svg>
  );
}
