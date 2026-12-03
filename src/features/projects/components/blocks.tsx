import Image from "next/image";
import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

// Optional building blocks for the body of a project page (see ../content).
// They only take care of spacing and typography so the pages look related; a
// content file is ordinary JSX and can use anything else next to them.

// Media marked `wide` breaks out of the text column on large screens.
const WIDE = "lg:-mx-24";
const COLUMN_SIZES = "(min-width: 768px) 720px, 100vw";
const WIDE_SIZES = "(min-width: 1024px) 912px, 100vw";

/** Opening paragraph, a size up from the rest. */
export function Lead({ children }: { children: ReactNode }) {
  return <p className="text-lg text-zinc-600">{children}</p>;
}

export function Text({ children }: { children: ReactNode }) {
  return <p className="text-base leading-7 text-zinc-600">{children}</p>;
}

// "The problem, in short" -> "the-problem-in-short"
function slugify(text: string): string {
  return text
    .toLowerCase()
    .replaceAll(/[^a-z0-9]+/gu, "-")
    .replaceAll(/^-|-$/gu, "");
}

/**
 * A titled part of the write-up. Its title is listed in the page's index (see
 * project-toc.tsx), which picks up every `h2` that has an `id`.
 */
export function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="flex flex-col gap-4 pt-6">
      <h2
        id={slugify(title)}
        className="scroll-mt-8 text-xl font-semibold tracking-tighter text-zinc-800"
      >
        {title}
      </h2>
      {children}
    </section>
  );
}

/**
 * A rounded frame with an optional caption, for anything that is not text: a
 * <video>, a canvas, an animated component, an embed. `className` goes on the
 * frame, e.g. to give it a height or an aspect ratio.
 */
export function Media({
  caption,
  wide = false,
  className,
  children,
}: {
  caption?: ReactNode;
  wide?: boolean;
  className?: string;
  children: ReactNode;
}) {
  return (
    <figure className={cn("flex flex-col gap-2", wide && WIDE)}>
      <div className={cn("overflow-hidden rounded-xl bg-zinc-100", className)}>{children}</div>
      {caption !== undefined && (
        <figcaption className="text-xs text-zinc-400">{caption}</figcaption>
      )}
    </figure>
  );
}

/**
 * An image in a Media frame. `width` and `height` are the file's own size in
 * pixels; the image keeps those proportions unless `aspect` (e.g. "16 / 9")
 * crops it.
 */
export function Figure({
  src,
  alt,
  width,
  height,
  aspect,
  caption,
  wide = false,
}: {
  src: string;
  alt: string;
  width: number;
  height: number;
  aspect?: string;
  caption?: ReactNode;
  wide?: boolean;
}) {
  return (
    <Media caption={caption} wide={wide}>
      <Image
        src={src}
        alt={alt}
        width={width}
        height={height}
        sizes={wide ? WIDE_SIZES : COLUMN_SIZES}
        className="h-auto w-full object-cover"
        style={aspect === undefined ? undefined : { aspectRatio: aspect }}
      />
    </Media>
  );
}

/** Two columns of Media or Figure; one column on small screens. */
export function Gallery({ wide = false, children }: { wide?: boolean; children: ReactNode }) {
  return (
    <div className={cn("grid items-start gap-3 sm:grid-cols-2", wide && WIDE)}>{children}</div>
  );
}
