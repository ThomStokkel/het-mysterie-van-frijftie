import Phaser from 'phaser';
import { SCENES } from '../data/scenes';
import { INVENTION_PARTS } from '../data/inventionParts';
import { assetUrl } from '../utils/assetUrl';
import { FormType, SceneHotspot, SceneId } from '../types/game';
import { EVENTS, gameEventBus, PhaserSyncPayload, TransformEvent } from './eventBus';

const WORLD_W = 1280;
const WORLD_H = 720;

interface InteractiveMarker {
  x: number;
  y: number;
  label: string;
  kind: 'hotspot' | 'coin' | 'part';
  color: number;
  zone: Phaser.GameObjects.Zone;
  diamond: Phaser.GameObjects.Graphics;
  tag: Phaser.GameObjects.Container;
}

export class PluchestadScene extends Phaser.Scene {
  private bg!: Phaser.GameObjects.Image;
  private currentState: PhaserSyncPayload | null = null;
  private activeSceneId: SceneId = 'plein';
  private interactives: InteractiveMarker[] = [];
  private sceneCharacters: Array<{ img: Phaser.GameObjects.Image; baseY: number; phase: number }> = [];
  private ambientEmitters: Phaser.GameObjects.Particles.ParticleEmitter[] = [];
  private lanternGlow: Phaser.GameObjects.Image | null = null;
  private scentDots: Phaser.GameObjects.Graphics | null = null;
  private radarRing: Phaser.GameObjects.Graphics | null = null;
  private hoverOverlayContainer!: Phaser.GameObjects.Container;
  private hoverReticle!: Phaser.GameObjects.Graphics;
  private hoverLabelBg!: Phaser.GameObjects.Graphics;
  private hoverLabelText!: Phaser.GameObjects.Text;
  private hoveredMarker: InteractiveMarker | null = null;
  private scanTimer = 0;
  private pendingTransition: Phaser.Time.TimerEvent | null = null;
  private unsubs: Array<() => void> = [];
  private flashRect!: Phaser.GameObjects.Rectangle;

  constructor() {
    super('PluchestadScene');
  }

  preload() {
    (['plein', 'bakkerij', 'park', 'museum', 'klokkentoren'] as SceneId[]).forEach((id) => {
      this.load.image(`bg_${id}`, assetUrl(`assets/scenes/${id}.jpg`));
    });
    // In-scene transparent anime sprites for visible characters
    this.load.image('char_seipher', assetUrl('assets/anime/seipher.png'));
    this.load.image('char_panda', assetUrl('assets/anime/npc_panda.png'));
    this.load.image('char_konijn', assetUrl('assets/anime/npc_konijn.png'));
    this.load.image('char_frijftie', assetUrl('assets/anime/frijftie.png'));
  }

  create() {
    this.createParticleTextures();

    // Read the latest React state synchronously so remounting after a puzzle NEVER flashes plein
    const initial = gameEventBus.getLatestState();
    this.activeSceneId = initial?.sceneId ?? 'plein';
    this.currentState = initial;

    // Background image sits centered and rock-steady (no mouse parallax)
    this.bg = this.add.image(WORLD_W / 2, WORLD_H / 2, `bg_${this.activeSceneId}`).setDepth(0);
    this.fitBackground();

    // Subtle lantern glow overlay (especially bright on Museum tower door with Manen-Lantaarn!)
    this.lanternGlow = this.add
      .image(WORLD_W * 0.85, WORLD_H * 0.57, 'glow_orb')
      .setDepth(2)
      .setBlendMode(Phaser.BlendModes.ADD)
      .setAlpha(0)
      .setScale(5.2);

    // Scent trail graphics (visible when Cookie is active!)
    this.scentDots = this.add.graphics().setDepth(3);

    // Golden radar scan ring
    this.radarRing = this.add.graphics().setDepth(18);

    // White/gold screen flash overlay for anime transformation
    this.flashRect = this.add
      .rectangle(WORLD_W / 2, WORLD_H / 2, WORLD_W, WORLD_H, 0xfff3c4, 0)
      .setDepth(30);

    // Stationary hover reticle + tooltip (hardware CSS magnifying glass cursor handles pointer motion with zero lag)
    this.createHoverOverlay();

    // EventBus subscriptions
    this.unsubs.push(
      gameEventBus.on<PhaserSyncPayload>(EVENTS.SYNC_STATE, (payload) => {
        this.applyState(payload);
      }),
      gameEventBus.on(EVENTS.TRIGGER_SCAN, () => {
        this.triggerRadarScan();
      }),
      gameEventBus.on<TransformEvent>(EVENTS.PLAY_TRANSFORM, ({ toForm }) => {
        this.playTransformEffect(toForm);
      }),
      gameEventBus.on(EVENTS.CAMERA_SHAKE, () => {
        this.cameras.main.shake(220, 0.008);
      })
    );

    const cleanup = () => {
      if (this.pendingTransition) {
        this.pendingTransition.remove(false);
        this.pendingTransition = null;
      }
      this.unsubs.forEach((u) => u());
      this.unsubs = [];
    };
    this.events.once('shutdown', cleanup);
    this.events.once('destroy', cleanup);

    if (initial) {
      this.rebuildScene(initial, true);
    }

    // Notify React that Phaser scene is ready to receive live updates
    gameEventBus.emit(EVENTS.SCENE_READY, undefined);
  }

