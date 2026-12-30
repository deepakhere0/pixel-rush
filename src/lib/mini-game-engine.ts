import type { PlayableKey } from "@/data/games";

interface Theme {
  title: string;
  how: string;
  hero: string;
  sky: string;
  far: string;
  ground: string;
  top: string;
  obstacle: string;
}

export const MINI_GAMES: Record<PlayableKey, Theme> = {
  dash: {
    title: "Monsoon Dash",
    how: "Tap or press Space to jump over the crates.",
    hero: "/assets/robots/pixi.webp",
    sky: "#2a3fd0",
    far: "#3b55ea",
    ground: "#17c995",
    top: "#4df0c2",
    obstacle: "#ff35c4",
  },
  flip: {
    title: "Gravity Gully",
    how: "Tap or press Space to flip gravity.",
    hero: "/assets/robots/glitch.webp",
    sky: "#2a0b66",
    far: "#3d158a",
    ground: "#8148ff",
    top: "#b795ff",
    obstacle: "#ff35c4",
  },
  catch: {
    title: "Mango Rain",
    how: "Drag, or use the arrow keys, to catch the mangoes.",
    hero: "/assets/robots/spark.webp",
    sky: "#e8562a",
    far: "#f26d35",
    ground: "#8f2f0f",
    top: "#ffb066",
    obstacle: "#4a1fc0",
  },
};

export type GameMode = "idle" | "play" | "over";

interface Thing {
  x: number;
  y: number;
  /** Side for crates: 1 on the floor, -1 on the ceiling. */
  side: number;
  /** Mangoes are good, monsters are not. */
  good: boolean;
  hit: boolean;
}
interface Bit {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  color: string;
}

const thing = (x: number, y: number, extra: Partial<Thing> = {}): Thing => ({
  x,
  y,
  side: 1,
  good: true,
  hit: false,
  ...extra,
});

const FLOOR = 260;

/** The three demo games on one 640 by 360 stage. Draws a still scene until someone presses play. */
export class MiniGameEngine {
  mode: GameMode = "idle";
  private world;
  private hero = new Image();
  private frame = 0;
  private last = 0;
  private endedAt = 0;
  private redraw: ReturnType<typeof setTimeout> | undefined;
  private theme: Theme;

  constructor(
    private canvas: HTMLCanvasElement,
    private game: PlayableKey,
    private onChange: (mode: GameMode, score: number) => void,
  ) {
    this.theme = MINI_GAMES[game];
    this.world = this.freshWorld(true);
    this.hero.onload = () => this.draw();
    this.hero.src = this.theme.hero;
    this.draw();
  }

  destroy() {
    cancelAnimationFrame(this.frame);
    clearTimeout(this.redraw);
    this.hero.onload = null;
    if (this.mode === "play") {
      this.mode = "idle";
      this.onChange("idle", 0);
    }
  }

  /** The one-button action: start, jump or flip. */
  act() {
    if (this.mode !== "play") {
      // A short pause after a crash, so a late jump does not restart the game.
      if (Date.now() - this.endedAt > 500) this.start();
      return;
    }
    if (this.game === "dash" && this.world.y >= FLOOR - 1) this.world.vy = -620;
    if (this.game === "flip") this.world.gravity *= -1;
  }

  /** Returns true when the pointer steers the catcher instead of acting as a button. */
  steer(clientX: number) {
    if (this.game !== "catch" || this.mode !== "play") return false;
    const box = this.canvas.getBoundingClientRect();
    this.world.x = ((clientX - box.left) / box.width) * 640;
    return true;
  }

  nudge(direction: -1 | 1) {
    if (this.game !== "catch") return false;
    this.world.x += direction * 34;
    return true;
  }

  private freshWorld(still: boolean) {
    const isCatch = this.game === "catch";
    const things = !still
      ? []
      : isCatch
        ? [thing(210, 90), thing(420, 150), thing(520, 60, { good: false })]
        : [thing(430, 0), thing(600, 0, { side: -1 })];
    const coins = still && !isCatch ? [thing(300, 170), thing(340, 150), thing(380, 170)] : [];
    const bits: Bit[] = [];
    return {
      time: 0,
      x: isCatch ? 320 : 150,
      y: FLOOR,
      vy: 0,
      gravity: 1,
      next: 0,
      score: 0,
      things,
      coins,
      bits,
    };
  }

