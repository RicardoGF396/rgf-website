import { useRouter } from "next/navigation";
import { useEffect, useRef } from "react";

import { PROJECT_NEXT, PROJECT_PREVIOUS } from "@/lib/projects";

// "Keep scrolling to continue", in either direction: down against the end of
// the page opens the next project, up against the top opens the previous one.
// Getting to that edge does nothing by itself: the reader has to keep pushing
// against it for a moment, and only then does `href` open.
//
// What is measured is how long the pushing has gone on, not how far. Distance
// cannot be compared across devices: one flick on a trackpad reports thousands
// of pixels, a notch of a mouse wheel about a hundred. Time can: every wheel
// or touch event that arrives while the page is at its edge is credited with
// the time since the previous one, up to a cap, and less if it barely moved.
// A bar fills with that credit and drains again once the pushing stops.
//
// Nothing here tries to tell a deliberate push from a trackpad's inertia; an
// earlier version did, and the guess failed on back-to-back swipes. Inertia is
// simply input like any other: the tail of a gentle swipe fills part of the
// bar and then lets it drain, which also shows the reader what the bar is for.
// A firm push, or holding the scroll, fills it in about a second.
//
// The progress is exposed to CSS on the target as `--pull` (0 to 1), with
// `--pull-ms` as the time the bar should take to get there.

/** Which edge of the page is pushed against: `down` is its end, `up` its top. */
export type PullDirection = "down" | "up";

// How the navigation is tagged, so the page can slide the way the reader scrolled.
const TRANSITION_TYPE: Record<PullDirection, string> = {
  down: PROJECT_NEXT,
  up: PROJECT_PREVIOUS,
};

// Continuous pushing it takes to open the other page.
const PULL_MS = 900;
// The most a single event is credited with. Trackpads report every frame; a
// mouse wheel reports in bursts, and this is what a notch after a short pause
// is worth.
const MAX_STEP_MS = 200;
// Pixels per millisecond that count as pushing at full strength. Slower input
// (the last of the inertia, a hesitant drag) is credited in proportion.
const FULL_SPEED = 0.5;
// A finger moves far less than a wheel reports, and a drag is short: count it
// double.
const TOUCH_GAIN = 2;
// How long after the last push the bar starts draining, and how long a full
// bar takes to empty.
const IDLE_MS = 350;
const DRAIN_MS = 700;
// The bar eases between events over this long, which smooths out a mouse wheel.
const FILL_EASE_MS = 100;

// After the page opens, what is left of the push is kept away from it: for at
// least `ABSORB_MIN_MS` (the other page has to load and slide in), then until
// the input has paused for `QUIET_MS`, and for `ABSORB_MAX_MS` at most. The
// pause is looked for every `ABSORB_POLL_MS`.
const QUIET_MS = 150;
const ABSORB_MIN_MS = 800;
const ABSORB_MAX_MS = 3000;
const ABSORB_POLL_MS = 50;

// Scroll positions can be fractional, so an edge is "within a couple of pixels".
function atEnd(): boolean {
  return window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
}

