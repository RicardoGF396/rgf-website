type Run = { text: string; bold: boolean; at: number };

/* Bold runs are written as **this** in the resume data, so the data stays
   plain sentences and only this file knows about the markup. `at` is where the
   run starts in the string: a key that is stable and unique without numbering
   the array. */
function runs(text: string): Run[] {
  let at = 0;

  return text.split("**").map((part, index) => {
    const run = { text: part, bold: index % 2 === 1, at };
    at += part.length;
    return run;
  });
}

// What a recruiter skimming the page should catch: numbers, results, the
// names of clients, the scope of the role.
export function RichText({ text }: { text: string }) {
  return runs(text).map((run) =>
    run.bold ? (
      <strong key={run.at} className="font-medium text-zinc-800">
        {run.text}
      </strong>
    ) : (
      run.text
    ),
  );
}
