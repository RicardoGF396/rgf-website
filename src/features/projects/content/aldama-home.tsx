import { VideoContainer } from "@/components/video-container/video-container";

import type { TreeNode } from "../components/blocks";
import { Lead, Media, Section, Stats, Text, Tree, WIDE } from "../components/blocks";
import type { PageBlock } from "../components/page-order";
import { PageOrder } from "../components/page-order";

const STORE = "https://aldama-home.myshopify.com";
const AGENCY = "https://aldama-agency.vercel.app";

const LINK = "text-zinc-800 underline underline-offset-4 hover:text-zinc-950";

// The theme, as it is in the repository. Four layers, and each section brings
// its own styles and script.
const THEME: TreeNode[] = [
  {
    name: "sections",
    note: "what a merchant can reorder",
    children: [
      { name: "product.liquid", note: "gallery, price, the two buttons" },
      { name: "product-testimonials.liquid", note: "the customers on camera" },
      { name: "product-uses.liquid" },
      { name: "product-reviews.liquid" },
      { name: "benefits.liquid" },
      { name: "why-us.liquid" },
      { name: "video-carousel.liquid" },
      { name: "faq.liquid" },
    ],
  },
  { name: "blocks", note: "what they can configure inside a section" },
  {
    name: "snippets",
    note: "the small pieces, reused",
    children: [
      { name: "product-card.liquid" },
      { name: "image.liquid", note: "srcset and sizes, in one place" },
      { name: "cart-drawer.liquid" },
      { name: "css-variables.liquid" },
    ],
  },
  {
    name: "templates",
    note: "which sections make up a page",
    children: [
      { name: "product.json" },
      { name: "product.pamina.json", note: "its own page, for the second product" },
      { name: "index.json" },
    ],
  },
  {
    name: "assets",
    children: [
      { name: "theme-tokens.css", note: "the design tokens" },
      { name: "critical.css", note: "inlined for the first screen" },
      { name: "swiper-bundle.min.js", note: "the gallery" },
    ],
  },
];

// The agency site, as it actually is on disk.
const SITE: TreeNode[] = [
  {
    name: "src/app",
    children: [
      {
        name: "(site)",
        note: "the public pages, under one layout",
        children: [
          { name: "page.tsx", note: "home" },
          { name: "blog", note: "the list, and [slug]" },
          { name: "pricing" },
          { name: "privacy-policy" },
          { name: "terms-conditions" },
        ],
      },
      { name: "studio/[[...tool]]", note: "Sanity, mounted inside the site" },
      { name: "api/subscribe", note: "the newsletter endpoint" },
      { name: "robots.ts", note: "generated from the routes" },
      { name: "sitemap.ts", note: "same" },
    ],
  },
  {
    name: "src/components",
    children: [
      { name: "sections", note: "hero, benefits, pricing CTA, FAQs, blog preview" },
      { name: "blog", note: "card, portable text, subscribe" },
      { name: "fade-in.tsx", note: "wraps every section on the home page" },
    ],
  },
  { name: "src/sanity", note: "client, queries, schema" },
  { name: "src/data/plans.json", note: "a price change is one line" },
];

// The product page, in the order a visitor meets it.
const PDP: PageBlock[] = [
  {
    shape: "gallery",
    title: "Gallery",
    note: "The photographs first, with thumbnails and a lightbox.",
  },
  { shape: "buy", title: "Buy", note: "Price, discount, the countdown, and the two buttons." },
  {
    shape: "accordions",
    title: "Accordions",
    note: "Measurements, care, shipping — folded, so nobody has to scroll past them.",
  },
  {
    shape: "video",
    title: "Video testimonials",
    note: "Real customers, on camera. This is the section that changes minds.",
  },
  { shape: "benefits", title: "Benefits", note: "Why this blanket and not the cheaper one." },
  {
    shape: "reviews",
    title: "Reviews",
    note: "Written proof, last, for whoever is still deciding.",
  },
];

