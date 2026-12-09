import { VideoContainer } from "@/components/video-container/video-container";

import type { TreeNode } from "../components/blocks";
import { Figure, Gallery, Lead, Section, Stats, Text, Tree } from "../components/blocks";

// The routes, as they are in the repository. The three at the top are the ones
// paid traffic is meant to land on; the rest are what a visitor finds after.
const ROUTES: TreeNode[] = [
  {
    name: "app",
    children: [
      { name: "page.tsx", note: "home: chaos to order, calculator, five services, three cases" },
      { name: "diagnostico", note: "eight steps, a lead, and a date in the calendar" },
      { name: "calculadora", note: "what the disorder costs, before anyone asks for a name" },
      {
        name: "casos",
        children: [{ name: "[slug]", note: "brief, sketch, system, result, stack" }],
      },
      {
        name: "lab",
        children: [{ name: "[slug]", note: "articles, with a summary the model writes" }],
      },
      {
        name: "nosotros",
        children: [{ name: "[persona]", note: "one page per person" }],
      },
      { name: "software-a-la-medida", note: "ad landing: pain, process, case, one form" },
      { name: "ia-para-empresas", note: "the other ad landing" },
      { name: "centro-de-atencion", note: "for clients who already signed" },
      { name: "gracias", note: "fires the conversion, once" },
      {
        name: "api",
        children: [
          { name: "wi", note: "the assistant: chat, summary, diagnosis" },
          { name: "leads", note: "every form lands here" },
        ],
      },
    ],
  },
];

