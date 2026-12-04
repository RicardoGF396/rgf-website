"use client";

import { useEffect, useRef } from "react";

import { cn } from "@/lib/utils";

import { clamp, noise, startDitherLoop, type Rgb, type Scene } from "./dither";
import { skyColor } from "./sky";

// Mountain, dark -> light: deep pine shadow (#0E3426), the two greens of the
// lion (#0F6F43, #1B9F60), a sunlit green (#84CC8C) and a pale sage (#D6E8CD)
// for the brightest slopes.
const MOUNTAIN: Rgb[] = [
  [14, 52, 38],
  [15, 111, 67],
  [27, 159, 96],
  [132, 204, 140],
  [214, 232, 205],
];

// Snow, shaded -> lit: a cool blue-grey (#AFC4CE) and white.
const SNOW_SHADE: Rgb = [175, 196, 206];
const SNOW_LIT: Rgb = [255, 255, 255];

// Grayscale tone map of the reference mountain (white = sky). It is built from
// `tools/landscape/mountain-reference.jpg` by `tools/landscape/build-tone-map.py`,
// which blurs the reference's own dots back into grays so we can re-dither it
// cleanly at whatever size the canvas has.
const TONE_MAP_SRC = "/landscape/mountain-tone.png";

// The tone map is fitted to the canvas height. A wider canvas may stretch it
// sideways up to MAX_STRETCH; past that, the edge columns repeat. A narrower
// canvas crops the sides instead, keeping FOCUS_X (the summit) in view.
const MAX_STRETCH = 1.5;
const FOCUS_X = 0.57;

// Tones lighter than this read as open sky, where the clouds and birds live.
const SKY_TONE = 0.92;

// Only the darkest tones (the shaded foreground) sway, like grass in the wind.
const SWAY_TONE = 0.4;

// Snow. Heights are fractions of the canvas, 0 at the top; the summit is at
// about 0.05 and the lower ridges between 0.3 and 0.5.
// - Snow starts at SNOW_LINE and thickens over SNOW_FADE above it, so the main
//   peak gets a cap and the shoulders only a dusting. The line wanders by
//   SNOW_WOBBLE along the range instead of running level.
// - Snow settles on the lighter slopes: none below ROCK_TONE (steep, shaded
//   rock keeps showing through), all of it from SNOW_TONE up.
// - Within the snow, tones under SNOW_SHADE_TONE are in shade.
const SNOW_LINE = 0.4;
const SNOW_FADE = 0.2;
const SNOW_WOBBLE = 0.12;
const ROCK_TONE = 0.3;
const SNOW_TONE = 0.6;
const SNOW_SHADE_TONE = 0.62;

// Cell rows (4px each) over which the top edge dissolves when `dissolveTop` is on.
const DISSOLVE_ROWS = 10;

type ToneMap = { width: number; height: number; data: Float32Array };

// Per-cell tone and, per column, the first row that is no longer sky.
type Layout = { tone: Float32Array; ridge: Int32Array };

async function loadToneMap(src: string): Promise<ToneMap> {
  const image = new Image();
  image.src = src;
  await image.decode();

  const scratch = document.createElement("canvas");
  scratch.width = image.naturalWidth;
  scratch.height = image.naturalHeight;
  const ctx = scratch.getContext("2d");
  if (!ctx) throw new Error("2D canvas unavailable");
  ctx.drawImage(image, 0, 0);

  const pixels = ctx.getImageData(0, 0, scratch.width, scratch.height).data;
  const data = new Float32Array(scratch.width * scratch.height);
  for (let i = 0; i < data.length; i++) data[i] = pixels[i * 4] / 255;
  return { width: scratch.width, height: scratch.height, data };
}

// Bilinear sample in tone-map pixel coordinates, clamped to the edges.
function sampleTone(map: ToneMap, u: number, v: number): number {
  const x = clamp(u, 0, map.width - 1);
  const y = clamp(v, 0, map.height - 1);
  const x0 = Math.floor(x);
  const y0 = Math.floor(y);
  const x1 = Math.min(x0 + 1, map.width - 1);
  const y1 = Math.min(y0 + 1, map.height - 1);
  const fx = x - x0;
  const fy = y - y0;
  const row0 = y0 * map.width;
  const row1 = y1 * map.width;
  const top = map.data[row0 + x0] * (1 - fx) + map.data[row0 + x1] * fx;
  const bottom = map.data[row1 + x0] * (1 - fx) + map.data[row1 + x1] * fx;
  return top * (1 - fy) + bottom * fy;
}

