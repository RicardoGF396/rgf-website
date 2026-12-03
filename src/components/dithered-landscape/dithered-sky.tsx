"use client";

import { useEffect, useRef } from "react";

import { cn } from "@/lib/utils";

import { startDitherLoop } from "./dither";
import { skyScene } from "./sky";

// The landscape's sky on its own: cream with drifting beige cloud dither and
// the same birds. Size it with `className`.
export function DitheredSky({ className }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return () => {};

    return startDitherLoop(canvas, ctx, skyScene());
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={cn("[image-rendering:pixelated]", className)}
    />
  );
}
