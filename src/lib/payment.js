import { authFetch } from "@/lib/authed-api";

export const checkoutVerify = async (sessionId) => {
    const response = await authFetch("/payments/checkout-verify", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ sessionId }),
    });
    return response.json();
};