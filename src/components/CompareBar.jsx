import { FiArrowDown, FiTrash2, FiX } from "react-icons/fi";

/** Sticky tray: shows what's selected from the moment you pick the first product. */
export default function CompareBar({ compareList, max, clear, remove, onView }) {
  const ready = compareList.length >= 2;

  return (
    <div
      role="region"
      aria-label="Products selected for comparison"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-slate-200 bg-white/90 backdrop-blur-xl dark:border-slate-700 dark:bg-slate-900/90"
    >
      <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-2 px-4 py-3 sm:px-6 lg:px-8">
        <span className="mr-1 text-sm font-semibold text-slate-900 dark:text-slate-50">
          Comparing <span className="text-slate-500">({compareList.length}/{max})</span>
        </span>

        {compareList.map((p, idx) => (
          <button
            key={p.id}
            type="button"
            onClick={() => remove(p.id)}
            aria-label={`Remove ${p.name} from comparison`}
            className="group inline-flex items-center gap-2 rounded-full border border-slate-200 bg-slate-100 py-1.5 pl-1.5 pr-3 text-sm text-slate-900 transition hover:border-red-400 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-50"
          >
            <span className="grid h-6 w-6 place-items-center rounded-full bg-sky-600 text-xs font-bold text-white" aria-hidden="true">
              {idx + 1}
            </span>
            <span className="max-w-[120px] truncate sm:max-w-[170px]">{p.name}</span>
            <FiX aria-hidden="true" className="text-slate-400 group-hover:text-red-500" />
          </button>
        ))}

        <div className="ml-auto flex items-center gap-2">
          <button
            type="button"
            onClick={clear}
            className="inline-flex items-center gap-2 rounded-full px-3 py-2 text-sm font-medium text-slate-600 transition hover:text-red-600 dark:text-slate-300 dark:hover:text-red-400"
          >
            <FiTrash2 aria-hidden="true" /> Clear
          </button>
          <button
            type="button"
            onClick={onView}
            disabled={!ready}
            className="inline-flex items-center gap-2 rounded-full bg-sky-600 px-5 py-2.5 text-sm font-semibold text-white shadow transition hover:bg-sky-700 disabled:cursor-not-allowed disabled:bg-slate-300 disabled:text-slate-500 dark:disabled:bg-slate-700 dark:disabled:text-slate-400"
          >
            {ready ? (
              <>
                View comparison <FiArrowDown aria-hidden="true" />
              </>
            ) : (
              "Add one more"
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
