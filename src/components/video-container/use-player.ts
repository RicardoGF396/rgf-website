"use client";

import {
  useEffect,
  useRef,
  useState,
  type ChangeEvent,
  type RefObject,
  type SyntheticEvent,
} from "react";

/** Seconds -> "0:08". Also covers NaN, which is what the duration is until
 *  the metadata has loaded. */
export function clock(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds < 0) return "0:00";
  const whole = Math.floor(seconds);
  return `${Math.floor(whole / 60)}:${(whole % 60).toString().padStart(2, "0")}`;
}

/** `readyState` once the duration and dimensions are known. */
const HAVE_METADATA = 1;

/** How far outside the viewport a video starts loading: far enough that it is
 *  ready by the time it is on screen, near enough that a visitor who never
 *  scrolls past the first screen downloads none of them. */
const LOAD_MARGIN = "300px";

/** How much of the frame has to be on screen before it plays. Half of it keeps
 *  a video that is barely clipping into view from starting. */
const PLAY_THRESHOLD = 0.5;

/* Two observers, because the two questions want different answers. `near` is
 * about bandwidth and memory, so it fires early and never goes back once it is
 * true: the file is in the cache by then anyway. `onScreen` is about playback,
 * so it is strict and tracks both ways. */
function useViewport(target: RefObject<HTMLElement | null>) {
  const [near, setNear] = useState(false);
  const [onScreen, setOnScreen] = useState(false);

  useEffect(() => {
    const element = target.current;

    const load = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) setNear(true);
      },
      { rootMargin: LOAD_MARGIN },
    );
    const watch = new IntersectionObserver(
      (entries) => {
        const last = entries.at(-1);
        if (last !== undefined) setOnScreen(last.isIntersecting);
      },
      { threshold: PLAY_THRESHOLD },
    );

    if (element !== null) {
      load.observe(element);
      watch.observe(element);
    }

    return () => {
      load.disconnect();
      watch.disconnect();
    };
  }, [target]);

  return { near, onScreen };
}

/** Every event a <video> fires, wired to the same handler. */
function listeners(follow: (event: SyntheticEvent<HTMLVideoElement>) => void) {
  return {
    onPlay: follow,
    onPause: follow,
    onEnded: follow,
    onTimeUpdate: follow,
    onLoadedMetadata: follow,
    onDurationChange: follow,
  };
}

/** What the <video> reports, and the two things we ask of it. */
export function usePlayer() {
  const video = useRef<HTMLVideoElement>(null);
  const took = useRef(false);
  const [playing, setPlaying] = useState(false);
  const [at, setAt] = useState(0);
  const [length, setLength] = useState(0);

  const bind = listeners(follow);

  function follow(event: SyntheticEvent<HTMLVideoElement>) {
    read(event.currentTarget);
  }

  /* The element is the source of truth, not our own clicks: it pauses, seeks
   * and ends on its own too, and the controls have to follow. */
  function read(element: HTMLVideoElement) {
    setPlaying(!element.paused);
    setAt(element.currentTime);
    if (element.readyState >= HAVE_METADATA) setLength(element.duration);
  }

  function toggle() {
    const element = video.current;
    if (element === null) return;
    /* Pausing by hand means "leave this one alone": scrolling it out of view
     * and back will not start it again. Pressing play hands it back. */
    took.current = !element.paused;
    if (element.paused) void element.play();
    else element.pause();
  }

  function seek(event: ChangeEvent<HTMLInputElement>) {
    const seconds = Number(event.target.value);
    setAt(seconds);
    if (video.current !== null) video.current.currentTime = seconds;
  }

  /* The browser starts loading the moment the server's HTML lands, which is
   * before React has hydrated and attached the handlers above. Without this
   * the duration it already knows is simply missed, and the bar reads 0:00. */
  useEffect(() => {
    const element = video.current;
    if (element === null || element.readyState < HAVE_METADATA) return;
    setLength(element.duration);
    setPlaying(!element.paused);
  }, []);

  return { video, took, playing, at, length, bind, toggle, seek };
}

/* Plays the video on its way into the viewport and pauses it on the way out.
 * The visitor's own pause wins: `took` is what stops a scroll from starting it
 * up again.
 *
 * Returns whether the frame is close enough to be worth loading at all. The
 * caller hands the element a `src` only once that is true: given one up front,
 * the browser fetches at least the headers of every video on the page as soon
 * as it parses the HTML, whether or not anyone ever scrolls that far. The same
 * flag drives `preload`, and it is why the element must also be `muted` -- no
 * browser starts a video with sound without a click, and these have no audio
 * track to lose. */
export function useAutoPlay(
  player: ReturnType<typeof usePlayer>,
  frame: RefObject<HTMLElement | null>,
) {
  const viewport = useViewport(frame);

  useEffect(() => {
    const element = player.video.current;
    if (element === null || !viewport.near) return;
    /* A browser that declines to autoplay rejects this promise. There is
     * nothing to do about it and it is not an error: the play button is still
     * sitting on the picture. */
    if (!viewport.onScreen) element.pause();
    else if (!player.took.current) void element.play().catch(() => false);
  }, [viewport.near, viewport.onScreen, player.video, player.took]);

  return viewport.near;
}
