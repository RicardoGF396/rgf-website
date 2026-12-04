import { skillGroups } from "../lib/resume";
import type { SkillGroup } from "../types";
import { AboutSection } from "./about-section";
import { TagList } from "./tag-list";

function SkillGroupRow({ group }: { group: SkillGroup }) {
  return (
    <div className="flex flex-col gap-2 sm:flex-row sm:gap-4">
      <dt className="shrink-0 text-sm font-medium text-zinc-800 sm:w-36 sm:pt-0.5">
        {group.label}
      </dt>
      <dd>
        <TagList items={group.skills} />
      </dd>
    </div>
  );
}

export function AboutSkills() {
  return (
    <AboutSection title="Skills">
      <dl className="flex flex-col gap-4">
        {skillGroups.map((group) => (
          <SkillGroupRow key={group.label} group={group} />
        ))}
      </dl>
    </AboutSection>
  );
}