  private start() {
    this.world = this.freshWorld(false);
    this.mode = "play";
    this.onChange("play", 0);
    this.last = performance.now();
    cancelAnimationFrame(this.frame);
    this.frame = requestAnimationFrame(this.loop);
  }

  private loop = (now: number) => {
    if (this.mode !== "play") return;
    const dt = Math.max(0, Math.min(0.034, (now - this.last) / 1000));
    this.last = now;
    this.step(dt);
    this.draw();
    if (this.mode === "play") this.frame = requestAnimationFrame(this.loop);
  };

  private end() {
    this.endedAt = Date.now();
    this.mode = "over";
    this.onChange("over", this.world.score);
    this.redraw = setTimeout(() => this.draw(), 30);
  }

  private burst(x: number, y: number, color: string) {
    for (let i = 0; i < 9; i++) {
      this.world.bits.push({
        x,
        y,
        vx: (Math.random() - 0.5) * 260,
        vy: -Math.random() * 240,
        life: 0.6,
        color,
      });
    }
  }

  private score() {
    this.world.score += 10;
    this.onChange("play", this.world.score);
  }

  private step(dt: number) {
    const w = this.world;
    w.time += dt;
    w.next -= dt;
    for (const bit of w.bits) {
      bit.x += bit.vx * dt;
      bit.y += bit.vy * dt;
      bit.vy += 500 * dt;
      bit.life -= dt;
    }
    w.bits = w.bits.filter((bit) => bit.life > 0);
    if (this.game === "catch") this.stepCatch(dt);
    else this.stepRunner(dt);
  }

  private stepCatch(dt: number) {
    const w = this.world;
    w.x = Math.max(40, Math.min(600, w.x));
    if (w.next <= 0) {
      w.next = Math.max(0.38, 0.85 - w.time * 0.012);
      w.things.push(thing(50 + Math.random() * 540, -20, { good: Math.random() > 0.26 }));
    }
    for (const item of w.things) {
      item.y += (150 + w.time * 5) * dt;
      if (item.hit || item.y <= 235 || item.y >= 300 || Math.abs(item.x - w.x) >= 48) continue;
      item.hit = true;
      if (!item.good) return this.end();
      this.burst(item.x, 240, "#ffc53a");
      this.score();
    }
    w.things = w.things.filter((item) => !item.hit && item.y < 330);
  }

  private stepRunner(dt: number) {
    const w = this.world;
    const speed = 250 + w.time * 7;
    const flip = this.game === "flip";
    if (flip) {
      const goal = w.gravity > 0 ? FLOOR : 118;
      w.y += (goal - w.y) * Math.min(1, dt * 13);
    } else {
      w.vy += 1650 * dt;
      w.y = Math.min(FLOOR, w.y + w.vy * dt);
      if (w.y >= FLOOR) w.vy = 0;
    }
    if (w.next <= 0) {
      w.next = 0.95 + Math.random() * 0.75;
      const side = flip && Math.random() > 0.5 ? -1 : 1;
      w.things.push(thing(690, 0, { side }));
      const coinY = flip ? (side > 0 ? 100 : 245) : 165;
      for (let i = 0; i < 3; i++) w.coins.push(thing(672 + i * 30, coinY - (i === 1 && !flip ? 18 : 0)));
    }
    for (const crate of w.things) {
      crate.x -= speed * dt;
      const crateY = flip && crate.side < 0 ? 78 : FLOOR;
      if (Math.abs(crate.x - w.x) < 31 && Math.abs(crateY - w.y) < 38) {
        this.burst(w.x, w.y - 30, "#ff35c4");
        return this.end();
      }
    }
    for (const coin of w.coins) {
      coin.x -= speed * dt;
      if (!coin.hit && Math.abs(coin.x - w.x) < 32 && Math.abs(coin.y - (w.y - 34)) < 46) {
        coin.hit = true;
        this.burst(coin.x, coin.y, "#ffc53a");
        this.score();
      }
    }
    w.things = w.things.filter((crate) => crate.x > -40);
    w.coins = w.coins.filter((coin) => !coin.hit && coin.x > -20);
  }

