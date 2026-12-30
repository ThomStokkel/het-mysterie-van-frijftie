import { useState } from 'react';
import {
  Award,
  Check,
  Coins,
  Cookie,
  Flame,
  Footprints,
  Lamp,
  Search,
  Sparkles,
  Volume2,
  Wrench,
  X,
} from 'lucide-react';
import { useGame } from '../state/GameContext';
import { SHOP_ITEMS } from '../data/shopItems';
import { INVENTION_BUILD_BONUS, INVENTION_PARTS } from '../data/inventionParts';
import { HINT_COOKIE_COST } from '../data/constants';
import { UpgradeId } from '../types/game';
import { CharacterPortrait } from './CharacterArt';
import { soundEngine } from '../audio/soundEngine';

function UpgradeIcon({ id }: { id: UpgradeId | 'hint_cookie' }) {
  switch (id) {
    case 'super_speurneus':
      return <Search size={22} />;
    case 'zachte_pootjes':
      return <Footprints size={22} />;
    case 'honing_koekje':
      return <Sparkles size={22} />;
    case 'mega_brul':
      return <Volume2 size={22} />;
    case 'krakende_spierballen':
      return <Flame size={22} />;
    case 'manen_lantaarn':
      return <Lamp size={22} />;
    case 'hint_cookie':
      return <Cookie size={22} />;
    case 'detective_outfit':
      return <Award size={22} />;
  }
}

