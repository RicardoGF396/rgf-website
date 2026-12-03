"use client";

import { useEffect, useRef, useState } from "react";

import { cn } from "@/lib/utils";

// 9-direction pixel-art head exported from Figma
// ("Cara · 9 direcciones · Pixel art vectorial"). Each face is a transparent
// 192x240 SVG; the eyes are baked into every frame, so swapping the frame is
// what makes the lion "look" somewhere. Every frame also has an eyes-closed
// "-blink" twin (exported from "Cara · 9 direcciones · Parpadeo").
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

// "center" is the resting frame, shown when the cursor sits (almost) on top.
const FRAMES = ["center", ...DIRECTIONS] as const;

type Frame = (typeof FRAMES)[number];

// Below this distance (px) from the head's center the gaze snaps back to center,
// so the eyes don't jitter between directions when the cursor is right on it.
const DEAD_ZONE = 24;

// Blink cadence: a short eyes-closed flash at a randomized, lifelike interval.
const BLINK_CLOSED_MS = 120;
const BLINK_GAP_MIN_MS = 2600;
const BLINK_GAP_MAX_MS = 6000;

function directionFromAngle(dx: number, dy: number): Direction {
  // Screen space: +x is right, +y is down. atan2 therefore increases clockwise,
  // which matches the order of DIRECTIONS starting at "right".
  const degrees = (Math.atan2(dy, dx) * 180) / Math.PI;
  const index = ((Math.round(degrees / 45) % 8) + 8) % 8;
  return DIRECTIONS[index];
}

// Tracks which frame the eyes should look at based on the pointer position.
function useGazeFrame(headRef: React.RefObject<HTMLDivElement | null>): Frame {
  const [frame, setFrame] = useState<Frame>("center");

  useEffect(() => {
    const handleMove = (event: PointerEvent) => {
      const head = headRef.current;
      if (!head) return;

      const rect = head.getBoundingClientRect();
      const dx = event.clientX - (rect.left + rect.width / 2);
      const dy = event.clientY - (rect.top + rect.height / 2);

      setFrame(Math.hypot(dx, dy) < DEAD_ZONE ? "center" : directionFromAngle(dx, dy));
    };

    window.addEventListener("pointermove", handleMove, { passive: true });
    return () => {
      window.removeEventListener("pointermove", handleMove);
    };
  }, [headRef]);

  return frame;
}

// Returns true for a brief moment every few seconds, so the lion blinks.
function useBlink(): boolean {
  const [blinking, setBlinking] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return () => {};

    let timer = 0;
    const open = () => {
      setBlinking(false);
      timer = window.setTimeout(
        close,
        BLINK_GAP_MIN_MS + Math.random() * (BLINK_GAP_MAX_MS - BLINK_GAP_MIN_MS),
      );
    };
    const close = () => {
      setBlinking(true);
      timer = window.setTimeout(open, BLINK_CLOSED_MS);
    };

    timer = window.setTimeout(close, BLINK_GAP_MIN_MS);
    return () => {
      window.clearTimeout(timer);
    };
  }, []);

  return blinking;
}

// Just the lion head: no background, no movement, the eyes follow the cursor
// anywhere on the page, and it blinks on its own. Size it with `className`
// (defaults to a 2.5rem-tall head).
export function LeonGaze({ className }: { className?: string }) {
  const headRef = useRef<HTMLDivElement>(null);
  const frame = useGazeFrame(headRef);
  const blinking = useBlink();

  return (
    <div
      ref={headRef}
      aria-hidden="true"
      className={cn("relative aspect-192/240 h-10 shrink-0 self-start", className)}
    >
      {FRAMES.map((name) => [
        // All frames stay mounted and stacked; only opacity is toggled, so there
        // is no network fetch or layout shift when the gaze or blink changes.
        // SVG sprites are tiny and must stack pixel-perfect; next/image adds nothing.
        // eslint-disable-next-line @next/next/no-img-element
        <img
          key={name}
          src={`/sprites/leon/${name}.svg`}
          alt=""
          aria-hidden="true"
          draggable={false}
          className="absolute inset-0 size-full [image-rendering:pixelated]"
          style={{ opacity: frame === name && !blinking ? 1 : 0 }}
        />,
        // eslint-disable-next-line @next/next/no-img-element
        <img
          key={`${name}-blink`}
          src={`/sprites/leon/${name}-blink.svg`}
          alt=""
          aria-hidden="true"
          draggable={false}
          className="absolute inset-0 size-full [image-rendering:pixelated]"
          style={{ opacity: frame === name && blinking ? 1 : 0 }}
        />,
      ])}
    </div>
  );
}
