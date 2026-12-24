import { FormType, SceneId } from '../types/game';

interface SceneArtworkProps {
  sceneId: SceneId;
  form: FormType;
  hasLantern?: boolean;
  hasSuperNose?: boolean;
  clockRunning?: boolean;
  frijftieFound?: boolean;
}

export function SceneArtwork({
  sceneId,
  form,
  hasLantern = false,
  hasSuperNose = false,
  clockRunning = false,
  frijftieFound = false,
}: SceneArtworkProps) {
  return (
    <div className="scene-artwork-wrap" aria-hidden="true">
      {sceneId === 'plein' && <PleinSvg form={form} hasSuperNose={hasSuperNose} />}
      {sceneId === 'bakkerij' && <BakkerijSvg form={form} />}
      {sceneId === 'park' && <ParkSvg form={form} hasSuperNose={hasSuperNose} />}
      {sceneId === 'museum' && <MuseumSvg form={form} hasLantern={hasLantern} />}
      {sceneId === 'klokkentoren' && (
        <KlokkentorenSvg clockRunning={clockRunning} frijftieFound={frijftieFound} />
      )}
    </div>
  );
}

function PleinSvg({ form, hasSuperNose }: { form: FormType; hasSuperNose: boolean }) {
  return (
    <svg viewBox="0 0 1600 900" className="scene-svg" preserveAspectRatio="xMidYMid slice">
      <defs>
        <linearGradient id="pleinSky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#263852" />
          <stop offset="45%" stopColor="#5a607a" />
          <stop offset="80%" stopColor="#d48e58" />
          <stop offset="100%" stopColor="#f2c480" />
        </linearGradient>
        <radialGradient id="lanternGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#ffe794" stopOpacity="0.95" />
          <stop offset="45%" stopColor="#f6b449" stopOpacity="0.32" />
          <stop offset="100%" stopColor="#f6b449" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="cobble" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#7b614d" />
          <stop offset="100%" stopColor="#4f3b2c" />
        </linearGradient>
      </defs>
      <rect width="1600" height="900" fill="url(#pleinSky)" />
      {/* Twinkling stars & crescent moon */}
      <circle cx="1290" cy="130" r="46" fill="#fff2be" opacity="0.9" />
      <circle cx="1310" cy="118" r="42" fill="#2c3e5a" />
      <g fill="#fff5cc" opacity="0.75">
        <circle cx="220" cy="110" r="3" /><circle cx="480" cy="80" r="2.5" /><circle cx="710" cy="130" r="3" />
        <circle cx="980" cy="95" r="2.5" /><circle cx="1140" cy="155" r="2" /><circle cx="1460" cy="210" r="3" />
      </g>
      {/* Distant storybook roofs & clocktower silhouette */}
      <g fill="#3a3340" stroke="#231c26" strokeWidth="3">
        <rect x="1150" y="120" width="90" height="310" />
        <polygon points="1140,120 1195,45 1250,120" />
        <circle cx="1195" cy="195" r="24" fill="#ffe79e" />
        <rect x="330" y="210" width="220" height="280" fill="#63483b" />
        <polygon points="310,210 440,135 570,210" fill="#7d4132" />
        <rect x="550" y="250" width="260" height="240" fill="#735340" />
        <polygon points="540,250 680,175 820,250" fill="#593a32" />
        <rect x="920" y="220" width="240" height="270" fill="#6b4b38" />
        <polygon points="905,220 1040,145 1175,220" fill="#7c4832" />
        <rect x="1240" y="240" width="320" height="280" fill="#5a3f33" />
        <polygon points="1220,240 1400,155 1580,240" fill="#4f332c" />
      </g>
      {/* Cozy glowing windows */}
      <g fill="#ffd77a" stroke="#3c2618" strokeWidth="4">
        <rect x="380" y="280" width="46" height="62" rx="8" />
        <rect x="460" y="280" width="46" height="62" rx="8" />
        <rect x="615" y="305" width="52" height="58" rx="6" />
        <rect x="705" y="305" width="52" height="58" rx="6" />
        <rect x="980" y="290" width="48" height="62" rx="6" />
        <rect x="1065" y="290" width="48" height="62" rx="6" />
        {/* Bakery arch door on right */}
        <path d="M1295 505 L1295 365 Q1345 320 1395 365 L1395 505 Z" fill="#f7bf5f" />
      </g>
      {/* Cobblestone square */}
      <path d="M0 485 Q800 445 1600 485 L1600 900 L0 900 Z" fill="url(#cobble)" stroke="#33241a" strokeWidth="3" />
      <g fill="#91735a" opacity="0.32">
        <ellipse cx="420" cy="600" rx="52" ry="18" /><ellipse cx="560" cy="700" rx="64" ry="20" />
        <ellipse cx="960" cy="620" rx="58" ry="18" /><ellipse cx="1090" cy="740" rx="66" ry="22" />
        <ellipse cx="780" cy="805" rx="72" ry="20" /><ellipse cx="260" cy="790" rx="50" ry="16" />
      </g>
      {/* Hanging village garlands */}
      <path d="M160 320 Q800 405 1440 315" fill="none" stroke="#3c2618" strokeWidth="4" />
      {[340, 490, 640, 800, 960, 1110, 1260].map((cx, i) => (
        <g key={cx}>
          <circle cx={cx} cy={355 + Math.sin(i * 0.5) * 18} r="28" fill="url(#lanternGlow)" />
          <circle cx={cx} cy={355 + Math.sin(i * 0.5) * 18} r="9" fill="#ffe794" stroke="#6a4319" strokeWidth="2" />
        </g>
      ))}
      {/* Left street lantern */}
      <rect x="148" y="290" width="16" height="295" fill="#2e241e" />
      <circle cx="156" cy="315" r="76" fill="url(#lanternGlow)" />
      <rect x="136" y="288" width="40" height="44" rx="8" fill="#ffe68c" stroke="#2e241e" strokeWidth="4" />
      {/* Seipher's Wooden Shop Stall (left) */}
      <g transform="translate(115, 360)">
        <rect x="20" y="130" width="320" height="230" fill="#5e3b24" stroke="#2d1a0f" strokeWidth="5" rx="8" />
        <rect x="42" y="150" width="276" height="105" fill="#f5d38f" stroke="#2d1a0f" strokeWidth="4" />
        {/* Striped cozy awning */}
        <path d="M-8 135 L35 -10 L325 -10 L368 135 Z" fill="#9c382e" stroke="#2d1a0f" strokeWidth="5" />
        {[40, 108, 176, 244, 312].map((ax) => (
          <path key={ax} d={`M${ax} -8 L${ax - 22} 134 L${ax + 12} 134 L${ax + 30} -8 Z`} fill="#f5e7c9" opacity="0.9" />
        ))}
        {/* Cute shop jars on counter */}
        <rect x="75" y="198" width="28" height="42" rx="8" fill="#e59a38" stroke="#5a3412" strokeWidth="3" />
        <rect x="120" y="190" width="34" height="50" rx="8" fill="#77b39d" stroke="#2d4c40" strokeWidth="3" />
        <rect x="172" y="205" width="30" height="35" rx="6" fill="#d96754" stroke="#592219" strokeWidth="3" />
        <rect x="235" y="195" width="38" height="45" rx="8" fill="#f2c44c" stroke="#755212" strokeWidth="3" />
        {/* Heavy wooden crates in front (hinting P02) */}
        <rect x="195" y="275" width="84" height="72" rx="6" fill="#8b5a34" stroke="#361f0f" strokeWidth="4" />
        <path d="M195 275 L279 347 M279 275 L195 347" stroke="#5c391e" strokeWidth="4" />
      </g>
      {/* Central Stone Fountain */}
      <g transform="translate(830, 560)">
        <ellipse cx="0" cy="40" rx="185" ry="72" fill="#8e8275" stroke="#3c332c" strokeWidth="5" />
        <ellipse cx="0" cy="24" rx="158" ry="56" fill="#5da7b5" stroke="#3c332c" strokeWidth="4" />
        <ellipse cx="0" cy="22" rx="135" ry="44" fill="#85cad4" opacity="0.6" className="water-shimmer" />
        <rect x="-26" y="-85" width="52" height="106" rx="10" fill="#a59889" stroke="#3c332c" strokeWidth="4" />
        <ellipse cx="0" cy="-86" rx="62" ry="20" fill="#b4a696" stroke="#3c332c" strokeWidth="4" />
        <path d="M-4 -148 Q0 -175 4 -148 Q28 -115 40 -86 M0 -150 Q-28 -115 -40 -86" fill="none" stroke="#d9f4f7" strokeWidth="6" strokeLinecap="round" className="water-arc" />
        <circle cx="0" cy="-145" r="14" fill="#c2b4a4" stroke="#3c332c" strokeWidth="4" />
      </g>
      {/* Cookie scent trail glowing on the square! */}
      {form === 'cookie' && (
        <g opacity={hasSuperNose ? 0.95 : 0.62} className="scent-trail">
          {[630, 700, 780, 900, 1020, 1140, 1255].map((x, idx) => (
            <circle
              key={x}
              cx={x}
              cy={650 - Math.sin(idx * 0.7) * 48 - idx * 14}
              r={hasSuperNose ? 14 : 9}
              fill="#ffe46b"
            />
          ))}
        </g>
      )}
      {/* Cozy bench on the right */}
      <g transform="translate(1160, 560)">
        <rect x="0" y="30" width="160" height="26" rx="5" fill="#7d4f2d" stroke="#2c190d" strokeWidth="4" />
        <rect x="0" y="0" width="160" height="20" rx="5" fill="#925e37" stroke="#2c190d" strokeWidth="4" />
        <rect x="14" y="56" width="16" height="40" fill="#2c241e" />
        <rect x="130" y="56" width="16" height="40" fill="#2c241e" />
      </g>
      {/* Flower pot far right */}
      <g transform="translate(1440, 620)">
        <polygon points="10,40 70,40 60,95 20,95" fill="#a8563c" stroke="#421d12" strokeWidth="4" />
        <circle cx="40" cy="24" r="24" fill="#4f7c4f" stroke="#263d26" strokeWidth="3" />
        <circle cx="28" cy="18" r="8" fill="#f3c64b" /><circle cx="52" cy="16" r="8" fill="#e87a6a" />
      </g>
    </svg>
  );
}

