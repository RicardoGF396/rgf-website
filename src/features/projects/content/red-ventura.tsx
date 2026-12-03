import { Figure, Lead, Section, Text } from "../components/blocks";
import { LOREM } from "./lorem";

const IMAGE = { src: "/pe-01.jpg", width: 736, height: 1308, alt: "" };

// Everything below the title of the Red Ventura page.
//
// PLACEHOLDER: filler text. Replace it with the real case study. See
// tombstone.tsx for an example of every kind of block.
export function RedVentura() {
  return (
    <>
      <Lead>{LOREM[2]}</Lead>
      <Figure {...IMAGE} aspect="16 / 9" />

      <Section title="Context">
        <Text>{LOREM[3]}</Text>
        <Text>{LOREM[4]}</Text>
      </Section>

      <Section title="Research">
        <Text>{LOREM[5]}</Text>
        <Text>{LOREM[0]}</Text>
      </Section>

      <Section title="Design">
        <Text>{LOREM[1]}</Text>
        <Figure {...IMAGE} aspect="3 / 2" caption="Lorem ipsum dolor sit amet." />
        <Text>{LOREM[2]}</Text>
      </Section>

      <Section title="Build">
        <Text>{LOREM[3]}</Text>
        <Text>{LOREM[4]}</Text>
      </Section>

      <Section title="Results">
        <Text>{LOREM[5]}</Text>
      </Section>
    </>
  );
}
