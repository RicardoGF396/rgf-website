"use client";

import Link from "next/link";

import { PROJECT_PREVIOUS, projectHref, type Project } from "@/lib/projects";

import { useScrollToContinue } from "../hooks/use-scroll-to-continue";
import { BandBackdrop, BandCard } from "./project-band";

// The counterpart of <NextProject> at the top of the page: the same band,
// naming the project that comes before. It has no room of its own (a page
// should open on its banner, not on a way out), so it waits above the window
// and slides down as the reader keeps scrolling up against the top of the
// page; once it is fully in, that project opens.
//
// It is a real link, so the keyboard can reach it: focusing it brings it down.
export function PreviousProject({ project }: { project: Project }) {
  const bandRef = useScrollToContinue<HTMLDivElement>(projectHref(project), "up");
  const href = projectHref(project);

  return (
    // The box stays at the top of the window even while the band is out of
    // sight, so it lets clicks through to what is under it.
    <div
      ref={bandRef}
      className="pointer-events-none fixed inset-x-0 top-0 z-20 [--pull-ms:0ms] [--pull:0]"
    >
      <Link
        href={href}
        prefetch
        transitionTypes={[PROJECT_PREVIOUS]}
        className="group pointer-events-auto relative isolate flex translate-y-[calc((var(--pull)-1)*100%)] flex-col items-center gap-3 overflow-hidden px-6 py-5 shadow-lg transition-[translate] duration-(--pull-ms) ease-linear focus-visible:translate-y-0"
      >
        <BandBackdrop project={project} />
        <span aria-hidden="true" className="text-xs font-medium text-white/70">
          Keep scrolling ↑
        </span>
        <BandCard project={project} label="Previous project" />
      </Link>
    </div>
  );
}
