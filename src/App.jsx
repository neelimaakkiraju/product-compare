import { useEffect, useMemo, useRef, useState } from "react";
import { products } from "./data/products";
import ProductCard from "./components/ProductCard";
import CompareBar from "./components/CompareBar";
import CompareTable from "./components/CompareTable";
import useLocalStorage from "./hooks/useLocalStorage";

const MAX_COMPARE = 3;

export default function App() {
  /* Saved ids are re-resolved against the catalogue, so a stale or corrupt
     entry in localStorage can never put a ghost product in the table. */
  const [savedIds, setSavedIds] = useLocalStorage("compare-ids", []);
  const compareList = useMemo(
    () => (Array.isArray(savedIds) ? savedIds : []).map((id) => products.find((p) => p.id === id)).filter(Boolean),
    [savedIds]
  );
  const [search, setSearch] = useState("");
  const [theme, setTheme] = useLocalStorage("theme", null);
  const [notice, setNotice] = useState("");
  const tableRef = useRef(null);

  const dark =
    theme === null ? window.matchMedia?.("(prefers-color-scheme: dark)").matches ?? false : theme === "dark";

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
  }, [dark]);

  useEffect(() => {
    if (!notice) return undefined;
    const timer = setTimeout(() => setNotice(""), 3000);
    return () => clearTimeout(timer);
  }, [notice]);

  const toggleCompare = (product) => {
    if (savedIds.includes(product.id)) {
      setSavedIds(savedIds.filter((id) => id !== product.id));
    } else if (savedIds.length >= MAX_COMPARE) {
      setNotice(`You can compare up to ${MAX_COMPARE} products. Remove one to add another.`);
    } else {
      setSavedIds([...savedIds, product.id]);
    }
  };

  const viewComparison = () => {
    const reduce = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    tableRef.current?.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
  };

  const filteredProducts = useMemo(
    () =>
      products.filter((p) =>
        `${p.name} ${p.brand}`.toLowerCase().includes(search.toLowerCase())
      ),
    [search]
  );

  return (
    <div className="relative min-h-screen bg-[#F4F8F9] dark:bg-ink-900 transition-colors duration-300">
      <div className="pointer-events-none fixed inset-0 -z-0 overflow-hidden" aria-hidden="true">
        <div className="absolute -left-40 -top-48 h-[520px] w-[520px] animate-drift rounded-full bg-brand-300/30 blur-3xl dark:bg-brand-600/20" />
        <div className="absolute -bottom-56 -right-40 h-[520px] w-[520px] animate-drift rounded-full bg-accent-300/25 blur-3xl [animation-delay:-9s] dark:bg-accent-600/15" />
      </div>

      <div className="relative max-w-6xl mx-auto p-4 sm:p-6 lg:p-8">
        <nav className="mb-10 flex items-center justify-between sm:mb-12">
          <span className="flex items-center gap-2.5 font-display text-[1.05rem] font-extrabold tracking-tight">
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-brand-500 to-accent-500 text-white shadow-[0_8px_18px_-8px_rgba(31,138,149,0.8)]" aria-hidden="true">
              <svg viewBox="0 0 24 24" className="h-[18px] w-[18px]" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                <rect x="3" y="4" width="7" height="16" rx="2" />
                <rect x="14" y="4" width="7" height="16" rx="2" />
              </svg>
            </span>
            Product Compare
          </span>
          <button
            className="grid h-10 w-10 place-items-center rounded-full border border-ink-800/10 bg-white text-ink-800 shadow-soft transition hover:scale-105 dark:border-white/10 dark:bg-ink-800 dark:text-slate-200"
            onClick={() => setTheme(dark ? "light" : "dark")}
            aria-pressed={dark}
            aria-label="Dark mode"
          >
            <svg viewBox="0 0 24 24" className="h-[18px] w-[18px]" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              {dark ? (
                <path d="M12 4V2m0 20v-2m8-8h2M2 12h2m13.66-5.66 1.41-1.41M4.93 19.07l1.41-1.41m0-11.32L4.93 4.93m14.14 14.14-1.41-1.41M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8z" />
              ) : (
                <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" />
              )}
            </svg>
          </button>
        </nav>

        <header className="mb-8 animate-fade-up sm:mb-10">
          <div className="space-y-3">
            <span className="inline-flex items-center gap-2 rounded-full border border-brand-200 bg-white/70 px-3 py-1 text-xs font-semibold text-brand-700 backdrop-blur dark:border-brand-400/20 dark:bg-white/5 dark:text-brand-300">
              <span className="h-1.5 w-1.5 rounded-full bg-brand-500" aria-hidden="true" /> Side-by-side specs
            </span>
            <h1 className="font-display text-4xl font-extrabold tracking-tight text-ink-800 dark:text-slate-50 sm:text-5xl">
              Compare smarter.{" "}
              <span className="bg-gradient-to-r from-brand-500 to-accent-500 bg-clip-text text-transparent">Buy better.</span>
            </h1>
            <p className="max-w-xl text-sm text-slate-500 dark:text-slate-400 sm:text-base">
              Search, pick up to three phones, and see every difference at a glance, with the best value in each row highlighted.
            </p>
          </div>
          <div className="relative mt-6 max-w-2xl">
            <div className="pointer-events-none absolute inset-y-0 left-0 pl-4 flex items-center text-brand-500">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
            <input
              className="w-full pl-12 pr-12 py-3.5 sm:py-4 rounded-2xl border border-ink-800/10 dark:border-white/10 bg-white dark:bg-ink-800 text-sm sm:text-base font-medium text-ink-800 dark:text-slate-50 placeholder-slate-400 shadow-soft transition focus:outline-none focus-visible:outline-none focus:border-brand-400 focus:shadow-[0_0_0_5px_rgba(42,163,174,0.12)]"
              placeholder="Search by product or brand..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              aria-label="Search products"
            />
            {search && (
              <button
                className="absolute inset-y-0 right-0 pr-4 flex items-center text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
                onClick={() => setSearch("")}
                aria-label="Clear search"
              >
                ✕
              </button>
            )}
          </div>

          <div className="mt-4 flex flex-wrap items-center gap-2 text-xs sm:text-sm text-slate-600 dark:text-slate-300">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white dark:bg-ink-800 border border-ink-800/10 dark:border-white/10 font-medium">
              <span className="w-2 h-2 rounded-full bg-brand-500" aria-hidden />
              Showing {filteredProducts.length} of {products.length} products
            </span>
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-50 dark:bg-brand-500/10 text-brand-800 dark:text-brand-200 border border-brand-100 dark:border-brand-400/20 font-medium">
              Pick 2–{MAX_COMPARE} products to compare · {compareList.length} selected
            </span>
          </div>
        </header>

        {filteredProducts.length ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-5 pb-24">
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                compareList={compareList}
                toggleCompare={toggleCompare}
                limitReached={compareList.length >= MAX_COMPARE}
              />
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-12 px-4 text-center bg-white/80 dark:bg-ink-800/80 border border-ink-800/10 dark:border-white/10 rounded-3xl shadow-soft">
            <div className="w-16 h-16 rounded-2xl bg-brand-50 dark:bg-brand-500/15 flex items-center justify-center text-2xl mb-4">🔍</div>
            <h2 className="text-xl sm:text-2xl font-bold font-display text-ink-800 dark:text-slate-100 mb-2">No products found</h2>
            <p className="text-slate-500 dark:text-slate-400 mb-4 max-w-md">Try a different search term or clear the filter to see all available products.</p>
            {search && (
              <button
                className="px-4 py-2 rounded-full bg-brand-600 text-white font-semibold shadow hover:bg-brand-700 active:scale-95 transition"
                onClick={() => setSearch("")}
              >
                Reset search
              </button>
            )}
          </div>
        )}

        {compareList.length >= 2 && (
          <section className="mb-32 scroll-mt-6" ref={tableRef} aria-label="Product comparison">
            <CompareTable compareList={compareList} />
          </section>
        )}
      </div>

      {compareList.length >= 1 && (
        <CompareBar
          compareList={compareList}
          max={MAX_COMPARE}
          clear={() => setSavedIds([])}
          remove={(id) => setSavedIds(savedIds.filter((x) => x !== id))}
          onView={viewComparison}
        />
      )}

      <p
        role="status"
        aria-live="polite"
        className={`fixed left-1/2 top-4 z-50 -translate-x-1/2 rounded-full bg-ink-800 px-5 py-2.5 text-sm font-medium text-white shadow-lift transition dark:bg-white dark:text-ink-800 ${
          notice ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      >
        {notice}
      </p>
    </div>
  );
}
