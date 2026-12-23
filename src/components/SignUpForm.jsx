"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { toast } from "sonner";
import AuthShell from "./AuthShell";
import PasswordInput from "./PasswordInput";
import { authClient } from "@/lib/auth-client";
import { resetToken } from "@/lib/authed-api";
import { uploadImage } from "@/lib/imgbb";

const field = "w-full rounded-xl border border-crust/15 bg-cream px-4 py-3 text-sm outline-none focus:border-tomato";
const roles = [
    { value: "customer", title: "Customer", text: "I want to order pizza" },
    { value: "vendor", title: "Vendor", text: "I own a restaurant" },
];

// returns an error message, or null when the password is valid
function validatePassword(password) {
    if (password.length < 6) return "Password must be at least 6 characters long";
    if (!/[A-Z]/.test(password)) return "Password must contain at least one uppercase letter";
    if (!/[a-z]/.test(password)) return "Password must contain at least one lowercase letter";
    return null;
}

export default function SignUpForm() {
    const router = useRouter();
    const [form, setForm] = useState({ name: "", email: "", password: "", role: "customer" });
    const [image, setImage] = useState(null);
    const [preview, setPreview] = useState(null);
    const [loading, setLoading] = useState(false);

    const update = (key) => (e) => setForm({ ...form, [key]: e.target.value });

    const handleImage = (e) => {
        const file = e.target.files[0];
        if (!file) return;
        if (!file.type.startsWith("image/")) return toast.error("Please choose an image file");
        if (file.size > 2 * 1024 * 1024) return toast.error("Image must be under 2MB");

        if (preview) URL.revokeObjectURL(preview);
        setImage(file);
        setPreview(URL.createObjectURL(file));
    };

    const removeImage = () => {
        URL.revokeObjectURL(preview);
        setImage(null);
        setPreview(null);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const passwordError = validatePassword(form.password);
        if (passwordError) return toast.error(passwordError);

        setLoading(true);
        try {
            const imageUrl = image ? await uploadImage(image) : undefined;

            const { error } = await authClient.signUp.email({
                name: form.name,
                email: form.email,
                password: form.password,
                image: imageUrl,
                role: form.role,
            });
            if (error) return toast.error(error.message);

            resetToken();
            toast.success("Account created!");
            router.push("/");
            router.refresh();
        } catch (err) {
            toast.error(err.message || "Something went wrong");
        } finally {
            setLoading(false);
        }
    };

    const handleGoogle = async () => {
        const { error } = await authClient.signIn.social({ provider: "google", callbackURL: "/" });
        if (error) toast.error(error.message || "Google sign up failed");
    };

    return (
        <AuthShell title="Join PizzaHub" subtitle="Create your account in a minute.">
            <form onSubmit={handleSubmit} className="space-y-4">
                <input className={field} placeholder="Full name" value={form.name} onChange={update("name")} required />
                <input className={field} type="email" placeholder="Email" value={form.email} onChange={update("email")} required />
                <PasswordInput value={form.password} onChange={update("password")} />

                <div>
                    <label className="mb-2 block text-xs font-semibold text-crust/60">Profile image (optional)</label>
                    <div className="flex items-center gap-4">
                        <div className="flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-full border-2 border-dashed border-crust/20 bg-cream">
                            {preview ? (
                                <img src={preview} alt="Profile preview" className="h-full w-full object-cover" />
                            ) : (
                                <span className="text-xs text-crust/40">None</span>
                            )}
                        </div>
                        <div className="flex flex-col gap-1">
                            <input
                                key={preview ?? "empty"}
                                type="file"
                                accept="image/*"
                                onChange={handleImage}
                                className="text-sm file:mr-3 file:rounded-full file:border-0 file:bg-tomato/10 file:px-4 file:py-2 file:font-semibold file:text-tomato"
                            />
                            {preview && (
                                <button type="button" onClick={removeImage} className="self-start text-xs font-semibold text-tomato hover:underline">
                                    Remove
                                </button>
                            )}
                        </div>
                    </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                    {roles.map((r) => (
                        <button
                            type="button"
                            key={r.value}
                            onClick={() => setForm({ ...form, role: r.value })}
                            className={`rounded-xl border-2 p-3 text-left transition ${form.role === r.value ? "border-tomato bg-tomato/5" : "border-crust/10"}`}
                        >
                            <p className="font-bold">{r.title}</p>
                            <p className="text-xs text-crust/70">{r.text}</p>
                        </button>
                    ))}
                </div>

                <button
                    disabled={loading}
                    className="w-full rounded-full bg-tomato py-3 font-semibold text-cream transition hover:bg-crust disabled:opacity-60"
                >
                    {loading ? "Creating..." : "Create Account"}
                </button>
            </form>

            <button type="button" onClick={handleGoogle} className="mt-4 w-full rounded-full border border-crust/20 py-3 text-sm font-semibold transition hover:border-tomato">
                Sign up with Google
            </button>
            <p className="mt-6 text-center text-sm">
                Already have an account? <Link href="/sign-in" className="font-semibold text-tomato">Sign in</Link>
            </p>
        </AuthShell>
    );
}