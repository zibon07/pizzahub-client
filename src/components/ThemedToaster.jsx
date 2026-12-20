"use client";

import { Toaster } from "sonner";
import { useIsDark } from "@/lib/useIsDark";

export default function ThemedToaster() {
    const dark = useIsDark();
    return <Toaster richColors closeButton position="top-right" duration={2500} theme={dark ? "dark" : "light"} />;
}