  private createParticleTextures() {
    if (!this.textures.exists('steam_puff')) {
      const g = this.make.graphics({ x: 0, y: 0 });
      g.fillStyle(0xf5ede0, 0.55);
      g.fillCircle(24, 24, 20);
      g.fillStyle(0xffffff, 0.7);
      g.fillCircle(20, 20, 12);
      g.generateTexture('steam_puff', 48, 48);
      g.destroy();
    }
    if (!this.textures.exists('glow_orb')) {
      const g = this.make.graphics({ x: 0, y: 0 });
      g.fillStyle(0xffdc6b, 0.16);
      g.fillCircle(32, 32, 30);
      g.fillStyle(0xffe994, 0.35);
      g.fillCircle(32, 32, 18);
      g.fillStyle(0xfff8d6, 0.85);
      g.fillCircle(32, 32, 7);
      g.generateTexture('glow_orb', 64, 64);
      g.destroy();
    }
    if (!this.textures.exists('spark_star')) {
      const g = this.make.graphics({ x: 0, y: 0 });
      g.fillStyle(0xffe87d, 1);
      g.fillTriangle(12, 0, 15, 9, 9, 9);
      g.fillTriangle(12, 24, 15, 15, 9, 15);
      g.fillTriangle(0, 12, 9, 9, 9, 15);
      g.fillTriangle(24, 12, 15, 9, 15, 15);
      g.fillCircle(12, 12, 4);
      g.generateTexture('spark_star', 24, 24);
      g.destroy();
    }
    if (!this.textures.exists('autumn_leaf')) {
      const g = this.make.graphics({ x: 0, y: 0 });
      g.fillStyle(0xdf8f34, 0.92);
      g.fillEllipse(8, 5, 14, 8);
      g.lineStyle(1.5, 0x5c3312, 0.9);
      g.lineBetween(2, 5, 14, 5);
      g.generateTexture('autumn_leaf', 16, 10);
      g.destroy();
    }
  }

  private fitBackground() {
    const tex = this.textures.get(`bg_${this.activeSceneId}`).getSourceImage() as HTMLImageElement;
    if (!tex || !tex.width) return;
    const scale = Math.max(WORLD_W / tex.width, WORLD_H / tex.height);
    this.bg.setScale(scale);
    this.bg.setPosition(WORLD_W / 2, WORLD_H / 2);
  }

  private createHoverOverlay() {
    this.hoverReticle = this.add.graphics();
    this.drawHoverReticle(0xffb336);

    this.hoverLabelBg = this.add.graphics();
    this.hoverLabelText = this.add
      .text(0, -56, '', {
        fontFamily: 'Fraunces, Georgia, serif',
        fontSize: '15px',
        fontStyle: 'bold',
        color: '#fff4d4',
        align: 'center',
      })
      .setOrigin(0.5);

    this.hoverOverlayContainer = this.add
      .container(WORLD_W / 2, WORLD_H / 2, [
        this.hoverReticle,
        this.hoverLabelBg,
        this.hoverLabelText,
      ])
      .setDepth(40)
      .setVisible(false);
  }

