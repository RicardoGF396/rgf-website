import type { ReactNode } from "react";

// Project pages sit outside the `(site)` group on purpose: no header and no
// footer here. A project reads like a document, and its last element is the
// way into the next one.
export default function ProjectsLayout({ children }: { children: ReactNode }) {
  return <main className="flex-1">{children}</main>;
}
