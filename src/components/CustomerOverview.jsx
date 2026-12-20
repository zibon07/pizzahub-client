"use client";

import Link from "next/link";
import { DonutChartCard, toChartData } from "./Charts";
import { OverviewError, OverviewSkeleton, StatCard } from "./OverviewParts";
import { useOverview } from "@/lib/useOverview";

export default function CustomerOverview({ user }) {
    const { data, loading, error } = useOverview("/customer/overview", { customerId: user.id });

    if (loading) return <OverviewSkeleton />;
    if (error) return <OverviewError message={error} />;

    return (
        <div className="mt-6 space-y-6">
            <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
                <StatCard label="Total orders" value={data.total} />
                <StatCard label="Pending" value={data.orders.pending} tone="cheese" />
                <StatCard label="Accepted" value={data.orders.accepted} tone="basil" />
                <StatCard label="Rejected" value={data.orders.rejected} tone="tomato" />
            </div>

            <div className="grid gap-4 lg:grid-cols-2">
                <DonutChartCard title="Your orders by status" data={toChartData(data.orders)} />
                <section className="flex flex-col items-start justify-center rounded-2xl border border-crust/10 bg-cheese/20 p-6">
                    <h2 className="font-display text-xl font-extrabold">Hungry?</h2>
                    <p className="mt-1 text-sm text-crust/70">Browse local pizzerias and place your next order.</p>
                    <Link href="/menu" className="mt-4 rounded-full bg-tomato px-6 py-2 text-sm font-semibold text-cream transition hover:bg-crust">
                        Browse the menu
                    </Link>
                </section>
            </div>
        </div>
    );
}