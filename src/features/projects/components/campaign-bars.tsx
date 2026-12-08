"use client";

import { useEffect, useRef, useState, type RefObject } from "react";

/*
 * What the Meta campaigns spent and what came back, drawn as bars read against
 * the biggest spend of the lot.
 *
 * The bars fill when the reader reaches them and then stay filled. It is a
 * chart, not a loop: replaying it every time the block scrolls past would be
 * noise, and a number that keeps redrawing itself is harder to read than one
 * that simply sits there.
 *
 * The figures live with the write-up (see ../content/hidroaliado.tsx); this
 * file only knows how to draw them.
 */

export type CampaignPhase = {
  /** The step of the funnel this group is: "Trust", "Sell"... */
  title: string;
  /** How it was bought: the objective, and what Meta charged for. */
  goal: string;
  rows: Array<{ name: string; spend: number; result: string; cost: string }>;
};

/** Milliseconds between one bar starting to fill and the next. */
const STEP = 70;

/** True once the element has been on screen, and true from then on. */
function useSeen(target: RefObject<HTMLDivElement | null>): boolean {
  const [seen, setSeen] = useState(false);

  useEffect(() => {
    const element = target.current;
    const watcher = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        setSeen(true);
        // Once is the whole point; there is nothing left to watch for.
        watcher.disconnect();
      },
      { threshold: 0.25 },
    );
    if (element !== null) watcher.observe(element);
    return () => {
      watcher.disconnect();
    };
  }, [target]);

  return seen;
}

/** The bars fill one after another down the whole block rather than phase by
 *  phase, so each phase picks up where everything above it left off. */
function barsAbove(phases: CampaignPhase[], index: number): number {
  return phases.slice(0, index).reduce((total, phase) => total + phase.rows.length, 0);
}

export function CampaignBars({ phases }: { phases: CampaignPhase[] }) {
  const block = useRef<HTMLDivElement>(null);
  const seen = useSeen(block);

  /* Every bar is measured against the biggest spend there was, so that one
     fills its track and the rest are to scale. Taken from the figures rather
     than written down, so it cannot drift out of step with them. */
  const widest = Math.max(...phases.flatMap((phase) => phase.rows.map((row) => row.spend)));

  return (
    // `motion-still` (globals.css): a reader who asked for less motion gets
    // the bars already drawn, with no fill to watch.
    <div ref={block} className="flex motion-still flex-col gap-5">
      {phases.map((phase, phaseIndex) => (
        <div key={phase.title} className="flex flex-col gap-2">
          <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
            <p className="text-sm font-semibold text-zinc-800">{phase.title}</p>
            <p className="text-xs text-zinc-500">{phase.goal}</p>
          </div>
          <ul className="flex flex-col gap-2">
            {phase.rows.map((row, rowIndex) => (
              <li key={row.name} className="flex flex-col gap-1">
                <div className="flex items-baseline justify-between gap-3">
                  <span className="text-xs font-medium text-zinc-700">{row.name}</span>
                  <span className="shrink-0 text-xs text-zinc-500">
                    {row.result} · {row.cost}
                  </span>
                </div>
                <div className="h-1.5 overflow-hidden rounded-full bg-border">
                  {/* Green is an accent, and accents do not turn over with the
                      theme the way zinc does, so this one says `dark:`. */}
                  <div
                    style={{
                      width: seen ? `${(row.spend / widest) * 100}%` : 0,
                      transitionDelay: `${(barsAbove(phases, phaseIndex) + rowIndex) * STEP}ms`,
                    }}
                    className="h-full rounded-full bg-green-600 transition-[width] duration-700 ease-out dark:bg-green-500"
                  />
                </div>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
