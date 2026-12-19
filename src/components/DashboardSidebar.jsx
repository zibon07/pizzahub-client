"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const menus = {
    customer: [
        { href: "/dashboard/customer", label: "Overview" },
        { href: "/dashboard/customer/orders", label: "My Orders" },
    ],
    vendor: [
        { href: "/dashboard/vendor", label: "Overview" },
        { href: "/dashboard/vendor/my-items", label: "My Menu Items" },
        { href: "/dashboard/vendor/add-item", label: "Add Item" },
        { href: "/dashboard/vendor/orders", label: "Order Requests" },
        { href: "/dashboard/vendor/subscription", label: "Subscription" },
    ],
    admin: [
        { href: "/dashboard/admin", label: "Overview" },
        { href: "/dashboard/admin/users", label: "Manage Users" },
        { href: "/dashboard/admin/menu-items", label: "Manage Menu Items" },
        { href: "/dashboard/admin/transactions", label: "Transactions" },
    ],
};

export default function DashboardSidebar({ role }) {
    const pathname = usePathname();
    const links = [...(menus[role] ?? menus.customer), { href: "/dashboard/profile", label: "Profile Settings" }];
 
    return (
        <aside className="h-fit rounded-2xl border border-crust/10 bg-white p-3 md:sticky md:top-24">
            <p className="px-3 py-2 text-xs font-bold uppercase tracking-wider text-crust/50 capitalize">{role}</p>
            {links.map(({ href, label }) => (
                <Link
                    key={href}
                    href={href}
                    className={`block rounded-lg px-3 py-2 text-sm font-medium transition ${pathname === href ? "bg-tomato/10 text-tomato" : "hover:bg-tomato/5"
                        }`}
                >
                    {label}
                </Link>
            ))}
        </aside>
    );
}