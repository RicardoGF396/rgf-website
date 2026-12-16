import type { TreeNode } from "../components/blocks";
import { Code, Figure, Lead, Section, Stats, Text, Tree } from "../components/blocks";

// The monorepo, as it is in the repository. One library, one way for an agent
// to read it, and a docs site that consumes the library like any app would.
const REPO: TreeNode[] = [
  {
    name: "rgf-ds-monorepo",
    children: [
      {
        name: "packages",
        children: [
          { name: "ui", note: "rgf-ds, the library published to npm" },
          { name: "mcp", note: "rgf-ds-mcp, the catalog as an MCP server" },
          { name: "method", note: "rgf-method, in progress, hidden from the site" },
        ],
      },
      {
        name: "apps",
        children: [{ name: "docs", note: "the docs site and Storybook, consuming the library" }],
      },
    ],
  },
];

export function RgfDs() {
  return (
    <>
      <Lead>
        RGF DS is a React component library I design, build and publish to npm. It is accessible by
        default, themed with tokens, documented with live examples and Storybook, and it ships one
        thing most design systems don’t: an MCP server, so an AI agent can build with it without
        reading a line of its source.
      </Lead>

      <Stats
        items={[
          { value: "51", label: "components, in 7 categories" },
          { value: "npm", label: "published as rgf-ds" },
          { value: "React 19", label: "on Base UI + Tailwind v4" },
        ]}
      />

      <Section title="The boring parts, solved once">
        <Text>
          It is built for the kind of screens I keep building: panels and dashboards. Every
          component sits on Base UI, so focus, keyboard navigation and ARIA are handled rather than
          reinvented per project. Colour, the navigation accent and the base font size are tokens,
          so a client’s brand is a few values, not a fork. Light and dark come from the same
          semantic tokens with no extra classes, and everything is tree-shakeable: ESM per module,
          types included, CSS precompiled or taken through Tailwind v4.
        </Text>
        <Figure
          src="/projects/rgf-ds/showcase-light.jpg"
          alt="The same components in light mode: a chart, a data card, status pills, a form"
          width={2284}
          height={2041}
          caption="The cover shows these components in dark; here they are in light. Both themes are one set of tokens read two ways, not a second stylesheet."
        />
      </Section>

      <Section title="An MCP, so an agent builds with it correctly">
        <Text>
          The part I’m proudest of is how the library is meant to be consumed in 2026. Alongside the
          package there is a small MCP server,{" "}
          <code className="font-mono text-[0.95em]">rgf-ds-mcp</code>, that hands an agent the
          catalog: for every component the exact import, the real public prop types, the usage
          guidance and an example that compiles. Two tools do it:{" "}
          <code className="font-mono text-[0.95em]">list_components</code> for the index and
          conventions, <code className="font-mono text-[0.95em]">get_components</code> for the
          detail of the ones it asks for.
        </Text>
        <Text>
          The point is that an agent can assemble a real interface with the system without reading
          its source, which means fewer tokens spent, less time, and no invented props. Pointing a
          client at it is one line:
        </Text>
        <Code caption="Connecting it in Claude Code. Any MCP client works the same way.">
          claude mcp add rgf-ds -- npx -y rgf-ds-mcp
        </Code>
      </Section>

      <Section title="A monorepo that documents itself">
        <Text>
          The repository keeps the library, the way an agent reads it, and the docs apart but
          together. The docs site isn’t special-cased: it imports{" "}
          <code className="font-mono text-[0.95em]">rgf-ds</code> like any app would, so if an
          example renders on the site, the published package renders it too. Each example is shown
          three ways from one source: live on the page, as code, and as a Storybook story.
        </Text>
        <Tree items={REPO} caption="One library, consumed by its own docs and by an MCP." />
      </Section>

      <Section title="Where it is">
        <Text>
          It’s at v0.5.0 and still growing. Six versions are on npm so far, the changelog tracks
          each one, and there’s a second package,{" "}
          <code className="font-mono text-[0.95em]">rgf-method</code>, still in progress and hidden
          from the site until it’s ready. I build it in the open because it’s where I keep
          sharpening the thing I’m best at: turning a set of loose screens into a system other
          people (and other agents) can build on.
        </Text>
      </Section>
    </>
  );
}
