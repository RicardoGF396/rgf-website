import { VideoContainer } from "@/components/video-container/video-container";

import type { TreeNode } from "../components/blocks";
import { Code, Gallery, Lead, Media, Section, Stats, Text, Tree } from "../components/blocks";
import type { CampaignPhase } from "../components/campaign-bars";
import { CampaignBars } from "../components/campaign-bars";
import { HidroaliadoChat } from "../components/hidroaliado-chat/hidroaliado-chat";

const TIKTOK = "https://www.tiktok.com/@hidroaliado";

const LINK = "text-zinc-800 underline underline-offset-4 hover:text-zinc-950";

// The three pieces that share one database, drawn as three cards.
const PIECES = [
  {
    title: "The panel",
    stack: "React 19 · Vite · React Router",
    note: "It lives behind a login, so there is no SEO to care about. A single-page app starts light and reloads instantly while I build it.",
  },
  {
    title: "Supabase",
    stack: "PostgreSQL · Auth · PostgREST",
    note: "The only server in the picture. Row Level Security decides what each request may read, so I keep no backend of my own in between.",
  },
  {
    title: "The public site",
    stack: "Next.js 16 · App Router · Vercel",
    note: "Rendered on the server so it can be found, and reading a public view that never exposes cost, margin or supplier.",
  },
];

function Architecture() {
  return (
    <div className="grid gap-3 sm:grid-cols-3">
      {PIECES.map((piece) => (
        <div key={piece.title} className="flex flex-col gap-2 rounded-xl bg-page p-4">
          <p className="text-sm font-semibold text-zinc-800">{piece.title}</p>
          <p className="text-xs font-medium text-zinc-500">{piece.stack}</p>
          <p className="text-xs leading-5 text-zinc-500">{piece.note}</p>
        </div>
      ))}
    </div>
  );
}

// The panel, as it is in the repository: one folder per thing the business does.
const PANEL: TreeNode[] = [
  {
    name: "src/components",
    children: [
      { name: "dashboard", note: "the page I open first" },
      { name: "metrics", note: "and the one I open second" },
      { name: "customers", note: "follow-ups, tags, tax details" },
      { name: "products", note: "prices, quick discounts, filters" },
      { name: "inventory" },
      { name: "quotes", note: "in from Excel, out as a PDF" },
      { name: "orders" },
      { name: "suppliers" },
      { name: "finance", note: "expenses" },
      { name: "invoicing", note: "CFDI, the Mexican invoice" },
      { name: "mercadolibre", note: "the sales coming back from the marketplace" },
      { name: "data-table", note: "the table everything else is built on" },
      { name: "ui", note: "the design system, on top of shadcn/ui" },
    ],
  },
  { name: "src/hooks", note: "one per resource: use-customers, use-quotes, use-metrics…" },
  { name: "src/lib", note: "the Supabase client, and cfdi-xml.ts" },
  { name: "src/pages" },
];

// The public site, as it is on disk. The panel is a repository of its own.
const SITE: TreeNode[] = [
  {
    name: "app",
    note: "rendered on the server, so it can be found",
    children: [
      { name: "page.tsx", note: "home" },
      { name: "catalogo", note: "the catalog people consult before writing" },
      { name: "productos/[slug]" },
      { name: "categoria/[slug]" },
      { name: "cotiza/[slug]", note: "one landing page per product, for the ads" },
      { name: "blog", note: "the SEO work that still brings traffic" },
      { name: "api/catalog", note: "the catalog as JSON" },
      { name: "sitemap.ts", note: "generated from the routes" },
    ],
  },
  {
    name: "components",
    children: [
      { name: "catalog", note: "search, cards, carousel, detail" },
      { name: "landing", note: "gallery, accordion, reviews, quote dialog" },
      { name: "home" },
      { name: "MetaPixel.tsx", note: "every call to action reports back" },
      { name: "Clarity.tsx", note: "heatmaps and scroll depth" },
      { name: "GoogleAnalytics.tsx" },
    ],
  },
  {
    name: "lib",
    children: [
      { name: "supabase.ts", note: "the only way out of the app" },
      { name: "catalog.ts", note: "reads the public view" },
      { name: "landings.ts" },
      { name: "pixel.ts" },
      { name: "money.ts", note: "prices, and the exchange rate in fx.ts" },
    ],
  },
];

