"use client";

import Link from "next/link";
import { useCallback, useRef } from "react";

import { PROJECT_NEXT, projectHref, type Project } from "@/lib/projects";

import { useScrollToContinue } from "../hooks/use-scroll-to-continue";
import { NextPeek } from "./next-peek";
import { BandBackdrop, BandCard } from "./project-band";

// The last thing on a project page: a band that names the project that comes
// next, on a blur of that project's colours, and under it the top of that
// project's page, cut off by the end of this one (next-peek.tsx). Scrolling on
// from there is the confirmation: the card fills while the reader keeps
// pushing against the end of the page, drains if they stop, and opens that
// project when it is full (see use-scroll-to-continue.ts). All of it is also a
// plain link.
//
// The next page then slides in from where its top is already showing, as if
// the scroll had simply gone on. How far that is from the top of the window is
// only known here, at the moment of leaving, so it is handed to the transition
// in globals.css as `--project-scroll` on the root element.
export function NextProject({ project }: { project: Project }) {
  const peekRef = useRef<HTMLDivElement>(null);
  const markPeek = useCallback(() => {
    const top = peekRef.current?.getBoundingClientRect().top ?? window.innerHeight;
    const distance = Math.min(Math.max(top, 0), window.innerHeight);
    document.documentElement.style.setProperty("--project-scroll", `${Math.round(distance)}px`);
  }, []);
  const sectionRef = useScrollToContinue<HTMLElement>(projectHref(project), "down", markPeek);
  const href = projectHref(project);

  return (
    <section
      ref={sectionRef}
      aria-label="Next project"
      className="mt-24 [--pull-ms:0ms] [--pull:0]"
    >
      <Link
        href={href}
        prefetch
        transitionTypes={[PROJECT_NEXT]}
        onClick={markPeek}
        className="group block"
      >
        <span className="relative isolate flex flex-col items-center gap-4 overflow-hidden px-6 pt-24 pb-20">
          <BandBackdrop project={project} fade="both" />
          <BandCard project={project} label="Next project" />
          <span aria-hidden="true" className="text-xs font-medium text-white/70">
            Keep scrolling ↓
          </span>
        </span>
        <NextPeek ref={peekRef} project={project} />
      </Link>
    </section>
  );
}
