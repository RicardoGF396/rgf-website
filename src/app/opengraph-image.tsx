import { readFile } from "node:fs/promises";
import { join } from "node:path";

import { ImageResponse } from "next/og";
import type { CSSProperties } from "react";

import { siteConfig } from "@/config/site";

/* The card other apps draw when this link is shared: LinkedIn, WhatsApp, Slack,
 * iMessage, X. Without it they fall back to a strip of text, which for a
 * portfolio is the worst first impression available.
 *
 * It is the home page's hero, rearranged to 1200x630: the same lion, the same
 * name, the same one line. A link that lands somewhere else still looks like
 * this site.
 *
 * Next generates it once at build time -- nothing below reads the request -- so
 * it costs nothing per share. Being a PNG, it also cannot follow
 * `prefers-color-scheme`, which is why the palette is pinned (see PAGE). */

export const alt = `${siteConfig.person.name} — ${siteConfig.person.jobTitle}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/* Read at module load: build-time constants, not per-image work.
 * The lion is the very file the favicon is built from, not a copy of it. */
const [regular, semiBold, handwriting, lion] = await Promise.all([
  readFile(join(process.cwd(), "src/assets/fonts/Inter-Regular.ttf")),
  readFile(join(process.cwd(), "src/assets/fonts/Inter-SemiBold.ttf")),
  readFile(join(process.cwd(), "src/assets/fonts/ShantellSans-Regular.ttf")),
  readFile(join(process.cwd(), "src/app/icon.svg")),
]);

/* satori rasterises an <img>, but it will not walk an inline <svg>. */
const LION = `data:image/svg+xml;base64,${lion.toString("base64")}`;

/* The lion is 28 art pixels across. A whole-number multiple of that keeps the
 * pixels square instead of smearing them. */
const LION_SIZE = 28 * 8;

/* The dark theme's values, lifted from globals.css. Dark because the green
 * lion carries further on it, and because most feeds this card shows up in are
 * light -- it reads as a card rather than as part of the page. */
const PAGE = "#111113";

/* satori supports flexbox and little else, so the frame is one column and
 * every gap below is an explicit margin. */
const FRAME: CSSProperties = {
  width: "100%",
  height: "100%",
  backgroundColor: PAGE,
  display: "flex",
  flexDirection: "column",
  justifyContent: "center",
  padding: "0 88px",
};

const NAME: CSSProperties = {
  marginTop: 40,
  fontFamily: "Shantell Sans",
  fontSize: 84,
  letterSpacing: "-0.04em",
  lineHeight: 1,
  color: "#f4f4f5",
};

const LEAD: CSSProperties = {
  marginTop: 28,
  fontFamily: "Inter",
  fontWeight: 600,
  fontSize: 42,
  letterSpacing: "-0.02em",
  color: "#d0d0d6",
};

const META: CSSProperties = {
  marginTop: 30,
  fontFamily: "Inter",
  fontWeight: 400,
  fontSize: 28,
  color: "#8b8b95",
};

/* `person.country` is "MX", the ISO code schema.org wants. This is the same
 * place written for a person to read, as the site's own copy writes it. */
const PLACE = `${siteConfig.person.city}, Mexico`;

/** "https://www.ricardogf.com" -> "ricardogf.com". */
function host() {
  return new URL(siteConfig.url).host.replace(/^www\./u, "");
}

export default function Image() {
  return new ImageResponse(
    <div style={FRAME}>
      {/* Decorative: the name sits right below it, and `alt` already
            describes the whole image. next/image cannot help here -- satori
            renders this, and there is no browser to optimise for. */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={LION} width={LION_SIZE} height={LION_SIZE} alt="" />
      <div style={NAME}>{siteConfig.person.name}</div>
      <div style={LEAD}>{siteConfig.tagline}</div>
      <div style={META}>{[siteConfig.person.jobTitle, PLACE, host()].join("  ·  ")}</div>
    </div>,
    {
      ...size,
      fonts: [
        { name: "Inter", data: regular, weight: 400, style: "normal" },
        { name: "Inter", data: semiBold, weight: 600, style: "normal" },
        { name: "Shantell Sans", data: handwriting, weight: 400, style: "normal" },
      ],
    },
  );
}
