import { useRouter } from "next/navigation";
import { useEffect, useRef } from "react";

import { PROJECT_OPEN } from "@/lib/projects";

// "Keep scrolling to continue". The target is the last thing on the page.
// Getting to the end of the page does nothing by itself: the reader has to
// keep pushing against the end for a moment, and only then does `href` open.
//
// What is measured is how long the pushing has gone on, not how far. Distance
// cannot be compared across devices: one flick on a trackpad reports thousands
// of pixels, a notch of a mouse wheel about a hundred. Time can: every wheel
// or touch event that arrives while the page is at its end is credited with
// the time since the previous one, up to a cap, and less if it barely moved.
// A bar fills with that credit and drains again once the pushing stops.
//
// Nothing here tries to tell a deliberate push from a trackpad's inertia; an
// earlier version did, and the guess failed on back-to-back swipes. Inertia is
// simply input like any other: the tail of the swipe that reached the end
// fills part of the bar and then lets it drain, which also shows the reader
// what the bar is for. One swipe cannot fill it; a second one, or holding the
// scroll, does.
//
// The progress is exposed to CSS on the target as `--pull` (0 to 1), with
// `--pull-ms` as the time the bar should take to get there.

// Continuous pushing it takes to open the next page.
const PULL_MS = 1400;
// The most a single event is credited with. Trackpads report every frame; a
// mouse wheel reports in bursts, and this is what a notch after a short pause
// is worth.
const MAX_STEP_MS = 200;
// Pixels per millisecond that count as pushing at full strength. Slower input
// (the last of the inertia, a hesitant drag) is credited in proportion.
const FULL_SPEED = 1;
// A finger moves far less than a wheel reports, and a drag is short: count it
// double.
const TOUCH_GAIN = 2;
// How long after the last push the bar starts draining, and how long a full
// bar takes to empty.
const IDLE_MS = 350;
const DRAIN_MS = 700;
// The bar eases between events over this long, which smooths out a mouse wheel.
const FILL_EASE_MS = 100;

// After the page opens, wheel events are swallowed until they pause for this
// long, and for this long at most.
const QUIET_MS = 120;
const ABSORB_MAX_MS = 1500;

function atEnd(): boolean {
  // Scroll positions can be fractional, so the end is "within a couple of pixels".
  return window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
}

function wheelPixels(event: WheelEvent): number {
  if (event.deltaMode === WheelEvent.DOM_DELTA_LINE) return event.deltaY * 16;
  if (event.deltaMode === WheelEvent.DOM_DELTA_PAGE) return event.deltaY * window.innerHeight;
  return event.deltaY;
}

// The bar's level, from 0 to 1. It is only computed when input arrives: the
// draining in between is worked out from the time that went by.
function createMeter() {
  let level = 0;
  let last = Number.NEGATIVE_INFINITY;

  return (pixels: number, gain: number, now: number): number => {
    const drained = Math.max(now - last - IDLE_MS, 0) / DRAIN_MS;
    const step = Math.min(now - last, MAX_STEP_MS, pixels / FULL_SPEED);
    level = Math.min(Math.max(level - drained, 0) + (step * gain) / PULL_MS, 1);
    last = now;
    return level;
  };
}

// The push that fills the bar is usually still coasting when the next page
// opens, and what is left of it would scroll that page: it would open with its
// banner already half out of view. So the rest of that gesture is swallowed.
// Inertia arrives as an unbroken stream of wheel events, so the first pause
// marks its end.
function absorbMomentum() {
  let quiet = 0;
  let limit = 0;

  const onWheel = (event: WheelEvent) => {
    event.preventDefault();
    // Keeps it from the page that is opening too: it must not count as a push.
    event.stopPropagation();
    window.clearTimeout(quiet);
    quiet = window.setTimeout(stop, QUIET_MS);
  };
  function stop() {
    window.clearTimeout(quiet);
    window.clearTimeout(limit);
    window.removeEventListener("wheel", onWheel, true);
  }

  window.addEventListener("wheel", onWheel, { capture: true, passive: false });
  quiet = window.setTimeout(stop, QUIET_MS);
  limit = window.setTimeout(stop, ABSORB_MAX_MS);
}

// Listens for pushes against the end of the page and calls `onConfirm` once
// the bar on `target` is full. Returns a cleanup function.
function watchPull(target: HTMLElement, onConfirm: () => void): () => void {
  const meter = createMeter();
  let confirmed = false;
  let touchY = 0;
  let drain = 0;

  const show = (level: number, ms: number) => {
    target.style.setProperty("--pull", level.toFixed(3));
    target.style.setProperty("--pull-ms", `${Math.round(ms)}ms`);
  };
  const push = (pixels: number, gain: number) => {
    if (confirmed || pixels <= 0 || !atEnd()) return;

    const level = meter(pixels, gain, performance.now());
    show(level, FILL_EASE_MS);
    window.clearTimeout(drain);
    if (level < 1) {
      drain = window.setTimeout(show, IDLE_MS, 0, level * DRAIN_MS);
      return;
    }
    confirmed = true;
    absorbMomentum();
    onConfirm();
  };
  const onWheel = (event: WheelEvent) => {
    // With ctrl it is a pinch: zooming, not scrolling.
    if (!event.ctrlKey) push(wheelPixels(event), 1);
  };
  const onTouchStart = (event: TouchEvent) => {
    touchY = event.touches.item(0)?.clientY ?? 0;
  };
  const onTouchMove = (event: TouchEvent) => {
    const y = event.touches.item(0)?.clientY ?? touchY;
    push(touchY - y, TOUCH_GAIN);
    touchY = y;
  };

  // A page brought back from history still carries the bar it left with.
  show(0, 0);
  window.addEventListener("wheel", onWheel, { passive: true });
  window.addEventListener("touchstart", onTouchStart, { passive: true });
  window.addEventListener("touchmove", onTouchMove, { passive: true });
  return () => {
    window.clearTimeout(drain);
    window.removeEventListener("wheel", onWheel);
    window.removeEventListener("touchstart", onTouchStart);
    window.removeEventListener("touchmove", onTouchMove);
  };
}

/**
 * Navigates to `href` when the reader, already at the end of the page, keeps
 * scrolling for a moment. Attach the returned ref to the last element on the
 * page; it receives the progress as `--pull`.
 */
export function useScrollToContinue<T extends HTMLElement>(href: string) {
  const router = useRouter();
  const targetRef = useRef<T>(null);

  useEffect(() => {
    const target = targetRef.current;
    if (!target) return () => {};

    return watchPull(target, () => {
      router.push(href, { transitionTypes: [PROJECT_OPEN] });
    });
  }, [href, router]);

  return targetRef;
}
