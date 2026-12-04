import { cn } from "@/lib/utils";

// Small outlined chips: skills in a group, the stack of a project.
export function TagList({ items, className }: { items: string[]; className?: string }) {
  return (
    <ul className={cn("flex flex-wrap gap-1.5", className)}>
      {items.map((item) => (
        <li
          key={item}
          className="rounded-md border border-zinc-200 bg-surface px-2 py-0.5 text-sm text-zinc-600"
        >
          {item}
        </li>
      ))}
    </ul>
  );
}
