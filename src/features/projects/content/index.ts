import type { ComponentType } from "react";

import { AldamaHome } from "./aldama-home";
import { Hidroaliado } from "./hidroaliado";
import { Naveo } from "./naveo";
import { RgfDs } from "./rgf-ds";
import { Wicode } from "./wicode";

// The body of each project page, by slug.
//
// A project's facts (name, category, cover, icon) live in `@/lib/projects`,
// because the home grid needs them too. Its write-up is a component of its own
// in this folder, so each page is free to be laid out differently: it is plain
// JSX, with the blocks in ../components/blocks.tsx there to help.
//
// To add a project: add it to `@/lib/projects`, write `<slug>.tsx` here, and
// list it below. A project that is not listed shows its one-line summary.
export const projectContent: Partial<Record<string, ComponentType>> = {
  hidroaliado: Hidroaliado,
  naveo: Naveo,
  "aldama-home": AldamaHome,
  wicode: Wicode,
  "rgf-ds": RgfDs,
};
