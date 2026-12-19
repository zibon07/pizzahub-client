"use client";

import { useEffect, useState } from "react";
import FilterBar from "./FilterBar";
import MenuCard from "./MenuCard";
import { getMenuItems } from "@/lib/api";

export default function MenuBrowser({ initialCategory }) {
    const [search, setSearch] = useState("");
    const [category, setCategory] = useState(initialCategory);
    const [location, setLocation] = useState("");
    const [sort, setSort] = useState("");

    const [items, setItems] = useState([]);
    const [options, setOptions] = useState({ categories: [], locations: [] });
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [retry, setRetry] = useState(0);

    // Effect 1: load everything once, only to build the dropdown options
    useEffect(() => {
        const controller = new AbortController();
        getMenuItems({}, { signal: controller.signal })
            .then((all) =>
                setOptions({
                    categories: [...new Set(all.map((i) => i.category))],
                    locations: [...new Set(all.map((i) => i.location))],
                })
            )
            .catch(() => { });
        return () => controller.abort();
    }, []);

    // Effect 2: load the filtered list, waiting for typing to pause
    useEffect(() => {
        const controller = new AbortController();

        const timer = setTimeout(async () => {
            setLoading(true);
            setError("");
            try {
                const data = await getMenuItems({ search, category, location, sort }, { signal: controller.signal });
                setItems(data);
            } catch (err) {
                if (err.name !== "AbortError") setError("Couldn't load the menu. Please try again.");
            } finally {
                if (!controller.signal.aborted) setLoading(false);
            }
        }, 400);

        return () => {
            clearTimeout(timer);
            controller.abort();
        };
    }, [search, category, location, sort, retry]);

    return (
        <>
            <FilterBar
                search={search} onSearch={setSearch}
                category={category} onCategory={setCategory}
                location={location} onLocation={setLocation}
                sort={sort} onSort={setSort}
                categories={options.categories} locations={options.locations}
            />

            {loading ? (
                <div className="grid grid-cols-2 gap-3 sm:gap-6 lg:grid-cols-3">
                    {Array.from({ length: 6 }).map((_, i) => (
                        <div key={i} className="h-64 animate-pulse rounded-2xl bg-crust/10 sm:h-80" />
                    ))}
                </div>
            ) : error ? (
                <div className="rounded-2xl border border-crust/10 bg-white p-12 text-center">
                    <p className="font-display text-xl font-bold text-crust">{error}</p>
                    <button onClick={() => setRetry(retry + 1)} className="mt-4 rounded-full bg-tomato px-6 py-2 text-sm font-semibold text-cream transition hover:bg-crust">
                        Try again
                    </button>
                </div>
            ) : items.length === 0 ? (
                <div className="rounded-2xl border border-crust/10 bg-white p-12 text-center">
                    <p className="font-display text-xl font-bold text-crust">Nothing matches your search</p>
                    <p className="mt-1 text-sm text-crust/70">Try a different name or clear a filter.</p>
                </div>
            ) : (
                <>
                    <p className="mb-4 text-sm font-semibold text-crust/70">{items.length} items found</p>
                    <div className="grid grid-cols-2 gap-3 sm:gap-6 lg:grid-cols-3">
                        {items.map((item) => <MenuCard key={item._id} item={item} />)}
                    </div>
                </>
            )}
        </>
    );
}