  private drawHoverReticle(color: number) {
    this.hoverReticle.clear();
    // Soft outer halo
    this.hoverReticle.lineStyle(9, color, 0.28);
    this.hoverReticle.strokeCircle(0, 0, 34);
    // Crisp dark ink frame + bright brass ring
    this.hoverReticle.lineStyle(5, 0x261913, 0.9);
    this.hoverReticle.strokeCircle(0, 0, 29);
    this.hoverReticle.lineStyle(2.8, 0xffe57f, 1);
    this.hoverReticle.strokeCircle(0, 0, 29);
    // Four compass tick notches
    const tIn = 23;
    const tOut = 37;
    this.hoverReticle.lineStyle(2.6, 0xffe57f, 0.95);
    this.hoverReticle.lineBetween(0, -tOut, 0, -tIn);
    this.hoverReticle.lineBetween(0, tIn, 0, tOut);
    this.hoverReticle.lineBetween(-tOut, 0, -tIn, 0);
    this.hoverReticle.lineBetween(tIn, 0, tOut, 0);
  }

  private showHoverOverlay(marker: InteractiveMarker) {
    this.drawHoverReticle(marker.color);
    this.hoverLabelText.setText(marker.label);

    const w = this.hoverLabelText.width + 22;
    const h = 30;
    const halfW = w / 2;

    // Flip tooltip below marker if near top edge so it never clips
    const labelY = marker.y < 82 ? 56 : -56;
    // Clamp tooltip horizontally inside the playfield
    const minX = 18 + halfW;
    const maxX = WORLD_W - 18 - halfW;
    const desiredGlobalX = Phaser.Math.Clamp(marker.x, minX, maxX);
    const labelX = desiredGlobalX - marker.x;

    this.hoverLabelText.setPosition(labelX, labelY);
    this.hoverLabelBg.clear();
    this.hoverLabelBg.fillStyle(0x261913, 0.94);
    this.hoverLabelBg.lineStyle(2, 0xf2c652, 1);
    this.hoverLabelBg.fillRoundedRect(labelX - halfW, labelY - h / 2, w, h, 12);
    this.hoverLabelBg.strokeRoundedRect(labelX - halfW, labelY - h / 2, w, h, 12);

    this.hoverOverlayContainer.setPosition(marker.x, marker.y);
    this.hoverOverlayContainer.setVisible(true);
  }

  private hideHoverOverlay() {
    this.hoverOverlayContainer.setVisible(false);
    this.hoverLabelText.setText('');
    this.hoverLabelBg.clear();
  }

  private applyState(payload: PhaserSyncPayload) {
    this.currentState = payload;
    if (!this.bg) return;

    const sceneChanged = payload.sceneId !== this.activeSceneId;

    if (sceneChanged) {
      if (this.pendingTransition) {
        this.pendingTransition.remove(false);
        this.pendingTransition = null;
      }
      this.cameras.main.fadeOut(160, 38, 25, 19);
      this.pendingTransition = this.time.delayedCall(170, () => {
        this.pendingTransition = null;
        if (this.currentState) {
          this.rebuildScene(this.currentState, true);
        }
        this.cameras.main.fadeIn(220, 38, 25, 19);
      });
    } else if (!this.pendingTransition) {
      this.rebuildScene(payload, false);
    }

    if (payload.scanActive) {
      this.scanTimer = Math.max(this.scanTimer, 5.2);
    }
  }

