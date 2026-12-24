import { FormType } from '../../types/game';
import { BrassGear, GasLamp, INK, SteamCloud } from './laytonSvgParts';

export function ParkScene({ form, hasSuperNose }: { form: FormType; hasSuperNose: boolean }) {
  return (
    <svg viewBox="0 0 1600 900" className="scene-svg" preserveAspectRatio="xMidYMid slice">
      <defs>
        <linearGradient id="parkSkyL" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#9fb8b6" />
          <stop offset="55%" stopColor="#d4d2be" />
          <stop offset="100%" stopColor="#ead6b0" />
        </linearGradient>
        <linearGradient id="canalGrad" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#467a87" />
          <stop offset="50%" stopColor="#72a9b3" />
          <stop offset="100%" stopColor="#3e6c78" />
        </linearGradient>
      </defs>
      <rect width="1600" height="900" fill="url(#parkSkyL)" />
      {/* Distant steampunk skyline */}
      <g opacity="0.55">
        <BrassGear x={620} y={240} r={86} teeth={10} fill="#b8a184" stroke="#635344" />
        <rect x="740" y="160" width="90" height="220" fill="#9c8a7a" stroke="#59463d" strokeWidth="2.5" />
        <polygon points="725,160 785,90 845,160" fill="#6b564a" stroke="#59463d" strokeWidth="2.5" />
      </g>

      {/* Rolling autumn hills */}
      <ellipse cx="320" cy="495" rx="540" ry="200" fill="#82925b" stroke={INK} strokeWidth="2.5" />
      <ellipse cx="1220" cy="485" rx="580" ry="220" fill="#6d8251" stroke={INK} strokeWidth="2.5" />
      <path d="M0 500 Q800 455 1600 505 L1600 900 L0 900 Z" fill="#8e9e5e" stroke={INK} strokeWidth="3" />

      {/* Winding cobblestone park path */}
      <path d="M0 780 Q380 650 640 535 L980 535 Q1220 440 1380 340 L1460 365 Q1240 490 990 570 L660 570 Q420 710 120 900 Z" fill="#b8a287" stroke={INK} strokeWidth="2.6" />

      {/* Canal & lily pond */}
      <path d="M620 470 Q800 575 760 665 Q720 790 1280 900 L1600 900 L1600 580 Q1120 560 980 470 Z" fill="url(#canalGrad)" stroke={INK} strokeWidth="3.2" />

      {/* Ornate stone & wrought-iron arch bridge */}
      <g transform="translate(830 475)" stroke={INK} strokeWidth="3.2">
        <path d="M-220 96 Q0 -95 220 96 L220 148 Q0 -15 -220 148 Z" fill="#c2b29b" />
        <path d="M-205 56 Q0 -120 205 56" fill="none" stroke="#3c332e" strokeWidth="7" />
        {[-140, -70, 0, 70, 140].map((bx) => (
          <line key={bx} x1={bx} y1={-4 + Math.abs(bx) * 0.25} x2={bx} y2={38 + Math.abs(bx) * 0.25} stroke="#3c332e" strokeWidth="4" />
        ))}
      </g>

      <GasLamp x={600} y={535} h={190} />
      <GasLamp x={1060} y={535} h={190} />

      {/* Gnarled autumn oak tree */}
      <g stroke={INK} strokeWidth="3.2">
        <rect x="112" y="185" width="96" height="365" rx="18" fill="#6b4428" />
        <ellipse cx="165" cy="185" rx="220" ry="145" fill="#c97d36" />
        <ellipse cx="290" cy="240" rx="135" ry="96" fill="#dfb04c" />
        <ellipse cx="158" cy="308" rx="22" ry="30" fill="#2e1b0f" />
      </g>

      {/* Trimmed Victorian maze hedges */}
      <g fill="#4d7343" stroke={INK} strokeWidth="3">
        <ellipse cx="240" cy="656" rx="150" ry="68" />
        <ellipse cx="385" cy="698" rx="120" ry="56" />
      </g>

      {/* Museum silhouette upper right */}
      <g transform="translate(1315 215)" fill="#e3d3b8" stroke={INK} strokeWidth="3">
        <rect x="0" y="55" width="180" height="120" />
        <polygon points="-16,55 90,-12 196,55" fill="#8f4636" />
        <rect x="26" y="75" width="18" height="92" /><rect x="81" y="75" width="18" height="92" /><rect x="136" y="75" width="18" height="92" />
      </g>

      {/* Three cel-shaded lilypad frogs */}
      {[
        { x: 1118, y: 690, color: '#c94c40' },
        { x: 1255, y: 642, color: '#457cb5' },
        { x: 1390, y: 716, color: '#d9ac36' },
      ].map((f) => (
        <g key={f.x} transform={`translate(${f.x} ${f.y})`} stroke={INK} strokeWidth="2.6">
          <ellipse cx="0" cy="14" rx="52" ry="20" fill="#5b9158" />
          <ellipse cx="0" cy="-6" rx="22" ry="18" fill={f.color} />
          <circle cx="-8" cy="-20" r="6" fill="#fff" /><circle cx="8" cy="-20" r="6" fill="#fff" />
          <circle cx="-8" cy="-20" r="2.5" fill={INK} /><circle cx="8" cy="-20" r="2.5" fill={INK} />
        </g>
      ))}

      {form === 'cookie' && (
        <g opacity={hasSuperNose ? 0.92 : 0.62} className="scent-trail">
          {[220, 310, 420, 560, 740, 920, 1140, 1340].map((x, idx) => (
            <circle key={x} cx={x} cy={680 - idx * 28} r={hasSuperNose ? 13 : 8} fill="#ffe46b" stroke="#9c6d12" strokeWidth="2" />
          ))}
        </g>
      )}

      <SteamCloud x={105} y={858} scale={1.45} />
      <SteamCloud x={1510} y={858} scale={1.45} flip />
    </svg>
  );
}
