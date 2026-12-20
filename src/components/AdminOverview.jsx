"use client";

import { BarChartCard, DonutChartCard, toChartData } from "./Charts";
import { OverviewError, OverviewSkeleton, StatCard } from "./OverviewParts";
import { useOverview } from "@/lib/useOverview";

export default function AdminOverview() {
    const { data, loading, error } = useOverview("/admin/overview");

    if (loading) return <OverviewSkeleton />;
    if (error) return <OverviewError message={error} />;

    return (
        <div className="mt-6 space-y-6">
            <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3">
                <StatCard label="Registered users" value={data.totalUsers} />
                <StatCard label="Vendors" value={data.vendors} tone="basil" />
                <StatCard label="Customers" value={data.customers} tone="cheese" />
                <StatCard label="Menu items" value={data.totalItems} />
                <StatCard label="Pending items" value={data.pendingItems} tone="cheese" hint={data.pendingItems > 0 ? "Needs review" : undefined} />
                <StatCard label="Transactions" value={data.totalTransactions} tone="tomato" />
            </div>

            <div className="grid gap-4 lg:grid-cols-3">
                <DonutChartCard title="Users by role" data={toChartData({ customer: data.customers, vendor: data.vendors, admin: data.admins })} />
                <BarChartCard title="Menu items by status" data={toChartData(data.items)} />
                <BarChartCard title="Orders by status" data={toChartData(data.orders)} />
            </div>
        </div>
    );
}