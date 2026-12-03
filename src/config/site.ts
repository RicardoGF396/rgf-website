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

export type SiteConfig = {
  name: string;
  description: string;
  nav: NavItem[];
  links: SiteLinks;
};

export const siteConfig: SiteConfig = {
  name: "Ricardo GF",
  description: "Ricardo's Portfolio",
  nav: [
    { href: "/", label: "Home" },
    { href: "/about", label: "About" },
    { href: "/lab", label: "Lab" },
  ],
  links: {
    linkedin: "https://www.linkedin.com/in/ricardogf396/",
    github: "https://github.com/RicardoGF396",
    email: "ricardogf396@gmail.com",
    resume: "/Ricardo-Gonzalez-Flores-CV-EN.pdf",
  },
};
