import { FaBatteryThreeQuarters, FaMobileScreen, FaCamera, FaMicrochip, FaSdCard, FaWeightHanging } from "react-icons/fa6";

export default function ProductCard({ product, compareList, toggleCompare, limitReached }) {
  const isSelected = compareList.some(p => p.id === product.id);
  const fallbackImage = "https://placehold.co/320x320/png?text=Product+Photo&font=Montserrat";
  const iconMap = {
    Battery: FaBatteryThreeQuarters,
    Screen: FaMobileScreen,
    Camera: FaCamera,
    Chip: FaMicrochip,
    Storage: FaSdCard,
    Weight: FaWeightHanging,
  };

  const Glyph = ({ label }) => {
    const Icon = iconMap[label];
    return Icon ? <Icon /> : "•";
  };

  return (
    <div
      className={`group relative flex h-full w-full flex-col rounded-3xl border bg-white p-3 transition duration-300 hover:-translate-y-1 dark:bg-ink-800 ${
        isSelected
          ? "border-brand-400 shadow-lift ring-4 ring-brand-500/10"
          : "border-ink-800/5 shadow-soft hover:shadow-lift dark:border-white/10"
      }`}
    >
      <div className="relative mb-4 aspect-[4/3] w-full overflow-hidden rounded-2xl bg-brand-50 dark:bg-ink-700">
        <img
          src={product.image === 'https://via.placeholder.com/150' ? fallbackImage : product.image || fallbackImage}
          alt={product.name}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          loading="lazy"
          onError={(e) => {
            if (e.currentTarget.src !== fallbackImage) e.currentTarget.src = fallbackImage;
          }}
        />
        <span className="absolute left-3 top-3 rounded-full bg-white/90 px-2.5 py-1 text-[11px] font-semibold text-ink-800 shadow-sm backdrop-blur dark:bg-ink-900/80 dark:text-slate-100">
          {product.brand}
        </span>
        {isSelected && (
          <span className="absolute right-3 top-3 inline-flex items-center gap-1 rounded-full bg-brand-600 px-2.5 py-1 text-[11px] font-semibold text-white shadow" title="Selected">
            ✓ Selected
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col px-2">
        <div className="mb-3 flex items-baseline justify-between gap-2">
          <h3 className="truncate font-display text-lg font-bold text-ink-800 dark:text-slate-50">{product.name}</h3>
          <strong className="shrink-0 font-display text-base font-extrabold text-brand-600 dark:text-brand-300">{product.price}</strong>
        </div>
        <ul className="mb-4 grid grid-cols-2 gap-1.5 text-[11px] text-slate-600 dark:text-slate-300 sm:text-xs">
          {product.features && product.features.map((feature, idx) => (
            <li key={idx} className="flex min-w-0 items-center gap-1.5 rounded-xl bg-slate-50 px-2 py-1.5 dark:bg-white/5">
              <span className="shrink-0 text-brand-500 dark:text-brand-300" aria-hidden>
                <Glyph label={feature.label} />
              </span>
              <span className="truncate" title={`${feature.label}: ${feature.value}`}>
                <span className="sr-only">{feature.label}: </span>
                {feature.value}
              </span>
            </li>
          ))}
        </ul>
        <button
          onClick={() => toggleCompare(product)}
          className={`mt-auto mb-1 w-full rounded-2xl px-4 py-2.5 text-sm font-semibold transition-all ${
            isSelected
              ? "bg-brand-600 text-white shadow-[0_8px_20px_-10px_rgba(204,128,28,0.9)] hover:bg-brand-700"
              : limitReached
              ? "bg-slate-100 text-slate-400 dark:bg-white/5 dark:text-slate-500"
              : "border border-brand-200 bg-brand-50 text-brand-700 hover:border-brand-400 hover:bg-brand-100 dark:border-brand-400/20 dark:bg-brand-500/10 dark:text-brand-200"
          }`}
          aria-pressed={isSelected}
          aria-label={isSelected ? `Remove ${product.name} from comparison` : `Add ${product.name} to comparison`}
          title={!isSelected && limitReached ? "Comparison is full — remove a product first" : undefined}
        >
          <span className="flex items-center justify-center gap-2">
            {isSelected ? "Remove" : "+ Add to Compare"}
          </span>
        </button>
      </div>
    </div>
  );
}
