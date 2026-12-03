import { Figure, Gallery, Lead, Section, Text } from "../components/blocks";
import { LOREM } from "./lorem";

const IMAGE = { src: "/pe-01.jpg", width: 736, height: 1308, alt: "" };

// Everything below the title of the Aldama Home page.
//
// PLACEHOLDER: filler text. Replace it with the real case study. See
// tombstone.tsx for an example of every kind of block.
export function AldamaHome() {
  return (
    <>
      <Lead>{LOREM[4]}</Lead>
      <Figure {...IMAGE} aspect="16 / 9" />

      <Section title="Context">
        <Text>{LOREM[5]}</Text>
        <Text>{LOREM[0]}</Text>
      </Section>

      <Section title="Storefront">
        <Text>{LOREM[1]}</Text>
        <Gallery>
          <Figure {...IMAGE} aspect="1 / 1" />
          <Figure {...IMAGE} aspect="1 / 1" />
        </Gallery>
        <Text>{LOREM[2]}</Text>
      </Section>

      <Section title="Checkout">
        <Text>{LOREM[3]}</Text>
        <Text>{LOREM[4]}</Text>
      </Section>

      <Section title="Results">
        <Text>{LOREM[5]}</Text>
        <Text>{LOREM[0]}</Text>
      </Section>
    </>
  );
}