export function AldamaHome() {
  return (
    <>
      <Lead>
        Aldama Home started as a way to learn ecommerce with my own money on the line: a Shopify
        store for home textiles, a product page built to convert paid traffic, and a first campaign
        that taught me more than the sales did. The agency site grew out of it.
      </Lead>

      <VideoContainer
        src="/videos/aldama-product-page.mp4"
        className="aspect-1346/898"
        disclaimer="The product page on a phone, top to bottom: the gallery, the price block, and the buy bar that follows you down."
      />

      <Section title="The store">
        <Text>
          I built the theme in Liquid on a bare base, not a bought one, so I could see every layer:
          sections a merchant can reorder, blocks they can configure, snippets for the small pieces,
          and templates that put them together. Every section carries its own styles and its own
          script, which means nothing bleeds across the page and I could delete a section without
          wondering what else would break.
        </Text>
        <Text>
          None of the copy lives in the markup. The measurements, the badges, the testimonials and
          the countdown all come from metafields, so the page is editable from Shopify’s admin by
          someone who has never seen a template.
        </Text>
        <Tree
          items={THEME}
          caption="The theme, by layer. Each section carries its own styles and script."
        />
        <VideoContainer
          src="/videos/aldama-theme-code.mp4"
          className="aspect-1442/898"
          disclaimer="product.liquid in the editor: the gallery section, and the loading hints the speed section argues for."
        />
      </Section>

      <Section title="The product page, in order">
        <Text>
          The page is not a catalog entry, it is a landing page that happens to sell a product. The
          order is the argument.
        </Text>
        <Media
          caption="Every block is a section; the order is a decision, not an accident."
          className="bg-transparent p-0"
        >
          <PageOrder blocks={PDP} />
        </Media>
      </Section>

      <Section title="Making it convert">
        <Text>
          The piece I would keep in any store I build again is the video testimonials. Filler
          reviews fool nobody; a customer on camera with the blanket in their hands does the work
          that no amount of copy does.
        </Text>
        <Text>
          Around it, the things people already know how to read: a price block in the shape everyone
          learned from Amazon — list price struck through, discount in percent, a countdown that
          comes from a field so I can move it without touching code — a Buy now button that skips
          the cart and goes to checkout next to the ordinary Add to cart, a buy bar that sticks to
          the bottom of the screen on mobile, a header that hides as you scroll down and comes back
          as you scroll up, and a welcome code you copy with one tap instead of typing.
        </Text>
        {/* Filmada, no capturada de pantalla: el punto es que alguien la está
            usando, así que la mano se queda en cuadro. */}
        <div className="mx-auto w-full max-w-xs">
          <VideoContainer
            src="/videos/aldama-in-hand.mp4"
            className="aspect-640/1138"
            disclaimer="The page in someone's hands: the price block, the two buttons, the buy bar that stays put, and the testimonials playing."
          />
        </div>
      </Section>

      <Section title="Speed is a line in the ad budget">
        <Text>
          When you are paying for every visit, a slow page is not a technical problem, it is a
          higher cost per result. So the first image loads eagerly and with priority and everything
          below it does not, each image is served at the width it will actually be drawn at, the
          styles the first screen needs are inline, and the icons are SVG in the markup instead of
          another request.
        </Text>
        <Text>
          Video was the expensive part. The testimonials are not videos on arrival: the page ships
          posters, and the real players sit inert in a template until someone presses play. The
          files themselves are streamed from Shopify’s CDN, uploaded through the Admin API, and
          stripped of their audio track beforehand — nobody watches a testimonial with the sound on,
          and the silence was worth a few hundred kilobytes.
        </Text>
        <VideoContainer
          src="/videos/aldama-pagespeed.mp4"
          className="aspect-1678/984"
          disclaimer="PageSpeed Insights on the storefront, mobile first and then desktop."
        />
      </Section>

      <Section title="The first campaign">
        <Text>
          Four days, one ad set, six creatives, optimized to content views rather than purchases,
          because the pixel had no purchase events to learn from yet. What I bought was an audience,
          not revenue.
        </Text>
        <Stats
          items={[
            { value: "4,226", label: "content views in 4 days" },
            { value: "$0.16", label: "MXN per content view" },
            { value: "$681", label: "MXN spent in total" },
          ]}
        />
        <Text>
          The useful part was who answered: 78% women, and more than two thirds of them 55 or older
          — not the audience I had assumed, and the reason the page ended up with larger type, fewer
          steps and shipping information you do not have to hunt for. I am keeping these numbers
          honest on purpose: this campaign validated demand and taught me the audience. It did not
          turn a profit, and a return on ad spend from it would be a number with nothing behind it.
        </Text>
        {/* Recortado por arriba a propósito, que es el "tapa el nombre de la
            cuenta" de la nota vieja: la barra del navegador llevaba el id de la
            cuenta publicitaria, el del negocio, y marcadores de otros proyectos. */}
        <div className={WIDE}>
          <VideoContainer
            src="/videos/aldama-meta-results.mp4"
            className="aspect-1678/984"
            disclaimer="The campaign in Ads Manager: what it spent, what it bought, who it reached, and the creatives it ran."
          />
        </div>
      </Section>

      <Section title="The agency site">
        <Text>
          Alongside the store I built{" "}
          <a href={AGENCY} target="_blank" rel="noreferrer" className={LINK}>
            Aldama Agency
          </a>
          : home, pricing, a blog, privacy and terms, a newsletter endpoint, and a Sanity studio
          mounted inside the site itself so the writing happens where the site lives. Next.js 16
          with the App Router, the blog in Portable Text, the plans in a single JSON file so a price
          change is one line, and the robots and sitemap generated from the routes instead of
          written by hand.
        </Text>
        <Tree items={SITE} caption="The agency site. The studio lives inside it, at /studio." />
        <VideoContainer
          src="/videos/aldama-agency.mp4"
          className="aspect-16/10"
          disclaimer="Aldama Agency end to end: the home page, the plans, the questions, and the blog."
        />
        <VideoContainer
          src="/videos/aldama-sanity-studio.mp4"
          className="aspect-1678/984"
          disclaimer="The studio at /studio: the posts, one of them open, and the releases that schedule them."
        />
      </Section>

      <Section title="Two ways to build a store">
        <Text>
          Doing both at once is what I actually took away. The store is Liquid, rendered by Shopify,
          tuned until the first screen paints fast because every millisecond is billed to a
          campaign. The agency site is a headless front end with a CMS behind it, where what matters
          is that someone can publish without me. Same year, same hands, opposite constraints — and
          the choice between them is a business decision before it is a technical one.
        </Text>
        <Text>
          The store is on a free plan that has lapsed, so the live link is down for now; it takes an
          afternoon to bring back if you want to see it working.{" "}
          <a href={STORE} target="_blank" rel="noreferrer" className={LINK}>
            The storefront
          </a>{" "}
          is where it lived.
        </Text>
      </Section>
    </>
  );
}
