import { BrassGear, INK, SteamCloud } from './laytonSvgParts';

export function KlokkentorenScene({
  clockRunning,
  frijftieFound,
}: {
  clockRunning: boolean;
  frijftieFound: boolean;
}) {
  return (
    <svg viewBox="0 0 1600 900" className="scene-svg" preserveAspectRatio="xMidYMid slice">
      <defs>
        <radialGradient id="towerWindowGlow" cx="50%" cy="48%" r="48%">
          <stop offset="0%" stopColor="#fff4cf" />
          <stop offset="56%" stopColor="#e5cf99" />
          <stop offset="100%" stopColor="#6c7d85" />
        </radialGradient>
      </defs>
      <rect width="1600" height="900" fill="#2e3540" />

      {/* Giant round Victorian stained-glass clock window */}
      <circle cx="800" cy="390" r="320" fill="url(#towerWindowGlow)" stroke={INK} strokeWidth="14" />
      <circle cx="800" cy="390" r="275" fill="none" stroke="#523b28" strokeWidth="8" />
      {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((a) => (
        <line
          key={a}
          x1="800"
          y1="390"
          x2={800 + Math.cos((a * Math.PI) / 180) * 308}
          y2={390 + Math.sin((a * Math.PI) / 180) * 308}
          stroke="#523b28"
          strokeWidth={a % 90 === 0 ? 10 : 4}
        />
      ))}
      <g fill="#2d1f16" fontFamily="Fraunces, Georgia, serif" fontWeight="800" fontSize="38" textAnchor="middle">
        <text x="800" y="160">XII</text>
        <text x="1035" y="402">III</text>
        <text x="800" y="644">VI</text>
        <text x="565" y="402">IX</text>
      </g>

      {/* Clock hands */}
      <g transform="translate(800 390)" className={clockRunning ? 'clock-hand-spin' : ''}>
        <line x1="0" y1="22" x2="0" y2="-218" stroke={INK} strokeWidth="15" strokeLinecap="round" />
        <line x1="0" y1="16" x2="152" y2="-48" stroke={INK} strokeWidth="19" strokeLinecap="round" />
        <circle cx="0" cy="0" r="24" fill="#d9a130" stroke={INK} strokeWidth="5" />
      </g>

      {/* Wooden rafters & copper steam pipes */}
      <rect x="0" y="650" width="1600" height="250" fill="#4f3523" stroke={INK} strokeWidth="4" />
      <rect x="115" y="0" width="54" height="655" fill="#3a2517" stroke={INK} strokeWidth="4" />
      <rect x="1430" y="0" width="54" height="655" fill="#3a2517" stroke={INK} strokeWidth="4" />
      <rect x="180" y="120" width="22" height="535" fill="#b88446" stroke={INK} strokeWidth="3" />

      {/* Monumental riveted brass gears (left — P11) */}
      <BrassGear
        x={365}
        y={478}
        r={118}
        teeth={12}
        fill="#c99536"
        className={clockRunning ? 'gear-spin-slow' : undefined}
      />
      <BrassGear
        x={538}
        y={346}
        r={74}
        teeth={9}
        fill="#a36830"
        className={clockRunning ? 'gear-spin-reverse' : undefined}
      />
      <BrassGear
        x={235}
        y={290}
        r={58}
        teeth={8}
        fill="#b8985c"
        className={clockRunning ? 'gear-spin-reverse' : undefined}
      />

      {/* Cozy golden clockwork nest (right — P12 Frijftie!) */}
      <g transform="translate(1250 562)" stroke={INK} strokeWidth="3.5">
        <ellipse cx="0" cy="52" rx="148" ry="62" fill="#8f612a" />
        <ellipse cx="0" cy="36" rx="122" ry="44" fill="#e5b843" />
        {!frijftieFound && (
          <g>
            <circle cx="-26" cy="24" r="10" fill="#e67e22" />
            <circle cx="14" cy="30" r="8" fill="#e67e22" />
            <circle cx="42" cy="18" r="11" fill="#e67e22" />
            <rect x="-86" y="-62" width="172" height="112" rx="16" fill="none" stroke="#c9952b" strokeWidth="8" strokeDasharray="18 10" />
          </g>
        )}
      </g>

      <SteamCloud x={140} y={856} scale={1.4} />
      <SteamCloud x={1485} y={856} scale={1.4} flip />
    </svg>
  );
}
