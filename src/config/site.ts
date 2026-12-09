export type NavItem = {
  href: string;
  label: string;
  /** Shown in the nav but not navigable yet. */
  disabled?: boolean;
};

export type SiteLinks = {
  linkedin: string;
  github: string;
  email: string;
  /** The resume PDF, served from `public/`. */
  resume: string;
};

/**
 * Who the site is about.
 *
 * Separate from `name`, which is the brand on the header and in page titles.
 * A crawler needs the legal name, and it needs the profiles that corroborate
 * it: "Ricardo GF", "Cocho" and "Ricardo González Flores" are one person only
 * if something says so. `lib/person-schema.ts` is what says so.
 */
export type Person = {
  name: string;
  alternateName: string;
  jobTitle: string;
  /** A sentence for a machine to quote. Longer than a meta description. */
  bio: string;
  city: string;
  region: string;
  /** ISO 3166-1 alpha-2. */
  country: string;
  /** ISO 639-1, most fluent first. */
  languages: string[];
};

export type SiteConfig = {
  name: string;
  description: string;
  /** The one line on the home page, and on the card every app draws for a
   * shared link. One string so the two can never drift apart. */
  tagline: string;
  /** Canonical origin, no trailing slash. Everything machine-readable hangs off it. */
  url: string;
  person: Person;
  nav: NavItem[];
  links: SiteLinks;
};

export const siteConfig: SiteConfig = {
  name: "Ricardo GF",
  description:
    "UX/UI developer in León, Mexico. Five years designing interfaces in Figma and shipping them in production code — React, Next.js, Angular, Flutter and Swift.",
  tagline: "I code and design ideas into real products.",
  url: "https://www.ricardogf.com",
  person: {
    name: "Ricardo González Flores",
    alternateName: "Cocho",
    jobTitle: "UX/UI Developer",
    bio: "UX/UI developer with five years on both sides of the handoff: I design the interface in Figma and ship it in production code, on web (React, Next.js, Angular) and mobile (Flutter, React Native, Swift). I ran daily A/B testing at a US company, built the interfaces of a native iOS app in Swift, and in 2026 led the design team behind 12 platforms for the Government of Guanajuato, all on a shared component library.",
    city: "León",
    region: "Guanajuato",
    country: "MX",
    languages: ["es", "en"],
  },
  nav: [
    { href: "/", label: "Home" },
    { href: "/about", label: "About" },
    /* { href: "/lab", label: "Lab" }, */
  ],
  links: {
    linkedin: "https://www.linkedin.com/in/ricardogf396/",
    github: "https://github.com/RicardoGF396",
    email: "ricardogf396@gmail.com",
    resume: "/Ricardo-Gonzalez-Flores-CV-EN.pdf",
  },
};
