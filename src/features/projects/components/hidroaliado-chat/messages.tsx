import Image from "next/image";
import type { ReactNode } from "react";

import { BUBBLE, BUBBLE_BOX, FromAssistant } from "./phone";

/* Everything that lands in the thread. The colours are read from the palette
 * the screen sets on itself (see hidroaliado-chat.tsx), and every size is the
 * one the Figma frame uses. */

export const QUESTION = "Hola, ¿manejan conectores macho para PE-AL-PE?";

/** The two parts the assistant comes back with, straight out of the catalog. */
export const OFFERS = [
  { price: "MXN $85.06", brand: "RUGO" },
  { price: "MXN $84.06", brand: "AMEXA" },
];

/**
 * The row a message arrives in. It grows out of nothing, which lifts the rest
 * of the thread instead of making it jump. Whatever goes inside brings its own
 * entrance, so a row of cards can stagger while a bubble arrives in one piece.
 */
export function Arriving({ children }: { children: ReactNode }) {
  return (
    <div className="grid animate-chat-open grid-rows-[1fr]">
      <div className="overflow-hidden pt-[12px]">{children}</div>
    </div>
  );
}

/** What the customer sent: blue, right-hand side, tail pointing back at them. */
export function FromCustomer() {
  return (
    <div className={`${BUBBLE} relative mr-[18px] ml-auto animate-chat-rise`}>
      {/* The file draws the tail for the left-hand side, so it is mirrored. */}
      <Image
        src="/hidroaliado-chat/tail-out.svg"
        alt=""
        width={55}
        height={31}
        className="absolute right-[-12px] bottom-[-3px] -scale-x-100"
      />
      <div className={`${BUBBLE_BOX} bg-(--chat-mine)`}>
        <p className="text-[15px] text-white">{QUESTION}</p>
        <p className="mt-[6px] text-right text-[12px] text-(--chat-mine-time)">11:18</p>
      </div>
    </div>
  );
}

/** One message from the assistant: who is speaking, what it said, when. */
export function Says({ children, at }: { children: ReactNode; at: string }) {
  return (
    <FromAssistant>
      <p className="text-[13px] font-medium text-(--chat-brand)">Asistente de Chat</p>
      <p className="mt-[5px] text-[15px] text-(--chat-ink)">{children}</p>
      <p className="mt-[6px] text-right text-[12px] text-(--chat-faint)">{at}</p>
    </FromAssistant>
  );
}

/** The three dots, in the same box the message will arrive in, so the one
 *  turns into the other without the shape moving. */
export function Thinking() {
  return (
    <FromAssistant>
      <span className="flex gap-[5px] py-[4px]">
        {[0, 160, 320].map((delay) => (
          <span
            key={delay}
            style={{ animationDelay: `${delay}ms` }}
            className="size-[7px] animate-chat-dot rounded-full bg-(--chat-faint)"
          />
        ))}
      </span>
    </FromAssistant>
  );
}

/** A part from the catalog, priced. The photo is allowed to overrun the top of
 *  the card, which is why the card clips. */
export function Offer({ price, brand, delay }: { price: string; brand: string; delay: number }) {
  return (
    <div
      style={{ animationDelay: `${delay}ms` }}
      className="relative h-[228px] w-[180px] shrink-0 animate-chat-rise overflow-hidden rounded-[12px] bg-white"
    >
      <Image
        src="/hidroaliado-chat/connector.png"
        alt=""
        width={139}
        height={139}
        className="absolute top-[-10px] left-[20px]"
      />
      <div className="absolute inset-x-[15px] top-[129px]">
        <p className="text-[14px] font-medium text-(--chat-ink)">{price}</p>
        <p className="mt-[4px] text-[12px] text-(--chat-faint)">IVA Incluido</p>
        <p className="mt-[12px] text-[12px] text-(--chat-ink)">
          Conector macho para PE-AL-PE marca <span className="font-medium">{brand}</span>
        </p>
      </div>
    </div>
  );
}
