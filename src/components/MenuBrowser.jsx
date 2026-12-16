"use client";

import { useState } from "react";
import FilterBar from "./FilterBar";
import MenuCard from "./MenuCard";
import { menuItems } from "@/data/MenuItems";


export default function MenuBrowser({ initialCategory }) {
    const [search, setSearch] = useState("");
    const [category, setCategory] = useState(initialCategory);
    const [location, setLocation] = useState("");
    const [sort, setSort] = useState("");

    const approved = menuItems.filter((i) => i.status === "approved");
    const categories = [...new Set(approved.map((i) => i.category))];
    const locations = [...new Set(approved.map((i) => i.location))];

    let visible = approved.filter(
        (i) =>
            i.itemName.toLowerCase().includes(search.toLowerCase()) &&
            (!category || i.category === category) &&
            (!location || i.location === location)
    );

    if (sort === "price-asc") visible = [...visible].sort((a, b) => a.price - b.price);
    if (sort === "price-desc") visible = [...visible].sort((a, b) => b.price - a.price);

    return (
        <>
            <FilterBar
                search={search} onSearch={setSearch}
                category={category} onCategory={setCategory}
                location={location} onLocation={setLocation}
                sort={sort} onSort={setSort}
                categories={categories} locations={locations}
            />
            <p className="mb-4 text-sm font-semibold text-crust/70">{visible.length} items found</p>
            {visible.length === 0 ? (
                <div className="rounded-2xl border border-crust/10 bg-white p-12 text-center">
                    <p className="font-display text-xl font-bold text-crust">Nothing matches your search</p>
                    <p className="mt-1 text-sm text-crust/70">Try a different name or clear a filter.</p>
                </div>
            ) : (
                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                    {visible.map((item) => <MenuCard key={item._id} item={item} />)}
                </div>
            )}
        </>
    );
}