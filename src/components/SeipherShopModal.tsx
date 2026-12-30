import { useState } from 'react';
import { Check, Coins, Sparkles, Store, Wrench, X } from 'lucide-react';
import { useGame } from '../state/GameContext';
import { SHOP_ITEMS } from '../data/shopItems';
import { INVENTION_BUILD_BONUS, INVENTION_PARTS } from '../data/inventionParts';
import { HINT_COOKIE_COST } from '../data/constants';
import { UpgradeId } from '../types/game';
import { CharacterPortrait } from './CharacterArt';
import { soundEngine } from '../audio/soundEngine';

export function SeipherShopModal() {
  const { state, dispatch } = useGame();
  const [tab, setTab] = useState<'upgrades' | 'invention'>('upgrades');
  const [seipherReply, setSeipherReply] = useState(
    'Welkom in mijn winkel! Kies een fijne upgrade of help mee met mijn geheime Stoom-Speurballon!'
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
        `Je mist nog ${cost - state.coins} gouden munten! Zoek extra munten in de kamers of los nog een puzzel op.`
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
      'WOOOAH!! Mijn Gouden Stoom-Speurballon is helemaal af! Nu vliegen we als echte luchtpiraten over Pluchestad!'
    );
  };

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true" data-testid="shop-modal">
      <div className="modal-panel layton-shop-panel">
        <div className="modal-header">
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <span className="brass-header-icon">
              <Store size={22} />
            </span>
            <div>
              <h2 className="modal-title">Seiphers Winkel</h2>
              <div style={{ fontSize: '0.9rem', fontWeight: 700, color: '#6b472d' }}>
                Upgrades, koekjes &amp; Seiphers Geheime Uitvinding
              </div>
            </div>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <div className="hud-pill" style={{ background: '#332216' }}>
              <Coins size={16} color="#f5ca52" />
              <span>{state.coins}</span>
            </div>
            <button type="button" className="hud-btn" onClick={handleClose} aria-label="Sluit winkel">
              <X size={18} />
            </button>
          </div>
        </div>

        <div className="shop-hero">
          <CharacterPortrait character="seipher" size={126} variant="bust" />
          <div>
            <div style={{ fontWeight: 800, color: '#f6d479', marginBottom: 4, fontSize: '0.95rem' }}>
              Seipher — Eigenaar &amp; Uitvinder
            </div>
            <p style={{ margin: 0, fontWeight: 700, lineHeight: 1.45, fontSize: '1.02rem' }}>
              “{seipherReply}”
            </p>
          </div>
        </div>

        <div className="tabs-row" style={{ flexWrap: 'wrap' }}>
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
          <div className="shop-grid">
            {SHOP_ITEMS.map((item) => {
              const level = item.isConsumable ? 0 : state.upgrades[item.id as UpgradeId] ?? 0;
              const maxLevel = item.costs.length;
              const maxed = !item.isConsumable && level >= maxLevel;
              const nextCost = item.isConsumable
                ? HINT_COOKIE_COST
                : maxed
                  ? 0
                  : item.costs[level];
              const cardClass =
                item.forWhom === 'cookie'
                  ? 'is-cookie'
                  : item.forWhom === 'gedroogde_cookie'
                    ? 'is-lion'
                    : '';

              return (
                <div key={item.id} className={`shop-card ${cardClass}`}>
                  <div>
                    <span
                      className={`shop-card-tag ${
                        item.forWhom === 'cookie'
                          ? 'tag-cookie'
                          : item.forWhom === 'gedroogde_cookie'
                            ? 'tag-lion'
                            : 'tag-both'
                      }`}
                    >
                      {item.forWhom === 'cookie'
                        ? 'Voor Cookie'
                        : item.forWhom === 'gedroogde_cookie'
                          ? 'Voor Gedroogde Cookie'
                          : 'Voor allebei'}
                    </span>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginTop: 4 }}>
                      <span className="shop-item-badge">{item.icon}</span>
                      <div>
                        <div style={{ fontWeight: 800, fontSize: '1.02rem', fontFamily: 'Fraunces, Georgia, serif' }}>
                          {item.name}
                        </div>
                        {!item.isConsumable && maxLevel > 1 && (
                          <div style={{ fontSize: '0.78rem', fontWeight: 800, color: '#7b552a' }}>
                            Niveau {level} / {maxLevel}
                          </div>
                        )}
                        {item.isConsumable && (
                          <div style={{ fontSize: '0.78rem', fontWeight: 800, color: '#7b552a' }}>
                            Op zak: {state.hintCookies} stuks
                          </div>
                        )}
                      </div>
                    </div>
                    <p style={{ margin: '8px 0 0', fontSize: '0.88rem', lineHeight: 1.4, color: '#4a3525' }}>
                      {item.description}
                    </p>
                    {item.requiredHint && !maxed && (
                      <div
                        style={{
                          marginTop: 6,
                          fontSize: '0.76rem',
                          fontWeight: 800,
                          color: '#9c3428',
                        }}
                      >
                        Belangrijk: {item.requiredHint}
                      </div>
                    )}
                  </div>

                  {maxed ? (
                    <div className="puzzle-feedback ok" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6 }}>
                      <Check size={16} /> Al in bezit!
                    </div>
                  ) : (
                    <button
                      type="button"
                      data-testid={`buy-${item.id}`}
                      className={state.coins >= nextCost ? 'btn-primary' : 'btn-secondary'}
                      style={{ width: '100%', padding: '9px 14px' }}
                      onClick={() => handleBuy(item.id, nextCost, item.seipherComment)}
                    >
                      <Coins size={16} />
                      {item.isConsumable
                        ? `Koop 1 voor ${nextCost}`
                        : level > 0
                          ? `Upgrade Lv ${level + 1} (${nextCost})`
                          : `Koop voor ${nextCost}`}
                    </button>
                  )}
                </div>
              );
            })}
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <div className="layton-blueprint" style={{ borderRadius: 18, padding: 16 }}>
              <h3 className="font-display" style={{ margin: '0 0 6px', fontSize: '1.35rem' }}>
                Seiphers Gouden Stoom-Speurballon
              </h3>
              <p style={{ margin: 0, fontWeight: 700, fontSize: '0.92rem', color: '#593d24' }}>
                In elke locatie van Pluchestad is 1 glinsterend steampunk-onderdeel verstopt.
                Druk op <strong>Scan!</strong> om ze sneller te vinden en verdien +{INVENTION_BUILD_BONUS} bonusmunten!
              </p>
            </div>

            <div className="shop-grid">
              {INVENTION_PARTS.map((part) => {
                const found = state.foundInventionParts.includes(part.id);
                return (
                  <div
                    key={part.id}
                    className="shop-card"
                    style={{
                      borderColor: found ? '#2f7d4d' : '#b8945c',
                      background: found ? '#effaeb' : '#fff9eb',
                    }}
                  >
                    <div>
                      <span className={`shop-card-tag ${found ? 'tag-both' : 'tag-cookie'}`}>
                        {found ? 'Gevonden!' : part.locationName}
                      </span>
                      <div style={{ fontWeight: 800, fontFamily: 'Fraunces, Georgia, serif', fontSize: '1.05rem', marginTop: 4 }}>
                        {found ? `✓ ${part.name}` : part.name}
                      </div>
                      <p style={{ margin: '6px 0 0', fontSize: '0.86rem', color: '#4a3525', lineHeight: 1.4 }}>
                        {found ? part.description : `Tip: ${part.hint}`}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            {state.inventionBuilt ? (
              <div className="puzzle-feedback ok" style={{ padding: 14, fontSize: '1.05rem' }}>
                <Sparkles size={18} style={{ display: 'inline', verticalAlign: -3, marginRight: 6 }} />
                De Gouden Stoom-Speurballon vliegt hoog boven Pluchestad!
              </div>
            ) : (
              <button
                type="button"
                data-testid="build-invention-btn"
                className={allPartsFound ? 'btn-primary' : 'btn-secondary'}
                disabled={!allPartsFound}
                onClick={handleBuildBalloon}
              >
                <Wrench size={18} />
                {allPartsFound
                  ? `Bouw de Stoom-Speurballon! (+${INVENTION_BUILD_BONUS} munten)`
                  : `Nog ${INVENTION_PARTS.length - state.foundInventionParts.length} onderdelen nodig`}
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
