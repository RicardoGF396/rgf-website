export type ProjectImage = {
  src: string;
  /** Natural size in pixels. Only the proportions matter. */
  width: number;
  height: number;
};

export type Project = {
  slug: string;
  name: string;
  category: string;
  /** Cover image: the bento card thumbnail and the hero of the project page. */
  cover: ProjectImage;
  icon: string;
  /**
   * One line about the project: the page's meta description. The page itself
   * is written in `features/projects/content/<slug>.tsx`.
   */
  summary: string;
};

// Shared (not feature code) because both the home bento grid and the project
// page read it, and features may not import each other.
export const projects: Project[] = [
  {
    slug: "tombstone",
    name: "Tombstone",
    category: "CRM",
    cover: { src: "/pe-01.jpg", width: 736, height: 1308 },
    icon: "/dropbox-icon.webp",
    summary: "A CRM built as a personal project.",
  },
  {
    slug: "red-ventura",
    name: "Red Ventura",
    category: "Mobile App",
    cover: { src: "/pe-01.jpg", width: 736, height: 1308 },
    icon: "/dropbox-icon.webp",
    summary: "A mobile app built as a personal project.",
  },
  {
    slug: "aldama-home",
    name: "Aldama Home",
    category: "Ecommerce",
    cover: { src: "/pe-01.jpg", width: 736, height: 1308 },
    icon: "/dropbox-icon.webp",
    summary: "An ecommerce store built as a personal project.",
  },
];

export function findProject(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}

/**
 * The project after this one, wrapping around from the last to the first, so
 * reading on never reaches a dead end. Undefined when there is nothing else to
 * go to.
 */
export function nextProject(project: Project): Project | undefined {
  if (projects.length < 2) return undefined;
  const index = projects.findIndex((candidate) => candidate.slug === project.slug);
  return projects[(index + 1) % projects.length];
}

/** The project before this one, wrapping around from the first to the last. */
export function previousProject(project: Project): Project | undefined {
  if (projects.length < 2) return undefined;
  const index = projects.findIndex((candidate) => candidate.slug === project.slug);
  return projects[(index - 1 + projects.length) % projects.length];
}

export function projectHref(project: Project): string {
  return `/projects/${project.slug}`;
}

// Tags the navigation so the pages can tell "opening a project" from "going
// back", via <Link transitionTypes>.
export const PROJECT_OPEN = "project-open";
export const PROJECT_CLOSE = "project-close";
// Moving from one project page to another: past its end (next) or past its
// top (previous). The page slides in the direction of the scroll (globals.css).
export const PROJECT_NEXT = "project-next";
export const PROJECT_PREVIOUS = "project-previous";
