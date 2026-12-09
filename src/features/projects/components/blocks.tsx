import Image from "next/image";
import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

// Optional building blocks for the body of a project page (see ../content).
// They only take care of spacing and typography so the pages look related; a
// content file is ordinary JSX and can use anything else next to them.

// Media marked `wide` breaks out of the text column on large screens.
export const WIDE = "lg:-mx-24";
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

/** A row of figures: the number itself, and underneath it what it counts. */
export function Stats({ items }: { items: Array<{ value: string; label: string }> }) {
  return (
    <dl className="grid gap-px overflow-hidden rounded-xl bg-border sm:grid-cols-3">
      {items.map((item) => (
        <div key={item.label} className="flex flex-col-reverse gap-1 bg-page p-4">
          <dt className="text-xs text-zinc-500">{item.label}</dt>
          <dd className="text-2xl font-semibold tracking-tighter text-zinc-800">{item.value}</dd>
        </div>
      ))}
    </dl>
  );
}

/** A snippet of code, framed like the other media. */
export function Code({
  caption,
  wide = false,
  children,
}: {
  caption?: ReactNode;
  wide?: boolean;
  children: ReactNode;
}) {
  return (
    <Media caption={caption} wide={wide}>
      <pre className="overflow-x-auto p-4 font-mono text-xs leading-6 text-zinc-700">
        <code>{children}</code>
      </pre>
    </Media>
  );
}

/**
 * A dashed frame standing where a picture, a video or a screen recording is
 * going to go, saying what belongs there. Every one of them is marked
 * `AGREGAR CONTENIDO` in the content files (../content), so they are easy to
 * find and swap for the real thing.
 */
export function Placeholder({
  wide = false,
  className,
  children,
}: {
  wide?: boolean;
  className?: string;
  children: ReactNode;
}) {
  return (
    <div
      className={cn(
        "flex items-center justify-center rounded-xl border-2 border-dashed border-zinc-300 bg-zinc-50 p-6 text-center",
        className ?? "aspect-video",
        wide && WIDE,
      )}
    >
      <span className="max-w-sm text-sm text-zinc-500">{children}</span>
    </div>
  );
}

/** One entry of a Tree: a file, or a folder when it is given children. */
export type TreeNode = {
  name: string;
  note?: string;
  children?: TreeNode[];
};

const ROW = "flex items-center gap-2 py-1 font-mono text-xs";

function Chevron() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden
      className="size-3 shrink-0 text-zinc-400 transition-transform duration-150 group-open:rotate-90"
    >
      <path
        d="m9 6 6 6-6 6"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function Note({ note }: { note: string | undefined }) {
  if (note === undefined) return null;
  return <span className="truncate font-sans text-zinc-400">{note}</span>;
}

function Branch({ nodes }: { nodes: TreeNode[] }) {
  return (
    <ul className="flex flex-col">
      {nodes.map((node) =>
        node.children === undefined ? (
          <li key={node.name} className={`${ROW} pl-5`}>
            <span className="size-1 shrink-0 rounded-full bg-zinc-300" />
            <span className="text-zinc-600">{node.name}</span>
            <Note note={node.note} />
          </li>
        ) : (
          <li key={node.name}>
            <details open className="group">
              <summary
                className={`${ROW} cursor-pointer list-none select-none marker:content-none`}
              >
                <Chevron />
                <span className="font-medium text-zinc-800">{node.name}</span>
                <Note note={node.note} />
              </summary>
              <div className="ml-[0.3125rem] border-l border-line pl-3">
                <Branch nodes={node.children} />
              </div>
            </details>
          </li>
        ),
      )}
    </ul>
  );
}

/**
 * A folder tree, the way an editor's side panel draws one. Folders are
 * `<details>`, so they fold and unfold with no JavaScript of ours and the
 * whole thing stays a server component.
 */
export function Tree({
  items,
  caption,
  wide = false,
}: {
  items: TreeNode[];
  caption?: ReactNode;
  wide?: boolean;
}) {
  return (
    <Media caption={caption} wide={wide} className="overflow-x-auto p-4">
      <Branch nodes={items} />
    </Media>
  );
}
