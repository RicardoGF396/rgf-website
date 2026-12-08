"use client";

import {
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type CSSProperties,
  type RefObject,
} from "react";

import { PauseIcon, PlayIcon } from "@/components/video-container/player-icons";
import { cn } from "@/lib/utils";

import { Arriving, FromCustomer, Offer, OFFERS, QUESTION, Says, Thinking } from "./messages";
import { ChatHeader, Composer, DayMark, HomeIndicator, StatusBar } from "./phone";

/*
 * The assistant from "What comes next", replaying one conversation: someone
 * asks for a part, the assistant finds it in the catalog and quotes it back.
 *
 * It is a prototype, so there is nothing to record yet -- this is the Figma
 * frame animated, not a screen recording of something that runs. The movement
 * is all CSS keyframes (see "The chat replay" in globals.css); the only
 * JavaScript is the clock that decides which beat we are on.
 */

type CssVars = CSSProperties & Record<`--${string}`, string | number>;

/* Hidroaliado's palette, not the site's. A picture of someone else's app has
 * to look the same in both themes, so these are set here rather than taken
 * from the theme, where every colour flips (see the note in globals.css). */
const PALETTE: CssVars = {
  "--chat-page": "#f7f7f7",
  "--chat-ink": "#1b1b1b",
  "--chat-muted": "#777e84",
  "--chat-faint": "#84868b",
  "--chat-brand": "#24a6db",
  "--chat-mine": "#2c64e3",
  "--chat-mine-time": "#8bb6fa",
  "--chat-field": "#edeff3",
  "--chat-field-ink": "#7c7f89",
};

/** Milliseconds a character: slow enough to read, fast enough to be typing. */
const KEYSTROKE = 42;

/* The replay, beat by beat: how long each one stays before the next. Retiming
 * the conversation means changing these numbers and nothing else. */
const HOLD = [700, 2300, 450, 1200, 700, 1700, 1000, 4600];

/* Names for the positions in HOLD, so the thread below reads as a
 * conversation rather than as a list of numbers. */
const TYPING = 1;
const ASKED = 2;
const THINKING = 3;
const ANSWERED = 4;
const OFFERED = 5;
const THINKING_AGAIN = 6;
const FOLLOWED_UP = 7;

/** Which beat we are on, and how much of the question has been typed. The two
 *  are one piece of state because the clock that moves the beat on is also the
 *  one that has to empty the keyboard. */
type Moment = { beat: number; strokes: number };

const START: Moment = { beat: 0, strokes: 0 };

const STILL = "(prefers-reduced-motion: reduce)";

function readStill(): boolean {
  return globalThis.matchMedia(STILL).matches;
}

function watchStill(onChange: () => void) {
  const query = globalThis.matchMedia(STILL);
  query.addEventListener("change", onChange);
  return () => {
    query.removeEventListener("change", onChange);
  };
}

/** Whether the reader has asked for less motion. Subscribed rather than read
 *  once, so the server's answer (no) and the first client render agree, and so
 *  it follows the setting if it changes. */
function usePrefersStill(): boolean {
  return useSyncExternalStore(watchStill, readStill, () => false);
}

/** Whether the element is on screen. The replay runs on a loop, and there is
 *  no reason for it to run where nobody is looking. */
function useOnScreen(target: RefObject<HTMLDivElement | null>): boolean {
  const [onScreen, setOnScreen] = useState(false);

  useEffect(() => {
    const element = target.current;
    const watcher = new IntersectionObserver(
      (entries) => {
        setOnScreen(entries.some((entry) => entry.isIntersecting));
      },
      { threshold: 0.3 },
    );
    if (element !== null) watcher.observe(element);
    return () => {
      watcher.disconnect();
    };
  }, [target]);

  return onScreen;
}

/**
 * Walks the conversation on a loop while the phone is on screen, which is all
 * it does unasked: it starts when the reader reaches it and stops when they
 * leave it behind.
 *
 * Who decides is `choice`. While nobody has touched the button it is `null`
 * and the system setting decides: a reader who asked for less motion is handed
 * the finished conversation, standing still, because the thread is the point
 * and the replay is the flourish. Press the button and their choice takes
 * over, entrances included -- which is why `motion-still` comes off with it.
 */
