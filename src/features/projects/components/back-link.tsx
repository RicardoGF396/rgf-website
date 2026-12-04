import Link from "next/link";

import { PROJECT_CLOSE } from "@/lib/projects";
import { cn } from "@/lib/utils";

const BUTTON =
  "flex size-9 items-center justify-center rounded-full border border-line bg-surface text-zinc-600 shadow-xs";

function Chevron() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="size-4"
    >
      <path d="m15 18-6-6 6-6" />
    </svg>
  );
}

// The way back to the home page: a chevron in a round button. A project page
// renders it twice, over the banner and above the index, and shows one or the
// other depending on the width of the window. Both carry the same
// `view-transition-name`, which is fine as long as only one is displayed.
// `data-back-link` is how globals.css finds it to take that name away while
// moving from one project to the next.
export function BackLink({ className }: { className?: string }) {
  return (
    <Link
      href="/"
      transitionTypes={[PROJECT_CLOSE]}
      aria-label="Back to home"
      data-back-link
      className={cn(
        BUTTON,
        "transition-colors [view-transition-name:project-back] hover:text-zinc-900",
        className,
      )}
    >
      <Chevron />
    </Link>
  );
}

/** What the back link looks like, without being one (see next-peek.tsx). */
export function BackMark({ className }: { className?: string }) {
  return (
    <span className={cn(BUTTON, className)}>
      <Chevron />
    </span>
  );
}
