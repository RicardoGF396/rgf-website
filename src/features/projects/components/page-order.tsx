import type { ReactNode } from "react";

/*
 * The product page drawn as what the prose claims it is: one page, read top
 * to bottom, where the order carries the argument.
 *
 * It used to be six cards with gaps between them, which said "here are six
 * things" -- true, but the sentence above it says "here are six things IN
 * THIS ORDER". So the gaps went, the separate backgrounds went, and what is
 * left is one framed column divided by hairlines: sections of a page rather
 * than items on a list.
 *
 * Each block also gained a sketch of its own shape, because "Gallery" and
 * "Reviews" look like something, and a reader who has ever bought anything
 * online recognises the shapes faster than they read the labels.
 */

type Shape = "gallery" | "buy" | "accordions" | "video" | "benefits" | "reviews";

export type PageBlock = {
  title: string;
  note: string;
  /** Which sketch stands beside it. */
  shape: Shape;
};

/* Tones, not colours. The zinc scale turns over with the theme, so picking a
   step here picks how far the mark sits from its background, and it holds in
   both themes: 700 is the one filled button, 300 the ordinary furniture, 200
   the things a squinting eye should lose first. */
const SOLID = "rounded-[3px] bg-zinc-300";
const FAINT = "rounded-full bg-zinc-200";

/** A play badge, small enough that an SVG beats any border trick. */
function Play() {
  return (
    <span className="grid size-3.5 place-items-center rounded-full bg-zinc-100">
      <svg viewBox="0 0 6 8" aria-hidden className="h-1.5 w-1 fill-zinc-500">
        <path d="M0 0l6 4-6 4z" />
      </svg>
    </span>
  );
}

const SKETCH: Record<Shape, ReactNode> = {
  // The photographs, then the strip of thumbnails under them.
  gallery: (
    <span className="flex flex-col gap-1">
      <span className={`h-9 ${SOLID}`} />
      <span className="flex gap-1">
        {[0, 1, 2, 3].map((n) => (
          <span key={n} className="h-2.5 flex-1 rounded-[2px] bg-zinc-200" />
        ))}
      </span>
    </span>
  ),

  // Price, the list price it is struck against, then the two buttons: one
  // filled, one outlined, which is the whole point of having two.
  buy: (
    <span className="flex flex-col gap-1">
      <span className={`h-1 w-2/3 ${FAINT}`} />
      <span className="flex items-end gap-1">
        <span className="h-2.5 w-7 rounded-[2px] bg-zinc-400" />
        <span className={`h-1 w-4 ${FAINT}`} />
      </span>
      <span className="mt-0.5 h-3.5 rounded-[3px] bg-zinc-700" />
      <span className="h-3.5 rounded-[3px] border border-zinc-400" />
    </span>
  ),

  // Folded rows, each with the chevron that says it opens.
  accordions: (
    <span className="flex flex-col divide-y divide-zinc-200 rounded-[3px] border border-zinc-200">
      {[0, 1, 2].map((n) => (
        <span key={n} className="flex items-center justify-between px-1.5 py-[5px]">
          <span className={`h-1 w-7 ${FAINT}`} />
          <span className="size-1 rotate-45 border-r border-b border-zinc-400" />
        </span>
      ))}
    </span>
  ),

  // Two customers, on camera.
  video: (
    <span className="flex gap-1">
      {[0, 1].map((n) => (
        <span key={n} className={`grid h-10 flex-1 place-items-center ${SOLID}`}>
          <Play />
        </span>
      ))}
    </span>
  ),

  // An icon and a line, three times: the shape every benefits strip has.
  benefits: (
    <span className="flex flex-col gap-1.5">
      {[0, 1, 2].map((n) => (
        <span key={n} className="flex items-center gap-1.5">
          <span className="size-3 shrink-0 rounded-[2px] bg-zinc-300" />
          <span className={`h-1 flex-1 ${FAINT}`} />
        </span>
      ))}
    </span>
  ),

  // Stars over a couple of lines, twice.
  reviews: (
    <span className="flex flex-col gap-2">
      {[0, 1].map((n) => (
        <span key={n} className="flex flex-col gap-1">
          <span className="flex gap-0.5">
            {[0, 1, 2, 3, 4].map((star) => (
              <span key={star} className="size-1 rounded-full bg-zinc-400" />
            ))}
          </span>
          <span className={`h-1 ${FAINT}`} />
          <span className={`h-1 w-2/3 ${FAINT}`} />
        </span>
      ))}
    </span>
  ),
};

export function PageOrder({ blocks }: { blocks: PageBlock[] }) {
  return (
    <ol className="divide-y divide-line overflow-hidden rounded-xl border border-line bg-surface">
      {blocks.map((block, index) => (
        <li key={block.title} className="flex items-start gap-4 p-3 sm:gap-5 sm:p-4">
          <span className="block w-16 shrink-0 sm:w-[72px]">{SKETCH[block.shape]}</span>
          <span className="min-w-0 flex-1">
            <span className="flex items-baseline gap-2">
              <span className="text-xs text-zinc-400 tabular-nums">{index + 1}</span>
              <span className="text-sm font-semibold text-zinc-800">{block.title}</span>
            </span>
            <span className="mt-1 block text-xs leading-5 text-zinc-500">{block.note}</span>
          </span>
        </li>
      ))}
    </ol>
  );
}
