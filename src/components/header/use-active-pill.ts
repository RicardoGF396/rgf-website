import { useEffect, useRef, useState } from "react";

/** Where the pill has to sit, in pixels relative to the nav. */
export type PillRect = {
  left: number;
  width: number;
};

/**
 * Tracks the position and width of the nav's active link, so a single absolute
 * element can be slid on top of it instead of every link painting its own.
 *
 * Returns `animated: false` until the pill has been placed once, which is what
 * stops it sliding in from the left edge on first paint.
 *
 * `currentPath` is `string | null` because that is what `usePathname` returns.
 */
export function useActivePill(currentPath: string | null) {
  const navRef = useRef<HTMLElement>(null);
  const [pill, setPill] = useState<PillRect | null>(null);
  const [animated, setAnimated] = useState(false);

  // Re-measures on resize too, which covers the web font landing and the
  // label widths changing with it.
  useEffect(() => {
    const measure = () => {
      const nav = navRef.current;
      if (!nav) return;

      const links = Array.from(nav.querySelectorAll<HTMLElement>("[data-href]"));
      const active = links.find((link) => link.dataset.href === currentPath);
      setPill(active ? { left: active.offsetLeft, width: active.offsetWidth } : null);
    };

    measure();

    const observer = new ResizeObserver(measure);
    const nav = navRef.current;
    if (nav) observer.observe(nav);

    return () => {
      observer.disconnect();
    };
  }, [currentPath]);

  // Enable the transition one frame after the first placement.
  useEffect(() => {
    let frame = 0;

    if (pill && !animated) {
      frame = requestAnimationFrame(() => {
        setAnimated(true);
      });
    }

    return () => {
      if (frame) cancelAnimationFrame(frame);
    };
  }, [pill, animated]);

  return { navRef, pill, animated };
}
