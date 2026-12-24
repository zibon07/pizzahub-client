"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { getSubscription } from "@/lib/authed-api";

export default function PaymentStatus() {
    const [state, setState] = useState("checking");

    useEffect(() => {
        let timer;
        let stopped = false;
        let tries = 0;

        const check = async () => {
            const data = await getSubscription().catch(() => null);
            if (stopped) return;
            if (data?.plan === "premium") return setState("done");
            if (++tries >= 10) return setState("slow");
            timer = setTimeout(check, 2000);
        };
        check();

        return () => {
            stopped = true;
            clearTimeout(timer);
        };
    }, []);

    const text = {
        checking: ["Confirming your payment...", "This takes a few seconds."],
        done: ["You're Premium now!", "Publish as many items as you like."],
        slow: ["Still waiting for confirmation", "Check your Subscription page again in a minute."],
    }[state];

    return (
        <section className="mx-auto max-w-xl px-4 py-24 text-center">
            <h1 className="font-display text-3xl font-extrabold">{text[0]}</h1>
            <p className="mt-3 text-crust/70">{text[1]}</p>
            <Link href="/dashboard/vendor/subscription" className="mt-6 inline-block rounded-full bg-tomato px-6 py-3 font-semibold text-cream">
                Go to Subscription
            </Link>
        </section>
    );
}