function atStart(): boolean {
  return window.scrollY <= 2;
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

// The push that fills the bar is usually still coasting when the other page
// opens, and what is left of it would scroll that page: it would open with its
// banner already half out of view. So the rest of that gesture is kept from
// it, in two ways:
//
// - Wheel events are swallowed. Inertia arrives as an unbroken stream of them,
//   so a pause marks its end.
// - Scrolling that cannot be cancelled (a finger still dragging, or its fling)
//   is undone instead: once the other page is in, it is held at its top.
//
// The pause is not trusted the first time it is seen. Opening a page keeps the
// browser busy for a moment, and the events of that moment are delivered late:
// right after it, the stream looks like it stopped when it has not. A pause
// only counts if it is still there one check later.
function absorbMomentum() {
  const from = window.location.pathname;
  const started = performance.now();
  let last = started;
  let pauses = 0;
  let poll = 0;

  const onWheel = (event: WheelEvent) => {
    event.preventDefault();
    // Keeps it from the page that is opening too: it must not count as a push.
    event.stopImmediatePropagation();
    last = performance.now();
  };
  const onDrag = () => {
    last = performance.now();
  };
  const onScroll = () => {
    if (window.location.pathname === from || window.scrollY === 0) return;
    window.scrollTo({ top: 0, behavior: "instant" });
    last = performance.now();
  };
  const stop = () => {
    window.clearTimeout(poll);
    window.removeEventListener("wheel", onWheel, true);
    window.removeEventListener("touchmove", onDrag);
    window.removeEventListener("scroll", onScroll);
  };
  const check = () => {
    const now = performance.now();
    pauses = now - last >= QUIET_MS ? pauses + 1 : 0;
    const settled = now - started >= ABSORB_MIN_MS && pauses >= 2;
    if (settled || now - started >= ABSORB_MAX_MS) stop();
    else poll = window.setTimeout(check, ABSORB_POLL_MS);
  };

  window.addEventListener("wheel", onWheel, { capture: true, passive: false });
  window.addEventListener("touchmove", onDrag, { passive: true });
  window.addEventListener("scroll", onScroll, { passive: true });
  poll = window.setTimeout(check, ABSORB_POLL_MS);
}

// Reports how far a finger moved since its last event: positive when the drag
// would scroll the page down. A drag only counts from its own `touchstart`, so
// a finger still down from the page before (the drag that opened this one)
// cannot carry on and open yet another. Returns a cleanup function.
function watchDrag(onDrag: (pixels: number) => void): () => void {
  let lastY: number | undefined;

  const onStart = (event: TouchEvent) => {
    lastY = event.touches.item(0)?.clientY;
  };
  const onMove = (event: TouchEvent) => {
    const y = event.touches.item(0)?.clientY;
    if (lastY !== undefined && y !== undefined) onDrag(lastY - y);
    lastY = y;
  };
  const onEnd = () => {
    lastY = undefined;
  };

  window.addEventListener("touchstart", onStart, { passive: true });
  window.addEventListener("touchmove", onMove, { passive: true });
  window.addEventListener("touchend", onEnd, { passive: true });
  window.addEventListener("touchcancel", onEnd, { passive: true });
  return () => {
    window.removeEventListener("touchstart", onStart);
    window.removeEventListener("touchmove", onMove);
    window.removeEventListener("touchend", onEnd);
    window.removeEventListener("touchcancel", onEnd);
  };
}

// Listens for pushes against one edge of the page and calls `onConfirm` once
// the bar on `target` is full. Returns a cleanup function.
function watchPull(
  target: HTMLElement,
  direction: PullDirection,
  onConfirm: () => void,
): () => void {
  const meter = createMeter();
  // Turns "towards the watched edge" into a positive number of pixels.
  const sign = direction === "down" ? 1 : -1;
  const atEdge = direction === "down" ? atEnd : atStart;
  let confirmed = false;
  let drain = 0;

  const show = (level: number, ms: number) => {
    target.style.setProperty("--pull", level.toFixed(3));
    target.style.setProperty("--pull-ms", `${Math.round(ms)}ms`);
  };
  const push = (pixels: number, gain: number) => {
    if (confirmed || pixels <= 0 || !atEdge()) return;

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
    if (!event.ctrlKey) push(wheelPixels(event) * sign, 1);
  };

  // A page brought back from history still carries the bar it left with.
  show(0, 0);
  window.addEventListener("wheel", onWheel, { passive: true });
  const stopDrag = watchDrag((pixels) => {
    push(pixels * sign, TOUCH_GAIN);
  });
  return () => {
    window.clearTimeout(drain);
    window.removeEventListener("wheel", onWheel);
    stopDrag();
  };
}

// On a phone, dragging down at the top of a page is the browser's own "pull to
// refresh". While a page listens for that same drag, the gesture is kept for
// the page. Returns a function that gives it back.
function claimPullDown(): () => void {
  const root = document.documentElement;
  const previous = root.style.overscrollBehaviorY;
  root.style.overscrollBehaviorY = "contain";
  return () => {
    root.style.overscrollBehaviorY = previous;
  };
}

/**
 * Navigates to `href` when the reader, already at one edge of the page, keeps
 * scrolling against it for a moment: the end of the page for `down`, the top
 * for `up`. Attach the returned ref to the element that shows the progress; it
 * receives it as `--pull`. `onOpen` runs right before the navigation starts,
 * while the page that is being left is still on screen; it must be stable
 * across renders.
 */
export function useScrollToContinue<T extends HTMLElement>(
  href: string,
  direction: PullDirection = "down",
  onOpen?: () => void,
) {
  const router = useRouter();
  const targetRef = useRef<T>(null);

  useEffect(() => {
    const target = targetRef.current;
    if (!target) return () => {};

    const release = direction === "up" ? claimPullDown() : () => {};
    const stop = watchPull(target, direction, () => {
      onOpen?.();
      router.push(href, { transitionTypes: [TRANSITION_TYPE[direction]] });
    });
    return () => {
      stop();
      release();
    };
  }, [direction, href, onOpen, router]);

  return targetRef;
}
