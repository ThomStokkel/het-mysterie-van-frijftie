// Custom crisp steampunk/storybook SVG components replacing OS emojis across all 12 puzzles!

const INK = '#261913';

export function StoneEmblemSvg({
  emblem,
  size = 56,
}: {
  emblem: 'poot' | 'koekje' | 'ster' | 'maan' | 'knoop';
  size?: number;
}) {
  return (
    <svg viewBox="0 0 64 64" width={size} height={size} aria-hidden="true">
      {emblem === 'poot' && (
        <g fill="#7d4a26" stroke={INK} strokeWidth="2.6">
          <ellipse cx="32" cy="40" rx="14" ry="11" />
          <circle cx="17" cy="24" r="6" />
          <circle cx="27" cy="17" r="6" />
          <circle cx="38" cy="17" r="6" />
          <circle cx="47" cy="24" r="6" />
        </g>
      )}
      {emblem === 'koekje' && (
        <g>
          <circle cx="32" cy="32" r="22" fill="#d99a4e" stroke={INK} strokeWidth="2.8" />
          <circle cx="32" cy="32" r="17" fill="#e6b065" />
          <circle cx="24" cy="25" r="3.4" fill="#5a3418" />
          <circle cx="40" cy="26" r="3" fill="#5a3418" />
          <circle cx="33" cy="38" r="3.6" fill="#5a3418" />
          <circle cx="22" cy="39" r="2.6" fill="#5a3418" />
          <circle cx="42" cy="37" r="2.5" fill="#5a3418" />
        </g>
      )}
      {emblem === 'ster' && (
        <polygon
          points="32,8 39,24 56,25 43,36 47,53 32,44 17,53 21,36 8,25 25,24"
          fill="#f2c43a"
          stroke={INK}
          strokeWidth="2.8"
          strokeLinejoin="round"
        />
      )}
      {emblem === 'maan' && (
        <path
          d="M40 12 A21 21 0 1 0 51 44 A17 17 0 1 1 40 12 Z"
          fill="#f3d982"
          stroke={INK}
          strokeWidth="2.8"
          strokeLinejoin="round"
        />
      )}
      {emblem === 'knoop' && (
        <g>
          <circle cx="32" cy="32" r="21" fill="#e8b83a" stroke={INK} strokeWidth="2.8" />
          <circle cx="32" cy="32" r="14" fill="none" stroke="#996814" strokeWidth="2.2" />
          <circle cx="27" cy="27" r="3" fill={INK} />
          <circle cx="37" cy="27" r="3" fill={INK} />
          <circle cx="27" cy="37" r="3" fill={INK} />
          <circle cx="37" cy="37" r="3" fill={INK} />
        </g>
      )}
    </svg>
  );
}

export function WoodenCrateSvg({ size = 48, onGoal = false }: { size?: number; onGoal?: boolean }) {
  return (
    <svg viewBox="0 0 64 64" width={size} height={size} aria-hidden="true">
      <rect
        x="6"
        y="6"
        width="52"
        height="52"
        rx="6"
        fill={onGoal ? '#88c488' : '#a66b38'}
        stroke={INK}
        strokeWidth="3.2"
      />
      <rect x="13" y="13" width="38" height="38" rx="3" fill={onGoal ? '#a8db9f' : '#c48349'} stroke={INK} strokeWidth="2.2" />
      <line x1="13" y1="13" x2="51" y2="51" stroke="#613918" strokeWidth="4" />
      <line x1="51" y1="13" x2="13" y2="51" stroke="#613918" strokeWidth="4" />
      {/* Brass corner rivets */}
      {[12, 52].map((cx) =>
        [12, 52].map((cy) => (
          <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r="3" fill="#f0c34c" stroke={INK} strokeWidth="1.2" />
        ))
      )}
    </svg>
  );
}

