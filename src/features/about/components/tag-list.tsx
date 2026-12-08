import { cn } from "@/lib/utils";

import { skillIcon } from "../lib/skill-icons";

// Small outlined chips: skills in a group, the stack of a project. A chip gets
// its brand mark when there is one for that label (see ../lib/skill-icons).
export function TagList({ items, className }: { items: string[]; className?: string }) {
  return (
    <ul className={cn("flex flex-wrap gap-1.5", className)}>
      {items.map((item) => (
        <Tag key={item} label={item} />
      ))}
    </ul>
  );
}

function Tag({ label }: { label: string }) {
  const icon = skillIcon(label);

  return (
    <li
      className={cn(
        "flex items-center gap-1.5 rounded-md border border-zinc-200 bg-surface py-0.5 text-sm text-zinc-600",
        icon === undefined ? "px-2" : "pr-2 pl-1.5",
      )}
    >
      {icon !== undefined && (
        <svg aria-hidden="true" className="size-4 shrink-0">
          <use href={`/skill-icons.svg#${icon}`} />
        </svg>
      )}
      {label}
    </li>
  );
}
