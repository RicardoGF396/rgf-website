"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { DitheredSky } from "@/components/dithered-landscape/dithered-sky";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";

import { useActivePill } from "./use-active-pill";

const BOTTOM_FADE = "linear-gradient(to bottom, #000 30%, transparent)";

function HeaderSky() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-40 opacity-60 sm:h-48"
      style={{ maskImage: BOTTOM_FADE, WebkitMaskImage: BOTTOM_FADE }}
    >
      <DitheredSky className="block size-full" />
    </div>
  );
}

function Header() {
  const currentPath = usePathname();
  const { navRef, pill, animated } = useActivePill(currentPath);

  return (
    <header className="relative flex w-full items-center justify-center py-4">
      <HeaderSky />
      <nav
        ref={navRef}
        className="relative flex items-center justify-center gap-px rounded-xl border border-line bg-surface p-1 shadow-xs"
      >
        {/* One pill for the whole nav, moved with translateX. */}
        <span
          aria-hidden="true"
          className={cn(
            "pointer-events-none absolute inset-y-1 left-0 rounded-lg border border-line bg-linear-to-t from-pill to-surface inset-shadow-[0_-2px_0_0_var(--color-border)]",
            animated && "pill-move",
            pill ? "opacity-100" : "opacity-0",
          )}
          style={
            pill ? { transform: `translateX(${pill.left}px)`, width: `${pill.width}px` } : undefined
          }
        />

        {siteConfig.nav.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            data-href={item.href}
            className={cn(
              "relative z-10 flex items-center justify-center rounded-lg px-3 py-1 text-sm font-medium tracking-tighter transition-colors",
              item.href === currentPath ? "text-zinc-900" : "text-zinc-500 hover:text-zinc-900",
            )}
          >
            {item.label}
          </Link>
        ))}
      </nav>
    </header>
  );
}

export default Header;
