import { DitheredLandscape } from "@/components/dithered-landscape/dithered-landscape";

import { Figure, Gallery, Lead, Media, Section, Text } from "../components/blocks";
import { LOREM } from "./lorem";

const IMAGE = { src: "/pe-01.jpg", width: 736, height: 1308, alt: "" };

// Everything below the title of the Tombstone page.
//
// PLACEHOLDER: filler text and one of each kind of block, so there is
// something to copy from. Replace it with the real case study.
export function Tombstone() {
  return (
    <>
      <Lead>{LOREM[0]}</Lead>
      <Figure {...IMAGE} aspect="16 / 9" caption="A single image, cropped to 16:9." />

      <Section title="Context">
        <Text>{LOREM[1]}</Text>
        <Text>{LOREM[2]}</Text>
      </Section>

      <Section title="The problem">
        <Text>{LOREM[3]}</Text>
        <Text>{LOREM[4]}</Text>
      </Section>

      <Section title="Design">
        <Text>{LOREM[5]}</Text>
        <Gallery>
          <Figure {...IMAGE} aspect="4 / 5" caption="Two images side by side." />
          <Figure {...IMAGE} aspect="4 / 5" />
        </Gallery>
        <Text>{LOREM[0]}</Text>
      </Section>

      <Section title="Motion">
        <Text>{LOREM[1]}</Text>
        <Media wide caption="Any component fits in a Media frame. This one is a live canvas.">
          <DitheredLandscape className="block h-64 w-full" />
        </Media>
      </Section>

      <Section title="Results">
        <Text>{LOREM[2]}</Text>
        <Text>{LOREM[3]}</Text>
      </Section>
    </>
  );
}
