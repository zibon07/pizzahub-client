"use client";

import { useEffect, useState } from "react";
import { toast } from "sonner";
import { getVendorOrders, setOrderStatus } from "@/lib/api";
import { formatDeliveryDate, formatRequested } from "@/lib/format";
import ItemImage from "./ItemImage";

const TABS = ["pending", "accepted", "rejected", "cancelled", "all"];
const badge = {
    pending: "bg-cheese/40 text-crust",
    accepted: "bg-basil/15 text-basil",
    rejected: "bg-tomato/15 text-tomato",
    cancelled: "bg-crust/10 text-crust/70",
};

export default function VendorOrders({ user }) {
    const [orders, setOrders] = useState([]);
    const [tab, setTab] = useState("pending");
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [busyId, setBusyId] = useState(null);
    const [confirm, setConfirm] = useState(null); // { id, status }

    useEffect(() => {
        const controller = new AbortController();

        getVendorOrders(user.id, { signal: controller.signal })
            .then(setOrders)
            .catch((err) => {
                if (err.name !== "AbortError") setError("Couldn't load your orders.");
            })
            .finally(() => {
                if (!controller.signal.aborted) setLoading(false);
            });

        return () => controller.abort();
    }, [user.id]);

    const countFor = (t) => (t === "all" ? orders.length : orders.filter((o) => o.status === t).length);
    const visible = tab === "all" ? orders : orders.filter((o) => o.status === tab);

    const review = async (order, status) => {
        setBusyId(order._id);
        try {
            await setOrderStatus(order._id, user.id, status);
            setOrders((prev) => prev.map((o) => (o._id === order._id ? { ...o, status } : o)));
            toast.success(`Order ${status}`);
        } catch (err) {
            toast.error(err.message);
        } finally {
            setBusyId(null);
            setConfirm(null);
        }
    };

    if (loading) {
        return (
            <div className="mt-6 space-y-3">
                {Array.from({ length: 3 }).map((_, i) => (
                    <div key={i} className="h-40 animate-pulse rounded-2xl bg-crust/10" />
                ))}
            </div>
        );
    }

    if (error) {
        return <p className="mt-6 rounded-2xl border border-crust/10 bg-white p-8 text-center text-crust/70">{error}</p>;
    }

    return (
        <div className="mt-6">
            <div className="mb-6 flex flex-wrap gap-2">
                {TABS.map((t) => (
                    <button
                        key={t}
                        onClick={() => setTab(t)}
                        className={`rounded-full border px-4 py-1.5 text-sm font-semibold capitalize transition ${tab === t ? "border-crust bg-crust text-cream" : "border-crust/20 bg-white hover:border-tomato hover:text-tomato"
                            }`}
                    >
                        {t} ({countFor(t)})
                    </button>
                ))}
            </div>

            {visible.length === 0 ? (
                <p className="rounded-2xl border border-crust/10 bg-white p-8 text-center text-crust/70">
                    No {tab === "all" ? "" : tab} orders.
                </p>
            ) : (
                <ul className="space-y-3">
                    {visible.map((order) => {
                        const item = order.item;
                        const customer = order.customer;

                        return (
                            <li key={order._id} className="rounded-2xl border border-crust/10 bg-white p-4">
                                <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
                                    <div className="relative h-24 w-full shrink-0 overflow-hidden rounded-xl sm:w-32">
                                        <ItemImage src={item?.images?.[0]} alt={item?.itemName ?? "Item"} sizes="128px" />
                                    </div>

                                    <div className="min-w-0 flex-1">
                                        <div className="flex flex-wrap items-center gap-2">
                                            <h3 className="font-display text-lg font-extrabold">{item?.itemName ?? "Item no longer available"}</h3>
                                            <span className={`rounded-full px-2 py-0.5 text-xs font-bold capitalize ${badge[order.status]}`}>{order.status}</span>
                                        </div>
                                        {item?.price != null && <p className="text-sm text-crust/70">৳{item.price}</p>}
                                        <p className="text-sm text-crust/70">Delivery: {formatDeliveryDate(order.deliveryDate)}</p>
                                        <p className="text-xs text-crust/50">Requested {formatRequested(order.createdAt)}</p>
                                    </div>

                                    {order.status === "pending" && (
                                        <div className="flex flex-wrap gap-2 sm:flex-col">
                                            {confirm?.id === order._id ? (
                                                <>
                                                    <button
                                                        disabled={busyId === order._id}
                                                        onClick={() => review(order, confirm.status)}
                                                        className={`rounded-full px-5 py-2 text-sm font-semibold text-cream disabled:opacity-50 ${confirm.status === "accepted" ? "bg-basil" : "bg-tomato"
                                                            }`}
                                                    >
                                                        Yes, {confirm.status === "accepted" ? "accept" : "reject"}
                                                    </button>
                                                    <button onClick={() => setConfirm(null)} className="rounded-full border border-crust/20 px-5 py-2 text-sm font-semibold">
                                                        Back
                                                    </button>
                                                </>
                                            ) : (
                                                <>
                                                    <button
                                                        onClick={() => setConfirm({ id: order._id, status: "accepted" })}
                                                        className="rounded-full bg-basil px-5 py-2 text-sm font-semibold text-cream transition hover:opacity-90"
                                                    >
                                                        Accept
                                                    </button>
                                                    <button
                                                        onClick={() => setConfirm({ id: order._id, status: "rejected" })}
                                                        className="rounded-full border border-tomato px-5 py-2 text-sm font-semibold text-tomato transition hover:bg-tomato/10"
                                                    >
                                                        Reject
                                                    </button>
                                                </>
                                            )}
                                        </div>
                                    )}
                                </div>

                                <dl className="mt-4 grid gap-3 border-t border-crust/10 pt-4 text-sm sm:grid-cols-2">
                                    <div className="flex items-center gap-3">
                                        <div className="flex h-9 w-9 shrink-0 items-center justify-center overflow-hidden rounded-full bg-tomato text-sm font-bold text-cream">
                                            {customer?.image ? (
                                                <img src={customer.image} alt="" className="h-full w-full object-cover" />
                                            ) : (
                                                customer?.name?.[0]?.toUpperCase() ?? "?"
                                            )}
                                        </div>
                                        <div className="min-w-0">
                                            <dt className="text-xs font-semibold text-crust/60">Customer</dt>
                                            <dd className="truncate font-semibold">{customer?.name ?? "Unknown customer"}</dd>
                                            {customer?.email && <dd className="truncate text-xs text-crust/60">{customer.email}</dd>}
                                        </div>
                                    </div>
                                    <div>
                                        <dt className="text-xs font-semibold text-crust/60">Delivery address</dt>
                                        <dd>{order.deliveryAddress}</dd>
                                    </div>
                                    <div className="sm:col-span-2">
                                        <dt className="text-xs font-semibold text-crust/60">Customer message</dt>
                                        <dd>{order.message || "None"}</dd>
                                    </div>
                                </dl>
                            </li>
                        );
                    })}
                </ul>
            )}
        </div>
    );
}