  private rebuildScene(payload: PhaserSyncPayload, resetAmbient: boolean) {
    this.activeSceneId = payload.sceneId;
    this.bg.setTexture(`bg_${payload.sceneId}`);
    this.fitBackground();

    // Clear old in-scene character sprites
    this.sceneCharacters.forEach((c) => c.img.destroy());
    this.sceneCharacters = [];
    this.spawnSceneCharacters(payload);

    // Clear old interactive markers
    this.interactives.forEach((m) => {
      m.zone.destroy();
      m.diamond.destroy();
      m.tag.destroy();
    });
    this.interactives = [];
    this.hoveredMarker = null;
    this.hideHoverOverlay();
    gameEventBus.emit(EVENTS.HOVER_CHANGED, null);

    if (resetAmbient || this.ambientEmitters.length === 0) {
      this.ambientEmitters.forEach((e) => e.destroy());
      this.ambientEmitters = [];
      this.spawnAmbientParticles(payload.sceneId);
    }

    // Museum lantern beam when Manen-Lantaarn upgrade is owned
    if (this.lanternGlow) {
      const showBeam =
        payload.sceneId === 'museum' && (payload.upgrades.manen_lantaarn ?? 0) >= 1;
      this.lanternGlow.setAlpha(showBeam ? 0.55 : payload.sceneId === 'klokkentoren' ? 0.25 : 0);
      this.lanternGlow.setPosition(
        payload.sceneId === 'museum' ? WORLD_W * 0.85 : WORLD_W * 0.83,
        payload.sceneId === 'museum' ? WORLD_H * 0.57 : WORLD_H * 0.72
      );
    }

    const sceneDef = SCENES[payload.sceneId];
    const hasSuperNose = (payload.upgrades.super_speurneus ?? 0) >= 1;

    // 1. Hotspots
    sceneDef.hotspots.forEach((hs) => {
      if (
        hs.condition?.hideWhenPuzzleSolved &&
        payload.solvedPuzzles.includes(hs.condition.hideWhenPuzzleSolved)
      ) {
        return;
      }
      const isSolved = hs.puzzleId ? payload.solvedPuzzles.includes(hs.puzzleId) : false;
      const prefix =
        hs.kind === 'shop'
          ? 'Open: '
          : hs.kind === 'dialogue'
            ? 'Praat: '
            : hs.kind === 'door'
              ? 'Naar: '
              : isSolved
                ? 'Opnieuw: '
                : 'Onderzoek: ';
      const color = isSolved
        ? 0x45a35f
        : hs.kind === 'shop'
          ? 0xf2c044
          : hs.kind === 'door'
            ? 0x5fb8b0
            : 0xffb336;

      this.addInteractiveMarker(
        hs.x,
        hs.y,
        `${prefix}${hs.label}`,
        'hotspot',
        color,
        92,
        () => gameEventBus.emit<SceneHotspot>(EVENTS.HOTSPOT_CLICKED, hs)
      );
    });

    // 2. Hidden Coins
    sceneDef.hiddenCoins.forEach((coin) => {
      if (payload.foundHiddenCoins.includes(coin.id)) return;
      this.addInteractiveMarker(
        coin.x,
        coin.y,
        hasSuperNose ? `Muntje! (${coin.label})` : 'Glinstert daar iets?',
        'coin',
        0xffe468,
        52,
        () =>
          gameEventBus.emit(EVENTS.COIN_CLICKED, {
            coinId: coin.id,
            x: coin.x,
            y: coin.y,
          })
      );
    });

    // 3. Secret Steampunk Invention Part (1 per location!)
    const part = INVENTION_PARTS.find((p) => p.sceneId === payload.sceneId);
    if (part && !payload.foundInventionParts.includes(part.id)) {
      this.addInteractiveMarker(
        part.x,
        part.y,
        `Onderdeel: ${part.name}!`,
        'part',
        0x6be8e0,
        64,
        () =>
          gameEventBus.emit(EVENTS.PART_CLICKED, {
            partId: part.id,
            x: part.x,
            y: part.y,
          })
      );
    }

    this.drawScentTrail(payload);
  }

