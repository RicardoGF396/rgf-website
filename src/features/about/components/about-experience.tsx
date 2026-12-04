import Image from "next/image";

import { ChevronDownIcon } from "@/components/ui/social-icons";

import { jobs } from "../lib/resume";
import type { Job } from "../types";
import { AboutSection } from "./about-section";
import { RichText } from "./rich-text";
import { TagList } from "./tag-list";

// Each job reads at two depths. The row itself (company, role, one line on
// what the job was) is for someone skimming the list. Opening it shows what I
// did there and the stack. It is a native <details>, so it needs no script and
// the browser can still find text inside a closed row.

// The files are small squares already; running them through the optimizer
// would only spend image transformations. The border is what keeps a logo on a
// white tile from dissolving into a white page.
function JobLogo({ src }: { src: string }) {
  return (
    <Image
      src={src}
      alt=""
      width={40}
      height={40}
      unoptimized
      className="mt-1.25 size-10 shrink-0 rounded-xl border border-zinc-200"
    />
  );
}

function JobHeading({ job }: { job: Job }) {
  return (
    <div className="flex min-w-0 flex-1 flex-col gap-0.5">
      {/* On a phone the date drops to its own line instead of squeezing the
          company name onto two. */}
      <div className="flex flex-wrap items-baseline justify-between gap-x-4">
        <h3 className="text-base font-medium text-zinc-800">{job.company}</h3>
        <span className="shrink-0 text-sm text-zinc-400 tabular-nums">{job.period}</span>
      </div>
      <p className="text-sm leading-6 text-zinc-600">{job.role}</p>
      <p className="text-sm leading-6 text-zinc-500">
        <RichText text={job.summary} />
      </p>
    </div>
  );
}

// Indented to sit under the text of the row, clear of the logo and the chevron.
// A phone has no width to spare for that, so there it uses the full row.
function JobDetails({ job }: { job: Job }) {
  return (
    <div className="mt-3 flex flex-col gap-3 sm:pr-7 sm:pl-13">
      <ul className="flex list-disc flex-col gap-1.5 pl-4 text-sm leading-6 text-zinc-600 marker:text-zinc-400">
        {job.highlights.map((highlight) => (
          <li key={highlight}>
            <RichText text={highlight} />
          </li>
        ))}
      </ul>
      <TagList items={job.stack} />
    </div>
  );
}

function JobRow({ job, open }: { job: Job; open: boolean }) {
  return (
    <li className="py-4 first:pt-0 last:pb-0">
      <details open={open} className="group">
        <summary className="flex cursor-pointer list-none items-start gap-3 rounded-lg outline-offset-4 outline-zinc-400 focus-visible:outline-2 [&::-webkit-details-marker]:hidden">
          <JobLogo src={job.logo} />
          <JobHeading job={job} />
          <ChevronDownIcon className="mt-1 size-4 shrink-0 text-zinc-400 transition-transform group-open:rotate-180" />
        </summary>
        <JobDetails job={job} />
      </details>
    </li>
  );
}

// The most recent job starts open, so the list shows there is more to read.
export function AboutExperience() {
  return (
    <AboutSection title="Experience">
      <ul className="flex flex-col divide-y divide-zinc-200">
        {jobs.map((job, index) => (
          <JobRow key={job.company} job={job} open={index === 0} />
        ))}
      </ul>
    </AboutSection>
  );
}
