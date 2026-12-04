import type { ReactNode } from "react";

import { DownloadIcon, GitHubIcon, LinkedInIcon, MailIcon } from "@/components/ui/social-icons";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";

type ProfileLink = { label: string; href: string; icon: ReactNode; external: boolean };

const { links } = siteConfig;

const PROFILE_LINKS: ProfileLink[] = [
  {
    label: "LinkedIn",
    href: links.linkedin,
    icon: <LinkedInIcon className="size-5" />,
    external: true,
  },
  { label: "GitHub", href: links.github, icon: <GitHubIcon className="size-5" />, external: true },
  {
    label: "Email",
    href: `mailto:${links.email}`,
    icon: <MailIcon className="size-5" />,
    external: false,
  },
];

// No `border`: the edge is the `card-edge` ring, a gradient that is strongest
// along the bottom and fades toward the top. The fill runs the same way.
const BUTTON =
  "card-edge flex h-10 items-center justify-center rounded-xl bg-linear-to-t from-pill to-surface text-zinc-600 shadow-xs transition-colors hover:text-zinc-900";

const NEW_TAB = { target: "_blank", rel: "noreferrer" };

// Profile icons plus the resume download, shown under the welcome tagline.
export function AboutLinks({ className }: { className?: string }) {
  return (
    <div className={cn("flex flex-wrap items-center justify-center gap-2", className)}>
      {PROFILE_LINKS.map((link) => (
        <a
          key={link.label}
          href={link.href}
          aria-label={link.label}
          title={link.label}
          {...(link.external ? NEW_TAB : {})}
          className={cn(BUTTON, "w-10")}
        >
          {link.icon}
        </a>
      ))}
      <a href={links.resume} download className={cn(BUTTON, "gap-1.5 px-3 text-sm font-medium")}>
        <DownloadIcon className="size-4" />
        Resume
      </a>
    </div>
  );
}
