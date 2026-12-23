"use client";

import { useEffect, useState } from "react";
import { toast } from "sonner";
import { getAdminUsers, setUserBlocked } from "@/lib/authed-api";
import { formatRequested } from "@/lib/format";

const ROLE_TABS = ["all", "customer", "vendor", "admin"];
const roleBadge = {
    customer: "bg-cheese/40 text-crust",
    vendor: "bg-basil/15 text-basil",
    admin: "bg-crust text-cream",
};

export default function AdminUsers() {
    const [search, setSearch] = useState("");
    const [role, setRole] = useState("all");
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [busyId, setBusyId] = useState(null);
    const [confirmId, setConfirmId] = useState(null);
    const [openId, setOpenId] = useState(null);

    // wait for typing to pause, then load the filtered list
    useEffect(() => {
        const controller = new AbortController();

        const timer = setTimeout(async () => {
            setLoading(true);
            setError("");
            try {
                const data = await getAdminUsers({ search, role: role === "all" ? "" : role }, { signal: controller.signal });
                setUsers(data);
            } catch (err) {
                if (err.name !== "AbortError") setError("Couldn't load users.");
            } finally {
                if (!controller.signal.aborted) setLoading(false);
            }
        }, 400);

        return () => {
            clearTimeout(timer);
            controller.abort();
        };
    }, [search, role]);

    const toggleBlock = async (user) => {
        const blocked = !user.isBlocked;
        setBusyId(user._id);
        try {
            await setUserBlocked(user._id, blocked);
            setUsers((prev) => prev.map((u) => (u._id === user._id ? { ...u, isBlocked: blocked } : u)));
            toast.success(blocked ? `${user.name} blocked` : `${user.name} unblocked`);
        } catch (err) {
            toast.error(err.message);
        } finally {
            setBusyId(null);
            setConfirmId(null);
        }
    };

    return (
        <div className="mt-6">
            <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center">
                <input
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Search by name or email"
                    className="w-full rounded-xl border border-crust/15 bg-white px-4 py-3 text-sm outline-none focus:border-tomato sm:max-w-sm"
                />
                <div className="flex flex-wrap gap-2">
                    {ROLE_TABS.map((t) => (
                        <button
                            key={t}
                            onClick={() => setRole(t)}
                            className={`rounded-full border px-4 py-1.5 text-sm font-semibold capitalize transition ${role === t ? "border-crust bg-crust text-cream" : "border-crust/20 bg-white hover:border-tomato hover:text-tomato"
                                }`}
                        >
                            {t}
                        </button>
                    ))}
                </div>
            </div>

            {loading ? (
                <div className="space-y-3">
                    {Array.from({ length: 4 }).map((_, i) => (
                        <div key={i} className="h-20 animate-pulse rounded-2xl bg-crust/10" />
                    ))}
                </div>
            ) : error ? (
                <p className="rounded-2xl border border-crust/10 bg-white p-8 text-center text-crust/70">{error}</p>
            ) : users.length === 0 ? (
                <p className="rounded-2xl border border-crust/10 bg-white p-8 text-center text-crust/70">No users match your search.</p>
            ) : (
                <>
                    <p className="mb-3 text-sm font-semibold text-crust/70">{users.length} users</p>
                    <ul className="space-y-3">
                        {users.map((user) => {
                            const userRole = user.role ?? "customer";
                            const open = openId === user._id;

                            return (
                                <li key={user._id} className="rounded-2xl border border-crust/10 bg-white p-4">
                                    <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                                        <div className="flex min-w-0 flex-1 items-center gap-3">
                                            <div className="flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-full bg-tomato font-bold text-cream">
                                                {user.image ? (
                                                    <img src={user.image} alt="" className="h-full w-full object-cover" />
                                                ) : (
                                                    user.name?.[0]?.toUpperCase()
                                                )}
                                            </div>
                                            <div className="min-w-0">
                                                <div className="flex flex-wrap items-center gap-2">
                                                    <p className="truncate font-bold">{user.name}</p>
                                                    <span className={`rounded-full px-2 py-0.5 text-xs font-bold capitalize ${roleBadge[userRole]}`}>{userRole}</span>
                                                    {user.isBlocked && <span className="rounded-full bg-tomato/15 px-2 py-0.5 text-xs font-bold text-tomato">Blocked</span>}
                                                </div>
                                                <p className="truncate text-sm text-crust/70">{user.email}</p>
                                            </div>
                                        </div>

                                        <div className="flex flex-wrap gap-2">
                                            <button
                                                onClick={() => setOpenId(open ? null : user._id)}
                                                className="rounded-full border border-crust/20 px-4 py-2 text-sm font-semibold transition hover:border-tomato hover:text-tomato"
                                            >
                                                {open ? "Hide" : "Details"}
                                            </button>

                                            {userRole !== "admin" &&
                                                (confirmId === user._id ? (
                                                    <>
                                                        <button
                                                            disabled={busyId === user._id}
                                                            onClick={() => toggleBlock(user)}
                                                            className="rounded-full bg-tomato px-4 py-2 text-sm font-semibold text-cream disabled:opacity-50"
                                                        >
                                                            Yes, {user.isBlocked ? "unblock" : "block"}
                                                        </button>
                                                        <button onClick={() => setConfirmId(null)} className="rounded-full border border-crust/20 px-4 py-2 text-sm font-semibold">
                                                            Back
                                                        </button>
                                                    </>
                                                ) : (
                                                    <button
                                                        onClick={() => setConfirmId(user._id)}
                                                        className={`rounded-full border px-4 py-2 text-sm font-semibold transition ${user.isBlocked ? "border-basil text-basil hover:bg-basil/10" : "border-tomato text-tomato hover:bg-tomato/10"
                                                            }`}
                                                    >
                                                        {user.isBlocked ? "Unblock" : "Block"}
                                                    </button>
                                                ))}
                                        </div>
                                    </div>

                                    {open && (
                                        <dl className="mt-4 grid gap-3 border-t border-crust/10 pt-4 text-sm sm:grid-cols-2">
                                            <div>
                                                <dt className="font-semibold text-crust/60">Email</dt>
                                                <dd className="break-all">{user.email}</dd>
                                            </div>
                                            <div>
                                                <dt className="font-semibold text-crust/60">Joined</dt>
                                                <dd>{user.createdAt ? formatRequested(user.createdAt) : "Unknown"}</dd>
                                            </div>
                                            <div>
                                                <dt className="font-semibold text-crust/60">Account status</dt>
                                                <dd>{user.isBlocked ? "Blocked" : "Active"}</dd>
                                            </div>
                                            <div>
                                                <dt className="font-semibold text-crust/60">User ID</dt>
                                                <dd className="break-all text-xs">{user._id}</dd>
                                            </div>
                                        </dl>
                                    )}
                                </li>
                            );
                        })}
                    </ul>
                </>
            )}
        </div>
    );
}