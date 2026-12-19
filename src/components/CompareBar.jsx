import { FiArrowDown, FiTrash2, FiX } from "react-icons/fi";

/** Sticky tray: shows what's selected from the moment you pick the first product. */
export default function CompareBar({ compareList, max, clear, remove, onView }) {
  const ready = compareList.length >= 2;

  return (
    <div
      role="region"
      aria-label="Products selected for comparison"
      className="fixed inset-x-3 bottom-3 z-40 mx-auto max-w-4xl animate-fade-up rounded-3xl border border-white/10 bg-ink-800/95 text-white shadow-lift backdrop-blur-xl sm:inset-x-6 sm:bottom-5"
    >
      <div className="flex items-center gap-2 px-2.5 py-2.5 sm:px-4 sm:py-3">
        <span className="mr-1 hidden pl-1 font-display text-sm font-bold text-white sm:inline">
          Comparing <span className="text-brand-300">({compareList.length}/{max})</span>
        </span>

        <div className="flex min-w-0 flex-1 gap-2 overflow-x-auto [scrollbar-width:none]">

        {compareList.map((p, idx) => (
          <button
            key={p.id}
            type="button"
            onClick={() => remove(p.id)}
            aria-label={`Remove ${p.name} from comparison`}
            className="group inline-flex shrink-0 items-center gap-2 rounded-full border border-white/10 bg-white/10 py-1.5 pl-1.5 pr-3 text-sm text-white transition hover:border-rose-400/60"
          >
            <span className="grid h-6 w-6 place-items-center rounded-full bg-gradient-to-br from-brand-400 to-accent-500 text-xs font-bold text-white" aria-hidden="true">
              {idx + 1}
            </span>
            <span className="max-w-[72px] truncate sm:max-w-[170px]">{p.name}</span>
            <FiX aria-hidden="true" className="text-white/50 group-hover:text-rose-300" />
          </button>
        ))}
        </div>

        <div className="flex shrink-0 items-center gap-1 sm:gap-2">
          <button
            type="button"
            onClick={clear}
            aria-label="Clear comparison"
            className="inline-flex items-center gap-2 rounded-full px-2.5 py-2 text-sm font-medium text-white/70 transition hover:text-rose-300 sm:px-3"
          >
            <FiTrash2 aria-hidden="true" /> <span className="hidden sm:inline">Clear</span>
          </button>
          <button
            type="button"
            onClick={onView}
            disabled={!ready}
            className="inline-flex items-center gap-2 rounded-full bg-brand-500 px-4 py-2.5 text-sm sm:px-5 font-semibold text-white shadow transition hover:bg-brand-400 disabled:cursor-not-allowed disabled:bg-white/10 disabled:text-white/50"
          >
            {ready ? (
              <>
                <span className="sm:hidden">Compare</span>
                <span className="hidden sm:inline">View comparison</span> <FiArrowDown aria-hidden="true" />
              </>
            ) : (
              <>
                <span className="sm:hidden">+1 more</span>
                <span className="hidden sm:inline">Add one more</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