// Ten campaigns, October to November 2026. Nine of them spent; the tenth never
// left the ground. Figures straight out of the ad account, in MXN.
const PHASES: CampaignPhase[] = [
  {
    title: "Trust",
    goal: "Video, paid by the full play",
    rows: [
      { name: "Guanajuato · October", spend: 493.6, result: "34,506 full plays", cost: "$0.01" },
      { name: "Guanajuato · November", spend: 306.07, result: "23,727 full plays", cost: "$0.01" },
    ],
  },
  {
    title: "Sell",
    goal: "WhatsApp, paid by the conversation started",
    rows: [
      { name: "Kitec · all of Mexico", spend: 370.91, result: "84 conversations", cost: "$4.42" },
      { name: "Multicapa · October", spend: 356.8, result: "65 conversations", cost: "$5.49" },
      { name: "Six cities · October", spend: 509.77, result: "32 conversations", cost: "$15.93" },
      { name: "Guanajuato · November", spend: 419.36, result: "30 conversations", cost: "$13.98" },
    ],
  },
  {
    title: "Send them somewhere that already has trust",
    goal: "Traffic and leads, out to Mercado Libre and the site",
    rows: [
      {
        name: "Mercado Libre · Nov 18",
        spend: 671.32,
        result: "3,448 landing views",
        cost: "$0.19",
      },
      { name: "Mercado Libre · Nov 4", spend: 418.27, result: "2,510 link clicks", cost: "$0.17" },
      { name: "Quote form on the site", spend: 266.24, result: "15 leads", cost: "$17.75" },
    ],
  },
];

