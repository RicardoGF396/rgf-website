export type ProjectImage = {
  /** The still. When `video` is set this is also its poster. */
  src: string;
  /** Natural size in pixels. Only the proportions matter. */
  width: number;
  height: number;
  /** When set, the cover plays this on a loop instead of showing the still. */
  video?: string;
  /**
   * Slides the crop up, as a percentage of the cover's own height, so a chosen
   * part of the picture lands at the bottom of the card. 0 (the default) keeps
   * it centred.
   */
  lift?: number;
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
  /**
   * The thing itself, live. Shown under the title on the project page, as the
   * bare host. Left out when there is nothing public to send a reader to.
   */
  url?: string;
};

// Shared (not feature code) because both the home bento grid and the project
// page read it, and features may not import each other.
export const projects: Project[] = [
  {
    slug: "rgf-ds",
    name: "RGF DS",
    category: "Design System · React library",
    cover: {
      src: "/proyects-cover/rgf-ds/ds-cover.jpg",
      width: 2284,
      height: 2041,
    },
    icon: "/proyects-cover/rgf-ds/logo-rgf-ds.svg",
    summary:
      "An accessible React component library I publish to npm, with docs, Storybook, and an MCP server that lets an AI agent build with it without reading the source.",
    url: "https://rgf-design-system.vercel.app",
  },
  {
    slug: "wicode",
    name: "wicode",
    category: "Agency site · Design + Build",
    cover: {
      src: "/proyects-cover/wicode/wicode-cover.jpg",
      width: 1056,
      height: 1200,
    },
    icon: "/proyects-cover/wicode/logo-wicode.svg",
    summary:
      "An agency site rebuilt from one scrolling page into nineteen, so it could take paid traffic in January and count what it brings.",
    url: "https://wicode-website-beta.vercel.app",
  },
  {
    slug: "hidroaliado",
    name: "Hidroaliado",
    category: "CRM + Website + App",
    cover: {
      src: "/proyects-cover/hidroaliado/banner-poster.jpg",
      video: "/proyects-cover/hidroaliado/banner-720.mp4",
      width: 1920,
      height: 1080,
    },
    icon: "/proyects-cover/hidroaliado/logo-hidroaliado.svg",
    summary:
      "A family hydraulics business taken online: a public catalog, ad campaigns, and a CRM I built to make sense of both.",
    url: "https://hidroaliado.com",
  },
  {
    slug: "naveo",
    name: "Naveo",
    category: "Logistics SaaS",
    cover: { src: "/proyects-cover/naveo/naveo-cover.jpeg", width: 2904, height: 1726 },
    icon: "/proyects-cover/naveo/logo-naveo.svg",
    summary:
      "Last-mile logistics for Mexican fleets: a command center on the web, an app for the driver, and a tracking page for whoever is waiting.",
    url: "https://naveo.mx",
  },
  {
    slug: "aldama-home",
    name: "Aldama Home",
    category: "Ecommerce",
    cover: {
      src: "/proyects-cover/aldama/aldama-cover.jpg",
      width: 1323,
      height: 1536,
      // Brings the dark sofa down behind the label, which is white.
      lift: 15,
    },
    icon: "/proyects-cover/aldama/logo-aldama.svg",
    summary:
      "A Shopify store built to turn paid traffic into sales, and the agency site that grew around it.",
    url: "https://aldamahome.com",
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
