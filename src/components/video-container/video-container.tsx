"use client";

import { useRef, type ChangeEvent, type ReactNode } from "react";

import { cn } from "@/lib/utils";

import { PauseIcon, PlayIcon } from "./player-icons";
import { clock, useAutoPlay, usePlayer } from "./use-player";

/* A video in the same rounded frame the other media on a project page sit in,
 * with controls of our own instead of the browser's: every browser draws its
 * native ones differently, and on a portfolio page that is the one element
 * that would look like it came from somewhere else.
 *
 * Everything drawn on the picture is white or black, never zinc. The picture
 * does not change with the theme, so a colour that flips would go invisible in
 * one of them (see the note in globals.css). The caption sits below the frame,
 * on the page, so there zinc is right. */

/* A real <input type="range">: dragging, arrow keys, Home/End and the screen
 * reader all come with it. The played part of the track is a gradient whose
 * stop moves with the video. */
function Scrubber({
  at,
  length,
  onSeek,
}: {
  at: number;
  length: number;
  onSeek: (event: ChangeEvent<HTMLInputElement>) => void;
}) {
  const percent = length > 0 ? (at / length) * 100 : 0;

  return (
    <input
      type="range"
      min={0}
      max={length > 0 ? length : 1}
      step="any"
      value={at}
      onChange={onSeek}
      aria-label="Seek"
      style={{
        backgroundImage: `linear-gradient(to right, white ${percent}%, transparent ${percent}%)`,
      }}
      className="h-1 w-full cursor-pointer appearance-none rounded-full bg-white/25 outline-offset-4 outline-white focus-visible:outline-2 [&::-moz-range-thumb]:size-3 [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:border-0 [&::-moz-range-thumb]:bg-white [&::-webkit-slider-thumb]:size-3 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-white"
    />
  );
}

/* The round button at the left of the bar. The circle is what shows the
 * hover: the icon alone is too small a target to light up legibly. */
function PlayButton({ playing, onToggle }: { playing: boolean; onToggle: () => void }) {
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={playing ? "Pause" : "Play"}
      className="grid size-7 shrink-0 cursor-pointer place-items-center rounded-full text-white transition-colors hover:bg-white/25 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
    >
      {playing ? <PauseIcon className="size-4" /> : <PlayIcon className="size-4" />}
    </button>
  );
}

/* Covers the whole picture, so a click anywhere plays and pauses the way a
 * video is expected to. While playing the button is still there but see
 * through; the badge inside it is the part you can see. */
function PlayBadge({ playing, onToggle }: { playing: boolean; onToggle: () => void }) {
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={playing ? "Pause" : "Play"}
      className="absolute inset-0 grid cursor-pointer place-items-center"
    >
      <span
        className={cn(
          "grid size-18 place-items-center rounded-full bg-black/45 text-white backdrop-blur-sm transition duration-200",
          playing ? "scale-90 opacity-0" : "opacity-100",
        )}
      >
        <PlayIcon className="size-11" />
      </span>
    </button>
  );
}

/* The bar along the bottom: the button, the track, and how far along we are.
 * It sits on its own gradient so the controls stay legible over a bright
 * frame of the video.
 *
 * While the video runs the bar gets out of the way and the picture is all
 * there is; it comes back on hover, and whenever the video is paused. It
 * also comes back on `group-focus-within`, because a control that has the
 * keyboard focus but cannot be seen is a trap. `pointer-events-none` is what
 * lets a click land on the picture behind it while it is hidden -- on a
 * touch screen, where there is no hover, that tap pauses the video and so
 * brings the bar back. */
function ControlBar({ player }: { player: ReturnType<typeof usePlayer> }) {
  return (
    <div
      className={cn(
        "absolute inset-x-3 bottom-3 mx-auto flex max-w-105 items-center gap-2.5 rounded-full bg-black/45 py-1 pr-3 pl-1 backdrop-blur-sm transition duration-200",
        player.playing &&
          "pointer-events-none opacity-0 group-focus-within:pointer-events-auto group-focus-within:opacity-100 group-hover:pointer-events-auto group-hover:opacity-100",
      )}
    >
      <PlayButton playing={player.playing} onToggle={player.toggle} />
      <Scrubber at={player.at} length={player.length} onSeek={player.seek} />
      <span className="shrink-0 font-mono text-xs text-white/75 tabular-nums">
        {clock(player.at)} / {clock(player.length)}
      </span>
    </div>
  );
}

export type VideoContainerProps = {
  /** Path under `public/`, e.g. "/videos/panel.mp4". */
  src: string;
  /** Still frame shown before the first play. Without one the browser shows
   *  the first frame, which on a screen recording is often blank. */
  poster?: string;
  /** A WebVTT file, for a video with speech in it. */
  captions?: string;
  /** The line under the frame. Left out, there is no caption. */
  disclaimer?: ReactNode;
  /** Goes on the frame: use it for an aspect ratio other than 16/9. */
  className?: string;
  /** On by default: every video on the site is a silent loop. */
  loop?: boolean;
};

export function VideoContainer({
  src,
  poster,
  captions,
  disclaimer,
  className,
  loop = true,
}: VideoContainerProps) {
  const player = usePlayer();
  const frame = useRef<HTMLDivElement>(null);
  const near = useAutoPlay(player, frame);

  return (
    <figure className="flex flex-col gap-2">
      <div
        ref={frame}
        className={cn(
          "group relative overflow-hidden rounded-xl bg-zinc-900",
          className ?? "aspect-video",
        )}
      >
        {/* A silent screen recording has nothing to caption, and a made-up
            track would be worse than none. Pass `captions` for a video that
            does have speech; the rule cannot tell the two apart. */}
        {/* eslint-disable-next-line jsx-a11y/media-has-caption */}
        <video
          ref={player.video}
          src={near ? src : undefined}
          poster={poster}
          loop={loop}
          muted
          playsInline
          preload={near ? "metadata" : "none"}
          className="size-full object-contain"
          {...player.bind}
        >
          {captions !== undefined && <track kind="captions" src={captions} default />}
        </video>

        <PlayBadge playing={player.playing} onToggle={player.toggle} />

        <ControlBar player={player} />
      </div>

      {disclaimer !== undefined && (
        <figcaption className="mt-4 text-center text-xs text-zinc-400">{disclaimer}</figcaption>
      )}
    </figure>
  );
}
