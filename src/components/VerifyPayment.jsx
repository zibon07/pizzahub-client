"use client";

import { useEffect, useState } from "react";
import { checkoutVerify } from "@/lib/payment";

export default function VerifyPayment({ sessionId }) {
    const [message, setMessage] = useState("Verifying your payment...");

    useEffect(() => {
        checkoutVerify(sessionId)
            .then((r) => setMessage(r.success ? "You're Premium now!" : r.message))
            .catch(() => setMessage("Couldn't verify. Reload to try again."));
    }, [sessionId]);

    return <p className="mt-4 font-semibold text-basil">{message}</p>;
}