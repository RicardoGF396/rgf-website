"use client";

import { useEffect, useRef } from "react";

import { cn } from "@/lib/utils";

import { clamp, noise, startDitherLoop, type Rgb, type Scene } from "./dither";
import { SKY, skyColor } from "./sky";

// Mountain, dark -> light: deep olive shadow (#423808), golden olive (#967D14),
// ochre (#D9B628), bright yellow (#F7DF4C), and the sky cream for the brightest
// mist highlights.
const MOUNTAIN: Rgb[] = [[66, 56, 8], [150, 125, 20], [217, 182, 40], [247, 223, 76], SKY];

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
      return mountainColor(mountainBrightness(tone, nx, ny, t), threshold);
    },
  };
}

export function DitheredLandscape({ className }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return () => {};

    let cancelled = false;
    let stop = () => {};
    const run = async () => {
      const map = await loadToneMap(TONE_MAP_SRC);
      if (!cancelled) stop = startDitherLoop(canvas, ctx, landscapeScene(map));
    };
    // If the tone map fails to load, the canvas just stays empty.
    run().catch(() => {});

    return () => {
      cancelled = true;
      stop();
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={cn("[image-rendering:pixelated]", className)}
    />
  );
}
