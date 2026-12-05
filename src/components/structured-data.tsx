// A JSON-LD block. Crawlers read it; the page does not render it.
export function StructuredData({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      // The data is ours, never user input. Escaping `<` is belt and braces
      // in case a "</script>" ever ends up inside one of the strings.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replaceAll("<", "\\u003c") }}
    />
  );
}