export function BrassLockPinSvg({ open }: { open: boolean }) {
  return (
    <svg viewBox="0 0 60 60" width="44" height="44" aria-hidden="true">
      <circle cx="30" cy="30" r="22" fill={open ? '#55a66b' : '#e0ab3b'} stroke={INK} strokeWidth="3" />
      <circle cx="30" cy="30" r="14" fill="none" stroke={open ? '#dcf7e2' : '#7a5210'} strokeWidth="2.2" />
      {open ? (
        <path d="M21 31 L27 37 L40 23" fill="none" stroke="#fff" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
      ) : (
        <g fill={INK}>
          <circle cx="30" cy="26" r="5" />
          <polygon points="27,29 33,29 35,40 25,40" />
        </g>
      )}
    </svg>
  );
}

export function FrogStatueSvg({ color, size = 48 }: { color: string; size?: number }) {
  return (
    <svg viewBox="0 0 64 56" width={size} height={size * 0.87} aria-hidden="true">
      <ellipse cx="32" cy="48" rx="26" ry="6" fill="#4f8252" stroke={INK} strokeWidth="2" />
      <ellipse cx="32" cy="33" rx="19" ry="15" fill={color} stroke={INK} strokeWidth="2.8" />
      <circle cx="22" cy="18" r="8" fill={color} stroke={INK} strokeWidth="2.6" />
      <circle cx="42" cy="18" r="8" fill={color} stroke={INK} strokeWidth="2.6" />
      <circle cx="22" cy="18" r="4.5" fill="#fff" />
      <circle cx="42" cy="18" r="4.5" fill="#fff" />
      <circle cx="22" cy="18" r="2.2" fill={INK} />
      <circle cx="42" cy="18" r="2.2" fill={INK} />
      <path d="M21 36 Q32 42 43 36" fill="none" stroke={INK} strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  );
}

export function ClockGearSvg({
  teeth,
  color,
  size = 54,
  spinning = false,
}: {
  teeth: number;
  color: string;
  size?: number;
  spinning?: boolean;
}) {
  const r = 20;
  return (
    <svg
      viewBox="-34 -34 68 68"
      width={size}
      height={size}
      className={spinning ? 'gear-spin-slow' : ''}
      aria-hidden="true"
    >
      {Array.from({ length: teeth }).map((_, i) => (
        <rect
          key={i}
          x="-3.6"
          y={-r - 7}
          width="7.2"
          height="10"
          rx="1.5"
          fill={color}
          stroke={INK}
          strokeWidth="1.8"
          transform={`rotate(${(360 / teeth) * i})`}
        />
      ))}
      <circle cx="0" cy="0" r={r} fill={color} stroke={INK} strokeWidth="2.6" />
      <circle cx="0" cy="0" r="10" fill="#2b1d14" stroke={INK} strokeWidth="2" />
      <text
        x="0"
        y="4.5"
        textAnchor="middle"
        fill="#fff3cc"
        fontSize="11"
        fontWeight="900"
        fontFamily="Fraunces, Georgia, serif"
      >
        {teeth}
      </text>
    </svg>
  );
}

export function InstrumentSvg({
  kind,
  color,
  size = 48,
}: {
  kind: 'chime' | 'gong';
  color: string;
  size?: number;
}) {
  return (
    <svg viewBox="0 0 64 64" width={size} height={size} aria-hidden="true">
      {kind === 'chime' ? (
        <g stroke={INK} strokeWidth="2.5">
          <path d="M18 46 Q20 14 32 14 Q44 14 46 46 Z" fill={color} />
          <rect x="14" y="44" width="36" height="6" rx="3" fill="#f5e2aa" />
          <circle cx="32" cy="52" r="5" fill="#d4a13b" />
          <circle cx="32" cy="11" r="4" fill="#d4a13b" />
        </g>
      ) : (
        <g stroke={INK} strokeWidth="2.6">
          <line x1="12" y1="12" x2="52" y2="12" strokeWidth="4" />
          <line x1="18" y1="12" x2="22" y2="20" />
          <line x1="46" y1="12" x2="42" y2="20" />
          <circle cx="32" cy="36" r="20" fill={color} />
          <circle cx="32" cy="36" r="13" fill="none" stroke="#f0c869" strokeWidth="2" />
          <circle cx="32" cy="36" r="5" fill="#e6b842" />
        </g>
      )}
    </svg>
  );
}
