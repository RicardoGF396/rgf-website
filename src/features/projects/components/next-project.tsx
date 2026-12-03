"use client";

import Link from "next/link";

import { ProjectCover } from "@/components/project-cover/project-cover";
import { PROJECT_OPEN, projectHref, type Project } from "@/lib/projects";

import { useScrollToContinue } from "../hooks/use-scroll-to-continue";

// The card is as wide as the page's text column.
const CARD_SIZES = "(min-width: 768px) 720px, 100vw";

// The last thing on a project page: a tall card of the project that comes
// next. The page ends with the whole card in view. Scrolling on from there is
// the confirmation: the bar fills while the reader keeps pushing against the
// end of the page, drains if they stop, and opens that project when it is full
// (see use-scroll-to-continue.ts). The card is also a plain link. Its cover is
// the same <ProjectCover> as everywhere else, so it flies up and becomes the
// banner of the page it opens.
export function NextProject({ project }: { project: Project }) {
  const sectionRef = useScrollToContinue<HTMLElement>(projectHref(project));
  const href = projectHref(project);

  return (
    <section
      ref={sectionRef}
      aria-label="Next project"
      className="mt-24 flex flex-col gap-3 [--pull-ms:0ms] [--pull:0]"
    >
      <div className="flex items-baseline justify-between text-xs font-medium text-zinc-400">
        <p>Next project</p>
        <p aria-hidden="true">Keep scrolling ↓</p>
      </div>

      {/* The hook sets where the bar should be and how long it takes to get there. */}
      <div aria-hidden="true" className="h-0.5 overflow-hidden rounded-full bg-zinc-200">
        <div className="h-full origin-left scale-x-(--pull) bg-zinc-800 transition-[scale] duration-(--pull-ms) ease-linear" />
      </div>

      <Link
        href={href}
        prefetch
        transitionTypes={[PROJECT_OPEN]}
        aria-label={`${project.name}, ${project.category}`}
        className="relative flex h-[70svh] min-h-80 flex-col overflow-hidden rounded-2xl border-8 border-frame bg-zinc-50 transition-colors hover:bg-zinc-100"
      >
        <div className="relative flex-1 overflow-hidden rounded-xl bg-surface">
          <ProjectCover project={project} variant="card" sizes={CARD_SIZES} />
        </div>
      </Link>
    </section>
  );
}
