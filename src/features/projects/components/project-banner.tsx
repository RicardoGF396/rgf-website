import { PROJECT_CARD_SIZES, ProjectCover } from "@/components/project-cover/project-cover";
import type { Project } from "@/lib/projects";

import { BANNER_BOX, BANNER_SIZES } from "../lib/layout";
import { BackLink } from "./back-link";

// The banner across the top of a project page: the project's cover, which
// morphs in from the card that was clicked (project-cover.tsx), with the icon
// straddling its bottom-left corner. On windows too narrow for the index the
// back link sits on it (see project-detail.tsx).
export function ProjectBanner({ project }: { project: Project }) {
  return (
    <div className={BANNER_BOX}>
      <ProjectCover
        project={project}
        variant="banner"
        sizes={BANNER_SIZES}
        placeholderSizes={PROJECT_CARD_SIZES}
        preload
      />
      <BackLink className="absolute top-3 left-3 xl:hidden" />
    </div>
  );
}
