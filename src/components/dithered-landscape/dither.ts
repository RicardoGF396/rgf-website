// Shared plumbing for the dithered canvas scenes (landscape and sky): Bayer
// thresholds, value noise, and the resize + animation loop.

export type Rgb = [number, number, number];

// A scene decides the color of each cell; the loop handles everything else.
export type Scene = {
  // Called with the new cell grid size whenever the canvas is resized.
  resize: (width: number, height: number) => void;
  // `threshold` is the Bayer value (0..1) for this cell, for ordered dithering.
  color: (x: number, y: number, t: number, threshold: number) => Rgb;
  // Whether a cell is backdrop (sky) rather than subject. Only backdrop cells
  // dissolve; a scene without this is treated as all backdrop.
  isBackground?: (x: number, y: number) => boolean;
};

export type DitherOptions = {
  // Number of cell rows at the top that crumble into the page (see `dissolveTop`).
  dissolveTop?: number;
};

// How fast the holes thin out going down: above 1 keeps the first rows sparse.
const DISSOLVE_CURVE = 1.4;

// Ordered-dithering threshold map (Bayer 4x4).
const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];

// Internal canvas runs at 1/SCALE and is upscaled with `image-rendering: pixelated`.
const SCALE = 4;

export function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

function smooth(t: number): number {
  return t * t * (3 - 2 * t);
}

function hash(hx: number, hy: number): number {
  const s = Math.sin(hx * 127.1 + hy * 311.7) * 43758.5453;
  return s - Math.floor(s);
}

export function noise(x: number, y: number): number {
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

export function fbm(x: number, y: number): number {
  let total = 0;
  let amp = 0.5;
  let fx = x;
  let fy = y;
  for (let o = 0; o < 3; o++) {
    total += noise(fx, fy) * amp;
    fx *= 2;
    fy *= 2;
    amp *= 0.5;
  }
  return total;
}

function paint(image: ImageData, width: number, height: number, t: number, scene: Scene) {
  const data = image.data;
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const threshold = (BAYER[(y % 4) * 4 + (x % 4)] + 0.5) / 16;
      const [r, g, b] = scene.color(x, y, t, threshold);
      const i = (y * width + x) * 4;
      data[i] = r;
      data[i + 1] = g;
      data[i + 2] = b;
      data[i + 3] = 255;
    }
  }
}

// Makes random backdrop cells in the top `rows` transparent, more of them the
// closer to the edge, so the scene crumbles into the page instead of ending on
// a straight line. The pattern depends only on the cell, so it stays still
// between frames.
function dissolveTop(image: ImageData, width: number, rows: number, scene: Scene) {
  const data = image.data;
  for (let y = 0; y < rows; y++) {
    const kept = ((y + 0.5) / rows) ** DISSOLVE_CURVE;
    for (let x = 0; x < width; x++) {
      if (hash(x, y) < kept) continue;
      if (scene.isBackground?.(x, y) === false) continue;
      data[(y * width + x) * 4 + 3] = 0;
    }
  }
}

// Sizes the canvas to its CSS box (at 1/SCALE), animates the scene, and keeps
// both in sync on resize. Returns a cleanup function.
export function startDitherLoop(
  canvas: HTMLCanvasElement,
  ctx: CanvasRenderingContext2D,
  scene: Scene,
  options: DitherOptions = {},
): () => void {
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const dissolveRows = options.dissolveTop ?? 0;
  let width = 1;
  let height = 1;
  let image = ctx.createImageData(width, height);
  let frame = 0;

  const draw = (time: number) => {
    paint(image, width, height, time * 0.001, scene);
    if (dissolveRows > 0) dissolveTop(image, width, Math.min(dissolveRows, height), scene);
    ctx.putImageData(image, 0, 0);
  };

  const resize = () => {
    const rect = canvas.getBoundingClientRect();
    width = Math.max(1, Math.floor(rect.width / SCALE));
    height = Math.max(1, Math.floor(rect.height / SCALE));
    canvas.width = width;
    canvas.height = height;
    image = ctx.createImageData(width, height);
    scene.resize(width, height);
    if (reduceMotion) draw(0);
  };

  const loop = (time: number) => {
    draw(time);
    frame = window.requestAnimationFrame(loop);
  };

  resize();
  if (!reduceMotion) frame = window.requestAnimationFrame(loop);
  window.addEventListener("resize", resize);

  return () => {
    window.cancelAnimationFrame(frame);
    window.removeEventListener("resize", resize);
  };
}
