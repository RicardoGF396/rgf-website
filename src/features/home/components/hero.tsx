import { LeonGaze } from "@/components/leon-gaze/leon-gaze";
import { siteConfig } from "@/config/site";

import { HeroActions } from "./hero-actions";

export function Hero() {
  return (
    <section className="flex flex-col items-start justify-center gap-2 py-2">
      <LeonGaze className="mb-1 h-18" />
      <div className="flex items-center gap-4">
        <h1 className="text-left font-handwriting text-xl font-normal tracking-tighter text-zinc-700">
          Ricardo González Flores
        </h1>
        <div className="flex items-center gap-1 rounded-full border border-green-600 bg-[#E5F6EC] py-0.5 pr-2 pl-1.5 text-xs font-medium text-[#359754] dark:border-green-800 dark:bg-green-950 dark:text-green-400">
          <div className="size-2 rounded-full bg-green-600 dark:bg-green-500" />
          Open to work
        </div>
      </div>

      <div className="flex w-full flex-col gap-1">
        <p className="max-w-md text-left text-lg font-semibold tracking-tighter text-zinc-700">
          {siteConfig.tagline}
        </p>
        <p className="max-w-xl text-left text-sm font-normal text-zinc-500">
          Over time, I went from handling only the operational side to getting involved from the
          problem all the way to the solution. Today, beyond coding or designing, what I enjoy most
          is turning ideas into something real and measurable.
        </p>
      </div>

      <div className="pt-3">
        <HeroActions />
      </div>
    </section>
  );
}
