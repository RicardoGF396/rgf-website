import { works } from "../lib/resume";
import type { Work } from "../types";
import { AboutSection } from "./about-section";
import { RichText } from "./rich-text";
import { TagList } from "./tag-list";

function WorkRow({ work }: { work: Work }) {
  return (
    <li className="flex flex-col gap-1 py-4 first:pt-0 last:pb-0">
      <div className="flex items-baseline justify-between gap-4">
        <h3 className="text-base font-medium text-zinc-800">{work.name}</h3>
        <span className="shrink-0 text-sm text-zinc-400 tabular-nums">
          {work.company} · {work.year}
        </span>
      </div>
      <p className="text-sm leading-6 text-zinc-600">
        <RichText text={work.summary} />
      </p>
      <TagList items={work.stack} className="mt-1.5" />
    </li>
  );
}

// A handful of projects done at other companies: what each one was, and with what.
export function AboutWork() {
  return (
    <AboutSection title="Work">
      <ul className="flex flex-col divide-y divide-zinc-200">
        {works.map((work) => (
          <WorkRow key={work.name} work={work} />
        ))}
      </ul>
    </AboutSection>
  );
}