function BakkerijSvg({ form }: { form: FormType }) {
  return (
    <svg viewBox="0 0 1600 900" className="scene-svg" preserveAspectRatio="xMidYMid slice">
      <defs>
        <linearGradient id="bakWall" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#6a452d" />
          <stop offset="100%" stopColor="#9c6b45" />
        </linearGradient>
        <radialGradient id="ovenGlow" cx="50%" cy="60%" r="50%">
          <stop offset="0%" stopColor="#ffd77a" stopOpacity="0.9" />
          <stop offset="100%" stopColor="#f26b30" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="1600" height="900" fill="url(#bakWall)" />
      {/* Warm wooden beams */}
      <g fill="#4c2f1d" stroke="#29170d" strokeWidth="3">
        <rect x="0" y="0" width="1600" height="48" />
        <rect x="65" y="48" width="44" height="580" />
        <rect x="1490" y="48" width="44" height="580" />
      </g>
      {/* Arched window to park */}
      <path d="M970 390 L970 165 Q1055 90 1140 165 L1140 390 Z" fill="#6ca090" stroke="#3c2415" strokeWidth="10" />
      <circle cx="1055" cy="245" r="42" fill="#e9f2c8" opacity="0.55" />
      <path d="M1055 120 L1055 390 M970 265 L1140 265" stroke="#3c2415" strokeWidth="6" />
      {/* Shelves with cookie tins */}
      <g>
        <rect x="120" y="210" width="410" height="22" fill="#4f311d" stroke="#26160b" strokeWidth="3" />
        <rect x="120" y="340" width="410" height="22" fill="#4f311d" stroke="#26160b" strokeWidth="3" />
        {[155, 235, 315, 405].map((x, i) => (
          <rect key={x} x={x} y={145} width="54" height="65" rx="8" fill={['#d99c38', '#4d8a7a', '#b64a3e', '#e6c25b'][i]} stroke="#2c190d" strokeWidth="3" />
        ))}
        {/* Framed golden button picture */}
        <rect x="520" y="190" width="110" height="120" rx="8" fill="#f2dfc0" stroke="#613b1f" strokeWidth="8" />
        <circle cx="575" cy="250" r="32" fill="#f0c044" stroke="#855a14" strokeWidth="4" />
        <circle cx="564" cy="240" r="4" fill="#855a14" /><circle cx="586" cy="240" r="4" fill="#855a14" />
        <circle cx="564" cy="260" r="4" fill="#855a14" /><circle cx="586" cy="260" r="4" fill="#855a14" />
      </g>
      {/* Warm Brick Oven (right background) */}
      <g transform="translate(1320, 220)">
        <rect x="0" y="0" width="210" height="320" rx="22" fill="#9c4a35" stroke="#3c1b12" strokeWidth="5" />
        <circle cx="105" cy="180" r="110" fill="url(#ovenGlow)" />
        <path d="M35 230 L35 160 Q105 95 175 160 L175 230 Z" fill="#f08f38" stroke="#3c1b12" strokeWidth="5" />
      </g>
      {/* Floor tiles */}
      <rect x="0" y="590" width="1600" height="310" fill="#704a30" stroke="#2c1a0e" strokeWidth="4" />
      <g fill="#a37a54" opacity="0.3">
        <rect x="100" y="610" width="180" height="80" rx="6" /><rect x="460" y="610" width="180" height="80" rx="6" />
        <rect x="820" y="610" width="180" height="80" rx="6" /><rect x="280" y="720" width="180" height="80" rx="6" />
      </g>
      {/* Central Bakery Counter & Brass Scale */}
      <rect x="240" y="505" width="760" height="190" rx="10" fill="#855635" stroke="#2d1a0e" strokeWidth="6" />
      <rect x="220" y="490" width="800" height="36" rx="8" fill="#ead4b2" stroke="#2d1a0e" strokeWidth="5" />
      {/* Brass balance scale */}
      <g transform="translate(830, 415)">
        <rect x="-12" y="-50" width="24" height="125" rx="6" fill="#d9a130" stroke="#593b0a" strokeWidth="4" />
        <rect x="-78" y="-32" width="156" height="12" rx="6" fill="#e6b647" stroke="#593b0a" strokeWidth="3" />
        <path d="M-70 -20 L-90 28 L-50 28 Z M70 -20 L50 28 L90 28 Z" fill="none" stroke="#593b0a" strokeWidth="3" />
        <ellipse cx="-70" cy="30" rx="34" ry="10" fill="#c79028" stroke="#593b0a" strokeWidth="3" />
        <ellipse cx="70" cy="30" rx="34" ry="10" fill="#c79028" stroke="#593b0a" strokeWidth="3" />
      </g>
      {/* Cookie table (left foreground) */}
      <rect x="190" y="625" width="320" height="125" rx="10" fill="#f2dfc0" stroke="#472c18" strokeWidth="5" />
      <rect x="250" y="650" width="110" height="80" rx="8" fill="#d98e4c" stroke="#593314" strokeWidth="4" />
      {/* Big Pantry Cupboard (right) */}
      <g transform="translate(1150, 290)" className={form === 'gedroogde_cookie' ? 'subtle-rattle' : ''}>
        <rect x="0" y="0" width="250" height="390" rx="12" fill="#6d4226" stroke="#2c180b" strokeWidth="6" />
        <rect x="24" y="34" width="94" height="100" rx="6" fill="#8d5a38" stroke="#2c180b" strokeWidth="4" />
        <rect x="132" y="34" width="94" height="100" rx="6" fill="#8d5a38" stroke="#2c180b" strokeWidth="4" />
        <rect x="24" y="156" width="94" height="100" rx="6" fill="#8d5a38" stroke="#2c180b" strokeWidth="4" />
        <rect x="132" y="156" width="94" height="100" rx="6" fill="#8d5a38" stroke="#2c180b" strokeWidth="4" />
        <circle cx="102" cy="84" r="6" fill="#f0c34c" /><circle cx="148" cy="84" r="6" fill="#f0c34c" />
        <circle cx="102" cy="206" r="6" fill="#f0c34c" /><circle cx="148" cy="206" r="6" fill="#f0c34c" />
      </g>
      {/* Flour sack */}
      <ellipse cx="1040" cy="640" rx="52" ry="62" fill="#efe4d0" stroke="#7a644b" strokeWidth="4" />
      <path d="M990 610 Q1040 595 1090 610" stroke="#b3926b" strokeWidth="4" fill="none" />
    </svg>
  );
}

