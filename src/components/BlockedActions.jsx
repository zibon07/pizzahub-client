"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { toast } from "sonner";
import { authClient } from "@/lib/auth-client";
import { resetToken } from "@/lib/authed-api";

export default function BlockedActions() {
    const router = useRouter();
    const [loading, setLoading] = useState(false);

    const handleLogout = async () => {
        setLoading(true);
        try {
            const { error } = await authClient.signOut();
            if (error) return toast.error(error.message || "Couldn't log out");
            resetToken();
            router.push("/");
            router.refresh();
        } catch {
            toast.error("Couldn't log out");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="mt-6 flex flex-wrap justify-center gap-3">
            <button
                onClick={handleLogout}
                disabled={loading}
                className="rounded-full bg-tomato px-6 py-3 font-semibold text-cream transition hover:bg-crust disabled:opacity-60"
            >
                {loading ? "Logging out..." : "Log out"}
            </button>
            <Link href="/" className="rounded-full border border-crust/20 px-6 py-3 font-semibold transition hover:border-tomato hover:text-tomato">
                Back to Home
            </Link>
        </div>
    );
}