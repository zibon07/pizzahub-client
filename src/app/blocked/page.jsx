import { redirect } from "next/navigation";
import BlockedActions from "@/components/BlockedActions";
import { getSession } from "@/lib/session";

export default async function BlockedPage() {
    const session = await getSession();

    if (!session) redirect("/sign-in");
    if (!session.user.isBlocked) redirect("/dashboard");

    return (
        <main className="flex min-h-screen flex-col items-center justify-center bg-cream px-4 text-center">
            <h1 className="font-display text-3xl font-extrabold text-crust">Your account has been blocked</h1>
            <p className="mt-3 max-w-md text-crust/70">
                You can&apos;t use protected features right now. If you think this is a mistake, please contact support.
            </p>
            <BlockedActions />
        </main>
    );
}