export function Hidroaliado() {
  return (
    <>
      <Lead>
        My family has sold hydraulic material for more than ten years — drinking water networks,
        construction, irrigation — all of it across a counter. Hidroaliado is what happened when I
        tried to take that online myself, and kept going until the numbers made sense.
      </Lead>

      {/* The ads themselves, in the shape they were published in: vertical, for
          the feed. Two to a row on anything wider than a phone. */}
      <Gallery>
        <VideoContainer
          src="/videos/listos-para-vender.mp4"
          className="aspect-9/16"
          disclaimer="The product ad, as it ran on the feed."
        />
        <VideoContainer
          src="/videos/como-funciona-valvula-compuerta.mp4"
          className="aspect-9/16"
          disclaimer="The explainer: how a gate valve actually works."
        />
      </Gallery>

      <Section title="Where it started">
        <Text>
          We set up the ordinary things first: Google Business, the social accounts, a content
          calendar, a Mercado Libre store, the bookkeeping. A website was not part of the plan. It
          only became necessary once we had decided which channels we were actually selling through.
        </Text>
      </Section>

      <Section title="Three websites">
        <Text>
          The site went through three designs, and each one had a different job. The first was a
          landing page, just so we existed online — the SEO work from back then still brings in
          organic traffic today. The second was built around a funnel. The third is what it is now:
          a catalog people look through before writing to us.
        </Text>
        {/* The recording is 1372x888, so the frame is given that exact ratio:
            the video is drawn with object-contain and anything else letterboxes
            it. */}
        <VideoContainer
          src="/videos/tres-sitios.mp4"
          className="aspect-1372/888"
          disclaimer="The three designs in order: the landing page, the funnel, and the catalog it is today."
        />
      </Section>

      <Section title="The funnel">
        <Text>
          Planning the content, shooting the videos and photos, running the campaigns on Meta, and a
          landing page where the UX mattered more than usual: most of the people arriving were over
          50, which I knew from earlier campaigns that had no landing page at all.
        </Text>
        <Text>
          I tagged everything. UTM parameters to know where the traffic came from, and the Meta
          pixel on the calls to action, the accordions, the carousels and the shipping details. Then
          I watched the sessions in Microsoft Clarity: heatmaps, how far down people scrolled, which
          section lost them.
        </Text>
        {/* The recording is 1646x940, so the frame is given that exact ratio:
            the video is drawn with object-contain, and any other ratio would
            letterbox it. */}
        <VideoContainer
          src="/videos/clarity-heatmap.mp4"
          className="aspect-1646/940"
          disclaimer="The heatmap of the landing page, and how far down people actually scrolled."
        />
      </Section>

      <Section title="What it taught me">
        <Text>
          It worked, and what it filtered out was the surprise. Almost everyone who wrote was asking
          the same thing: how much is shipping. Selling across a counter had never had that question
          in it, and we did not have an answer we could promise before the package was already on
          its way.
        </Text>
        <Text>
          Then came the harder one: trust. The hose we were selling is in demand, the price was in
          line with the market, and we answered every question on WhatsApp. People still did not
          deposit. My read was that nobody wanted to transfer money to a new store with few
          followers, no testimonials, and a shipping cost that pushed the total up.
        </Text>
        <Text>
          So I pointed the campaigns somewhere else: straight to Mercado Libre instead of to
          WhatsApp or the site. The money is guaranteed for the buyer, shipping reads as free, and
          the platform already had the reputation we did not. Five days in, the first sales came
          through. After that we sold the whole stock.
        </Text>
        {/* The recording is 1372x888, so the frame takes that exact ratio. */}
        <VideoContainer
          src="/videos/ventas-mercado-libre.mp4"
          className="aspect-1372/888"
          disclaimer="The sales coming in on Mercado Libre, once the campaigns pointed there."
        />
      </Section>

      <Section title="The campaigns, in numbers">
        <Text>
          Ten campaigns between October and November, around $3,800 MXN of the business’s own money,
          and a funnel in three stages. I am putting the figures here because the lesson only makes
          sense next to them.
        </Text>
        <Stats
          items={[
            { value: "$3,812", label: "MXN spent across 10 campaigns" },
            { value: "292,738", label: "impressions" },
            { value: "211", label: "WhatsApp conversations started" },
          ]}
        />
        <Media caption="The bar is what each campaign spent; next to it, what that bought.">
          <div className="p-4 sm:p-6">
            <CampaignBars phases={PHASES} />
          </div>
        </Media>
        <Text>
          Read left to right, it is the whole argument of this project. Attention was almost free: a
          hundredth of a peso for someone to watch a video of hydraulic hose to the end. Starting a
          conversation cost between four and sixteen pesos, and the cheapest ones came from the
          national campaign, not the local ones I had assumed would win. And the clicks that
          actually turned into sales — the ones pointed at Mercado Libre — cost seventeen centavos.
        </Text>
        <Text>
          What the numbers do not say on their own is the part I keep: two hundred conversations is
          not two hundred customers. The cheapest conversation was not the most valuable one, and no
          amount of optimizing the cost per conversation would have fixed a store nobody trusted
          yet. One of the ten campaigns never spent a peso — I built it, set it live, and it never
          delivered. That is in the count too.
        </Text>
      </Section>

      <Section title="Why a CRM">
        <Text>
          The campaigns filled WhatsApp. Two hundred and eleven conversations from the ads alone,
          plus everything that arrived on its own: end customers, distributors asking for wholesale
          prices on hose, valves and connectors, and suppliers trying to sell to us. The labels in
          WhatsApp Business ran out of usefulness quickly.
        </Text>
        <Text>
          The numbers had the same problem. Google Analytics, Clarity, Vercel Analytics, every
          Mercado Libre sale and the campaign figures in Meta all lived apart. I wanted to know
          where people dropped out of the funnel, which days traffic spiked and why, and which
          creatives to retire. So I built the thing that would tell me.
        </Text>
        <Text>
          It keeps the clients worth following up — the ones who kept the conversation going, asked
          for technical detail, sent their tax details — and the suppliers, so I have somewhere to
          ask when something is not in stock. There is an inventory page for prices, quick discounts
          and filters, quotes that come in from Excel and leave as a PDF, invoicing that produces a
          real CFDI, and a Mercado Libre section that pulls the sales back in from the marketplace,
          so the channel that finally worked is not a separate tab. The two I open every day are
          Home and Metrics.
        </Text>
        <Tree items={PANEL} caption="The panel. One folder per thing the business does." />
        {/* The recording is 1416x888, so the frame takes that exact ratio. */}
        <VideoContainer
          src="/videos/hidroaliado-panel.mp4"
          className="aspect-1416/888"
          disclaimer="The panel in use: the Home page first, then Metrics."
        />
      </Section>

      <Section title="How it is built">
        <Media
          caption="Two front ends, one database. The panel writes; the site reads."
          className="p-3 sm:p-4"
        >
          <Architecture />
        </Media>
        <Tree items={SITE} caption="The public side. The panel is its own repository." />
        <Text>
          The panel sits on a design system I had already built on top of shadcn/ui, with Base UI
          primitives underneath for accessibility and class-variance-authority for the variants, so
          no button or dialog had to be made twice. Forms are react-hook-form with Zod, so nothing
          incomplete reaches the database. The charts are Recharts, quotes turn into PDFs in the
          browser, and saving says so with a toast.
        </Text>
        <Text>
          The part I like most is the simplest. Both front ends talk to the same Supabase instance,
          so changing a price in the panel shows up on the public site seconds later, with no
          deploy. What the site is allowed to see is a view of its own, and that is where the
          business data stops.
        </Text>
        {/* AGREGAR CONTENIDO: pega aquí el SQL real de la vista catalog_public. */}
        <Code caption="The public view: the only thing the site can read.">
          {"-- AGREGAR CONTENIDO: catalog_public"}
        </Code>
      </Section>

      <Section title="What comes next">
        <Text>
          The mobile app is still a prototype. This market moves by message: people would rather ask
          than search. The idea is an assistant that takes a voice note, a photo or a PDF of the
          material someone needs, finds it in the catalog and sends the quote back. It stays a
          prototype until there are suppliers behind it and some proof that this is what people
          actually want.
        </Text>
        {/* There is nothing to record yet, so this is the Figma frame brought
            to life instead: the conversation the assistant is being built to
            have, replayed. */}
        <Media
          caption="The assistant answering the question it exists for. The thread is scripted; the catalog behind it is not."
          className="bg-transparent p-0"
        >
          <HidroaliadoChat />
        </Media>
        <Text>
          Meanwhile Hidroaliado runs as a content account, which is its own small pipeline: Remotion
          and ffmpeg for the video, ElevenLabs for the voice, Figma for the frames, and a set of
          scripts that turns an idea into a clip in minutes. One of them passed 150k views on{" "}
          <a href={TIKTOK} target="_blank" rel="noreferrer" className={LINK}>
            TikTok
          </a>
          .
        </Text>
        {/* The whole TikTok page, not the clip on its own: the comment count and
            the thread beside it are the part that says it travelled. */}
        <VideoContainer
          src="/videos/tiktok-150k.mp4"
          className="aspect-1662/948"
          disclaimer="The one that took off, and the comments it pulled in."
        />
      </Section>
    </>
  );
}
