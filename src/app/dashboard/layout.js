import dns from 'node:dns';
dns.setServers(['8.8.8.8', '8.8.4.4']);
import { redirect } from "next/navigation";
import Navbar from "@/components/Navbar";
import DashboardSidebar from "@/components/DashboardSidebar";
import { getSession } from "@/lib/session";

export default async function DashboardLayout({ children }) {
    const session = await getSession();
    if (!session) redirect("/sign-in");
    if (session.user.isBlocked) redirect("/blocked");

    return (
        <>
            <Navbar />
            <div className="mx-auto grid min-h-[70vh] max-w-6xl gap-8 px-4 py-8 md:grid-cols-[220px_1fr]">
                <DashboardSidebar role={session.user.role ?? "customer"} />
                <main>{children}</main>
            </div>
        </>
    );
}