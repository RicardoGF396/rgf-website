import type { MetadataRoute } from "next";

import { siteConfig } from "@/config/site";
import { projects } from "@/lib/projects";

/* Every page, so a crawler never has to find `/projects/*` by walking links.
 *
 * No `lastModified`: it would have to be either a hardcoded date that goes
 * stale or `new Date()`, which is a lie about when the page changed. Crawlers
 * fall back to their own schedule, which is the honest answer here. */
export default function sitemap(): MetadataRoute.Sitemap {
  const pages = [
    { path: "/", priority: 1 },
    { path: "/about", priority: 0.9 },
    { path: "/lab", priority: 0.5 },
    ...projects.map((project) => ({ path: `/projects/${project.slug}`, priority: 0.7 })),
  ];

  return pages.map((page) => ({
    url: new URL(page.path, siteConfig.url).href,
    changeFrequency: "monthly" as const,
    priority: page.priority,
  }));
}