  private addInteractiveMarker(
    xPct: number,
    yPct: number,
    label: string,
    kind: 'hotspot' | 'coin' | 'part',
    color: number,
    radius: number,
    onClick: () => void
  ) {
    const x = (xPct / 100) * WORLD_W;
    const y = (yPct / 100) * WORLD_H;

    const zone = this.add
      .zone(x, y, radius, radius)
      .setInteractive({ useHandCursor: false })
      .setDepth(12);

    // Subtle Layton diamond anchor (only clearly visible during Scan, hover, or gentle glint!)
    const diamond = this.add.graphics().setDepth(10);
    diamond.lineStyle(2.5, 0x261913, 0.9);
    diamond.fillStyle(color, 0.92);
    diamond.beginPath();
    diamond.moveTo(x, y - 11);
    diamond.lineTo(x + 11, y);
    diamond.lineTo(x, y + 11);
    diamond.lineTo(x - 11, y);
    diamond.closePath();
    diamond.fillPath();
    diamond.strokePath();
    diamond.setAlpha(kind === 'part' ? 0.55 : kind === 'hotspot' ? 0.34 : 0.14);

    // Compact label shown when Scan is active
    const txt = this.add
      .text(0, 0, label, {
        fontFamily: 'Fraunces, Georgia, serif',
        fontSize: '12px',
        fontStyle: 'bold',
        color: '#fff4d4',
      })
      .setOrigin(0.5);
    const padX = 8;
    const bg = this.add.graphics();
    bg.fillStyle(0x261913, 0.92);
    bg.lineStyle(2, color, 1);
    bg.fillRoundedRect(-txt.width / 2 - padX, -11, txt.width + padX * 2, 22, 10);
    bg.strokeRoundedRect(-txt.width / 2 - padX, -11, txt.width + padX * 2, 22, 10);
    const tag = this.add.container(x, y - 26, [bg, txt]).setDepth(14).setAlpha(0);

    const marker: InteractiveMarker = { x, y, label, kind, color, zone, diamond, tag };
    this.interactives.push(marker);

    zone.on('pointerover', () => {
      this.hoveredMarker = marker;
      this.showHoverOverlay(marker);
      gameEventBus.emit(EVENTS.HOVER_CHANGED, label);
    });
    zone.on('pointerout', () => {
      if (this.hoveredMarker === marker) {
        this.hoveredMarker = null;
        this.hideHoverOverlay();
        gameEventBus.emit(EVENTS.HOVER_CHANGED, null);
      }
    });
    zone.on('pointerdown', () => {
      this.spawnSparkBurst(x, y, color, 14);
      onClick();
    });
  }

  private spawnSceneCharacters(payload: PhaserSyncPayload) {
    const addChar = (key: string, xPct: number, yPct: number, targetHeight: number, phase = 0) => {
      if (!this.textures.exists(key)) return;
      const x = (xPct / 100) * WORLD_W;
      const y = (yPct / 100) * WORLD_H;
      const img = this.add.image(x, y, key).setDepth(7);
      const src = this.textures.get(key).getSourceImage() as HTMLImageElement;
      if (src && src.height > 0) {
        const s = targetHeight / src.height;
        img.setScale(s);
      }
      this.sceneCharacters.push({ img, baseY: y, phase });
    };

    if (payload.sceneId === 'plein') {
      // Seipher standing right behind his wooden shop stall counter
      addChar('char_seipher', 25.5, 63.5, 106, 0);
      // Opa Pandabeer waiting beside the wrought-iron park bench
      addChar('char_panda', 70, 77, 134, 1.4);
    } else if (payload.sceneId === 'bakkerij') {
      // Bakker Konijn behind the oak bakery counter
      addChar('char_konijn', 49, 47, 142, 0.7);
    } else if (payload.sceneId === 'klokkentoren') {
      // Frijftie curled up on the cozy velvet sofa inside the warm alcove
      addChar('char_frijftie', 83.5, 73, 96, 2.1);
    }
  }

