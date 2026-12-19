import { bestIndexes } from "../utils/compare";

export default function CompareTable({ compareList }) {
  if (compareList.length < 2) return null;

  const featureLabels = Array.from(new Set(compareList.flatMap((p) => p.features.map((f) => f.label))));

  const rows = [
    { label: "Price", values: compareList.map((p) => p.price) },
    ...featureLabels.map((label) => ({
      label,
      values: compareList.map((p) => p.features.find((f) => f.label === label)?.value ?? "—"),
    })),
  ].map((row) => ({
    ...row,
    best: bestIndexes(row.label, row.values),
    same: row.values.every((v) => v === row.values[0]),
  }));

  /* Tally of "best" cells per product — a quick, honest summary. */
  const wins = compareList.map((_, i) => rows.filter((r) => r.best.includes(i)).length);
  const topWins = Math.max(...wins);

  return (
    <div className="w-full animate-fade-up">
      <h2 className="mb-1 font-display text-2xl font-extrabold tracking-tight text-ink-800 dark:text-slate-50">Head to head</h2>
      <div className="mb-4 flex flex-wrap items-center gap-2 text-xs sm:text-sm text-slate-600 dark:text-slate-300">
        <span className="inline-flex items-center gap-2 rounded-full border border-brand-100 bg-brand-50 px-3 py-1 text-brand-800 dark:border-brand-400/20 dark:bg-brand-500/10 dark:text-brand-200">
          ★ Best value in a row (lowest price &amp; weight, highest battery &amp; storage)
        </span>
        <span className="inline-flex items-center gap-2 rounded-full border border-ink-800/10 bg-white px-3 py-1 dark:border-white/10 dark:bg-ink-800">
          Rows that differ are tinted
        </span>
      </div>

      <div className="w-full overflow-x-auto rounded-3xl border border-ink-800/5 shadow-soft dark:border-white/10">
        <table className="w-full min-w-[520px] border-collapse bg-white text-xs dark:bg-ink-800 sm:text-sm">
          <caption className="sr-only">Side-by-side comparison of {compareList.map((p) => p.name).join(", ")}</caption>
          <thead>
            <tr className="bg-slate-50 text-ink-800 dark:bg-ink-700 dark:text-slate-50">
              <th scope="col" className="sticky left-0 z-10 bg-slate-50 p-3 text-left align-bottom text-xs font-semibold uppercase tracking-wider text-slate-500 dark:bg-ink-700 dark:text-slate-400 sm:p-4">
                Feature
              </th>
              {compareList.map((p, i) => (
                <th key={p.id} scope="col" className="p-3 text-left align-top font-semibold sm:p-4">
                  <img src={p.image} alt="" className="mb-2 h-12 w-12 rounded-xl object-cover shadow-sm" loading="lazy" />
                  <span className="font-display text-sm sm:text-base">{p.name}</span>
                  <span className="block text-xs font-normal text-slate-500 dark:text-slate-400">{p.brand}</span>
                  {wins[i] === topWins && topWins > 0 && (
                    <span className="mt-1 inline-block rounded-full bg-gradient-to-r from-brand-500 to-accent-500 px-2 py-0.5 text-[11px] font-semibold text-white">
                      Most wins · {wins[i]}
                    </span>
                  )}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-ink-800/5 dark:divide-white/5">
            {rows.map((row) => (
              <tr key={row.label} className={row.same ? "bg-white dark:bg-ink-800" : "bg-slate-50/70 dark:bg-white/[0.03]"}>
                <th scope="row" className="sticky left-0 z-10 bg-inherit p-3 text-left font-semibold text-ink-800 dark:text-slate-50 sm:p-4">
                  {row.label}
                </th>
                {row.values.map((value, i) => {
                  const isBest = row.best.includes(i);
                  return (
                    <td
                      key={compareList[i].id}
                      className={`p-3 sm:p-4 ${
                        isBest
                          ? "bg-brand-50 font-semibold text-brand-800 dark:bg-brand-500/15 dark:text-brand-200"
                          : "text-slate-700 dark:text-slate-200"
                      }`}
                    >
                      {value}
                      {isBest && <span className="ml-1.5 text-brand-500" title="Best in this row" aria-label="best in this row">★</span>}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
