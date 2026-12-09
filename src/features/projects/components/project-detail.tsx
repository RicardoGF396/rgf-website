import { ViewTransition } from "react";

import { Container } from "@/components/ui/container";
import {
  nextProject,
  previousProject,
  PROJECT_NEXT,
  PROJECT_PREVIOUS,
  type Project,
} from "@/lib/projects";

import { projectContent } from "../content";
import { PAGE_TOP } from "../lib/layout";
import { Text } from "./blocks";
import { NextProject } from "./next-project";
import { PreviousProject } from "./previous-project";
import { ProjectBanner } from "./project-banner";
import { ProjectToc } from "./project-toc";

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
//
// The back link sits above the index on wide windows (project-toc.tsx). There
// is no index on narrower ones, so there it sits on the banner instead.
//
// The page is one of a loop: scrolling past its end opens the next project,
// and scrolling up past its top opens the previous one. Two projects have
// nothing in common to morph, so on those navigations the page moves as a
// whole instead: the <ViewTransition> around it gives the page that leaves and
// the one that arrives a class per direction, which globals.css animates. On
// any other navigation it does nothing.
//
// The top of the page (its spacing and the banner's box) comes from
// ../lib/layout, because the page before shows a glimpse of it (next-peek.tsx).
const PAGE_SLIDE = {
  [PROJECT_NEXT]: "project-next",
  [PROJECT_PREVIOUS]: "project-previous",
  default: "none",
};

/** "https://www.naveo.mx/" reads better in a page as "naveo.mx". */
function hostOf(url: string): string {
  return new URL(url).host.replace(/^www\./u, "");
}

export function ProjectDetail({ project }: { project: Project }) {
  const next = nextProject(project);
  const previous = previousProject(project);
  // The write-up is the project's own component (see ../content).
  const Content = projectContent[project.slug];
  const body = { viewTransitionName: `project-content-${project.slug}` };

  return (
    <ViewTransition key={project.slug} enter={PAGE_SLIDE} exit={PAGE_SLIDE} default="none">
      <article className={next ? PAGE_TOP : `${PAGE_TOP} pb-10`}>
        {previous && <PreviousProject project={previous} />}
        <Container>
          <ProjectBanner project={project} />

          {/* `data-toc-source`: where the index looks for the page's sections. */}
          <div data-toc-source className="[view-transition-class:project-content]" style={body}>
            {/* The top padding clears the half of the icon that hangs below the banner. */}
            <div className="flex flex-col gap-1 pt-14 pb-8">
              <h1 className="text-3xl font-semibold tracking-tighter text-zinc-800">
                {project.name}
              </h1>
              <p className="text-sm font-medium text-zinc-400">{project.category}</p>
              {project.url !== undefined && (
                <a
                  href={project.url}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-1 w-fit text-sm font-medium text-zinc-500 underline decoration-line underline-offset-4 transition-colors hover:text-zinc-800 hover:decoration-zinc-400"
                >
                  {hostOf(project.url)} ↗
                </a>
              )}
            </div>
            <div className="flex flex-col gap-6">
              {Content ? <Content /> : <Text>{project.summary}</Text>}
            </div>
          </div>
        </Container>

        {next && <NextProject project={next} />}

        <ProjectToc introLabel="Intro" />
      </article>
    </ViewTransition>
  );
}