function ParkSvg({ form, hasSuperNose }: { form: FormType; hasSuperNose: boolean }) {
  return (
    <svg viewBox="0 0 1600 900" className="scene-svg" preserveAspectRatio="xMidYMid slice">
      <defs>
        <linearGradient id="parkSky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#355b66" />
          <stop offset="55%" stopColor="#8bb0a1" />
          <stop offset="100%" stopColor="#f2d59d" />
        </linearGradient>
        <linearGradient id="streamGrad" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#3e869c" />
          <stop offset="50%" stopColor="#72b7c7" />
          <stop offset="100%" stopColor="#39758a" />
        </linearGradient>
      </defs>
      <rect width="1600" height="900" fill="url(#parkSky)" />
      {/* Autumn hills */}
      <ellipse cx="320" cy="480" rx="540" ry="200" fill="#6f8c4f" />
      <ellipse cx="1220" cy="470" rx="580" ry="220" fill="#5d7d47" />
      {/* Winding park ground */}
      <path d="M0 490 Q800 440 1600 500 L1600 900 L0 900 Z" fill="#829b4d" stroke="#3c4c22" strokeWidth="4" />
      {/* Sparkling stream + lily pond */}
      <path d="M620 450 Q800 560 760 660 Q720 790 1280 900 L1600 900 L1600 580 Q1120 560 980 450 Z" fill="url(#streamGrad)" stroke="#2b5563" strokeWidth="4" />
      {/* Old stone arch bridge */}
      <g transform="translate(830, 470)">
        <path d="M-210 90 Q0 -90 210 90 L210 140 Q0 -15 -210 140 Z" fill="#b4a38d" stroke="#473c30" strokeWidth="5" />
        <path d="M-210 90 Q0 -90 210 90" fill="none" stroke="#6c5a46" strokeWidth="10" />
        <path d="M-190 50 Q0 -115 190 50" fill="none" stroke="#524334" strokeWidth="6" />
      </g>
      {/* Big ancient oak tree (left) */}
      <g>
        <rect x="110" y="180" width="95" height="360" rx="18" fill="#6b4428" stroke="#331e0f" strokeWidth="5" />
        <ellipse cx="155" cy="180" rx="220" ry="150" fill="#cf7d33" stroke="#5e3311" strokeWidth="5" />
        <ellipse cx="290" cy="230" rx="130" ry="100" fill="#e0a63b" stroke="#5e3311" strokeWidth="4" />
        <ellipse cx="156" cy="300" rx="22" ry="30" fill="#2e1b0f" />
      </g>
      {/* Maze hedges (left foreground) */}
      <g fill="#416b3b" stroke="#223b1e" strokeWidth="4">
        <ellipse cx="240" cy="650" rx="150" ry="70" />
        <ellipse cx="380" cy="690" rx="120" ry="60" />
      </g>
      {/* Scent trail through the park */}
      {form === 'cookie' && (
        <g opacity={hasSuperNose ? 0.95 : 0.6} className="scent-trail">
          {[220, 310, 420, 560, 740, 920, 1140, 1340].map((x, idx) => (
            <circle key={x} cx={x} cy={680 - idx * 28} r={hasSuperNose ? 13 : 8} fill="#ffe46b" />
          ))}
        </g>
      )}
      {/* Museum silhouette path upper right */}
      <g transform="translate(1320, 220)" fill="#e8d8bd" stroke="#59432f" strokeWidth="4">
        <rect x="0" y="55" width="170" height="115" />
        <polygon points="-15,55 85,-10 185,55" fill="#9e4c36" />
        <rect x="24" y="75" width="18" height="90" /><rect x="76" y="75" width="18" height="90" /><rect x="128" y="75" width="18" height="90" />
      </g>
      {/* Lily pads & 3 cute frog silhouettes */}
      {[
        { x: 1120, y: 690, color: '#d95749' },
        { x: 1255, y: 645, color: '#4c8bc7' },
        { x: 1390, y: 715, color: '#e6b83c' },
      ].map((f) => (
        <g key={f.x} transform={`translate(${f.x}, ${f.y})`}>
          <ellipse cx="0" cy="14" rx="52" ry="20" fill="#5aa15c" stroke="#2c572e" strokeWidth="3" />
          <ellipse cx="0" cy="-6" rx="22" ry="18" fill={f.color} stroke="#2a1c14" strokeWidth="3" />
          <circle cx="-8" cy="-20" r="6" fill="#fff" stroke="#2a1c14" strokeWidth="2" />
          <circle cx="8" cy="-20" r="6" fill="#fff" stroke="#2a1c14" strokeWidth="2" />
        </g>
      ))}
    </svg>
  );
}

