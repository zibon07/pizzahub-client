"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";

export default function UserMenu({ user, onLogout }) {
    const [open, setOpen] = useState(false);
    const ref = useRef(null);
    const role = user.role ?? "customer";

    useEffect(() => {
        const close = (e) => {
            if (ref.current && !ref.current.contains(e.target)) setOpen(false);
        };
        document.addEventListener("mousedown", close);
        return () => document.removeEventListener("mousedown", close);
    }, []);

    return (
        <div className="relative" ref={ref}>
            <button
                onClick={() => setOpen(!open)}
                aria-label="Open user menu"
                className="flex h-10 w-10 items-center justify-center overflow-hidden rounded-full bg-tomato font-bold text-cream ring-2 ring-tomato/20 transition hover:ring-tomato/50"
            >
                {user.image ? (
                    <img src={user.image} alt={user.name} className="h-full w-full object-cover" />
                ) : (
                    user.name?.[0]?.toUpperCase()
                )}
            </button>

            {open && (
                <div className="absolute right-0 mt-3 w-56 rounded-2xl border border-crust/10 bg-white p-2 shadow-xl">
                    <div className="border-b border-crust/10 px-3 py-2">
                        <p className="truncate text-sm font-bold">{user.name}</p>
                        <p className="truncate text-xs text-crust/60">{user.email}</p>
                        <span className="mt-2 inline-block rounded-full bg-basil/10 px-2 py-0.5 text-xs font-bold capitalize text-basil">{role}</span>
                        {user.subscriptionPlan === "premium" && (
                            <span className="ml-2 mt-2 inline-block rounded-full bg-cheese px-2 py-0.5 text-xs font-bold text-crust">★ Premium</span>
                        )}
                    </div>
                    <Link onClick={() => setOpen(false)} href={`/dashboard/${role}`} className="mt-1 block rounded-lg px-3 py-2 text-sm font-medium hover:bg-tomato/10">Dashboard</Link>
                    <Link onClick={() => setOpen(false)} href="/dashboard/profile" className="block rounded-lg px-3 py-2 text-sm font-medium hover:bg-tomato/10">Profile Settings</Link>
                    <button onClick={onLogout} className="block w-full rounded-lg px-3 py-2 text-left text-sm font-medium text-tomato hover:bg-tomato/10">Logout</button>
                </div>
            )}
        </div>
    );
}