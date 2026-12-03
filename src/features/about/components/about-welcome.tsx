import { LeonGaze } from "@/components/leon-gaze/leon-gaze";

import { AboutLinks } from "./about-links";

export function AboutWelcome() {
  return (
    <section className="flex flex-col items-center justify-center gap-1 border-b border-zinc-300 pt-8 pb-12">
      <LeonGaze className="mx-auto mb-1 h-18" />
      <h1 className="text-center text-2xl font-semibold tracking-tight text-zinc-800">
        Cocho... Ricardo González
      </h1>
      <p className="mx-auto max-w-md text-center text-base leading-6 text-zinc-600">
        I believe there are no bad ideas, only ideas that haven&apos;t been tested. I love being
        part of that test.
      </p>
      <AboutLinks className="mt-5" />
    </section>
  );
}