  private draw() {
    const ctx = this.canvas.getContext("2d");
    if (!ctx) return;
    const { world: w, theme, game } = this;
    ctx.setTransform(2, 0, 0, 2, 0, 0);
    const rect = (x: number, y: number, width: number, height: number, color: string) => {
      ctx.fillStyle = color;
      ctx.fillRect(Math.round(x), Math.round(y), width, height);
    };

    // Sky and skyline
    rect(0, 0, 640, 360, theme.sky);
    const drift = (w.time * 40) % 80;
    for (let i = -1; i < 9; i++) {
      const height = [60, 100, 40, 80, 120, 50, 90, 70][(i + 8 + Math.floor((w.time * 40) / 80)) % 8];
      rect(i * 80 - drift, 262 - height, 64, height, theme.far);
      rect(i * 80 - drift + 16, 262 - height - 16, 32, 16, theme.far);
    }
    if (game === "dash") {
      for (let i = 0; i < 26; i++) {
        const x = (i * 97 - w.time * 120) % 680;
        rect(x < 0 ? x + 680 : x, (i * 53 + w.time * 420) % 262, 3, 12, "rgba(200,230,255,.45)");
      }
    }

    // Ground, and a ceiling for the gravity game
    rect(0, 262, 640, 98, theme.ground);
    const scroll = (w.time * (game === "catch" ? 0 : 250 + w.time * 3.5)) % 40;
    for (let i = -1; i < 17; i++) {
      rect(i * 40 - scroll, 262, 38, 10, theme.top);
      rect(i * 40 - scroll + 12, 292, 8, 8, "rgba(0,0,0,.18)");
    }
    if (game === "flip") {
      rect(0, 0, 640, 44, theme.ground);
      for (let i = -1; i < 17; i++) rect(i * 40 - scroll, 34, 38, 10, theme.top);
    }

    if (game === "catch") {
      for (const { x, y, good } of w.things) {
        if (good) {
          rect(x - 11, y - 14, 22, 28, "#ffc53a");
          rect(x - 14, y - 9, 28, 19, "#ffc53a");
          rect(x + 2, y - 21, 10, 7, "#1fe8b0");
          rect(x - 8, y - 6, 5, 9, "#fff0b8");
        } else {
          rect(x - 14, y - 14, 28, 28, theme.obstacle);
          rect(x - 9, y - 5, 6, 6, "#fff");
          rect(x + 3, y - 5, 6, 6, "#fff");
          rect(x - 7, y + 6, 14, 3, "#fff");
        }
      }
    } else {
      for (const { x, y } of w.coins) {
        rect(x - 9, y - 11, 18, 22, "#ffc53a");
        rect(x - 11, y - 9, 22, 18, "#ffc53a");
        rect(x - 4, y - 6, 5, 12, "#fff0b8");
      }
      for (const { x, side } of w.things) {
        const y = game === "flip" && side < 0 ? 44 : 226;
        rect(x - 18, y, 36, 36, theme.obstacle);
        rect(x - 18, y, 36, 7, "#ff8ade");
        rect(x - 8, y + 13, 16, 14, "#a30b7c");
      }
    }

    if (this.hero.complete && this.hero.naturalWidth) {
      const height = 92;
      const width = (height * this.hero.naturalWidth) / this.hero.naturalHeight;
      ctx.save();
      ctx.translate(w.x, game === "catch" ? 262 : w.y + 2);
      if (game === "flip" && w.gravity < 0) {
        ctx.translate(0, -74);
        ctx.scale(1, -1);
      }
      if (game === "dash") ctx.rotate(Math.max(-0.18, Math.min(0.18, w.vy / 3500)));
      ctx.drawImage(this.hero, -width / 2, -height, width, height);
      ctx.restore();
    }
    for (const bit of w.bits) rect(bit.x, bit.y, 7, 7, bit.color);
  }
}
