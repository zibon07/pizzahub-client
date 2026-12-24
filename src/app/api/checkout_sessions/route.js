import { NextResponse } from "next/server";
import { stripe } from "@/lib/stripe";
import { getSession } from "@/lib/session";

export async function POST(request) {
    const origin = new URL(request.url).origin;
    const userSession = await getSession();
    const user = userSession?.user;

    if (!user) return NextResponse.redirect(`${origin}/sign-in`, 303);
    const premium = user.subscriptionPlan === "premium" && new Date(user.subscriptionExpiresAt) > new Date();
    if (user.role !== "vendor" || user.isBlocked || premium) {
        return NextResponse.redirect(`${origin}/dashboard`, 303);
    }

    const checkout = await stripe.checkout.sessions.create({
        mode: "subscription",
        line_items: [{ price: process.env.STRIPE_PRICE_ID, quantity: 1 }],
        customer_email: user.email,
        metadata: { userId: user.id },
        subscription_data: { metadata: { vendorId: user.id } },
        integration_identifier: "ph0011", // from the guide; remove it if Stripe says "unknown parameter"
        success_url: `${origin}/success?session_id={CHECKOUT_SESSION_ID}`,
        cancel_url: `${origin}/payment/cancel`,
    });

    return NextResponse.redirect(checkout.url, 303);
}