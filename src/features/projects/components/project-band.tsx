import Image from "next/image";

import type { Project } from "@/lib/projects";

// The two pieces the "next project" and "previous project" bands are made of.
//
// Neither is a <ProjectCover>, on purpose: a cover carries view-transition
// names, and a second named picture of a project would fly back to the home
// page next to the one that is actually open.

// The band's background: the project's own cover, blurred until only its
// colours are left, with a tint so white text stays legible on any picture.
// `fade` dissolves its top edge into the page, or both its edges.
export function BandBackdrop({ project, fade }: { project: Project; fade?: "top" | "both" }) {
  return (
    <span aria-hidden="true" className="absolute inset-0 -z-10 overflow-hidden">
      <Image
        src={project.cover.src}
        alt=""
        fill
        sizes="100vw"
        className="scale-150 object-cover blur-2xl saturate-150"
      />
      <span className="absolute inset-0 bg-black/30" />
      {fade !== undefined && (
        <span className="absolute inset-x-0 top-0 h-2/5 bg-linear-to-b from-page to-transparent" />
      )}
      {fade === "both" && (
        <span className="absolute inset-x-0 bottom-0 h-1/3 bg-linear-to-t from-page to-transparent" />
      )}
    </span>
  );
}

// A pane of frosted glass with the project's icon and name. It fills from the
// left with the `--pull` of the band it sits in (use-scroll-to-continue.ts).
// It sits on a picture, so its text is white in both themes.
export function BandCard({ project, label }: { project: Project; label: string }) {
  return (
    <span className="relative flex items-center gap-3 overflow-hidden rounded-3xl border border-white/20 bg-white/10 py-3 pr-6 pl-3 shadow-lg backdrop-blur-xl">
      <span
        aria-hidden="true"
        className="absolute inset-0 origin-left scale-x-(--pull) bg-white/20 transition-[scale] duration-(--pull-ms) ease-linear"
      />
      <span className="relative size-12 shrink-0 overflow-hidden rounded-2xl bg-amber-600">
        <Image src={project.icon} alt="" fill sizes="48px" className="object-cover" />
      </span>
      <span className="relative flex flex-col items-start text-left">
        <span className="text-xs font-medium text-white/70">{label}</span>
        <span className="text-xl font-semibold tracking-tighter text-white underline-offset-4 group-hover:underline sm:text-2xl">
          {project.name}
        </span>
      </span>
    </span>
  );
}
