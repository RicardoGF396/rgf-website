import { experiments } from "../lib/experiments";
import { Counter } from "./counter";
import { DitheredMountain } from "./dithered-mountain";
import { DitheredWave } from "./dithered-wave";
import { SpriteFollow } from "./sprite-follow";

export function ExperimentGrid() {
  return (
    <section className="flex flex-col gap-4 py-24">
      <h1 className="text-3xl font-semibold tracking-tight text-zinc-950">Lab</h1>
      <p className="max-w-md text-lg text-zinc-600">Experiments and things in progress.</p>

      <ul className="mt-6 flex flex-col gap-6">
        {experiments.map((experiment) => (
          <li key={experiment.slug} className="flex flex-col gap-2">
            <h2 className="font-medium text-zinc-950">{experiment.title}</h2>
            <p className="text-sm text-zinc-600">{experiment.description}</p>
            {experiment.slug === "counter" ? <Counter /> : null}
            {experiment.slug === "dithered-wave" ? <DitheredWave /> : null}
            {experiment.slug === "dithered-mountain" ? <DitheredMountain /> : null}
            {experiment.slug === "sprite-follow" ? <SpriteFollow /> : null}
          </li>
        ))}
      </ul>
    </section>
  );
}
