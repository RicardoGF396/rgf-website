import { fbm, type Rgb, type Scene } from "./dither";

type SkyPalette = { sky: Rgb; dots: Rgb; bird: Rgb };

// Day: cream background (#F7F5EB) with a soft beige dither (#E3DFCE) for
// clouds and haze. Birds use the mountain's deepest shadow (#423808).
const DAY: SkyPalette = { sky: [247, 245, 235], dots: [227, 223, 206], bird: [66, 56, 8] };

// Night, for the dark theme: the same scene with the lights off. A warm
// near-black (#161511), clouds one step lighter (#2A271E), and the birds take
// the day's beige so they still read against it.
const NIGHT: SkyPalette = { sky: [22, 21, 17], dots: [42, 39, 30], bird: [227, 223, 206] };

/** The day sky. The mountain keeps it as its brightest highlight at night too. */
export const SKY: Rgb = DAY.sky;

// The canvas is painted pixel by pixel, out of reach of CSS, so it follows the
// system theme itself. One query for every scene on the page; it is read once
// here and again whenever the setting changes.
let palette = DAY;
if (typeof window !== "undefined") {
  const dark = window.matchMedia("(prefers-color-scheme: dark)");
  const sync = () => {
    palette = dark.matches ? NIGHT : DAY;
  };
  sync();
  dark.addEventListener("change", sync);
}

// Scales cloud/haze density into how often a sky cell turns beige.
const SKY_DOT_DENSITY = 2.5;

type Bird = { y: number; speed: number; phase: number; size: number; flap: number; bob: number };

const BIRDS: Bird[] = [
  { y: 0.24, speed: 0.04, phase: 0, size: 0.013, flap: 4.5, bob: 0.022 },
  { y: 0.33, speed: 0.055, phase: 2.3, size: 0.01, flap: 5.4, bob: 0.016 },
  { y: 0.2, speed: 0.03, phase: 4.1, size: 0.011, flap: 5, bob: 0.026 },
];

// How much cloud and haze a sky cell has (0 = clear), drifting over time.
function skyDensity(nx: number, ny: number, t: number): number {
  const clouds = fbm(nx * 3 - t * 0.05, ny * 5 + 2);
  const dots = Math.max(0, clouds - 0.34) * 0.55;
  const haze = ny * ny * 0.1;
  return dots + haze;
}

function birdHit(nx: number, ny: number, t: number): boolean {
  for (const bird of BIRDS) {
    const bx = ((bird.phase + t * bird.speed) % 1.2) - 0.1;
    const dx = Math.abs(nx - bx);
    if (dx > bird.size) continue;
    const by = bird.y + Math.sin(t * 0.8 + bird.phase) * bird.bob;
    const flap = 0.8 + (Math.sin(t * bird.flap + bird.phase) * 0.5 + 0.5) * 1.1;
    if (Math.abs(ny - by + dx * flap) < 0.009) return true;
  }
  return false;
}

// Color of a sky cell at normalized coordinates (0..1 across the canvas).
export function skyColor(nx: number, ny: number, t: number, threshold: number): Rgb {
  if (birdHit(nx, ny, t)) return palette.bird;
  return skyDensity(nx, ny, t) * SKY_DOT_DENSITY > threshold ? palette.dots : palette.sky;
}

// A scene that is only sky: drifting clouds and the same birds.
export function skyScene(): Scene {
  let width = 1;
  let height = 1;
  return {
    resize(nextWidth, nextHeight) {
      width = nextWidth;
      height = nextHeight;
    },
    color: (x, y, t, threshold) => skyColor(x / width, y / height, t, threshold),
  };
}
