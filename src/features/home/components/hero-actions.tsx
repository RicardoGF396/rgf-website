"use client";

import { Menu } from "@base-ui/react/menu";
import type { ReactNode } from "react";

import {
  ChevronDownIcon,
  DownloadIcon,
  LinkedInIcon,
  MailIcon,
} from "@/components/ui/social-icons";
import { siteConfig } from "@/config/site";

type Contact = { label: string; hint: string; href: string; icon: ReactNode; external: boolean };

const { links } = siteConfig;

const CONTACTS: Contact[] = [
  {
    label: "LinkedIn",
    hint: "Send me a message",
    href: links.linkedin,
    icon: <LinkedInIcon className="size-5" />,
    external: true,
  },
  {
    label: "Email",
    hint: links.email,
    href: `mailto:${links.email}`,
    icon: <MailIcon className="size-5" />,
    external: false,
  },
];

const NEW_TAB = { target: "_blank", rel: "noreferrer" };

const BUTTON =
  "flex h-9 items-center justify-center gap-1.5 rounded-xl text-sm font-medium tracking-tighter transition-colors select-none";

// The two things a visitor can do from the hero: get in touch, or take the
// resume with them.
//
// "Let's talk" does not go anywhere by itself: it opens a menu with the ways
// to reach me. The menu is Base UI's (keyboard navigation, focus handling,
// dismissal and placement come with it); everything it looks like is here.
// It is not modal: the page behind it keeps scrolling.
//
// Zinc turns over with the theme, so the primary button is the darkest thing
// on a light page and the lightest on a dark one without saying `dark:`. Its
// relief (the lit top edge, the dark lip, the pressed look while the menu is
// open) is `button-raised` in globals.css.
export function HeroActions() {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <Menu.Root modal={false}>
        <Menu.Trigger
          className={`${BUTTON} cursor-pointer bg-zinc-800 button-raised pr-2.5 pl-3.5 text-zinc-50 hover:bg-zinc-900 data-popup-open:bg-zinc-900`}
        >
          Let&apos;s talk
          <ChevronDownIcon className="size-4 opacity-70 transition-transform duration-150 in-data-popup-open:rotate-180" />
        </Menu.Trigger>
        <Menu.Portal>
          <Menu.Positioner align="start" sideOffset={6} className="z-50 outline-hidden">
            <Menu.Popup className="min-w-52 origin-(--transform-origin) rounded-xl border border-line bg-surface p-1 shadow-lg outline-hidden transition-[scale,opacity] duration-150 ease-out data-ending-style:scale-95 data-ending-style:opacity-0 data-starting-style:scale-95 data-starting-style:opacity-0">
              {CONTACTS.map((contact) => (
                <Menu.LinkItem
                  key={contact.label}
                  href={contact.href}
                  closeOnClick
                  {...(contact.external ? NEW_TAB : {})}
                  className="flex cursor-pointer items-center gap-2.5 rounded-lg px-2 py-1.5 outline-hidden select-none data-highlighted:bg-zinc-100"
                >
                  <span className="flex size-6 shrink-0 items-center justify-center text-zinc-600">
                    {contact.icon}
                  </span>
                  <span className="flex flex-col">
                    <span className="text-sm font-medium text-zinc-800">{contact.label}</span>
                    <span className="text-xs text-zinc-500">{contact.hint}</span>
                  </span>
                </Menu.LinkItem>
              ))}
            </Menu.Popup>
          </Menu.Positioner>
        </Menu.Portal>
      </Menu.Root>

      <a
        href={links.resume}
        download
        className={`${BUTTON} px-3 text-zinc-600 hover:bg-zinc-100 hover:text-zinc-900`}
      >
        <DownloadIcon className="size-4" />
        Download Resume
      </a>
    </div>
  );
}
