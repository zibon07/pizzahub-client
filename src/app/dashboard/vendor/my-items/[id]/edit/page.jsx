"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import ItemForm from "@/components/ItemForm";
import PageTitle from "@/components/PageTitle";
import { getVendorItem } from "@/lib/authed-api";

export default function EditItemPage() {
    const { id } = useParams();
    const [item, setItem] = useState(null);
    const [state, setState] = useState("loading"); // loading | ready | missing

    useEffect(() => {
        let cancelled = false;

        getVendorItem(id)
            .then((data) => {
                if (cancelled) return;
                setItem(data);
                setState("ready");
            })
            .catch(() => !cancelled && setState("missing"));

        return () => {
            cancelled = true;
        };
    }, [id]);

    return (
        <>
            <PageTitle>Edit Menu Item</PageTitle>

            {state === "loading" && <div className="mt-6 h-96 max-w-2xl animate-pulse rounded-2xl bg-crust/10" />}
            {state === "ready" && <ItemForm item={item} />}
            {state === "missing" && (
                <div className="mt-6 max-w-2xl rounded-2xl border border-crust/10 bg-white p-8 text-center">
                    <p className="font-display text-xl font-bold text-crust">This item doesn&apos;t exist, or it isn&apos;t yours</p>
                    <Link href="/dashboard/vendor/my-items" className="mt-4 inline-block rounded-full bg-tomato px-6 py-2 text-sm font-semibold text-cream">
                        Back to my items
                    </Link>
                </div>
            )}
        </>
    );
}