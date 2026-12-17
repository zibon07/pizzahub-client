"use client";

import Link from "next/link";
import { useState } from "react";
import { toast } from "sonner";
import AuthShell from "./AuthShell";
import PasswordInput from "./PasswordInput";
import { useRouter } from "next/navigation";
import { authClient } from "@/lib/auth-client";

const field = "w-full rounded-xl border border-crust/15 bg-cream px-4 py-3 text-sm outline-none focus:border-tomato";

export default function SignInForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    const { error } = await authClient.signIn.email({ email, password });
    setLoading(false);

    if (error) return toast.error(error.message);
    toast.success("Welcome back!");
    router.push("/");
  };

  return (
    <AuthShell title="Welcome back" subtitle="Sign in to order or manage your menu.">
      <form onSubmit={handleSubmit} className="space-y-4">
        <input className={field} type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} required />
        <PasswordInput value={password} onChange={(e) => setPassword(e.target.value)} />
        <button className="w-full rounded-full bg-tomato py-3 font-semibold text-cream transition hover:bg-crust">Sign In</button>
      </form>
      <div className="my-5 text-center text-xs font-semibold uppercase tracking-wider text-crust/40">or</div>
      <button type="button" onClick={() => toast.info("Google login comes later")} className="w-full rounded-full border border-crust/20 py-3 text-sm font-semibold transition hover:border-tomato">
        Continue with Google
      </button>
      <p className="mt-6 text-center text-sm">
        New here? <Link href="/sign-up" className="font-semibold text-tomato">Create an account</Link>
      </p>
    </AuthShell>
  );
}