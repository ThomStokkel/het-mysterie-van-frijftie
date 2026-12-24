// Shared Professor Layton "New World of Steam" architectural & steam primitives
export const INK = '#261913';

/** Stylized cel-shaded cream-white steam clouds (exact vibe of reference poster!) */
export function SteamCloud({
  x,
  y,
  scale = 1,
  flip = false,
}: {
  x: number;
  y: number;
  scale?: number;
  flip?: boolean;
}) {
  return (
    <g
      transform={`translate(${x} ${y}) scale(${flip ? -scale : scale} ${scale})`}
      stroke={INK}
      strokeWidth="2.8"
      strokeLinejoin="round"
    >
      <path
        d="M-120 40 C-135 5, -95 -20, -68 -8 C-56 -42, -10 -50, 18 -24 C45 -48, 95 -36, 102 -4 C135 -12, 165 14, 152 46 Z"
        fill="#f3ece0"
      />
      {/* Cool grey-sepia cel-shaded underside */}
      <path
        d="M-112 36 C-92 14, -55 18, -32 28 C-10 8, 36 8, 56 26 C86 14, 128 20, 146 42 L-116 42 Z"
        fill="#c4b9ac"
        stroke="none"
      />
      <path
        d="M-78 14 Q-52 -2 -28 12 M18 -6 Q46 -18 70 2"
        fill="none"
        stroke="#8d8277"
        strokeWidth="2"
      />
    </g>
  );
}

/** Riveted brass steampunk gear */
export function BrassGear({
  x,
  y,
  r = 60,
  teeth = 10,
  fill = '#c79b52',
  stroke = INK,
  className,
}: {
  x: number;
  y: number;
  r?: number;
  teeth?: number;
  fill?: string;
  stroke?: string;
  className?: string;
}) {
  const toothW = r * 0.28;
  const toothH = r * 0.3;
  return (
    <g transform={`translate(${x} ${y})`} className={className}>
      {Array.from({ length: teeth }).map((_, i) => (
        <rect
          key={i}
          x={-toothW / 2}
          y={-r - toothH * 0.55}
          width={toothW}
          height={toothH}
          rx={r * 0.06}
          fill={fill}
          stroke={stroke}
          strokeWidth="2.5"
          transform={`rotate(${(360 / teeth) * i})`}
        />
      ))}
      <circle cx="0" cy="0" r={r} fill={fill} stroke={stroke} strokeWidth="3" />
      <circle cx="0" cy="0" r={r * 0.72} fill="#8a6a3b" fillOpacity="0.45" stroke={stroke} strokeWidth="2.2" />
      {[0, 60, 120].map((a) => (
        <rect
          key={a}
          x={-r * 0.1}
          y={-r * 0.72}
          width={r * 0.2}
          height={r * 1.44}
          fill={fill}
          stroke={stroke}
          strokeWidth="2"
          transform={`rotate(${a})`}
        />
      ))}
      <circle cx="0" cy="0" r={r * 0.24} fill="#5c4028" stroke={stroke} strokeWidth="2.5" />
    </g>
  );
}

/** Multi-pane Victorian arched window */
export function ArchWindow({
  x,
  y,
  w = 48,
  h = 74,
  glow = '#f5d284',
  frame = '#4f3526',
}: {
  x: number;
  y: number;
  w?: number;
  h?: number;
  glow?: string;
  frame?: string;
}) {
  const rx = w / 2;
  return (
    <g transform={`translate(${x} ${y})`}>
      <path
        d={`M0 ${h} L0 ${rx} A${rx} ${rx} 0 0 1 ${w} ${rx} L${w} ${h} Z`}
        fill={glow}
        stroke={INK}
        strokeWidth="3"
      />
      <path
        d={`M0 ${rx} L${w} ${rx} M${rx} 0 L${rx} ${h} M0 ${h * 0.65} L${w} ${h * 0.65}`}
        stroke={frame}
        strokeWidth="2.4"
      />
      {/* Window sill */}
      <rect x="-5" y={h - 2} width={w + 10} height="8" rx="2" fill="#b8a894" stroke={INK} strokeWidth="2.2" />
    </g>
  );
}

/** Wrought-iron gas streetlamp */
export function GasLamp({ x, y, h = 210 }: { x: number; y: number; h?: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <ellipse cx="0" cy="2" rx="14" ry="5" fill={INK} opacity="0.28" />
      <path d="M-9 0 L-5 -28 L5 -28 L9 0 Z" fill="#3b312d" stroke={INK} strokeWidth="2.4" />
      <rect x="-3.5" y={-h} width="7" height={h - 26} fill="#3b312d" stroke={INK} strokeWidth="2" />
      {/* Lamp head */}
      <circle cx="0" cy={-h - 14} r="44" fill="#ffe799" opacity="0.28" />
      <polygon points="-14,-204 14,-204 18,-234 -18,-234" fill="#ffe9a6" stroke={INK} strokeWidth="2.6" transform={`translate(0 ${204 - h})`} />
      <polygon points="-22,-234 22,-234 0,-252" fill="#3b312d" stroke={INK} strokeWidth="2.6" transform={`translate(0 ${204 - h})`} />
    </g>
  );
}
