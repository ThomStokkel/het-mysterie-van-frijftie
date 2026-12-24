import { FormType } from '../../types/game';
import { ArchWindow, BrassGear, GasLamp, INK, SteamCloud } from './laytonSvgParts';

export function PleinScene({ form, hasSuperNose }: { form: FormType; hasSuperNose: boolean }) {
  return (
    <svg viewBox="0 0 1600 900" className="scene-svg" preserveAspectRatio="xMidYMid slice">
      <defs>
        <linearGradient id="laytonSky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#aebfbd" />
          <stop offset="48%" stopColor="#d7d2be" />
          <stop offset="86%" stopColor="#ebd6b3" />
          <stop offset="100%" stopColor="#d9b489" />
        </linearGradient>
        <linearGradient id="cobbleGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#9f8973" />
          <stop offset="100%" stopColor="#6b5645" />
        </linearGradient>
      </defs>

      {/* Soft hazy Professor Layton sky */}
      <rect width="1600" height="900" fill="url(#laytonSky)" />
      <g opacity="0.55">
        <SteamCloud x={240} y={130} scale={1.5} />
        <SteamCloud x={1350} y={140} scale={1.4} flip />
      </g>

      {/* FAR BACKGROUND: Monumental Steampunk Dome, Windmills & Clocktower (nod to reference!) */}
      <g opacity="0.88">
        <BrassGear x={290} y={240} r={105} teeth={12} fill="#b8a184" stroke="#635344" className="gear-spin-slow" />
        <BrassGear x={1290} y={220} r={120} teeth={14} fill="#b99c6b" stroke="#5e4c36" className="gear-spin-reverse" />
        {/* Grand domed iron pavilion center */}
        <path d="M560 440 L560 220 Q800 45 1040 220 L1040 440 Z" fill="#a88b7d" stroke="#59463d" strokeWidth="3" />
        <path d="M620 440 Q800 100 980 440" fill="none" stroke="#59463d" strokeWidth="2.5" />
        <path d="M700 440 Q800 120 900 440" fill="none" stroke="#59463d" strokeWidth="2.5" />
        <path d="M600 220 Q800 185 1000 220" fill="none" stroke="#59463d" strokeWidth="2.5" />
        {/* Clocktower spire rising behind */}
        <rect x="1080" y="70" width="96" height="390" fill="#8f7264" stroke={INK} strokeWidth="2.6" />
        <polygon points="1066,70 1128,-22 1190,70" fill="#5e4942" stroke={INK} strokeWidth="2.6" />
        <circle cx="1128" cy="148" r="34" fill="#f3e5c6" stroke={INK} strokeWidth="3" />
        <line x1="1128" y1="148" x2="1128" y2="124" stroke={INK} strokeWidth="3.5" />
        <line x1="1128" y1="148" x2="1146" y2="156" stroke={INK} strokeWidth="3.5" />
        {/* Copper bridge arches in distance */}
        <path d="M120 350 Q360 270 590 340" fill="none" stroke="#856a58" strokeWidth="14" />
        <path d="M1040 310 Q1300 240 1560 320" fill="none" stroke="#856a58" strokeWidth="14" />
      </g>

      {/* MIDGROUND: Victorian European Brick & Timber Houses */}
      <g stroke={INK} strokeWidth="3">
        {/* House 1 (left-mid) */}
        <rect x="330" y="210" width="235" height="310" fill="#9c6c56" />
        <polygon points="312,212 365,130 530,130 582,212" fill="#4f565b" />
        <rect x="330" y="210" width="235" height="18" fill="#c7b69c" />
        <ArchWindow x={368} y={258} w={52} h={76} glow="#ebd5a0" />
        <ArchWindow x={464} y={258} w={52} h={76} glow="#ebd5a0" />
        {/* Copper steam chimney */}
        <rect x="505" y="92" width="24" height="58" fill="#b88446" />
        <rect x="499" y="86" width="36" height="10" rx="2" fill="#d9a85c" />

        {/* House 2 (center-left teal facade) */}
        <rect x="565" y="250" width="250" height="270" fill="#5e7370" />
        <polygon points="552,252 605,175 785,175 828,252" fill="#6b4437" />
        <ArchWindow x={604} y={288} w={48} h={72} glow="#f7dba0" />
        <ArchWindow x={672} y={288} w={48} h={72} glow="#f7dba0" />
        <ArchWindow x={740} y={288} w={48} h={72} glow="#f7dba0" />

        {/* House 3 (center-right ochre townhouse) */}
        <rect x="930" y="232" width="255" height="288" fill="#b88a5c" />
        <polygon points="914,234 975,148 1145,148 1200,234" fill="#524641" />
        <ArchWindow x={972} y={272} w={52} h={78} glow="#f5d996" />
        <ArchWindow x={1082} y={272} w={52} h={78} glow="#f5d996" />
        {/* Timber framing */}
        <line x1="930" y1="382" x2="1185" y2="382" stroke="#5e3c24" strokeWidth="7" />

        {/* House 4 (right Bakery entrance building) */}
        <rect x="1185" y="205" width="390" height="325" fill="#8d5243" />
        <polygon points="1165,208 1235,120 1565,120 1605,208" fill="#3f464d" />
        <ArchWindow x={1232} y={248} w={52} h={74} glow="#f7cf7d" />
        <ArchWindow x={1440} y={248} w={52} h={74} glow="#f7cf7d" />
        {/* Warm arched doorway to Bakkerij */}
        <path d="M1288 530 L1288 378 Q1346 318 1404 378 L1404 530 Z" fill="#c7954d" stroke={INK} strokeWidth="4" />
        <path d="M1302 530 L1302 386 Q1346 340 1390 386 L1390 530 Z" fill="#f5c976" stroke={INK} strokeWidth="3" />
        <circle cx="1346" cy="340" r="18" fill="#d9a13b" stroke={INK} strokeWidth="3" />
      </g>

      {/* Cobblestone plaza in perspective */}
      <path d="M0 505 Q800 475 1600 505 L1600 900 L0 900 Z" fill="url(#cobbleGrad)" stroke={INK} strokeWidth="3.5" />
      {/* Subtle perspective paving arcs */}
      <g fill="none" stroke="#4f3e31" strokeWidth="2.2" opacity="0.55">
        <path d="M0 560 Q800 520 1600 560" />
        <path d="M0 635 Q800 580 1600 635" />
        <path d="M0 730 Q800 660 1600 730" />
        <path d="M800 485 L120 900 M800 485 L460 900 M800 485 L1140 900 M800 485 L1480 900" />
      </g>

      {/* Wrought-iron gas lamps */}
      <GasLamp x={445} y={535} h={215} />
      <GasLamp x={1155} y={535} h={215} />

      {/* Ornate Victorian Fountain (Center — P01) */}
      <g transform="translate(830 578)" stroke={INK} strokeWidth="3.2">
        <ellipse cx="0" cy="46" rx="198" ry="68" fill="#b3a392" />
        <ellipse cx="0" cy="34" rx="176" ry="56" fill="#9c8a79" />
        <ellipse cx="0" cy="24" rx="156" ry="46" fill="#5e99a3" />
        <ellipse cx="0" cy="22" rx="126" ry="34" fill="#82bdc4" stroke="none" className="water-shimmer" />
        {/* Brass fountain stem */}
        <path d="M-24 22 L-16 -92 L16 -92 L24 22 Z" fill="#c7b59d" />
        <ellipse cx="0" cy="-90" rx="64" ry="18" fill="#d9c8ae" />
        <ellipse cx="0" cy="-92" rx="48" ry="12" fill="#70b0ba" strokeWidth="2" />
        {/* Water arcs */}
        <path d="M0 -138 Q-36 -118 -46 -88 M0 -138 Q36 -118 46 -88 M-14 -88 Q-58 -50 -74 18 M14 -88 Q58 -50 74 18" fill="none" stroke="#edf8f9" strokeWidth="5" strokeLinecap="round" />
        <circle cx="0" cy="-140" r="14" fill="#d9a13b" />
      </g>

      {/* Seipher's Victorian Shop Stall (Left) */}
      <g transform="translate(95 340)" stroke={INK} strokeWidth="3.2">
        {/* Copper roof sign bracket */}
        <rect x="44" y="10" width="272" height="12" fill="#4f3322" />
        <rect x="20" y="128" width="320" height="236" fill="#6e472d" rx="6" />
        <rect x="40" y="150" width="280" height="106" fill="#f3d8a0" rx="4" />
        {/* Glass panes */}
        <line x1="132" y1="150" x2="132" y2="256" stroke="#5e3c24" strokeWidth="5" />
        <line x1="226" y1="150" x2="226" y2="256" stroke="#5e3c24" strokeWidth="5" />
        {/* Jars in shop window */}
        <rect x="62" y="200" width="26" height="44" rx="7" fill="#d99c38" />
        <rect x="94" y="210" width="26" height="34" rx="6" fill="#5e9688" />
        <rect x="150" y="196" width="30" height="48" rx="8" fill="#c25242" />
        <rect x="188" y="206" width="26" height="38" rx="6" fill="#e6be4c" />
        <rect x="248" y="198" width="42" height="46" rx="8" fill="#d9a13b" />
        {/* Striped burgundy & cream Victorian awning */}
        <path d="M-12 136 L34 18 L326 18 L372 136 Z" fill="#8f362c" />
        {[46, 114, 182, 250].map((ax) => (
          <path key={ax} d={`M${ax} 18 L${ax - 24} 136 L${ax + 14} 136 L${ax + 34} 18 Z`} fill="#f5ebda" />
        ))}
        {/* Scalloped awning trim */}
        <path d="M-12 136 Q16 154 44 136 Q72 154 100 136 Q128 154 156 136 Q184 154 212 136 Q240 154 268 136 Q296 154 324 136 Q348 154 372 136" fill="#732820" />
        {/* Wooden crate (P02 anchor) */}
        <g transform="translate(205 278)">
          <rect x="0" y="0" width="88" height="72" rx="4" fill="#9c6638" />
          <line x1="0" y1="0" x2="88" y2="72" stroke="#5c381b" strokeWidth="4" />
          <line x1="88" y1="0" x2="0" y2="72" stroke="#5c381b" strokeWidth="4" />
        </g>
      </g>

      {/* Wrought-iron bench (Right — Opa Pandabeer sits nearby) */}
      <g transform="translate(1155 572)" stroke={INK} strokeWidth="3">
        <rect x="0" y="34" width="166" height="22" rx="4" fill="#8c5832" />
        <rect x="0" y="4" width="166" height="20" rx="4" fill="#9c643a" />
        <path d="M18 56 L12 96 M148 56 L154 96 M14 24 L14 56 M152 24 L152 56" stroke="#2d2623" strokeWidth="6" />
      </g>

      {/* Cookie scent trail */}
      {form === 'cookie' && (
        <g opacity={hasSuperNose ? 0.92 : 0.62} className="scent-trail">
          {[630, 705, 790, 910, 1025, 1140, 1265].map((x, idx) => (
            <circle
              key={x}
              cx={x}
              cy={652 - Math.sin(idx * 0.7) * 38 - idx * 14}
              r={hasSuperNose ? 13 : 8}
              fill="#ffe46b"
              stroke="#9c6d12"
              strokeWidth="2"
            />
          ))}
        </g>
      )}

      {/* Billowing foreground Professor Layton steam clouds in bottom corners */}
      <SteamCloud x={95} y={858} scale={1.5} />
      <SteamCloud x={1515} y={858} scale={1.55} flip />
    </svg>
  );
}
