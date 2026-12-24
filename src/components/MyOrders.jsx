"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { cancelOrder, getCustomerOrders } from "@/lib/authed-api";
import { formatDeliveryDate, formatRequested } from "@/lib/format";
import ConfirmButton from "./ConfirmButton";
import ItemImage from "./ItemImage";
import OrderTimeline from "./OrderTimeline";

const badge = {
    pending: "bg-cheese/40 text-crust",
    accepted: "bg-basil/15 text-basil",
    rejected: "bg-tomato/15 text-tomato",
    cancelled: "bg-crust/10 text-crust/70",
};

export default function MyOrders() {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [busyId, setBusyId] = useState(null);
    const [openId, setOpenId] = useState(null);

    useEffect(() => {
        const controller = new AbortController();

        getCustomerOrders({ signal: controller.signal })
            .then(setOrders)
            .catch((err) => {
                if (err.name !== "AbortError") setError("Couldn't load your orders.");
            })
            .finally(() => {
                if (!controller.signal.aborted) setLoading(false);
            });

        return () => controller.abort();
    }, []);

    const cancel = async (order) => {
        setBusyId(order._id);
        try {
            await cancelOrder(order._id);
            setOrders((prev) =>
                prev.map((o) => (o._id === order._id ? { ...o, status: "cancelled", cancelledAt: new Date().toISOString() } : o))
            );
            toast.success("Order cancelled");
        } catch (err) {
            toast.error(err.message);
        } finally {
            setBusyId(null);
        }
    };

    if (loading) {
        return (
            <div className="mt-6 space-y-3">
                {Array.from({ length: 3 }).map((_, i) => (
                    <div key={i} className="h-32 animate-pulse rounded-2xl bg-crust/10" />
                ))}
            </div>
        );
    }

    if (error) {
        return <p className="mt-6 rounded-2xl border border-crust/10 bg-white p-8 text-center text-crust/70">{error}</p>;
    }

    if (orders.length === 0) {
        return (
            <div className="mt-6 rounded-2xl border border-crust/10 bg-white p-10 text-center">
                <p className="font-display text-xl font-bold text-crust">No orders yet</p>
                <Button asChild className="mt-4 rounded-full">
                    <Link href="/menu">Browse the menu</Link>
                </Button>
            </div>
        );
    }

    return (
        <ul className="mt-6 space-y-3">
            {orders.map((order) => {
                const item = order.item;
                const open = openId === order._id;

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
                                <p className="text-sm text-crust/70">{item?.vendorName ?? "Unknown restaurant"}</p>
                                <p className="text-sm text-crust/70">Delivery: {formatDeliveryDate(order.deliveryDate)}</p>
                                <p className="text-xs text-crust/50">Requested {formatRequested(order.createdAt)}</p>
                            </div>

                            <div className="flex flex-wrap gap-2 sm:flex-col">
                                <Button variant="outline" className="rounded-full" onClick={() => setOpenId(open ? null : order._id)}>
                                    {open ? "Hide details" : "View details"}
                                </Button>

                                {order.status === "pending" && (
                                    <ConfirmButton
                                        label="Cancel order"
                                        title="Cancel this order?"
                                        description="The restaurant will no longer prepare it."
                                        disabled={busyId === order._id}
                                        onConfirm={() => cancel(order)}
                                    />
                                )}
                            </div>
                        </div>

                        {open && (
                            <div className="mt-4 border-t border-crust/10 pt-4">
                                <dl className="grid gap-3 text-sm sm:grid-cols-2">
                                    <div>
                                        <dt className="font-semibold text-crust/60">Delivery address</dt>
                                        <dd>{order.deliveryAddress}</dd>
                                    </div>
                                    <div>
                                        <dt className="font-semibold text-crust/60">Your message</dt>
                                        <dd>{order.message || "None"}</dd>
                                    </div>
                                    {item?.price != null && (
                                        <div>
                                            <dt className="font-semibold text-crust/60">Item price</dt>
                                            <dd>৳{item.price}</dd>
                                        </div>
                                    )}
                                </dl>

                                <h4 className="mt-5 text-xs font-bold uppercase tracking-wider text-crust/60">Order progress</h4>
                                <OrderTimeline order={order} />
                            </div>
                        )}
                    </li>
                );
            })}
        </ul>
    );
}