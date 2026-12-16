const select = "rounded-xl border border-crust/15 bg-white px-4 py-3 text-sm outline-none focus:border-tomato";

export default function FilterBar({ search, onSearch, category, onCategory, location, onLocation, sort, onSort, categories, locations }) {
  return (
    <div className="mb-8 space-y-4">
      <div className="flex flex-col gap-3 sm:flex-row">
        <div className="relative flex-1">
          <svg viewBox="0 0 24 24" className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-crust/50" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            <circle cx="11" cy="11" r="7" />
            <path d="M20 20l-3.5-3.5" />
          </svg>
          <input
            className="w-full rounded-xl border border-crust/15 bg-white py-3 pl-11 pr-4 text-sm outline-none focus:border-tomato"
            placeholder="Search pizzas, sides, drinks..."
            value={search}
            onChange={(e) => onSearch(e.target.value)}
          />
        </div>
        <select className={select} value={location} onChange={(e) => onLocation(e.target.value)}>
          <option value="">All locations</option>
          {locations.map((l) => <option key={l} value={l}>{l}</option>)}
        </select>
        <select className={select} value={sort} onChange={(e) => onSort(e.target.value)}>
          <option value="">Sort by price</option>
          <option value="price-asc">Low to High</option>
          <option value="price-desc">High to Low</option>
        </select>
      </div>

      <div className="flex flex-wrap gap-2">
        {["", ...categories].map((c) => (
          <button
            key={c || "all"}
            onClick={() => onCategory(c)}
            className={`rounded-full border px-4 py-1.5 text-sm font-semibold transition ${
              category === c
                ? "border-crust bg-crust text-cream"
                : "border-crust/20 bg-white hover:border-tomato hover:text-tomato"
            }`}
          >
            {c || "All"}
          </button>
        ))}
      </div>
    </div>
  );
}