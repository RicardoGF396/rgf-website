"use client";

import { useEffect, useRef } from "react";

// Ordered-dithering threshold map (Bayer 4x4), normalized to 0..1.
const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];

// A tiny retro palette (deep -> foam), RGB tuples.
const PALETTE: Array<[number, number, number]> = [
  [11, 18, 38],
  [30, 58, 95],
  [86, 143, 176],
  [196, 226, 232],
];

// Internal resolution is 1/SCALE of the display size; CSS upscales it with
// `image-rendering: pixelated`, so each cell reads as a crisp square.
const SCALE = 3;

function smooth(t: number): number {
  return t * t * (3 - 2 * t);
}

function hash(hx: number, hy: number): number {
  const s = Math.sin(hx * 127.1 + hy * 311.7) * 43758.5453;
  return s - Math.floor(s);
}

// Hash-based value noise (the classic shader trick), with smoothstep interp.
function noise(x: number, y: number): number {
  const xi = Math.floor(x);
  const yi = Math.floor(y);
  const u = smooth(x - xi);
  const v = smooth(y - yi);

  const a = hash(xi, yi);
  const b = hash(xi + 1, yi);
  const c = hash(xi, yi + 1);
  const d = hash(xi + 1, yi + 1);

  return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
}

function paintOcean(image: ImageData, width: number, height: number, t: number): void {
  const data = image.data;

  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const nx = x / width;
      const ny = y / height;

      // Layered noise forms a rolling wave front that rises to the top.
      let intensity = noise(nx * 4 + t, ny * 4 - t * 0.5);
      intensity += noise(nx * 8 - t * 0.7, ny * 8) * 0.5;
      intensity = intensity / 1.5;
      intensity = intensity * 0.6 + (1 - ny) * 0.5;

      // Ordered dithering: quantize into the palette via the Bayer map.
      const threshold = (BAYER[(y % 4) * 4 + (x % 4)] + 0.5) / 16;
      const level = Math.min(
        PALETTE.length - 1,
        Math.max(0, Math.floor(intensity * PALETTE.length + threshold - 0.5)),
      );

      const [r, g, b] = PALETTE[level];
      const i = (y * width + x) * 4;
      data[i] = r;
      data[i + 1] = g;
      data[i + 2] = b;
      data[i + 3] = 255;
    }
  }
}

function startOcean(canvas: HTMLCanvasElement, ctx: CanvasRenderingContext2D): () => void {
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  let width = 1;
  let height = 1;
  let image = ctx.createImageData(width, height);
  let frame = 0;

  const resize = () => {
    const rect = canvas.getBoundingClientRect();
    width = Math.max(1, Math.floor(rect.width / SCALE));
    height = Math.max(1, Math.floor(rect.height / SCALE));
    canvas.width = width;
    canvas.height = height;
    image = ctx.createImageData(width, height);
  };

  const draw = (time: number) => {
    paintOcean(image, width, height, time * 0.0004);
    ctx.putImageData(image, 0, 0);
  };

  const loop = (time: number) => {
    draw(time);
    frame = window.requestAnimationFrame(loop);
  };

  resize();
  if (reduceMotion) {
    draw(0);
  } else {
    frame = window.requestAnimationFrame(loop);
  }
  window.addEventListener("resize", resize);

  return () => {
    window.cancelAnimationFrame(frame);
    window.removeEventListener("resize", resize);
  };
}

export function DitheredWave() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return () => {};

    return startOcean(canvas, ctx);
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="h-48 w-full rounded-lg border border-black/10 [image-rendering:pixelated] dark:border-white/15"
    />
  );
}