export function Wicode() {
  return (
    <>
      <Lead>
        wicode sells order to businesses that grew on Excel and WhatsApp, and was selling it from a
        single scrolling page that could not tell you whether anyone had bought. I designed and
        built the replacement: nineteen pages, a cost calculator, a diagnosis that ends in a booked
        call, and an assistant that still answers when the model behind it is unreachable.
      </Lead>

      <Stats
        items={[
          { value: "19", label: "pages, where there was one" },
          { value: "12", label: "real projects, replacing the sample ones" },
          { value: "80", label: "components, ~18.5k lines of TSX" },
        ]}
      />

      <Section title="The brief was not a redesign">
        <Text>
          The site had to be able to take paid traffic in January. That is a different requirement
          from looking better, and it is the one that decided almost everything. A visitor arriving
          from an ad has to land somewhere specific, be asked for something small, and leave a trace
          that four platforms can count. The old site had one page, anchors instead of destinations,
          example case studies instead of real ones, and no measurement at all, so there was nothing
          to point an ad at and nothing to learn if you did.
        </Text>
        <Text>
          So the work was mostly structural: give each intention a URL of its own, put a real step
          at the end of every call to action, and replace the invented proof with the twelve
          projects the company has actually shipped.
        </Text>
        <Tree items={ROUTES} caption="Nineteen routes where there was one page with anchors." />
      </Section>

      <Section title="The home page argues the thesis instead of stating it">
        <Text>
          “Del caos al sistema” is the company’s line, and a headline that says it is worth very
          little. So the hero shows it. The mockup under the fold is a fake hardware store —
          Ferretería Luna — with its day on screen: twelve orders, three on the road, stock in
          order. Loose pieces drift over it on load, an{" "}
          <code className="font-mono text-[0.95em]">inventario_v3_FINAL(2).xlsx</code>, a note, a
          WhatsApp message asking whether there are twelve boxes of the A-104 — and they get
          collected into the system. The message lands in the table as order #1045, stock confirmed.
          That is the whole pitch, performed in about a second.
        </Text>
        <VideoContainer
          src="/videos/wicode-hero.mp4"
          className="aspect-1440/900"
          disclaimer="Loading the home page: the spreadsheet, the note and the WhatsApp message get collected, and the day's orders are left standing in their place."
        />
        <Text>
          There is also a switch in the menu, “modo caos”, that puts the pieces back and leaves them
          there. It costs almost nothing to run: the state lives in a{" "}
          <code className="font-mono text-[0.95em]">data-modo</code> attribute on{" "}
          <code className="font-mono text-[0.95em]">&lt;html&gt;</code> and the stylesheet does the
          rest, so any part of the site can look disordered without a single component knowing about
          it.
        </Text>
        <VideoContainer
          src="/videos/wicode-caos.mp4"
          className="aspect-1440/900"
          disclaimer="The switch in the menu, both ways. One attribute on the root element, and the stylesheet takes the whole page apart and puts it back together."
        />
      </Section>

      <Section title="Two ways in that do not start with a form">
        <Text>
          Asking a stranger for their email first is how most of these sites lose them. Both
          entrances here give something away before they ask for anything. The calculator puts a
          number on the disorder from four inputs and a sector, and only offers to email the result
          afterwards. The diagnosis is eight short steps that end in a map of which modules the
          business needs, a lead, and a date in the calendar.
        </Text>
        <Gallery>
          <Figure
            src="/projects/wicode/calculadora.jpg"
            alt="The calculator, showing what the disorder costs per month"
            width={1600}
            height={1000}
            caption="Four inputs and a sector. The figure moves before anyone is asked for a name."
          />
          <Figure
            src="/projects/wicode/diagnostico.jpg"
            alt="The first step of the diagnosis, asked by the assistant"
            width={1600}
            height={1000}
            caption="The diagnosis opens as a question, not a form."
          />
        </Gallery>
        <Text>
          Every call to action on the site now points at the diagnosis. It is the only place a visit
          can turn into something, so it is the only place they go.
        </Text>
      </Section>

      <Section title="wi still answers when the model does not">
        <Text>
          The assistant runs three jobs off one endpoint: it answers questions about the company, it
          summarises an article in the Lab, and it reads the diagnosis back to you. It streams
          through the AI Gateway, so the model is a string in an environment variable rather than a
          dependency in the bundle.
        </Text>
        <Text>
          The part worth keeping is what happens when there is no key, or the gateway fails before a
          single token is out: the same endpoint answers from a set of rules instead, and the
          visitor gets a shorter but sensible reply. A marketing site that shows a broken assistant
          is worse off than one with no assistant at all, and this one cannot show a broken
          assistant. The model also cannot invent its own buttons — it emits markers like{" "}
          <code className="font-mono text-[0.95em]">[[accion:agenda]]</code> and the interface
          decides what those turn into, so the four things wi can offer are the four things the
          interface knows how to do.
        </Text>
        <div className="mx-auto w-full max-w-md">
          <VideoContainer
            src="/videos/wicode-wi.mp4"
            className="aspect-880/866"
            disclaimer="Asking wi the question the whole site is about. The button under the answer is one of those markers, turned into something the interface can do."
          />
        </div>
        <Gallery>
          <Figure
            src="/projects/wicode/casos.jpg"
            alt="The case studies index, twelve projects in production"
            width={1600}
            height={1000}
            caption="Twelve real projects, each one brief, sketch, system, result."
          />
          <Figure
            src="/projects/wicode/servicios.jpg"
            alt="The services page, five ways to put things in order"
            width={1600}
            height={1000}
            caption="Five services as full rows, with the custom-systems one carrying the most weight."
          />
        </Gallery>
      </Section>

      <Section title="Built to be measured, before there is anything to measure">
        <Text>
          The plumbing for the campaigns is in the code and the campaigns are not running yet. Tag
          Manager loads only when a container is configured. Consent starts denied on all four
          Google signals and the banner is what grants them. The conversion is a single{" "}
          <code className="font-mono text-[0.95em]">lead</code> event on the thank-you page, fired
          once, which the container is meant to hand to GA4, Google Ads, LinkedIn and Meta.
        </Text>
        <Text>
          Where a visit came from is captured on the first page they open — utm, gclid, gbraid,
          wbraid, fbclid, the LinkedIn and Microsoft click ids — and travels with every form after
          that. It is kept in <code className="font-mono text-[0.95em]">sessionStorage</code>, so it
          lasts the visit and follows nobody home.
        </Text>
        <Text>
          <strong className="font-semibold text-zinc-800">
            The Meta Pixel is the next thing to go in.
          </strong>{" "}
          The container itself and its four tags have not been created yet, so nothing is counting
          today. The Pixel goes in alongside the Conversions API before the January campaigns start,
          and the funnels are built on top of it — which is the reason the thank-you page, the
          single event and the click-id capture were written the way they are, months before any of
          them had anything to report.
        </Text>
      </Section>

      <Section title="What is not finished">
        <Text>
          This one is still in progress, and the honest version of the status is in the plan the
          work follows: twenty-seven items done, five underway, four not started. The testimonials
          and the round numbers on the home page are placeholders and are marked as such until
          Marketing replaces them. The team photographs are shot in December. The diagnosis reads
          well but does not email its PDF yet, and the free-form version — where you type “I keep
          inventory in Excel” instead of picking from a list — is the next build. The accessibility
          and mobile performance pass has not happened.
        </Text>
        <Text>
          None of that blocks the January deadline, which is why it is in that order rather than
          another. It is listed here because a portfolio page that only shows the finished parts is
          telling you about a different project.
        </Text>
      </Section>
    </>
  );
}
