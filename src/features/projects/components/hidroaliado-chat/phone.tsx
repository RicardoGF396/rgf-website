import Image from "next/image";
import type { ReactNode } from "react";

/* The parts of the mock that never change: the phone's own chrome, and the two
 * pieces every message from the assistant is built out of.
 *
 * Everything here is drawn at the sizes the Figma frame uses, because the
 * screen keeps the frame's proportions (402 x 874) whatever width the page
 * gives it. Nothing uses a zinc colour: this is a picture of someone else's
 * app, so it has to look the same in both themes (see the note in
 * globals.css). The palette is set once on the screen, in hidroaliado-chat.tsx.
 */

const ICONS = "/hidroaliado-chat";

/* One shape for every bubble. The Figma frame draws the outgoing box 302 wide
 * and the incoming one 251, which at this size reads as two different apps.
 * Bounding both by the same column and then letting each size to its own text
 * keeps a short reply and a long one the same width. */
export const BUBBLE = "w-fit max-w-[268px]";
export const BUBBLE_BOX = "relative rounded-[24px] px-[16px] py-[12px]";

/** iOS status bar: the clock on the left, the signal/wifi/battery cluster on
 *  the right, and the width of the Dynamic Island held open between them. */
export function StatusBar() {
  return (
    <div className="flex h-[60px] shrink-0 items-end pb-[3px]">
      <div className="flex flex-1 justify-center pl-[10px]">
        <span className="w-[55px] text-center text-[16px] font-semibold tracking-[-0.33px] text-black">
          11:18
        </span>
      </div>
      <div className="w-[128px]" />
      <div className="flex flex-1 justify-center pr-[11px]">
        <Image src={`${ICONS}/status-icons.svg`} alt="" width={81} height={14} />
      </div>
    </div>
  );
}

/** Who you are talking to, with the back arrow and the overflow menu either
 *  side of it. */
export function ChatHeader() {
  return (
    <div className="relative flex shrink-0 items-center justify-center pt-[4px] pb-[12px]">
      <Image
        src={`${ICONS}/back.svg`}
        alt=""
        width={24}
        height={24}
        className="absolute left-[27px]"
      />
      <div className="flex flex-col items-center gap-[2px] text-center">
        <span className="text-[14px] font-semibold text-black">Hidroaliado</span>
        <span className="text-[12px] text-(--chat-muted)">Ayudándote 24/7</span>
      </div>
      <Image
        src={`${ICONS}/more.svg`}
        alt=""
        width={24}
        height={24}
        className="absolute right-[29px]"
      />
    </div>
  );
}

/**
 * The field at the bottom. It shows the placeholder until the customer starts
 * typing, and then the text itself with a caret behind it -- the question is
 * typed here before it is sent, which is what tells you a person is on the
 * other end rather than a slideshow.
 */
export function Composer({ typed }: { typed: string }) {
  return (
    <div className="mx-[19px] mb-[6px] flex shrink-0 items-center gap-3 rounded-full bg-(--chat-field) px-[15px] py-[12px]">
      <p className="min-w-0 flex-1 text-[16px] text-(--chat-field-ink)">
        {typed === "" ? (
          "Type a message..."
        ) : (
          <>
            <span className="text-(--chat-ink)">{typed}</span>
            <span className="ml-px inline-block h-[15px] w-[1.5px] translate-y-[2px] animate-chat-caret bg-(--chat-mine)" />
          </>
        )}
      </p>
      <Image src={`${ICONS}/paperclip.svg`} alt="" width={24} height={24} className="shrink-0" />
    </div>
  );
}

export function HomeIndicator() {
  return (
    <div className="flex h-[34px] shrink-0 items-end justify-center pb-[8px]">
      <span className="h-[5px] w-[134px] rounded-full bg-black" />
    </div>
  );
}

/** The grey chip that opens a day's worth of messages. */
export function DayMark() {
  return (
    <p className="text-center text-[13px] font-semibold text-(--chat-muted)">Hoy a las 11:18 PM</p>
  );
}

/**
 * Anything the assistant sends: the round mark on the left, and a white box
 * with the little tail tucked behind its bottom-left corner. Used for a
 * message and for the typing dots alike, so the one turns into the other
 * without the shape moving.
 */
export function FromAssistant({ children }: { children: ReactNode }) {
  return (
    <div className="flex animate-chat-rise items-end pl-[19px]">
      <div className="grid size-[40px] shrink-0 place-items-center rounded-full bg-white">
        <Image
          src="/proyects-cover/hidroaliado/isotipo-hidroaliado.svg"
          alt=""
          width={15}
          height={15}
        />
      </div>
      <div className="relative">
        {/* Behind the box, and the same white, so the two read as one shape. */}
        <Image
          src={`${ICONS}/tail-in.svg`}
          alt=""
          width={49}
          height={31}
          className="absolute bottom-[-3px] left-0"
        />
        <div className={`${BUBBLE_BOX} ${BUBBLE} ml-[12px] bg-white`}>{children}</div>
      </div>
    </div>
  );
}
