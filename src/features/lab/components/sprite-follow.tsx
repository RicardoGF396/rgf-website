"use client";

import { useEffect, useRef, useState } from "react";

// 9-direction pixel-art sprite sheet exported from Figma
// ("Cara · 9 direcciones · Pixel art vectorial"). Each face is a transparent
// 192x240 SVG; the eyes are baked into every frame, so swapping the frame is
// what makes the lion "look" somewhere.
const DIRECTIONS = [
  "right",
  "down-right",
  "down",
  "down-left",
  "left",
  "up-left",
  "up",
  "up-right",
] as const;

type Direction = (typeof DIRECTIONS)[number];

// "center" is the resting frame, shown while the pointer is out of range.
const FRAMES = ["center", ...DIRECTIONS] as const;

type Frame = (typeof FRAMES)[number];

// How close (in px, from the icon's center) the cursor must get before the
// lion wakes up and starts tracking it.
const ACTIVATION_RADIUS = 260;

// How far the face leans toward the cursor once active. Snapped to the same
// 8 directions as the sprite so the lean and the gaze always agree.
const LEAN_PX = 8;

function directionFromAngle(dx: number, dy: number): Direction {
  // Screen space: +x is right, +y is down. atan2 therefore increases clockwise,
  // which matches the order of DIRECTIONS starting at "right".
  const degrees = (Math.atan2(dy, dx) * 180) / Math.PI;
  const index = ((Math.round(degrees / 45) % 8) + 8) % 8;
  return DIRECTIONS[index];
}

// All 9 frames stay mounted and stacked; only opacity is toggled, so there is
// no network fetch or layout shift when the gaze changes.
function FaceFrames({ current }: { current: Frame }) {
  return FRAMES.map((frame) => (
    // SVG sprites are tiny and must stack pixel-perfect; next/image adds nothing.
    // eslint-disable-next-line @next/next/no-img-element
    <img
      key={frame}
      src={`/sprites/leon/${frame}.svg`}
      alt=""
      aria-hidden="true"
      draggable={false}
      className="absolute inset-0 size-full [image-rendering:pixelated]"
      style={{ opacity: current === frame ? 1 : 0 }}
    />
  ));
}

// Tracks the pointer and reports whether it is near the icon and, if so, which
// of the 8 directions it sits in relative to the icon's center.
function useGaze() {
  const iconRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(false);
  const [direction, setDirection] = useState<Direction>("right");

  useEffect(() => {
    const handleMove = (event: PointerEvent) => {
      const icon = iconRef.current;
      if (!icon) return;

      const rect = icon.getBoundingClientRect();
      const dx = event.clientX - (rect.left + rect.width / 2);
      const dy = event.clientY - (rect.top + rect.height / 2);

      const withinRange = Math.hypot(dx, dy) <= ACTIVATION_RADIUS;
      setActive(withinRange);
      if (withinRange) {
        setDirection(directionFromAngle(dx, dy));
      }
    };

    // The pointer leaving the window means nothing is near the icon anymore.
    const handleLeave = () => {
      setActive(false);
    };

    window.addEventListener("pointermove", handleMove, { passive: true });
    window.addEventListener("pointerleave", handleLeave);
    return () => {
      window.removeEventListener("pointermove", handleMove);
      window.removeEventListener("pointerleave", handleLeave);
    };
  }, []);

  return { iconRef, active, direction };
}

export function SpriteFollow() {
  const { iconRef, active, direction } = useGaze();

  const currentFrame: Frame = active ? direction : "center";

  // Lean the whole face a few pixels toward the cursor for a subtle magnet feel.
  const leanAngle = (DIRECTIONS.indexOf(direction) * 45 * Math.PI) / 180;
  const leanX = active ? Math.cos(leanAngle) * LEAN_PX : 0;
  const leanY = active ? Math.sin(leanAngle) * LEAN_PX : 0;

  return (
    <div className="relative flex h-64 items-center justify-center overflow-hidden rounded-lg border border-black/10 bg-zinc-50 dark:border-white/15">
      {/* Soft glow that fades in while the lion is awake. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute size-48 rounded-full bg-emerald-400/25 blur-2xl transition-opacity duration-300 motion-reduce:transition-none"
        style={{ opacity: active ? 1 : 0 }}
      />

      <div
        ref={iconRef}
        className="relative aspect-192/240 h-40 motion-safe:transition-transform motion-safe:duration-150 motion-safe:ease-out"
        style={{ transform: `translate(${leanX}px, ${leanY}px)` }}
      >
        <FaceFrames current={currentFrame} />
      </div>

      <p className="pointer-events-none absolute bottom-3 text-xs text-zinc-500">
        Move your cursor near the lion
      </p>
    </div>
  );
}
