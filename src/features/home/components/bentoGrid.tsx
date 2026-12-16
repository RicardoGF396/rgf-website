import Link from "next/link";

import { PROJECT_CARD_SIZES, ProjectCover } from "@/components/project-cover/project-cover";
import { PROJECT_OPEN, projectHref, projects, type Project } from "@/lib/projects";
import { cn } from "@/lib/utils";

// Where each project sits on the grid, keyed by slug. On large screens the tiles
// are placed by hand, all square to the axis (nothing tilted), but staggered by
// size and height: the biggest sits centred and tall and rises above the rest; a
// square sits on each side, dropped so their feet line up under it; a wide tile
// and a square close it off along the bottom. The empty corners are deliberate.
// On small screens it collapses to the biggest over a tidy pair of rows. A
// project with no entry here falls back to a single cell.
const LAYOUT: Record<string, string> = {
  // Biggest: centred and tall, rising above the side tiles.
  hidroaliado:
    "sm:col-span-2 sm:row-span-2 lg:col-start-2 lg:col-span-2 lg:row-start-1 lg:row-span-5",
  // Left square, dropped so its foot lines up under the big tile.
  "rgf-ds": "lg:col-start-1 lg:row-start-3 lg:row-span-3",
  // Right square, same height band as the left one.
  wicode: "lg:col-start-4 lg:row-start-3 lg:row-span-3",
  // Bottom row, split in half.
  naveo: "lg:col-start-1 lg:col-span-2 lg:row-start-6 lg:row-span-3",
  "aldama-home": "lg:col-start-3 lg:col-span-2 lg:row-start-6 lg:row-span-3",
};

// The cover draws the whole tile, border included, and morphs into the banner
// of the project page (see project-cover.tsx).
function BentoCard({
  project,
  className,
  index,
}: {
  project: Project;
  className?: string;
  index: number;
}) {
  return (
    <Link
      href={projectHref(project)}
      // Resolve the project page ahead of the click, so the cover has a
      // rendered banner to morph into (see app/projects/[slug]/page.tsx).
      prefetch
      transitionTypes={[PROJECT_OPEN]}
      aria-label={`${project.name}, ${project.category}`}
      // Each tile settles in a touch after the one before it.
      style={{ animationDelay: `${index * 70}ms` }}
      className={cn(
        "group relative tile-enter cursor-pointer rounded-2xl transition-transform duration-300 ease-out will-change-transform lg:hover:scale-[1.015]",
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
      <div className="grid auto-rows-[14rem] grid-cols-1 gap-5 py-6 sm:grid-cols-2 sm:gap-7 lg:auto-rows-[4.5rem] lg:grid-cols-4 lg:gap-x-6 lg:gap-y-4">
        {projects.map((project, index) => (
          <BentoCard
            key={project.slug}
            project={project}
            className={LAYOUT[project.slug]}
            index={index}
          />
        ))}
      </div>
      <p className="text-right text-xs text-zinc-400">Own projects</p>
    </div>
  );
}