export function SeipherShopModal() {
  const { state, dispatch } = useGame();
  const [tab, setTab] = useState<'upgrades' | 'invention'>('upgrades');
  const [seipherReply, setSeipherReply] = useState(
    'Welkom achter mijn toonbank! Kijk rustig rond tussen de upgrades of help met mijn Stoom-Speurballon.'
  );

  const allPartsFound = state.foundInventionParts.length >= INVENTION_PARTS.length;

  const handleClose = () => {
    soundEngine.playClick();
    dispatch({ type: 'CLOSE_MODAL' });
  };

  const handleBuy = (id: UpgradeId | 'hint_cookie', cost: number, comment: string) => {
    if (state.coins < cost) {
      soundEngine.playWrong();
      setSeipherReply(
        `Je mist nog ${cost - state.coins} gouden munten! Zoek extra munten in Pluchestad of los een puzzel op.`
      );
      return;
    }
    soundEngine.playCoin();
    if (id === 'hint_cookie') {
      dispatch({ type: 'BUY_HINT_COOKIE' });
    } else {
      dispatch({ type: 'BUY_UPGRADE', upgradeId: id });
    }
    setSeipherReply(comment);
  };

  const handleBuildBalloon = () => {
    if (!allPartsFound || state.inventionBuilt) return;
    soundEngine.playSuccess();
    dispatch({ type: 'BUILD_INVENTION' });
    setSeipherReply(
      'WOOOAH!! Mijn Gouden Stoom-Speurballon is klaar! Nu zijn we de beste lucht-detectives van heel Pluchestad!'
    );
  };

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true" data-testid="shop-modal">
      <div className="shop-storefront-modal">
        <button
          type="button"
          className="antique-close-btn"
          onClick={handleClose}
          aria-label="Sluit winkel"
        >
          <X size={18} />
        </button>

        {/* REAL VICTORIAN SHOP SCENE: Seipher standing BEHIND his carved oak counter! */}
        <div className="shop-counter-stage">
          {/* Warm wood apothecary shelves + hanging brass lamps SVG backdrop */}
          <svg
            viewBox="0 0 920 230"
            preserveAspectRatio="xMidYMid slice"
            className="shop-backwall-svg"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="shopBackWall" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#2e1d13" />
                <stop offset="100%" stopColor="#523522" />
              </linearGradient>
              <radialGradient id="shopLampGlow" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#ffe599" stopOpacity="0.65" />
                <stop offset="100%" stopColor="#f09a32" stopOpacity="0" />
              </radialGradient>
            </defs>
            <rect width="920" height="230" fill="url(#shopBackWall)" />
            {/* Shelves behind Seipher */}
            <rect x="28" y="68" width="265" height="10" fill="#3b2415" stroke="#1e1109" strokeWidth="2" />
            <rect x="28" y="138" width="265" height="10" fill="#3b2415" stroke="#1e1109" strokeWidth="2" />
            <rect x="615" y="68" width="275" height="10" fill="#3b2415" stroke="#1e1109" strokeWidth="2" />
            <rect x="615" y="138" width="275" height="10" fill="#3b2415" stroke="#1e1109" strokeWidth="2" />
            {/* Glowing apothecary jars & tins on shelves */}
            {[
              { x: 54, y: 34, w: 30, h: 34, c: '#d99c38' },
              { x: 96, y: 26, w: 34, h: 42, c: '#4d8a7a' },
              { x: 146, y: 36, w: 28, h: 32, c: '#b84b3e' },
              { x: 192, y: 30, w: 36, h: 38, c: '#e3bd5c' },
              { x: 645, y: 30, w: 34, h: 38, c: '#5b968a' },
              { x: 695, y: 38, w: 28, h: 30, c: '#d99c38' },
              { x: 742, y: 24, w: 38, h: 44, c: '#9c4034' },
              { x: 798, y: 34, w: 30, h: 34, c: '#e3bd5c' },
              { x: 64, y: 100, w: 34, h: 38, c: '#e0be6c' },
              { x: 112, y: 106, w: 32, h: 32, c: '#8f4638' },
              { x: 162, y: 98, w: 38, h: 40, c: '#4f8578' },
              { x: 650, y: 102, w: 32, h: 36, c: '#d49a3c' },
              { x: 702, y: 98, w: 36, h: 40, c: '#5e8896' },
            ].map((j, i) => (
              <g key={i}>
                <rect x={j.x} y={j.y} width={j.w} height={j.h} rx="6" fill={j.c} stroke="#24150c" strokeWidth="2" />
                <rect x={j.x + 3} y={j.y - 5} width={j.w - 6} height="7" rx="2" fill="#c99536" stroke="#24150c" strokeWidth="1.5" />
              </g>
            ))}
            {/* Warm hanging brass shop lanterns */}
            {[210, 710].map((lx) => (
              <g key={lx}>
                <line x1={lx} y1="0" x2={lx} y2="34" stroke="#24150c" strokeWidth="3" />
                <circle cx={lx} cy="48" r="68" fill="url(#shopLampGlow)" />
                <polygon points={`${lx - 18},36 ${lx + 18},36 ${lx + 12},56 ${lx - 12},56`} fill="#ffe599" stroke="#24150c" strokeWidth="2" />
              </g>
            ))}
          </svg>

          {/* Seipher standing BEHIND the carved oak counter */}
          <div className="shop-seipher-behind">
            <CharacterPortrait character="seipher" size={208} variant="bust" />
          </div>

          {/* Shop title plaque & live speech bubble */}
          <div className="shop-sign-plaque">
            <div className="shop-sign-title">Seiphers Winkel</div>
            <div className="shop-sign-coins">
              <Coins size={16} color="#f5ca52" /> {state.coins} munten
            </div>
          </div>

          <div className="shop-speech-bubble">
            <div style={{ fontSize: '0.72rem', fontWeight: 900, color: '#8a561e', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
              Seipher zegt:
            </div>
            <p style={{ margin: '2px 0 0', fontSize: '0.9rem', fontWeight: 700, lineHeight: 1.38 }}>
              “{seipherReply}”
            </p>
          </div>

          {/* Foreground Carved Oak Counter with Brass Bell, Cookie Jar & Gold Coins */}
          <div className="shop-oak-counter">
            <div className="counter-top-rail">
              <span className="counter-prop" title="Winkelbel">🔔</span>
              <span className="counter-prop" title="Koekjespot">🍪</span>
              <span className="counter-prop counter-coin-stack">
                <Coins size={18} color="#ffe07d" />
              </span>
            </div>
          </div>
        </div>

        {/* Shop Shelf Tabs */}
        <div className="shop-lower-area">
          <div className="shop-tabs-bar">
            <button
              type="button"
              className={`tab-btn ${tab === 'upgrades' ? 'active' : ''}`}
              onClick={() => {
                soundEngine.playClick();
                setTab('upgrades');
              }}
            >
              Upgrades &amp; Koekjes
            </button>
            <button
              type="button"
              data-testid="shop-tab-invention"
              className={`tab-btn ${tab === 'invention' ? 'active' : ''}`}
              onClick={() => {
                soundEngine.playClick();
                setTab('invention');
              }}
            >
              <Wrench size={14} style={{ display: 'inline', verticalAlign: -2, marginRight: 5 }} />
              Geheime Uitvinding ({state.foundInventionParts.length}/{INVENTION_PARTS.length})
            </button>
          </div>

          {tab === 'upgrades' ? (
            <div className="shop-shelf-grid">
              {SHOP_ITEMS.map((item) => {
                const level = item.isConsumable ? 0 : state.upgrades[item.id as UpgradeId] ?? 0;
                const maxLevel = item.costs.length;
                const maxed = !item.isConsumable && level >= maxLevel;
                const nextCost = item.isConsumable
                  ? HINT_COOKIE_COST
                  : maxed
                    ? 0
                    : item.costs[level];
                const isCookieItem = item.forWhom === 'cookie';
                const isLionItem = item.forWhom === 'gedroogde_cookie';

                return (
                  <div
                    key={item.id}
                    className={`shelf-item-card ${isCookieItem ? 'is-cookie' : isLionItem ? 'is-lion' : ''}`}
                    onMouseEnter={() => setSeipherReply(item.seipherComment)}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <span
                        className={`shop-card-tag ${
                          isCookieItem ? 'tag-cookie' : isLionItem ? 'tag-lion' : 'tag-both'
                        }`}
                      >
                        {isCookieItem ? 'Cookie' : isLionItem ? 'Gedroogde Cookie' : 'Beide'}
                      </span>
                      {!item.isConsumable && maxLevel > 1 && (
                        <div className="level-gems">
                          {Array.from({ length: maxLevel }).map((_, i) => (
                            <span key={i} className={`level-gem ${i < level ? 'is-lit' : ''}`} />
                          ))}
                        </div>
                      )}
                      {item.isConsumable && (
                        <span style={{ fontSize: '0.74rem', fontWeight: 800, color: '#6b472d' }}>
                          Op zak: {state.hintCookies}
                        </span>
                      )}
                    </div>

                    <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginTop: 6 }}>
                      <div className={`brass-gadget-icon ${isCookieItem ? 'ic-cookie' : isLionItem ? 'ic-lion' : 'ic-both'}`}>
                        <UpgradeIcon id={item.id} />
                      </div>
                      <div style={{ fontWeight: 800, fontSize: '0.98rem', fontFamily: 'Fraunces, Georgia, serif', color: '#2b1d14' }}>
                        {item.name}
                      </div>
                    </div>

                    <p style={{ margin: '6px 0 8px', fontSize: '0.84rem', lineHeight: 1.38, color: '#4a3525', flex: 1 }}>
                      {item.description}
                    </p>

                    {item.requiredHint && !maxed && (
                      <div style={{ marginBottom: 6, fontSize: '0.74rem', fontWeight: 800, color: '#9c3428' }}>
                        ★ {item.requiredHint}
                      </div>
                    )}

                    {maxed ? (
                      <div className="puzzle-feedback ok" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6, padding: '7px 10px' }}>
                        <Check size={15} /> Al gekocht!
                      </div>
                    ) : (
                      <button
                        type="button"
                        data-testid={`buy-${item.id}`}
                        className={state.coins >= nextCost ? 'btn-primary' : 'btn-secondary'}
                        style={{ width: '100%', padding: '8px 12px', fontSize: '0.9rem' }}
                        onClick={() => handleBuy(item.id, nextCost, item.seipherComment)}
                      >
                        <Coins size={15} />
                        {item.isConsumable
                          ? `Koop (${nextCost})`
                          : level > 0
                            ? `Upgrade Lv ${level + 1} (${nextCost})`
                            : `Koop (${nextCost})`}
                      </button>
                    )}
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="invention-blueprint-wrap">
              {/* True Indigo Engineering Blueprint for the Golden Steam Scout Balloon! */}
              <div className="indigo-blueprint">
                <div className="blueprint-title">
                  ONTWERPBLAUWDRUK #07 — GOUDEN STOOM-SPEURBALLON
                </div>
                <svg viewBox="0 0 600 220" className="blueprint-svg" role="img" aria-label="Blauwdruk van de Stoom-Speurballon">
                  {/* Sail / Balloon envelope (part_zeil) */}
                  <g opacity={state.foundInventionParts.includes('part_zeil') ? 1 : 0.35}>
                    <ellipse
                      cx="300"
                      cy="82"
                      rx="116"
                      ry="62"
                      fill={state.foundInventionParts.includes('part_zeil') ? 'rgba(242,198,78,0.28)' : 'none'}
                      stroke={state.foundInventionParts.includes('part_zeil') ? '#ffd966' : '#a8d1f0'}
                      strokeWidth="3"
                      strokeDasharray={state.foundInventionParts.includes('part_zeil') ? 'none' : '6 5'}
                    />
                    <path d="M300 20 L300 144 M242 29 Q270 82 242 135 M358 29 Q330 82 358 135" fill="none" stroke={state.foundInventionParts.includes('part_zeil') ? '#ffd966' : '#a8d1f0'} strokeWidth="2" />
                    <text x="300" y="15" textAnchor="middle" fill="#e6f3ff" fontSize="11" fontWeight="700">Zijde-Stippen Zeil</text>
                  </g>
                  {/* Ropes */}
                  <line x1="252" y1="138" x2="268" y2="168" stroke="#a8d1f0" strokeWidth="2" />
                  <line x1="348" y1="138" x2="332" y2="168" stroke="#a8d1f0" strokeWidth="2" />
                  {/* Gondola */}
                  <rect x="255" y="168" width="90" height="36" rx="8" fill="rgba(255,255,255,0.08)" stroke="#d9edff" strokeWidth="2.5" />
                  {/* Propeller left (part_propeller) */}
                  <g opacity={state.foundInventionParts.includes('part_propeller') ? 1 : 0.35}>
                    <line x1="255" y1="186" x2="215" y2="186" stroke={state.foundInventionParts.includes('part_propeller') ? '#ffd966' : '#a8d1f0'} strokeWidth="4" />
                    <ellipse cx="212" cy="170" rx="6" ry="18" fill={state.foundInventionParts.includes('part_propeller') ? '#ffd966' : 'none'} stroke="#e6f3ff" strokeWidth="2" />
                    <ellipse cx="212" cy="202" rx="6" ry="18" fill={state.foundInventionParts.includes('part_propeller') ? '#ffd966' : 'none'} stroke="#e6f3ff" strokeWidth="2" />
                    <text x="152" y="190" textAnchor="middle" fill="#e6f3ff" fontSize="11" fontWeight="700">Propeller</text>
                  </g>
                  {/* Steam boiler right (part_stoomketel) */}
                  <g opacity={state.foundInventionParts.includes('part_stoomketel') ? 1 : 0.35}>
                    <rect x="346" y="164" width="28" height="34" rx="5" fill={state.foundInventionParts.includes('part_stoomketel') ? '#ffd966' : 'none'} stroke={state.foundInventionParts.includes('part_stoomketel') ? '#fff' : '#a8d1f0'} strokeWidth="2.5" />
                    <text x="430" y="186" textAnchor="middle" fill="#e6f3ff" fontSize="11" fontWeight="700">Stoomketel</text>
                  </g>
                  {/* Crystal Gear (part_tandwiel) & Cookie Compass (part_kompas) inside gondola */}
                  <circle cx="282" cy="186" r="10" fill={state.foundInventionParts.includes('part_tandwiel') ? '#74f0e8' : 'none'} stroke="#e6f3ff" strokeWidth="2" />
                  <circle cx="318" cy="186" r="10" fill={state.foundInventionParts.includes('part_kompas') ? '#ffd966' : 'none'} stroke="#e6f3ff" strokeWidth="2" />
                </svg>
              </div>

              <div className="shop-shelf-grid">
                {INVENTION_PARTS.map((part) => {
                  const found = state.foundInventionParts.includes(part.id);
                  return (
                    <div
                      key={part.id}
                      className="shelf-item-card"
                      style={{
                        borderColor: found ? '#2f7d4d' : '#a8844c',
                        background: found ? '#eef9ea' : '#fff9eb',
                      }}
                    >
                      <span className={`shop-card-tag ${found ? 'tag-both' : 'tag-cookie'}`}>
                        {found ? 'Gevonden!' : part.locationName}
                      </span>
                      <div style={{ fontWeight: 800, fontFamily: 'Fraunces, Georgia, serif', fontSize: '0.98rem', marginTop: 4 }}>
                        {found ? `✓ ${part.name}` : part.name}
                      </div>
                      <p style={{ margin: '5px 0 0', fontSize: '0.82rem', color: '#4a3525', lineHeight: 1.35 }}>
                        {found ? part.description : `Tip: ${part.hint}`}
                      </p>
                    </div>
                  );
                })}
              </div>

              {state.inventionBuilt ? (
                <div className="puzzle-feedback ok" style={{ padding: 12, fontSize: '1rem' }}>
                  <Sparkles size={17} style={{ display: 'inline', verticalAlign: -3, marginRight: 6 }} />
                  De Gouden Stoom-Speurballon zweeft hoog boven Pluchestad!
                </div>
              ) : (
                <button
                  type="button"
                  data-testid="build-invention-btn"
                  className={allPartsFound ? 'btn-primary' : 'btn-secondary'}
                  disabled={!allPartsFound}
                  onClick={handleBuildBalloon}
                  style={{ width: '100%' }}
                >
                  <Wrench size={18} />
                  {allPartsFound
                    ? `Bouw de Stoom-Speurballon! (+${INVENTION_BUILD_BONUS} bonusmunten)`
                    : `Nog ${INVENTION_PARTS.length - state.foundInventionParts.length} onderdelen te gaan`}
                </button>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
