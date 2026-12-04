import Image from "next/image";
import { ViewTransition, type CSSProperties } from "react";

import type { Project } from "@/lib/projects";
import { cn } from "@/lib/utils";

// The cover is the one thing that survives the cut between a card and the
// project page: the picture and the project's icon. Every place that shows a
// project renders it through this file, which is what keeps the two ends of
// the morph from drifting apart. The motion itself is styled in globals.css.

// Inline styles that also carry CSS custom properties, read by the `cover-box`
// and `project-cover-*` utilities in globals.css.
type CssVars = CSSProperties & Record<`--${string}`, string | number>;

/**
 * - `card`: a tile in a grid, drawn whole: the picture sits in a thick frame.
 *   The icon sits inside the picture, next to the project's name.
 * - `banner`: the top of the project page. The icon is bigger, has a border
 *   in the page's colour and straddles the bottom edge; the name is the page's
 *   own heading.
 */
type Variant = "card" | "banner";

/** `sizes` of the cover inside a bento card. */
export const PROJECT_CARD_SIZES = "(min-width: 640px) 50vw, 100vw";

/**
 * Fills its nearest positioned ancestor and takes its rounded corners. That
 * ancestor must not clip a `banner`, whose icon hangs below it.
 *
 * The outer box is a React <ViewTransition>: the same `name` on both pages is
 * what makes React start a view transition on navigation and morph one cover
 * into the other. `default="none"` keeps it still on unrelated transitions, and
 * `share` is the class of the cover that is flying.
 *
 * What is inside flies with it as separate, nested layers:
 *
 * - The frame clips the picture. The picture is not cropped with `object-fit`:
 *   it is a box with the image's own proportions, sized to cover the frame. A
 *   card and a banner crop the picture very differently, and a snapshot of each
 *   crop could only cross-fade between two zoom levels. The whole picture, on
 *   the other hand, simply scales, so the morph reads as one continuous zoom.
 * - The icon is nested in the outer box rather than the frame, so it can leave
 *   the picture and settle on its edge without being clipped on the way.
 *
 * A card's tile (its background and border) is not a layer: it is the outer
 * box's own snapshot, so it travels with the cover as one piece instead of
 * staying behind on the page while the picture leaves it.
 *
 * The outer box carries its name twice on purpose. React only names the cover
 * that is actually morphing; the CSS copy (`project-cover-root`) names every
 * cover, so the layers of the ones left behind stay nested in, and clipped by,
 * their own frame while they fade out with the page.
 */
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
  /**
   * `sizes` of a copy of the cover that is already on screen elsewhere. It is
   * drawn underneath: being in the browser cache it paints at once, so there
   * is a picture to land on while the sharper one is still loading.
   */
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
          {variant === "card" && <CoverShade slug={slug} />}
        </div>
        <CoverBadge project={project} variant={variant} />
      </div>
    </ViewTransition>
  );
}

// The tile a card's picture sits in: the thick border around it. It answers to
// the hover of the link the card is in (`group`).
function CardTile() {
  return (
    <div
      aria-hidden="true"
      className="absolute inset-0 rounded-[inherit] border-8 border-frame bg-zinc-50 transition-colors group-hover:bg-zinc-100"
    />
  );
}

// The picture as a box with its own proportions, covering the frame.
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

// Darkens and softens the bottom edge of a card so its label stays legible.
// It belongs to the card only, like the label: `data-cover-aside` marks the two
// so globals.css can take them out of the way while the cover is flying.
function CoverShade({ slug }: { slug: string }) {
  const shade: CssVars = { "--vt-name": `project-shade-${slug}` };

  return (
    <div
      aria-hidden="true"
      data-cover-aside="shade"
      style={shade}
      // oxlint-disable-next-line tailwindcss/no-hardcoded-colors
      className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-linear-to-t from-black/35 to-transparent mask-[linear-gradient(to_top,#000,transparent)] backdrop-blur-sm project-cover-layer"
    />
  );
}

// The icon, plus the name and category on a card. Only the icon has a
// counterpart on the other page; the label fades out where it is. The label
// sits on the picture, so it is white in both themes (zinc would turn dark).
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

// A card's name and category, next to its icon. The layer is as big as the
// cover, with the text in its bottom-left corner: that is the corner the text
// keeps to while the cover changes size (`project-cover-label` in globals.css).
function CoverLabel({ project }: { project: Project }) {
  const labelName: CssVars = { "--vt-name": `project-label-${project.slug}` };

  return (
    <div
      data-cover-aside="label"
      className="absolute inset-0 flex items-end p-6 project-cover-label"
      style={labelName}
    >
      <div className="flex items-center gap-2">
        {/* Room for the icon, which is a layer of its own. */}
        <div className="size-10 shrink-0" />
        <div className="flex flex-col items-start">
          <p className="text-sm font-semibold text-white">{project.name}</p>
          <p className="text-xs font-medium text-white/75">{project.category}</p>
        </div>
      </div>
    </div>
  );
}
