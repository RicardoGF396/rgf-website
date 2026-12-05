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
        {variant === "card" && <CardTile />}
        <div
          className={cn(
            "@container-size absolute overflow-clip bg-zinc-100 project-cover-frame",
            variant === "card" ? "inset-2 rounded-xl" : "inset-0 rounded-[inherit]",
          )}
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

function CardTile() {
  return (
    <div
      aria-hidden="true"
      className="absolute inset-0 rounded-[inherit] border-8 border-frame bg-zinc-50 transition-colors group-hover:bg-zinc-100"
    />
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
    "--vt-name": `project-image-${slug}`,
  };

  return (
    <div className="cover-box project-cover-layer" style={picture}>
      {placeholderSizes !== undefined && (
        <Image src={cover.src} alt="" fill sizes={placeholderSizes} />
      )}
      <Image src={cover.src} alt="" fill sizes={sizes} preload={preload} />
    </div>
  );
}

function CoverBadge({ project, variant }: { project: Project; variant: Variant }) {
  const iconName: CssVars = { "--vt-name": `project-icon-${project.slug}` };
  const icon = (
    <div
      className={cn(
        "relative shrink-0 overflow-hidden bg-amber-600 project-cover-layer",
        variant === "card" ? "size-10 rounded-xl" : "size-18 rounded-3xl border-4 border-page",
      )}
      style={iconName}
    >
      <Image src={project.icon} alt="" fill sizes="72px" className="object-cover" />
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
