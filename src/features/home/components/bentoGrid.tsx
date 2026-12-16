import Link from "next/link";

import { PROJECT_CARD_SIZES, ProjectCover } from "@/components/project-cover/project-cover";
import { PROJECT_OPEN, projectHref, projects, type Project } from "@/lib/projects";
import { cn } from "@/lib/utils";

// Where each project sits on the grid, in the order of `projects`. On large
// screens the tiles are placed by hand rather than flowed: the lead sits big in
// the top centre, the others scatter around it, each tilted a touch and nudged
// off the line so the whole thing reads as placed, not gridded. They straighten
// on hover. On small screens it collapses to the lead over a tidy pair of rows.
// A project past the fifth falls back to a single cell.
const LAYOUT = [
  // Lead — big, centred, top. Two columns wide, two rows tall.
  "sm:col-span-2 sm:row-span-2 lg:col-start-2 lg:col-span-2 lg:row-start-1 lg:row-span-2 lg:-rotate-1",
  // Top-left, dropped a little below the lead.
  "lg:col-start-1 lg:row-start-1 lg:translate-y-6 lg:rotate-2",
  // Mid-right, sitting at the lead's waist.
  "lg:col-start-4 lg:row-start-2 lg:-translate-y-4 lg:-rotate-2",
  // Bottom-left, wide.
  "lg:col-start-1 lg:col-span-2 lg:row-start-3 lg:translate-y-2 lg:rotate-1",
  // Bottom-right, wide, nudged down.
  "lg:col-start-3 lg:col-span-2 lg:row-start-3 lg:translate-y-7 lg:-rotate-[1.5deg]",
];

// The cover draws the whole tile, border included, and morphs into the banner
// of the project page (see project-cover.tsx).
function BentoCard({ project, className }: { project: Project; className?: string }) {
  return (
    <Link
      href={projectHref(project)}
      // Resolve the project page ahead of the click, so the cover has a
      // rendered banner to morph into (see app/projects/[slug]/page.tsx).
      prefetch
      transitionTypes={[PROJECT_OPEN]}
      aria-label={`${project.name}, ${project.category}`}
      className={cn(
        "group relative cursor-pointer rounded-2xl transition-transform duration-300 ease-out will-change-transform lg:hover:translate-y-0 lg:hover:scale-[1.015] lg:hover:rotate-0",
        className,
      )}
    >
      <ProjectCover project={project} variant="card" sizes={PROJECT_CARD_SIZES} />
    </Link>
  );
}

export function BentoGrid() {
  return (
    <div className="flex flex-col gap-1 px-3 py-4">
      <div className="grid auto-rows-[minmax(15rem,auto)] grid-cols-1 gap-5 py-6 sm:grid-cols-2 sm:gap-7 lg:grid-cols-4 lg:gap-x-10 lg:gap-y-12">
        {projects.map((project, index) => (
          <BentoCard key={project.slug} project={project} className={LAYOUT[index]} />
        ))}
      </div>
      <p className="text-right text-xs text-zinc-400">Own projects</p>
    </div>
  );
}
