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
    <div className="w-full">
      <div className="mb-3 flex flex-wrap items-center gap-3 text-sm text-slate-600 dark:text-slate-300">
        <span className="inline-flex items-center gap-2 rounded-full border border-emerald-100 bg-emerald-50 px-3 py-1 text-emerald-800 dark:border-emerald-800 dark:bg-emerald-900/30 dark:text-emerald-200">
          ★ Best value in a row (lowest price &amp; weight, highest battery &amp; storage)
        </span>
        <span className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-slate-100 px-3 py-1 dark:border-slate-700 dark:bg-slate-800">
          Rows that differ are tinted
        </span>
      </div>

      <div className="w-full overflow-x-auto rounded-2xl border border-slate-200 shadow-sm dark:border-slate-700">
        <table className="w-full min-w-[520px] border-collapse bg-white/95 text-xs backdrop-blur dark:bg-slate-900/95 sm:text-sm">
          <caption className="sr-only">Side-by-side comparison of {compareList.map((p) => p.name).join(", ")}</caption>
          <thead>
            <tr className="bg-slate-100 text-slate-900 dark:bg-slate-800 dark:text-slate-50">
              <th scope="col" className="sticky left-0 z-10 bg-slate-100 p-3 text-left font-semibold dark:bg-slate-800 sm:p-4">
                Feature
              </th>
              {compareList.map((p, i) => (
                <th key={p.id} scope="col" className="p-3 text-left font-semibold sm:p-4">
                  {p.name}
                  <span className="block text-xs font-normal text-slate-500 dark:text-slate-400">{p.brand}</span>
                  {wins[i] === topWins && topWins > 0 && (
                    <span className="mt-1 inline-block rounded-full bg-emerald-100 px-2 py-0.5 text-[11px] font-semibold text-emerald-800 dark:bg-emerald-900/50 dark:text-emerald-200">
                      Most wins · {wins[i]}
                    </span>
                  )}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200 dark:divide-slate-700">
            {rows.map((row) => (
              <tr key={row.label} className={row.same ? "" : "bg-slate-50 dark:bg-slate-800/60"}>
                <th scope="row" className="sticky left-0 z-10 bg-inherit p-3 text-left font-semibold text-slate-900 dark:text-slate-50 sm:p-4">
                  {row.label}
                </th>
                {row.values.map((value, i) => {
                  const isBest = row.best.includes(i);
                  return (
                    <td
                      key={compareList[i].id}
                      className={`p-3 sm:p-4 ${
                        isBest
                          ? "bg-emerald-50 font-semibold text-emerald-800 dark:bg-emerald-900/30 dark:text-emerald-200"
                          : "text-slate-700 dark:text-slate-200"
                      }`}
                    >
                      {value}
                      {isBest && <span className="ml-1.5" title="Best in this row" aria-label="best in this row">★</span>}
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
