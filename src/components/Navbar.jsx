"use client";

import { authClient, useSession } from "@/lib/auth-client";
import { resetToken } from "@/lib/authed-api";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { toast } from "sonner";
import UserMenu from "./UserMenu";
import ThemeToggle from "./ThemeToggle";

const links = [
    { href: "/", label: "Home" },
    { href: "/menu", label: "Browse Menu" },
];

function Logo() {
    return (
        <svg viewBox="0 0 40 40" className="h-10 w-10 transition group-hover:rotate-12" aria-hidden="true">
            <path d="M5 10 Q20 1 35 10 L20 38 Z" fill="var(--color-cheese)" />
            <path d="M5 10 Q20 1 35 10" fill="none" stroke="#b86b25" strokeWidth="5" strokeLinecap="round" />
            <g fill="var(--color-tomato)">
                <circle cx="15" cy="15" r="3.5" />
                <circle cx="25" cy="17" r="3" />
                <circle cx="20" cy="27" r="3" />
            </g>
        </svg>
    );
}

export default function Navbar() {
    const pathname = usePathname();
    const router = useRouter();
    const { data: session, isPending } = useSession();
    const user = session?.user;
    const navLinks = user
        ? [...links, { href: `/dashboard/${user.role ?? "customer"}`, label: "Dashboard" }]
        : links;

    const isActive = (href) =>
        href === "/" ? pathname === "/" : pathname.startsWith(href);

    const handleLogout = async () => {
        await authClient.signOut();
        resetToken();
        toast.success("Logged out");
        router.push("/");
        router.refresh();
    };

    return (
        <header className="sticky top-0 z-50 border-b border-crust/10 bg-cream/90 shadow-sm backdrop-blur">
            <nav className="mx-auto grid max-w-6xl grid-cols-2 items-center gap-y-3 px-4 py-3 md:grid-cols-3">
                <Link href="/" className="group flex items-center gap-2 text-2xl font-extrabold text-crust">
                    <Logo />
                    <span>Pizza<span className="text-tomato">Hub</span></span>
                </Link>

                <div className="order-last col-span-2 flex justify-center gap-2 md:order-none md:col-span-1">
                    {navLinks.map(({ href, label }) => (
                        <Link
                            key={href}
                            href={href}
                            aria-current={isActive(href) ? "page" : undefined}
                            className={`rounded-full px-4 py-2 text-sm font-semibold transition ${isActive(href) ? "bg-tomato/10 text-tomato" : "hover:text-tomato"}`}
                        >
                            {label}
                        </Link>
                    ))}
                </div>

                <div className="flex items-center justify-end gap-2 text-sm font-semibold">
                    <ThemeToggle />
                    {isPending ? (
                        <div className="h-10 w-10 animate-pulse rounded-full bg-crust/10" />
                    ) : user ? (
                        <UserMenu user={user} onLogout={handleLogout} />
                    ) : (
                        <>
                            <Link href="/sign-in" className="px-3 py-2 hover:text-tomato">Sign In</Link>
                            <Link href="/sign-up" className="rounded-full bg-crust px-4 py-2 text-cream transition hover:bg-tomato">Sign Up</Link>
                        </>
                    )}
                </div>
            </nav>
        </header>
    );
}