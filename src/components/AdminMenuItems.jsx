"use client";

import { useEffect, useState } from "react";
import { toast } from "sonner";
import { getAdminItems, setItemStatus } from "@/lib/authed-api";
import ItemImage from "./ItemImage";

const TABS = ["pending", "approved", "rejected", "all"];
const badge = {
    pending: "bg-cheese/40 text-crust",
    approved: "bg-basil/15 text-basil",
    rejected: "bg-tomato/15 text-tomato",
    inactive: "bg-crust/10 text-crust/70",
};

export default function AdminMenuItems() {
    const [tab, setTab] = useState("pending");
    const [items, setItems] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [busyId, setBusyId] = useState(null);

    useEffect(() => {
        const controller = new AbortController();

        getAdminItems(tab, { signal: controller.signal })
            .then(setItems)
            .catch((err) => {
                if (err.name !== "AbortError") setError("Couldn't load items.");
            })
            .finally(() => {
                if (!controller.signal.aborted) setLoading(false);
            });

        return () => controller.abort();
    }, [tab]);

    const changeTab = (t) => {
        if (t === tab) return;
        setLoading(true);
        setError("");
        setTab(t);
    };

    const review = async (item, status) => {
        setBusyId(item._id);
        try {
            await setItemStatus(item._id, status);
            toast.success(`${item.itemName} ${status}`);
            setItems((prev) =>
                tab === "all"
                    ? prev.map((i) => (i._id === item._id ? { ...i, status } : i))
                    : prev.filter((i) => i._id !== item._id)
            );
        } catch (err) {
            toast.error(err.message);
        } finally {
            setBusyId(null);
        }
    };

    return (
        <div className="mt-6">
            <div className="mb-6 flex flex-wrap gap-2">
                {TABS.map((t) => (
                    <button
                        key={t}
                        onClick={() => changeTab(t)}
                        className={`rounded-full border px-4 py-1.5 text-sm font-semibold capitalize transition ${tab === t ? "border-crust bg-crust text-cream" : "border-crust/20 bg-white hover:border-tomato hover:text-tomato"
                            }`}
                    >
                        {t}
                    </button>
                ))}
            </div>

            {loading ? (
                <div className="space-y-3">
                    {Array.from({ length: 4 }).map((_, i) => (
                        <div key={i} className="h-28 animate-pulse rounded-2xl bg-crust/10" />
                    ))}
                </div>
            ) : error ? (
                <p className="rounded-2xl border border-crust/10 bg-white p-8 text-center text-crust/70">{error}</p>
            ) : items.length === 0 ? (
                <p className="rounded-2xl border border-crust/10 bg-white p-8 text-center text-crust/70">
                    No {tab === "all" ? "" : tab} items.
                </p>
            ) : (
                <ul className="space-y-3">
                    {items.map((item) => (
                        <li key={item._id} className="flex flex-col gap-4 rounded-2xl border border-crust/10 bg-white p-4 sm:flex-row sm:items-center">
                            <div className="relative h-24 w-full shrink-0 overflow-hidden rounded-xl sm:w-32">
                                <ItemImage src={item.images?.[0]} alt={item.itemName} sizes="128px" />
                            </div>

                            <div className="min-w-0 flex-1">
                                <div className="flex flex-wrap items-center gap-2">
                                    <h3 className="font-display text-lg font-extrabold">{item.itemName}</h3>
                                    <span className={`rounded-full px-2 py-0.5 text-xs font-bold capitalize ${badge[item.status]}`}>{item.status}</span>
                                </div>
                                <p className="text-sm text-crust/70">{item.category} · ৳{item.price}</p>
                                <p className="text-sm text-crust/70">{item.vendorName} · {item.location}</p>
                                <p className="mt-1 line-clamp-2 text-sm text-crust/60">{item.description}</p>
                                {item.status === "inactive" && (
                                    <p className="mt-1 text-xs font-semibold text-crust/50">Hidden by the vendor</p>
                                )}
                            </div>

                            <div className="flex gap-2 sm:flex-col">
                                {(item.status === "pending" || item.status === "rejected") && (
                                    <button
                                        disabled={busyId === item._id}
                                        onClick={() => review(item, "approved")}
                                        className="rounded-full bg-basil px-5 py-2 text-sm font-semibold text-cream transition hover:opacity-90 disabled:opacity-50"
                                    >
                                        Approve
                                    </button>
                                )}
                                {item.status !== "rejected" && (
                                    <button
                                        disabled={busyId === item._id}
                                        onClick={() => review(item, "rejected")}
                                        className="rounded-full border border-tomato px-5 py-2 text-sm font-semibold text-tomato transition hover:bg-tomato/10 disabled:opacity-50"
                                    >
                                        Reject
                                    </button>
                                )}
                            </div>
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
}