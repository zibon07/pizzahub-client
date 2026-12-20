"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import ItemForm from "@/components/ItemForm";
import PageTitle from "@/components/PageTitle";
import { authClient } from "@/lib/auth-client";
import { getVendorItem } from "@/lib/api";

export default function EditItemPage() {
    const { id } = useParams();
    const { data: session } = authClient.useSession();
    const userId = session?.user?.id;

    const [item, setItem] = useState(null);
    const [state, setState] = useState("loading"); // loading | ready | missing | error

    useEffect(() => {
        if (!userId) return;

        let cancelled = false;
        getVendorItem(id, userId)
            .then((data) => {
                if (cancelled) return;
                if (!data) return setState("missing");
                setItem(data);
                setState("ready");
            })
            .catch(() => !cancelled && setState("error"));

        return () => {
            cancelled = true;
        };
    }, [id, userId]);

    return (
        <>
            <PageTitle>Edit Menu Item</PageTitle>

            {state === "loading" && <div className="mt-6 h-96 max-w-2xl animate-pulse rounded-2xl bg-crust/10" />}

            {state === "ready" && <ItemForm user={session.user} item={item} />}

            {(state === "missing" || state === "error") && (
                <div className="mt-6 max-w-2xl rounded-2xl border border-crust/10 bg-white p-8 text-center">
                    <p className="font-display text-xl font-bold text-crust">
                        {state === "missing" ? "This item doesn't exist, or it isn't yours" : "Couldn't load the item"}
                    </p>
                    <Link href="/dashboard/vendor/my-items" className="mt-4 inline-block rounded-full bg-tomato px-6 py-2 text-sm font-semibold text-cream">
                        Back to my items
                    </Link>
                </div>
            )}
        </>
    );
}