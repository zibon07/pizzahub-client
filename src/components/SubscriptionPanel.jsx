"use client";

import { useEffect, useState } from "react";
import { toast } from "sonner";
import { cancelSubscription, getSubscription, startCheckout } from "@/lib/authed-api";
import { formatRequested } from "@/lib/format";

const plans = [
    { id: "free", name: "Free", features: ["Up to 3 active items", "Vendor dashboard", "Order management"] },
    { id: "premium", name: "Premium", features: ["Unlimited active items", "Premium badge", "Featured on the home page", "Everything in Free"] },
];

export default function SubscriptionPanel() {
    const [data, setData] = useState(null);
    const [error, setError] = useState("");
    const [busy, setBusy] = useState(false);
    const [confirming, setConfirming] = useState(false);

    useEffect(() => {
        getSubscription().then(setData).catch((err) => setError(err.message));
    }, []);

   

    const cancel = async () => {
        setBusy(true);
        try {
            const { message } = await cancelSubscription();
            setData({ ...data, cancelAtPeriodEnd: true });
            toast.success(message);
        } catch (err) {
            toast.error(err.message);
        } finally {
            setBusy(false);
            setConfirming(false);
        }
    };

    if (error) return <p className="mt-6 rounded-2xl bg-tomato/10 p-6 text-tomato">{error}</p>;
    if (!data) return <div className="mt-6 h-64 animate-pulse rounded-2xl bg-crust/10" />;

    const premium = data.plan === "premium";

    return (
        <div className="mt-6 space-y-4">
            <p className="text-sm font-semibold text-crust/70">
                {premium
                    ? `Premium ${data.cancelAtPeriodEnd ? "ends" : "renews"} on ${formatRequested(data.expiresAt)}`
                    : `You're using ${data.used} of ${data.limit} free item slots`}
            </p>

            <div className="grid gap-4 md:grid-cols-2">
                {plans.map((p) => (
                    <section key={p.id} className={`flex flex-col rounded-2xl border-2 bg-white p-6 ${data.plan === p.id ? "border-tomato" : "border-crust/10"}`}>
                        <div className="flex items-center justify-between">
                            <h2 className="font-display text-2xl font-extrabold">{p.name}</h2>
                            {data.plan === p.id && <span className="rounded-full bg-tomato/10 px-3 py-1 text-xs font-bold text-tomato">Current plan</span>}
                        </div>
                        <ul className="mt-4 flex-1 space-y-2 text-sm">
                            {p.features.map((f) => <li key={f}>✓ {f}</li>)}
                        </ul>

                        {p.id === "premium" && !premium && (
                            <form action="/api/checkout_sessions" method="POST" className="mt-6">
                                <button className="w-full rounded-full bg-tomato py-3 font-semibold text-cream transition hover:bg-crust">
                                    Upgrade to Premium
                                </button>
                            </form>
                        )}
                        {p.id === "premium" && premium && !data.cancelAtPeriodEnd && (
                            <button
                                disabled={busy}
                                onClick={confirming ? cancel : () => setConfirming(true)}
                                className="mt-6 rounded-full border border-tomato py-3 font-semibold text-tomato transition hover:bg-tomato/10 disabled:opacity-60"
                            >
                                {confirming ? "Click again to confirm" : "Cancel subscription"}
                            </button>
                        )}
                    </section>
                ))}
            </div>
        </div>
    );
}