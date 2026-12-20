"use client";

import { BarChartCard, DonutChartCard, toChartData } from "./Charts";
import { OverviewError, OverviewSkeleton, StatCard } from "./OverviewParts";
import { useOverview } from "@/lib/useOverview";

export default function VendorOverview({ user }) {
    const { data, loading, error } = useOverview("/vendor/overview", { vendorId: user.id });

    if (loading) return <OverviewSkeleton />;
    if (error) return <OverviewError message={error} />;

    const premium = data.plan === "premium";

    return (
        <div className="mt-6 space-y-6">
            <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3">
                <StatCard label="Total menu items" value={data.totalItems} />
                <StatCard label="Active items" value={data.activeItems} tone="basil" hint={premium ? "Unlimited" : "Free plan: up to 3"} />
                <StatCard label="Pending orders" value={data.orders.pending} tone="cheese" hint={data.orders.pending > 0 ? "Needs a reply" : undefined} />
                <StatCard label="Accepted orders" value={data.orders.accepted} tone="basil" />
                <StatCard label="Subscription" value={premium ? "Premium" : "Free"} tone={premium ? "basil" : "crust"} />
            </div>

            <div className="grid gap-4 lg:grid-cols-2">
                <BarChartCard title="Orders by status" data={toChartData(data.orders)} />
                <DonutChartCard title="Menu items by status" data={toChartData(data.items)} />
            </div>
        </div>
    );
}