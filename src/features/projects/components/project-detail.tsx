import Link from "next/link";

import { PROJECT_CARD_SIZES, ProjectCover } from "@/components/project-cover/project-cover";
import { Container } from "@/components/ui/container";
import { nextProject, PROJECT_CLOSE, type Project } from "@/lib/projects";

import { projectContent } from "../content";
import { Text } from "./blocks";
import { NextProject } from "./next-project";
import { ProjectToc } from "./project-toc";

// The banner is as wide as the page's text column.
const BANNER_SIZES = "(min-width: 768px) 720px, 100vw";

// A page laid out like a document: a banner across the text column, the
// project's icon straddling its bottom-left corner, then the title and the
// project's own write-up. The banner and the icon morph in from the card that
// was clicked (project-cover.tsx).
//
// Everything else here is new, so it fades in around them. The back link and
// the body are given a `view-transition-name` for that: it lifts each one onto
// its own layer, where globals.css times its entrance. The back link keeps one
// name on every project, so it stays put when moving from one to the next; the
// body is named per project, so one leaves and the other arrives.
export function ProjectDetail({ project }: { project: Project }) {
  const next = nextProject(project);
  // The write-up is the project's own component (see ../content).
  const Content = projectContent[project.slug];
  const body = { viewTransitionName: `project-content-${project.slug}` };

  return (
    <article className="pt-4 pb-10 sm:pt-6">
      <Container>
        <div className="relative h-48 rounded-xl sm:h-64">
          <ProjectCover
            project={project}
            variant="banner"
            sizes={BANNER_SIZES}
            placeholderSizes={PROJECT_CARD_SIZES}
            preload
          />
          <Link
            href="/"
            transitionTypes={[PROJECT_CLOSE]}
            className="absolute top-3 left-3 flex items-center gap-1.5 rounded-xl border border-line bg-surface px-3 py-1 text-sm font-medium tracking-tighter text-zinc-600 shadow-xs transition-colors [view-transition-name:project-back] hover:text-zinc-900"
          >
            <span aria-hidden="true">←</span>
            Back
          </Link>
        </div>

        {/* `data-toc-source`: where the index looks for the page's sections. */}
        <div data-toc-source className="[view-transition-class:project-content]" style={body}>
          {/* The top padding clears the half of the icon that hangs below the banner. */}
          <div className="flex flex-col gap-1 pt-14 pb-8">
            <h1 className="text-3xl font-semibold tracking-tighter text-zinc-800">
              {project.name}
            </h1>
            <p className="text-sm font-medium text-zinc-400">{project.category}</p>
          </div>
          <div className="flex flex-col gap-6">
            {Content ? <Content /> : <Text>{project.summary}</Text>}
          </div>

          {next && <NextProject project={next} />}
        </div>
      </Container>

      <ProjectToc introLabel="Intro" />
    </article>
  );
}