function useReplay() {
  const screen = useRef<HTMLDivElement>(null);
  const still = usePrefersStill();
  const onScreen = useOnScreen(screen);
  const [moment, setMoment] = useState(START);
  const [choice, setChoice] = useState<boolean | null>(null);

  const untouched = choice === null;
  const playing = choice ?? !still;
  const running = onScreen && playing;
  /* Shown finished, rather than paused partway: the two are different states
     and only this one skips to the end. A pause the reader asked for freezes
     the conversation where it stands. */
  const settled = untouched && still;
  const beat = settled ? FOLLOWED_UP : moment.beat;
  // The question has already been sent by then, so the field is back to its
  // placeholder rather than still holding what was typed.
  const typed = settled ? "" : QUESTION.slice(0, moment.strokes);

  function toggle() {
    setChoice(!playing);
  }

  useEffect(() => {
    const id = running
      ? setTimeout(() => {
          setMoment((was) => ({ beat: (was.beat + 1) % HOLD.length, strokes: 0 }));
        }, HOLD[moment.beat])
      : undefined;
    return () => {
      clearTimeout(id);
    };
  }, [running, moment.beat]);

  useEffect(() => {
    const id =
      running && moment.beat === TYPING
        ? setInterval(() => {
            setMoment((was) => ({ ...was, strokes: Math.min(was.strokes + 1, QUESTION.length) }));
          }, KEYSTROKE)
        : undefined;
    return () => {
      clearInterval(id);
    };
  }, [running, moment.beat]);

  return { screen, beat, typed, playing, untouched, toggle };
}

/**
 * The messages, anchored to the bottom the way a thread is: a new one pushes
 * the older ones up and off the top rather than filling downwards.
 *
 * Each reply from the assistant keeps the dots and the message it becomes in
 * the same row, so the box is never torn down and built again between them.
 */
function Thread({ beat }: { beat: number }) {
  return (
    /* The fade at the top is not decoration: a full thread is taller than the
       screen, and without it the oldest message is chopped off mid-line at the
       edge instead of disappearing under the header. */
    <div className="flex min-h-0 flex-1 flex-col justify-end overflow-hidden mask-[linear-gradient(to_bottom,transparent,black_28px)] pb-[10px]">
      {beat >= ASKED && (
        <Arriving>
          {/* The day only opens once there is something in it, so the chip
              arrives with the first message rather than waiting for one. */}
          <div className="flex flex-col gap-[12px]">
            <DayMark />
            <FromCustomer />
          </div>
        </Arriving>
      )}

      {beat >= THINKING && (
        <Arriving>
          {beat >= ANSWERED ? (
            <Says at="11:18">Claro, te comparto algunas marcas con sus precios.</Says>
          ) : (
            <Thinking />
          )}
        </Arriving>
      )}

      {beat >= OFFERED && (
        <Arriving>
          <div className="flex gap-[7px] pl-[59px]">
            {OFFERS.map((offer, index) => (
              <Offer key={offer.brand} {...offer} delay={index * 140} />
            ))}
          </div>
        </Arriving>
      )}

      {beat >= THINKING_AGAIN && (
        <Arriving>
          {beat >= FOLLOWED_UP ? (
            <Says at="11:20">¿Te gustaría que te cotizara algún otro material?</Says>
          ) : (
            <Thinking />
          )}
        </Arriving>
      )}
    </div>
  );
}

/* The same quiet button the hero uses for the resume, which is the right
 * weight for this: a control under a figure, not a call to action. Fixed
 * width, so the phone above it does not shift when the word changes. */
function PlayPause({ playing, onToggle }: { playing: boolean; onToggle: () => void }) {
  return (
    <button
      type="button"
      onClick={onToggle}
      className="flex h-9 w-24 cursor-pointer items-center justify-center gap-1.5 rounded-xl text-sm font-medium tracking-tighter text-zinc-600 transition-colors select-none hover:bg-zinc-100 hover:text-zinc-900"
    >
      {playing ? <PauseIcon className="size-4" /> : <PlayIcon className="size-4" />}
      {playing ? "Pause" : "Play"}
    </button>
  );
}

export function HidroaliadoChat() {
  const { screen, beat, typed, playing, untouched, toggle } = useReplay();

  return (
    <div className="flex flex-col items-center gap-3">
      <div
        ref={screen}
        style={PALETTE}
        aria-hidden
        className={cn(
          // The hairline is ours, not the app's: the phone is almost the same
          // grey as the page, and without an edge it dissolves into it.
          "flex aspect-402/874 w-full max-w-[402px] flex-col overflow-hidden rounded-[44px] border border-line bg-(--chat-page) select-none",
          untouched && "motion-still",
          !playing && "motion-paused",
        )}
      >
        <StatusBar />
        <ChatHeader />
        <Thread beat={beat} />
        <Composer typed={typed} />
        <HomeIndicator />
      </div>

      <PlayPause playing={playing} onToggle={toggle} />
    </div>
  );
}