function MuseumSvg({ form, hasLantern }: { form: FormType; hasLantern: boolean }) {
  return (
    <svg viewBox="0 0 1600 900" className="scene-svg" preserveAspectRatio="xMidYMid slice">
      <defs>
        <linearGradient id="musWall" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#352a2b" />
          <stop offset="100%" stopColor="#5e4334" />
        </linearGradient>
        <radialGradient id="lanternBeam" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#ffe58c" stopOpacity={hasLantern ? 0.85 : 0.2} />
          <stop offset="100%" stopColor="#f09a32" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="1600" height="900" fill="url(#musWall)" />
      {/* Grand arched museum gallery */}
      <g stroke="#291a12" strokeWidth="5">
        <rect x="60" y="90" width="290" height="420" rx="18" fill="#4f3526" />
        <rect x="440" y="90" width="380" height="390" rx="20" fill="#6b513b" />
        <rect x="890" y="90" width="270" height="390" rx="20" fill="#4f3526" />
      </g>
      {/* Glass display case with toy train */}
      <rect x="520" y="210" width="220" height="170" rx="8" fill="#a8d1d4" fillOpacity="0.45" stroke="#d4a03a" strokeWidth="6" />
      <rect x="555" y="310" width="140" height="36" rx="8" fill="#b54434" stroke="#36140f" strokeWidth="3" />
      <circle cx="580" cy="350" r="14" fill="#333" /><circle cx="665" cy="350" r="14" fill="#333" />
      {/* Cuckoo clock */}
      <rect x="975" y="180" width="100" height="145" rx="12" fill="#824e2b" stroke="#2e190d" strokeWidth="4" />
      <circle cx="1025" cy="240" r="30" fill="#f5e3ba" stroke="#332216" strokeWidth="3" />
      {/* Crimson carpet */}
      <rect x="0" y="560" width="1600" height="340" fill="#593c2a" />
      <path d="M520 560 L1080 560 L1240 900 L360 900 Z" fill="#8a322d" stroke="#d9a845" strokeWidth="8" />
      {/* Cellar crates (left) */}
      <g transform="translate(170, 520)" className={form === 'gedroogde_cookie' ? 'subtle-rattle' : ''}>
        <rect x="0" y="30" width="150" height="130" rx="8" fill="#8c5a32" stroke="#2d1a0d" strokeWidth="5" />
        <rect x="130" y="75" width="120" height="105" rx="8" fill="#a36c3f" stroke="#2d1a0d" strokeWidth="5" />
      </g>
      {/* Antique Music Box Pedestal (center) */}
      <g transform="translate(830, 520)">
        <rect x="-75" y="30" width="150" height="150" rx="8" fill="#6b4428" stroke="#2a190d" strokeWidth="5" />
        <rect x="-62" y="-30" width="124" height="62" rx="8" fill="#c98e2b" stroke="#4f330a" strokeWidth="5" />
        <circle cx="0" cy="0" r="18" fill="#ffe794" />
      </g>
      {/* Mysterious dark tower door (right) */}
      <g transform="translate(1310, 440)">
        <circle cx="0" cy="10" r="240" fill="url(#lanternBeam)" />
        <path d="M-110 220 L-110 -80 Q0 -190 110 -80 L110 220 Z" fill={hasLantern ? '#4e3c2f' : '#1b1414'} stroke="#c79538" strokeWidth="8" />
        <circle cx="0" cy="-15" r="36" fill="none" stroke="#d9a536" strokeWidth="6" />
        <text x="0" y="-4" textAnchor="middle" fill="#ffe28c" fontSize="34">⚙</text>
      </g>
    </svg>
  );
}