  private spawnAmbientParticles(sceneId: SceneId) {
    if (sceneId === 'plein') {
      // Drifting steam clouds from Seiphers Winkel chimney & subtle golden twilight motes at fountain
      this.ambientEmitters.push(
        this.add
          .particles(280, 205, 'steam_puff', {
            x: { min: -18, max: 18 },
            y: { min: -8, max: 8 },
            speedY: { min: -36, max: -16 },
            speedX: { min: 10, max: 26 },
            scale: { start: 0.45, end: 1.55 },
            alpha: { start: 0.35, end: 0 },
            lifespan: 3800,
            frequency: 650,
          })
          .setDepth(4),
        this.add
          .particles(WORLD_W * 0.51, WORLD_H * 0.56, 'spark_star', {
            x: { min: -65, max: 65 },
            y: { min: -40, max: 20 },
            speedY: { min: -22, max: 6 },
            scale: { start: 0.35, end: 0 },
            alpha: { start: 0.8, end: 0 },
            lifespan: 1900,
            frequency: 280,
          })
          .setDepth(5)
      );
    } else if (sceneId === 'bakkerij') {
      this.ambientEmitters.push(
        this.add
          .particles(WORLD_W * 0.92, WORLD_H * 0.57, 'spark_star', {
            x: { min: -28, max: 28 },
            speedY: { min: -55, max: -22 },
            scale: { start: 0.42, end: 0 },
            tint: [0xffcc55, 0xff8c32],
            alpha: { start: 0.85, end: 0 },
            lifespan: 1800,
            frequency: 260,
          })
          .setDepth(4),
        this.add
          .particles(WORLD_W * 0.47, WORLD_H * 0.17, 'steam_puff', {
            speedX: { min: -18, max: 18 },
            speedY: { min: 14, max: 34 },
            scale: { start: 0.3, end: 1.1 },
            alpha: { start: 0.25, end: 0 },
            lifespan: 2600,
            frequency: 600,
          })
          .setDepth(4)
      );
    } else if (sceneId === 'park') {
      this.ambientEmitters.push(
        this.add
          .particles(0, -10, 'autumn_leaf', {
            x: { min: 0, max: WORLD_W },
            speedY: { min: 28, max: 58 },
            speedX: { min: -18, max: 28 },
            rotate: { min: -40, max: 40 },
            scale: { min: 0.65, max: 1.15 },
            alpha: { start: 0.85, end: 0.2 },
            lifespan: 9500,
            frequency: 520,
          })
          .setDepth(5)
      );
    } else if (sceneId === 'museum') {
      this.ambientEmitters.push(
        this.add
          .particles(WORLD_W * 0.48, WORLD_H * 0.2, 'glow_orb', {
            x: { min: -340, max: 340 },
            y: { min: -60, max: 180 },
            speedY: { min: 8, max: 22 },
            speedX: { min: -8, max: 8 },
            scale: { start: 0.12, end: 0.22 },
            alpha: { start: 0.42, end: 0 },
            lifespan: 4200,
            frequency: 360,
          })
          .setDepth(5)
          .setBlendMode(Phaser.BlendModes.ADD)
      );
    } else if (sceneId === 'klokkentoren') {
      this.ambientEmitters.push(
        this.add
          .particles(WORLD_W * 0.5, WORLD_H * 0.82, 'steam_puff', {
            x: { min: -460, max: 460 },
            speedY: { min: -28, max: -10 },
            scale: { start: 0.65, end: 1.75 },
            alpha: { start: 0.22, end: 0 },
            lifespan: 4200,
            frequency: 550,
          })
          .setDepth(4),
        this.add
          .particles(WORLD_W * 0.83, WORLD_H * 0.68, 'spark_star', {
            x: { min: -55, max: 55 },
            y: { min: -35, max: 25 },
            speedY: { min: -28, max: -8 },
            scale: { start: 0.42, end: 0 },
            alpha: { start: 0.85, end: 0 },
            lifespan: 1800,
            frequency: 240,
          })
          .setDepth(5)
      );
    }
  }

  private drawScentTrail(payload: PhaserSyncPayload) {
    if (!this.scentDots) return;
    this.scentDots.clear();
    if (payload.form !== 'cookie') return;
    const hasSuperNose = (payload.upgrades.super_speurneus ?? 0) >= 1;
    const alpha = hasSuperNose ? 0.85 : 0.48;
    const pts =
      payload.sceneId === 'plein'
        ? [[40, 74], [46, 70], [51, 66], [62, 70], [72, 72], [79, 69]]
        : payload.sceneId === 'park'
          ? [[20, 74], [34, 52], [51, 47], [65, 50], [79, 46], [77, 36]]
          : [];
    pts.forEach(([xp, yp]) => {
      this.scentDots!.fillStyle(0xffe56b, alpha);
      this.scentDots!.fillCircle((xp / 100) * WORLD_W, (yp / 100) * WORLD_H, hasSuperNose ? 9 : 6);
    });
  }

