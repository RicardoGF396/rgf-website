"use client";

import { useEffect, useLayoutEffect, useRef, useState, type MouseEvent } from "react";

import { cn } from "@/lib/utils";

import { BackLink } from "./back-link";

// The index of a project page, sitting just left of the text column: one
// entry per section, with the one being read highlighted. Clicking an entry
// scrolls to it. The way back to the home page sits on top of it.
//
// The entries are not declared anywhere. A project's write-up is free-form JSX
// (see ../content), so the index reads the page instead: every `h2` with an
// `id` inside the element marked `data-toc-source` becomes an entry. The
// <Section> block produces exactly that; a hand-written `<h2 id="...">` joins
// in too.

type Entry = { id: string; title: string; heading: HTMLElement };

// The entry before the first section: the top of the page.
const INTRO = "";

// A section counts as "being read" once its heading has scrolled above this
// fraction of the viewport's height.
const READING_LINE = 0.35;

function readEntries(source: Element): Entry[] {
  return Array.from(source.querySelectorAll<HTMLElement>("h2[id]"), (heading) => ({
    id: heading.id,
    title: heading.textContent,
    heading,
  }));
}

function sameEntries(a: Entry[], b: Entry[]): boolean {
  return (
    a.length === b.length &&
    a.every((entry, i) => entry.heading === b[i].heading && entry.title === b[i].title)
  );
}

// The last section whose heading is above the reading line, or the intro. At
// the end of the page it is the last section, which may be too short for its
// heading to ever get that high.
function currentId(entries: Entry[]): string {
  const atEnd = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
  const last = entries.at(-1);
  if (atEnd && last && window.scrollY > 0) return last.id;

  const line = window.innerHeight * READING_LINE;
  let current = INTRO;
  for (const entry of entries) {
    if (entry.heading.getBoundingClientRect().top <= line) current = entry.id;
  }
  return current;
}

function scrollBehavior(): ScrollBehavior {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth";
}

// Finds the page's sections and keeps track of the one being read.
function useSections(navRef: React.RefObject<HTMLElement | null>) {
  const [entries, setEntries] = useState<Entry[]>([]);
  const [activeId, setActiveId] = useState(INTRO);

  // Before paint, so the index is already there when the page first shows
  // (and is part of the page transition instead of popping in after it).
  useLayoutEffect(() => {
    const source = navRef.current?.closest("article")?.querySelector("[data-toc-source]");
    if (!source) return () => {};

    const scan = () => {
      const next = readEntries(source);
      setEntries((previous) => (sameEntries(previous, next) ? previous : next));
    };
    scan();

    // The write-up can change under a mounted index (editing it in development).
    const observer = new MutationObserver(scan);
    observer.observe(source, { childList: true, subtree: true, characterData: true });
    return () => {
      observer.disconnect();
    };
  }, [navRef]);

  useEffect(() => {
    const update = () => {
      setActiveId(currentId(entries));
    };
    update();

    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [entries]);

  return { entries, activeId };
}

// The scrolling is done by hand rather than left to the `#id` link: pages kept
// alive in history can hold a heading with the same id, and the browser would
// pick whichever comes first in the document.
function toTop(event: MouseEvent) {
  event.preventDefault();
  window.scrollTo({ top: 0, behavior: scrollBehavior() });
}

function toSection(heading: HTMLElement) {
  return (event: MouseEvent) => {
    event.preventDefault();
    heading.scrollIntoView({ behavior: scrollBehavior(), block: "start" });
  };
}

function TocLink({
  href,
  active,
  onClick,
  children,
}: {
  href: string;
  active: boolean;
  onClick: (event: MouseEvent) => void;
  children: React.ReactNode;
}) {
  return (
    <a
      href={href}
      aria-current={active ? "location" : undefined}
      onClick={onClick}
      className={cn(
        "block transition-colors",
        active ? "font-medium text-zinc-900" : "text-zinc-400 hover:text-zinc-700",
      )}
    >
      {children}
    </a>
  );
}

export function ProjectToc({ introLabel }: { introLabel: string }) {
  const navRef = useRef<HTMLElement>(null);
  const { entries, activeId } = useSections(navRef);

  return (
    <div
      // Anchored to the column, not to the window: its right edge stays 30rem
      // left of the page's centre on any screen. That is half the text column
      // (22.5rem), plus how far wide media reaches out of it (6rem), plus a
      // 1.5rem gap. The box is only as wide as its longest entry, so the
      // entries end at that edge instead of floating in a fixed-width box, and
      // on narrower windows it shrinks to what is left of the margin. The
      // padding (undone by the margin) keeps the button's shadow from being
      // clipped by the scroll box. `data-project-toc`: globals.css keeps the
      // index in place while the page moves on to another project.
      data-project-toc
      className="fixed top-8 right-[calc(50%+30rem)] -m-1 hidden max-h-[calc(100svh-4rem)] w-max max-w-[min(11rem,calc(50vw-31rem))] overflow-y-auto p-1 xl:block"
    >
      <BackLink className="mb-6" />
      <nav ref={navRef} aria-label="On this page">
        {entries.length > 0 && (
          <ul className="flex flex-col gap-3 text-sm">
            <li>
              <TocLink href="#" active={activeId === INTRO} onClick={toTop}>
                {introLabel}
              </TocLink>
            </li>
            {entries.map((entry) => (
              <li key={entry.id}>
                <TocLink
                  href={`#${entry.id}`}
                  active={activeId === entry.id}
                  onClick={toSection(entry.heading)}
                >
                  {entry.title}
                </TocLink>
              </li>
            ))}
          </ul>
        )}
      </nav>
    </div>
  );
}