function KlokkentorenSvg({ clockRunning, frijftieFound }: { clockRunning: boolean; frijftieFound: boolean }) {
  return (
    <svg viewBox="0 0 1600 900" className="scene-svg" preserveAspectRatio="xMidYMid slice">
      <defs>
        <radialGradient id="clockMoon" cx="50%" cy="48%" r="45%">
          <stop offset="0%" stopColor="#fff4c4" />
          <stop offset="55%" stopColor="#e5c879" />
          <stop offset="100%" stopColor="#4c5d78" />
        </radialGradient>
      </defs>
      <rect width="1600" height="900" fill="#232c3f" />
      {/* Huge luminous round clockface window */}
      <circle cx="800" cy="390" r="310" fill="url(#clockMoon)" stroke="#3c2a1b" strokeWidth="20" />
      <circle cx="800" cy="390" r="265" fill="none" stroke="#5c4228" strokeWidth="6" strokeDasharray="16 28" />
      {/* Clock hands */}
      <g transform="translate(800, 390)" className={clockRunning ? 'clock-hand-spin' : ''}>
        <line x1="0" y1="20" x2="0" y2="-210" stroke="#2d2015" strokeWidth="14" strokeLinecap="round" />
        <line x1="0" y1="15" x2="145" y2="-50" stroke="#2d2015" strokeWidth="18" strokeLinecap="round" />
        <circle cx="0" cy="0" r="22" fill="#d9a130" stroke="#3c2708" strokeWidth="5" />
      </g>
      {/* Giant wooden beams */}
      <rect x="0" y="640" width="1600" height="260" fill="#462e1e" stroke="#20130b" strokeWidth="5" />
      <rect x="130" y="0" width="56" height="650" fill="#3a2517" />
      <rect x="1410" y="0" width="56" height="650" fill="#3a2517" />
      {/* Giant copper gears (left) */}
      <g transform="translate(360, 470)" className={clockRunning ? 'gear-spin-slow' : ''}>
        <circle cx="0" cy="0" r="118" fill="#c78d2c" stroke="#4f330a" strokeWidth="8" />
        <circle cx="0" cy="0" r="42" fill="#3b2615" />
        {[0, 45, 90, 135, 180, 225, 270, 315].map((a) => (
          <rect key={a} x="-18" y="-142" width="36" height="40" rx="6" fill="#d9a136" stroke="#4f330a" strokeWidth="4" transform={`rotate(${a})`} />
        ))}
      </g>
      <g transform="translate(520, 355)" className={clockRunning ? 'gear-spin-reverse' : ''}>
        <circle cx="0" cy="0" r="76" fill="#9e632b" stroke="#3b220a" strokeWidth="7" />
        <circle cx="0" cy="0" r="24" fill="#2c1c0f" />
      </g>
      {/* Cozy golden nest on right with Frijftie's polka-dot blanket peeking! */}
      <g transform="translate(1250, 560)">
        <ellipse cx="0" cy="52" rx="145" ry="62" fill="#9e6b2e" stroke="#42290e" strokeWidth="6" />
        <ellipse cx="0" cy="36" rx="122" ry="44" fill="#e6b843" stroke="#785410" strokeWidth="4" />
        {!frijftieFound && (
          <g>
            <circle cx="-26" cy="24" r="10" fill="#f58b28" />
            <circle cx="14" cy="30" r="8" fill="#f58b28" />
            <circle cx="42" cy="18" r="11" fill="#f58b28" />
            <rect x="-82" y="-58" width="164" height="106" rx="18" fill="none" stroke="#c9952b" strokeWidth="8" strokeDasharray="18 10" />
          </g>
        )}
      </g>
    </svg>
  );
}