  private triggerRadarScan() {
    this.scanTimer = 5.2;
    const ring = this.radarRing;
    if (!ring) return;
    let r = 20;
    const expand = this.time.addEvent({
      delay: 16,
      repeat: 34,
      callback: () => {
        ring.clear();
        r += 24;
        const alpha = Math.max(0, 1 - r / 840);
        ring.lineStyle(6, 0xffe066, alpha * 0.85);
        ring.strokeCircle(WORLD_W / 2, WORLD_H / 2, r);
        ring.lineStyle(2, 0xffffff, alpha * 0.5);
        ring.strokeCircle(WORLD_W / 2, WORLD_H / 2, r - 12);
        if (alpha <= 0.02) ring.clear();
      },
    });
    void expand;
  }

  private spawnSparkBurst(x: number, y: number, tint: number, count: number) {
    const emitter = this.add
      .particles(x, y, 'spark_star', {
        speed: { min: 65, max: 190 },
        angle: { min: 0, max: 360 },
        scale: { start: 0.9, end: 0 },
        tint,
        lifespan: 580,
        emitting: false,
      })
      .setDepth(28);
    emitter.explode(count);
    this.time.delayedCall(700, () => emitter.destroy());
  }

  private playTransformEffect(toForm: FormType) {
    const isLion = toForm === 'gedroogde_cookie';
    const burstColor = isLion ? 0xff7b29 : 0xffe066;

    // Brief golden/copper flash
    this.flashRect.setFillStyle(isLion ? 0xffbe7a : 0xfff5c4);
    this.flashRect.setAlpha(0.55);
    this.tweens.add({
      targets: this.flashRect,
      alpha: 0,
      duration: 420,
      ease: 'Cubic.easeOut',
    });

    // Dramatic steam + spark explosion!
    const steam = this.add
      .particles(WORLD_W / 2, WORLD_H / 2, 'steam_puff', {
        speed: { min: 110, max: 360 },
        angle: { min: 0, max: 360 },
        scale: { start: 0.9, end: 2.2 },
        alpha: { start: 0.78, end: 0 },
        lifespan: 680,
        emitting: false,
      })
      .setDepth(29);
    steam.explode(22);
    this.time.delayedCall(800, () => steam.destroy());

    this.spawnSparkBurst(WORLD_W / 2, WORLD_H / 2, burstColor, 28);
    this.cameras.main.shake(180, 0.007);
  }

  update(_time: number, delta: number) {
    const dt = delta / 1000;

    // Subtle shimmer & scan timer on markers
    const pulse = 0.5 + 0.5 * Math.sin(_time * 0.005);

    // Gentle idle breathing bob for visible NPC / Frijftie sprites
    this.sceneCharacters.forEach((c) => {
      c.img.setY(c.baseY + Math.sin(_time * 0.0024 + c.phase) * 2.8);
    });

    // Gentle pulse on stationary hover reticle when hovering a hotspot/coin/part
    if (this.hoverOverlayContainer.visible) {
      const s = 1 + pulse * 0.08;
      this.hoverReticle.setScale(s);
      this.hoverReticle.setAlpha(0.84 + pulse * 0.16);
    }
    if (this.scanTimer > 0) {
      this.scanTimer = Math.max(0, this.scanTimer - dt);
    }
    const hasSuperNose = (this.currentState?.upgrades.super_speurneus ?? 0) >= 1;

    this.interactives.forEach((m) => {
      const isScanning = this.scanTimer > 0;
      const isHover = this.hoveredMarker === m;
      const baseAlpha =
        m.kind === 'part'
          ? 0.45 + pulse * 0.4
          : m.kind === 'coin' && hasSuperNose
            ? 0.35 + pulse * 0.5
            : m.kind === 'hotspot'
              ? 0.25 + pulse * 0.22
              : 0.08 + pulse * 0.08;
      m.diamond.setAlpha(isScanning || isHover ? 0.96 : baseAlpha);
      m.tag.setAlpha(isScanning ? Math.min(1, this.scanTimer * 1.4) : 0);
    });
  }
}
