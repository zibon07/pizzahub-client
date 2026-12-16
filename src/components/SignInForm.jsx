"use client";

import Link from "next/link";
import { useState } from "react";
import { toast } from "sonner";
import AuthShell from "./AuthShell";

const field = "w-full rounded-xl border border-crust/15 bg-cream px-4 py-3 text-sm outline-none focus:border-tomato";

export default function SignInForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    // TODO (auth step): call Better Auth here
    toast.info("Sign in will work after we connect auth");
  };

  return (
    <AuthShell title="Welcome back" subtitle="Sign in to order or manage your menu.">
      <form onSubmit={handleSubmit} className="space-y-4">
        <input className={field} type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} required />
        <input className={field} type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} required />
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