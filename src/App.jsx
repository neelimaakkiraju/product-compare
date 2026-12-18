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
    <div className="relative min-h-screen bg-slate-50 dark:bg-slate-950 transition-colors duration-300">
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -top-24 -left-10 w-72 h-72 bg-sky-200/40 dark:bg-sky-900/30 rounded-full blur-3xl" aria-hidden></div>
        <div className="absolute bottom-0 right-0 w-80 h-80 bg-indigo-200/40 dark:bg-indigo-900/25 rounded-full blur-3xl" aria-hidden></div>
      </div>
      <div className="relative max-w-6xl mx-auto p-4 sm:p-6 lg:p-8">
        <header className="mb-8 sm:mb-10">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="space-y-2">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-sky-600 dark:text-sky-400">Product Compare</p>
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-slate-900 dark:text-slate-50">
                Compare smarter. Buy better.
              </h1>
              <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 max-w-2xl">
                Search, pick up to three products, and instantly see every similarity and difference in a calm, Apple-inspired layout.
              </p>
            </div>
            <button
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm font-semibold text-slate-900 dark:text-slate-50 shadow-sm hover:shadow focus:outline-none focus:ring-2 focus:ring-sky-400/50"
              onClick={() => setTheme(dark ? "light" : "dark")}
              aria-pressed={dark}
              aria-label="Dark mode"
            >
              <span className="text-lg" aria-hidden>{dark ? "🌙" : "☀️"}</span>
              <span className="hidden sm:inline">{dark ? "Dark" : "Light"} mode</span>
              <span className="sm:hidden">{dark ? "Dark" : "Light"}</span>
            </button>
          </div>

          <div className="relative mt-6 max-w-2xl">
            <div className="pointer-events-none absolute inset-y-0 left-0 pl-4 flex items-center text-slate-400">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
            <input
              className="w-full pl-12 pr-12 py-3 sm:py-3.5 rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm sm:text-base text-slate-900 dark:text-slate-50 placeholder-slate-500 dark:placeholder-slate-400 shadow-sm focus:outline-none focus:ring-2 focus:ring-sky-400/50"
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

          <div className="mt-3 flex flex-wrap items-center gap-3 text-sm text-slate-600 dark:text-slate-300">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 shadow-sm">
              <span className="w-2 h-2 rounded-full bg-sky-500" aria-hidden />
              Showing {filteredProducts.length} of {products.length} products
            </span>
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-100 border border-slate-200 dark:border-slate-700">
              Pick 2–{MAX_COMPARE} products to compare · {compareList.length} selected
            </span>
          </div>
        </header>

        {filteredProducts.length ? (
          <div className="grid grid-cols-1 xs:grid-cols-2 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6">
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
          <div className="flex flex-col items-center justify-center py-12 px-4 text-center bg-white/70 dark:bg-gray-800/60 border border-gray-200 dark:border-gray-700 rounded-2xl shadow-sm">
            <div className="w-16 h-16 rounded-full bg-blue-50 dark:bg-blue-900/40 flex items-center justify-center text-2xl mb-4">🔍</div>
            <h2 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-gray-100 mb-2">No products found</h2>
            <p className="text-gray-600 dark:text-gray-300 mb-4 max-w-md">Try a different search term or clear the filter to see all available products.</p>
            {search && (
              <button
                className="px-4 py-2 rounded-lg bg-blue-600 text-white font-semibold shadow hover:bg-blue-700 active:scale-95 transition"
                onClick={() => setSearch("")}
              >
                Reset search
              </button>
            )}
          </div>
        )}

        {compareList.length >= 2 && (
          <section className="mt-10 mb-28 scroll-mt-6" ref={tableRef} aria-label="Product comparison">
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
        className={`fixed left-1/2 top-4 z-50 -translate-x-1/2 rounded-full bg-slate-900 px-5 py-2.5 text-sm font-medium text-white shadow-lg transition dark:bg-white dark:text-slate-900 ${
          notice ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      >
        {notice}
      </p>
    </div>
  );
}
