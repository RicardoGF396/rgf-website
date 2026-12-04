import type { Experiment } from "../types";

export const experiments: Experiment[] = [
  {
    slug: "dithered-wave",
    title: "Dithered wave",
    description:
      "Procedural ocean rendered on a low-res canvas with ordered (Bayer 4x4) dithering. No dependencies.",
  },
  {
    slug: "dithered-mountain",
    title: "Dithered mountain",
    description:
      "Halftone green peaks under a snow cap, with swaying grass, drifting clouds and a few birds. Same Bayer dithering, no dependencies.",
  },
  {
    slug: "sprite-follow",
    title: "Sprite follow",
    description:
      "A 9-direction pixel-art lion (sprites from Figma) that wakes up and looks toward the cursor whenever it gets close.",
  },
];

export function findExperiment(slug: string): Experiment | undefined {
  return experiments.find((experiment) => experiment.slug === slug);
}
