import Link from "next/link";

import { PROJECT_CARD_SIZES, ProjectCover } from "@/components/project-cover/project-cover";
import { PROJECT_OPEN, projectHref, projects, type Project } from "@/lib/projects";
import { cn } from "@/lib/utils";

// Where each project sits on the grid, in the order of `projects`. Five tiles:
// a square one that leads (two rows tall), then four half-width cards that fill
// the rest in pairs. A project past the fifth falls back to a single cell.
const SPANS = [
  "sm:col-span-2 sm:row-span-2",
  "lg:col-span-2",
  "lg:col-span-2",
  "lg:col-span-2",
  "lg:col-span-2",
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
      className={cn("group relative cursor-pointer rounded-2xl", className)}
    >
      <ProjectCover project={project} variant="card" sizes={PROJECT_CARD_SIZES} />
    </Link>
  );
}

export function BentoGrid() {
  return (
    <div className="flex flex-col gap-1 px-3 py-4">
      <div className="grid auto-rows-[minmax(16rem,auto)] grid-cols-1 gap-2 py-4 sm:grid-cols-2 lg:grid-cols-4">
        {projects.map((project, index) => (
          <BentoCard key={project.slug} project={project} className={SPANS[index]} />
        ))}
      </div>
      <p className="text-right text-xs text-zinc-400">Own projects</p>
    </div>
  );
}