function buildLayout(map: ToneMap, width: number, height: number): Layout {
  const scaleY = height / map.height;
  const scaleX = clamp(width / map.width, scaleY, scaleY * MAX_STRETCH);
  const drawnWidth = map.width * scaleX;
  const offsetX =
    drawnWidth >= width
      ? clamp(width / 2 - FOCUS_X * drawnWidth, width - drawnWidth, 0)
      : (width - drawnWidth) / 2;

  const tone = new Float32Array(width * height);
  const ridge = new Int32Array(width).fill(height);
  for (let x = 0; x < width; x++) {
    const u = (x + 0.5 - offsetX) / scaleX - 0.5;
    for (let y = 0; y < height; y++) {
      const value = sampleTone(map, u, (y + 0.5) / scaleY - 0.5);
      tone[y * width + x] = value;
      if (value < SKY_TONE && ridge[x] === height) ridge[x] = y;
    }
  }
  return { tone, ridge };
}

function mountainBrightness(tone: number, nx: number, ny: number, t: number): number {
  const shade = clamp((SWAY_TONE - tone) / SWAY_TONE, 0, 1);
  if (shade === 0) return tone;
  const sway = Math.sin(nx * 44 + t * 2.3 + noise(nx * 8, ny * 3) * 7) * 0.05;
  return tone + sway * shade;
}

function mountainColor(bright: number, threshold: number): Rgb {
  const level = Math.floor(bright * MOUNTAIN.length + threshold - 0.5);
  return MOUNTAIN[clamp(level, 0, MOUNTAIN.length - 1)];
}

// How much of a cell's neighbourhood is under snow, from 0 to 1. Compared with
// the dither threshold, it turns the snow line into a scatter of dots that
// thickens with height.
function snowCover(tone: number, nx: number, ny: number): number {
  if (ny > SNOW_LINE + SNOW_WOBBLE / 2 || tone <= ROCK_TONE) return 0;
  const line = SNOW_LINE + (noise(nx * 7, 1.5) - 0.5) * SNOW_WOBBLE;
  const height = clamp((line - ny) / SNOW_FADE, 0, 1);
  const hold = clamp((tone - ROCK_TONE) / (SNOW_TONE - ROCK_TONE), 0, 1);
  return height * hold;
}

function snowColor(tone: number, threshold: number): Rgb {
  // The cells that pass the cover test are the low thresholds, so the shading
  // is dithered against the opposite end to keep the two patterns apart.
  return tone + (threshold - 0.5) * 0.3 < SNOW_SHADE_TONE ? SNOW_SHADE : SNOW_LIT;
}

function landscapeScene(map: ToneMap): Scene {
  let width = 1;
  let height = 1;
  let layout = buildLayout(map, width, height);
  return {
    resize(nextWidth, nextHeight) {
      width = nextWidth;
      height = nextHeight;
      layout = buildLayout(map, width, height);
    },
    color(x, y, t, threshold) {
      const nx = x / width;
      const ny = y / height;
      if (y < layout.ridge[x]) return skyColor(nx, ny, t, threshold);
      const tone = layout.tone[y * width + x];
      if (snowCover(tone, nx, ny) > threshold) return snowColor(tone, threshold);
      return mountainColor(mountainBrightness(tone, nx, ny, t), threshold);
    },
    isBackground: (x, y) => y < layout.ridge[x],
  };
}

type DitheredLandscapeProps = {
  className?: string;
  /** Crumble the top edge into the page instead of ending on a straight line. */
  dissolveTop?: boolean;
};

export function DitheredLandscape({ className, dissolveTop = false }: DitheredLandscapeProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return () => {};

    let cancelled = false;
    let stop = () => {};
    const run = async () => {
      const map = await loadToneMap(TONE_MAP_SRC);
      const options = dissolveTop ? { dissolveTop: DISSOLVE_ROWS } : {};
      if (!cancelled) stop = startDitherLoop(canvas, ctx, landscapeScene(map), options);
    };
    // If the tone map fails to load, the canvas just stays empty.
    run().catch(() => {});

    return () => {
      cancelled = true;
      stop();
    };
  }, [dissolveTop]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={cn("[image-rendering:pixelated]", className)}
    />
  );
}
