import Link from "next/link";
import { redirect } from "next/navigation";
import VerifyPayment from "@/components/VerifyPayment";
import { requireRole } from "@/lib/session";
import { stripe } from "@/lib/stripe";

export default async function SuccessPage({ searchParams }) {
    const userSession = await requireRole("vendor");
    const { session_id } = await searchParams;
    if (!session_id) redirect("/dashboard/vendor/subscription");

    const { status, customer_email, metadata, payment_status } = await stripe.checkout.sessions.retrieve(session_id);
    if (metadata?.userId !== userSession.user.id) redirect("/dashboard/vendor/subscription");

    return (
        <section className="mx-auto max-w-xl px-4 py-24 text-center">
            <h1 className="font-display text-3xl font-extrabold">Thank you!</h1>
            <p className="mt-3 text-crust/70">Receipt email: {customer_email}</p>
            <p className="text-crust/70">Checkout: {status}, payment: {payment_status}</p>
            <VerifyPayment sessionId={session_id} />
            <Link href="/dashboard/vendor/subscription" className="mt-6 inline-block rounded-full bg-tomato px-6 py-3 font-semibold text-cream">
                Go to Subscription
            </Link>
        </section>
    );
}