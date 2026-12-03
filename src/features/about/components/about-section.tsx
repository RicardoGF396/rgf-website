import type { ReactNode } from "react";

// A titled block of the About page, in the same narrow column as the intro.
export function AboutSection({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="mx-auto flex max-w-130 flex-col gap-4 py-8">
      <h2 className="text-left text-xl font-semibold tracking-tighter text-zinc-800">{title}</h2>
      {children}
    </section>
  );
}
