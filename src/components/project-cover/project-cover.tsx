import Image from "next/image";
import { ViewTransition, type CSSProperties } from "react";

import type { Project } from "@/lib/projects";
import { cn } from "@/lib/utils";

type CssVars = CSSProperties & Record<`--${string}`, string | number>;

type Variant = "card" | "banner";

export const PROJECT_CARD_SIZES = "(min-width: 640px) 50vw, 100vw";

export function ProjectCover({
  project,
  variant,
  sizes,
  placeholderSizes,
  preload = false,
}: {
  project: Project;
  variant: Variant;
  sizes: string;
  placeholderSizes?: string;
  preload?: boolean;
}) {
  const { slug } = project;
  const coverName = `project-cover-${slug}`;
  const root: CssVars = { "--vt-name": coverName };
  const frame: CssVars = { "--vt-name": `project-frame-${slug}` };

  return (
    <ViewTransition name={coverName} share="project-cover" default="none">
      <div className="absolute inset-0 rounded-[inherit] project-cover-root" style={root}>
        <div
          className="@container-size absolute inset-0 overflow-clip rounded-[inherit] bg-zinc-100 project-cover-frame"
          style={frame}
        >
          <CoverPicture
            project={project}
            sizes={sizes}
            placeholderSizes={placeholderSizes}
            preload={preload}
          />
          {/*  {variant === "card" && <CoverShade slug={slug} />} */}
        </div>
        <CoverBadge project={project} variant={variant} />
      </div>
    </ViewTransition>
  );
}

function CoverPicture({
  project,
  sizes,
  placeholderSizes,
  preload,
}: {
  project: Project;
  sizes: string;
  placeholderSizes: string | undefined;
  preload: boolean;
}) {
  const { cover, slug } = project;
  const picture: CssVars = {
    "--cover-ratio": cover.width / cover.height,
    "--cover-lift": `${cover.lift ?? 0}%`,
    "--vt-name": `project-image-${slug}`,
  };

  return (
    <div className="cover-box project-cover-layer" style={picture}>
      {cover.video === undefined ? (
        <CoverStill
          src={cover.src}
          sizes={sizes}
          placeholderSizes={placeholderSizes}
          preload={preload}
        />
      ) : (
        // The still is the poster, so the box is filled from the first frame
        // and nothing moves until the file is there.
        <video
          src={cover.video}
          poster={cover.src}
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          aria-hidden="true"
          className="size-full object-cover"
        />
      )}
    </div>
  );
}

// `object-cover` matters: a filled image with no object-fit stretches to its
// box, so a cover declared at the wrong size would distort instead of crop.
function CoverStill({
  src,
  sizes,
  placeholderSizes,
  preload,
}: {
  src: string;
  sizes: string;
  placeholderSizes: string | undefined;
  preload: boolean;
}) {
  return (
    <>
      {placeholderSizes !== undefined && (
        <Image src={src} alt="" fill sizes={placeholderSizes} className="object-cover" />
      )}
      <Image src={src} alt="" fill sizes={sizes} preload={preload} className="object-cover" />
    </>
  );
}

function CoverBadge({ project, variant }: { project: Project; variant: Variant }) {
  const iconName: CssVars = { "--vt-name": `project-icon-${project.slug}` };
  const icon = (
    <div
      className={cn(
        "relative shrink-0 overflow-hidden bg-white project-cover-layer",
        variant === "card" ? "size-10 rounded-xl" : "size-18 rounded-3xl border-4 border-page",
      )}
      style={iconName}
    >
      <Image src={project.icon} alt="" fill sizes="72px" className="object-contain" />
    </div>
  );

  if (variant === "banner") return <div className="absolute -bottom-9 left-5">{icon}</div>;

  return (
    <>
      <CoverLabel project={project} />
      <div className="absolute bottom-6 left-6">{icon}</div>
    </>
  );
}

function CoverLabel({ project }: { project: Project }) {
  const labelName: CssVars = { "--vt-name": `project-label-${project.slug}` };

  return (
    <div
      data-cover-aside="label"
      className="absolute inset-0 flex items-end p-6 project-cover-label"
      style={labelName}
    >
      <div className="flex items-center gap-2">
        <div className="size-10 shrink-0" />
        <div className="flex flex-col items-start">
          <p className="text-sm font-semibold text-white">{project.name}</p>
          <p className="text-xs font-medium text-white/75">{project.category}</p>
        </div>
      </div>
    </div>
  );
}
