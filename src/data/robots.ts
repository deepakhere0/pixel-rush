export const ROBOT_NAMES = ["PIXI", "BYTE", "GLITCH", "SPARK", "TROPHY"] as const;
export type RobotName = (typeof ROBOT_NAMES)[number];

export type Mood = "happy" | "open" | "wink" | "star" | "love" | "wow" | "focus" | "sleepy" | "glitch";

interface RobotSpec {
  /** Centre of the face screen, in percent of the 944 by 960 frame. */
  face: [number, number];
  faceWidth: number;
  tilt: string;
  /** Shoulder the waving arm turns around. Empty when the arms are part of the body. */
  pivot: string;
  accent: string;
  led: string;
  body: string;
  head: string;
  arm: string;
  /** Small flat cut-out used in chips, avatars and the mini games. */
  cutout: string;
  /** The dark ground this robot stands on. */
  ground: string;
  alt: string;
}

const dir = "/assets/robots";

export const ROBOTS: Record<RobotName, RobotSpec> = {
  PIXI: {
    face: [50.92, 48.78],
    faceWidth: 27,
    tilt: "2.8deg",
    pivot: "36.6% 67.6%",
    accent: "#ff35c4",
    led: "#ffe3f7",
    body: `${dir}/pixi-body.webp`,
    head: `${dir}/pixi-head.webp`,
    arm: `${dir}/pixi-arm.webp`,
    cutout: `${dir}/pixi.webp`,
    ground: "#8a0a6b",
    alt: "PIXI, a small white robot with a pink pixel-heart antenna, waving",
  },
  BYTE: {
    face: [50, 48.68],
    faceWidth: 27,
    tilt: "0deg",
    pivot: "",
    accent: "#27b9ff",
    led: "#dcf5ff",
    body: `${dir}/byte-body.webp`,
    head: `${dir}/byte-head.webp`,
    arm: "",
    cutout: `${dir}/byte.webp`,
    ground: "#0b4f94",
    alt: "BYTE, a small white robot with blue headphones, holding a game controller",
  },
  GLITCH: {
    face: [48.2, 48.8],
    faceWidth: 26,
    tilt: "-5.7deg",
    pivot: "63.4% 67.6%",
    accent: "#a06bff",
    led: "#ece2ff",
    body: `${dir}/glitch-body.webp`,
    head: `${dir}/glitch-head.webp`,
    arm: `${dir}/glitch-arm.webp`,
    cutout: `${dir}/glitch.webp`,
    ground: "#4a1fc0",
    alt: "GLITCH, a small white robot with bent antennas and floating violet pixels",
  },
  SPARK: {
    face: [50, 48.6],
    faceWidth: 25,
    tilt: "0deg",
    pivot: "62.5% 67.6%",
    accent: "#1fe8b0",
    led: "#dcfff5",
    body: `${dir}/spark-body.webp`,
    head: `${dir}/spark-head.webp`,
    arm: `${dir}/spark-arm.webp`,
    cutout: `${dir}/spark.webp`,
    ground: "#07664f",
    alt: "SPARK, a small round white robot with a mint lightning bolt, jumping",
  },
  TROPHY: {
    face: [50, 48.7],
    faceWidth: 27,
    tilt: "0deg",
    pivot: "34.5% 67.6%",
    accent: "#ffb52e",
    led: "#fff3d6",
    body: `${dir}/trophy-body.webp`,
    head: `${dir}/trophy-head.webp`,
    arm: `${dir}/trophy-arm.webp`,
    cutout: `${dir}/trophy.webp`,
    ground: "#8a4b00",
    alt: "TROPHY, a small white robot with golden cup handles for ears, holding a cup",
  },
};

const box = (x: number, y: number, w: number, h: number, r: number) =>
  `M${x + r} ${y}h${w - 2 * r}a${r} ${r} 0 0 1 ${r} ${r}v${h - 2 * r}a${r} ${r} 0 0 1 -${r} ${r}h-${w - 2 * r}a${r} ${r} 0 0 1 -${r} -${r}v-${h - 2 * r}a${r} ${r} 0 0 1 ${r} -${r}z`;

const star = (x: number) => {
  let path = "";
  for (let i = 0; i < 10; i++) {
    const r = i % 2 ? 7.5 : 16;
    const a = (i * Math.PI) / 5;
    path += `${i ? "L" : "M"}${(x + r * Math.sin(a)).toFixed(1)} ${(-6 - r * Math.cos(a)).toFixed(1)}`;
  }
  return `${path}z`;
};

const heart = (x: number) => `M${x - 14} -16h8v4h12v-4h8v12h-4v4h-4v4h-4v4h-4v-4h-4v-4h-4v-4h-4z`;
const arc = (x: number) => `M${x - 11} 2Q${x} -19 ${x + 11} 2`;

const LEFT = -27;
const RIGHT = 27;
const SMILE = "M-8 13Q0 21 8 13";

/** LED face shapes per mood: filled eyes, stroked eyes, mouth. */
export const MOODS: Record<Mood, { fill: string; line: string; mouth: string }> = {
  happy: { fill: "", line: arc(LEFT) + arc(RIGHT), mouth: SMILE },
  open: { fill: box(-35, -22, 16, 26, 8) + box(19, -22, 16, 26, 8), line: "", mouth: SMILE },
  wink: { fill: box(-35, -22, 16, 26, 8), line: "M17 -7Q27 1 38 -9", mouth: "M-9 12Q2 22 10 11" },
  star: { fill: star(LEFT) + star(RIGHT), line: "", mouth: "M-9 12Q0 24 9 12" },
  love: { fill: heart(LEFT) + heart(RIGHT), line: "", mouth: SMILE },
  wow: {
    fill: box(-39, -26, 24, 30, 12) + box(15, -26, 24, 30, 12),
    line: "",
    mouth: "M-3 15a3 3.5 0 1 0 6 0a3 3.5 0 1 0 -6 0",
  },
  focus: { fill: box(-37, -12, 20, 15, 5) + box(17, -12, 20, 15, 5), line: "", mouth: "M-6 15H7" },
  sleepy: { fill: "", line: "M-37 -4Q-27 4 -17 -4M17 -4Q27 4 37 -4", mouth: "M-4 14H4" },
  glitch: {
    fill: `${box(-37, -24, 20, 20, 3)}M-37 0h12v5h-12z`,
    line: "M18 -18L36 0M36 -18L18 0",
    mouth: "M-10 14h6v4h6v-4h6",
  },
};
