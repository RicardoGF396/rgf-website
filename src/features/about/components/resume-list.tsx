export type ResumeEntry = {
  title: string;
  subtitle: string;
  /** Short right-aligned detail, usually a date. */
  meta?: string;
  note?: string;
};

function ResumeRow({ entry }: { entry: ResumeEntry }) {
  return (
    <li className="flex flex-col gap-0.5 py-3 first:pt-0 last:pb-0">
      <div className="flex items-baseline justify-between gap-4">
        <h3 className="text-base font-medium text-zinc-800">{entry.title}</h3>
        {entry.meta === undefined ? null : (
          <span className="shrink-0 text-sm text-zinc-400 tabular-nums">{entry.meta}</span>
        )}
      </div>
      <p className="text-sm leading-6 text-zinc-600">{entry.subtitle}</p>
      {entry.note === undefined ? null : (
        <p className="text-sm leading-6 text-zinc-500">{entry.note}</p>
      )}
    </li>
  );
}

// Rows shared by experience, education and certifications.
export function ResumeList({ entries }: { entries: ResumeEntry[] }) {
  return (
    <ul className="flex flex-col divide-y divide-zinc-200">
      {entries.map((entry) => (
        <ResumeRow key={`${entry.title} ${entry.subtitle}`} entry={entry} />
      ))}
    </ul>
  );
}
