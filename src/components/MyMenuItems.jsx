"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { deleteItem, getVendorItems, setItemAvailability } from "@/lib/api";
import ItemImage from "./ItemImage";

const badge = {
    pending: "bg-cheese/40 text-crust",
    approved: "bg-basil/15 text-basil",
    rejected: "bg-tomato/15 text-tomato",
    inactive: "bg-crust/10 text-crust/70",
};
const hint = {
    pending: "Waiting for admin approval",
    rejected: "Rejected by admin, not visible to customers",
    inactive: "Hidden from the public menu",
};

export default function MyMenuItems({ user }) {
    const [items, setItems] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [busyId, setBusyId] = useState(null);
    const [confirmId, setConfirmId] = useState(null);

    useEffect(() => {
        const controller = new AbortController();

        getVendorItems(user.id, { signal: controller.signal })
            .then(setItems)
            .catch((err) => {
                if (err.name !== "AbortError") setError("Couldn't load your items.");
            })
            .finally(() => {
                if (!controller.signal.aborted) setLoading(false);
            });

        return () => controller.abort();
    }, [user.id]);

    const toggle = async (item) => {
        const makeActive = item.status === "inactive";
        setBusyId(item._id);
        try {
            const { status } = await setItemAvailability(item._id, user.id, makeActive);
            setItems((prev) => prev.map((i) => (i._id === item._id ? { ...i, status } : i)));
            toast.success(makeActive ? "Item is available again" : "Item hidden from the menu");
        } catch (err) {
            toast.error(err.message);
        } finally {
            setBusyId(null);
        }
    };

    const remove = async (item) => {
        setBusyId(item._id);
        try {
            await deleteItem(item._id, user.id);
            setItems((prev) => prev.filter((i) => i._id !== item._id));
            toast.success(`${item.itemName} deleted`);
        } catch (err) {
            toast.error(err.message);
        } finally {
            setBusyId(null);
            setConfirmId(null);
        }
    };

    if (loading) {
        return (
            <div className="mt-6 space-y-3">
                {Array.from({ length: 3 }).map((_, i) => (
                    <div key={i} className="h-28 animate-pulse rounded-2xl bg-crust/10" />
                ))}
            </div>
        );
    }

    if (error) {
        return <p className="mt-6 rounded-2xl border border-crust/10 bg-white p-8 text-center text-crust/70">{error}</p>;
    }

    if (items.length === 0) {
        return (
            <div className="mt-6 rounded-2xl border border-crust/10 bg-white p-10 text-center">
                <p className="font-display text-xl font-bold text-crust">You haven&apos;t added any items yet</p>
                <Link href="/dashboard/vendor/add-item" className="mt-4 inline-block rounded-full bg-tomato px-6 py-2 text-sm font-semibold text-cream transition hover:bg-crust">
                    Add your first item
                </Link>
            </div>
        );
    }

    return (
        <ul className="mt-6 space-y-3">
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
                        <p className="text-sm text-crust/70">{item.category} · ৳{item.price} · {item.location}</p>
                        <p className="mt-1 line-clamp-2 text-sm text-crust/60">{item.description}</p>
                        {hint[item.status] && <p className="mt-1 text-xs font-semibold text-crust/50">{hint[item.status]}</p>}
                    </div>

                    <div className="flex flex-wrap gap-2 sm:flex-col">
                        <Link
                            href={`/dashboard/vendor/my-items/${item._id}/edit`}
                            className="rounded-full bg-crust px-5 py-2 text-center text-sm font-semibold text-cream transition hover:bg-tomato"
                        >
                            Edit
                        </Link>

                        {(item.status === "approved" || item.status === "inactive") && (
                            <button
                                disabled={busyId === item._id}
                                onClick={() => toggle(item)}
                                className="rounded-full border border-crust/20 px-5 py-2 text-sm font-semibold transition hover:border-tomato hover:text-tomato disabled:opacity-50"
                            >
                                {item.status === "approved" ? "Make unavailable" : "Make available"}
                            </button>
                        )}

                        {confirmId === item._id ? (
                            <div className="flex gap-2">
                                <button
                                    disabled={busyId === item._id}
                                    onClick={() => remove(item)}
                                    className="rounded-full bg-tomato px-4 py-2 text-sm font-semibold text-cream disabled:opacity-50"
                                >
                                    Yes, delete
                                </button>
                                <button onClick={() => setConfirmId(null)} className="rounded-full border border-crust/20 px-4 py-2 text-sm font-semibold">
                                    Cancel
                                </button>
                            </div>
                        ) : (
                            <button
                                onClick={() => setConfirmId(item._id)}
                                className="rounded-full border border-tomato px-5 py-2 text-sm font-semibold text-tomato transition hover:bg-tomato/10"
                            >
                                Delete
                            </button>
                        )}
                    </div>
                </li>
            ))}
        </ul>
    );
}