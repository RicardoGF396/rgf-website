import type { MetadataRoute } from "next";

import { siteConfig } from "@/config/site";

/* Everything is open, on purpose.
 *
 * This is a portfolio: being read by GPTBot, ClaudeBot, PerplexityBot and the
 * rest is the point, not a leak. A single `*` rule already allows them, so
 * there is nothing to list bot by bot — the day one of them needs blocking,
 * add a rule for that user agent here. */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${siteConfig.url}/sitemap.xml`,
    host: siteConfig.url,
  };
}
