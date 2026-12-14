import { works, type Work } from "@/lib/resume";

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
      {work.links !== undefined && (
        <div className="mt-0.5 flex flex-wrap gap-x-4 gap-y-1">
          {work.links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              target="_blank"
              rel="noreferrer"
              className="text-sm font-medium text-zinc-500 underline decoration-line underline-offset-4 transition-colors hover:text-zinc-800 hover:decoration-zinc-400"
            >
              {link.label} ↗
            </a>
          ))}
        </div>
      )}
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
