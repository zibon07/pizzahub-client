"use client";

import { useState } from "react";
import { toast } from "sonner";
import { authClient } from "@/lib/auth-client";
import { uploadImage } from "@/lib/imgbb";

const field = "w-full rounded-xl border border-crust/15 bg-cream px-4 py-3 text-sm outline-none focus:border-tomato";

export default function ProfileForm({ user }) {
    const [name, setName] = useState(user.name);
    const [file, setFile] = useState(null);
    const [preview, setPreview] = useState(null);
    const [saving, setSaving] = useState(false);

    const role = user.role ?? "customer";
    const shownImage = preview || user.image;

    const handleFile = (e) => {
        const picked = e.target.files[0];
        if (!picked) return;
        if (!picked.type.startsWith("image/")) return toast.error("Please choose an image file");
        if (picked.size > 2 * 1024 * 1024) return toast.error("Image must be under 2MB");

        if (preview) URL.revokeObjectURL(preview);
        setFile(picked);
        setPreview(URL.createObjectURL(picked));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!name.trim()) return toast.error("Name can't be empty");

        setSaving(true);
        try {
            const image = file ? await uploadImage(file) : user.image;
            const { error } = await authClient.updateUser({ name: name.trim(), image });
            if (error) return toast.error(error.message);

            toast.success("Profile updated");
            setFile(null);
            if (preview) URL.revokeObjectURL(preview);
            setPreview(null);
        } catch (err) {
            toast.error(err.message || "Something went wrong");
        } finally {
            setSaving(false);
        }
    };

    const unchanged = name.trim() === user.name && !file;

    return (
        <form onSubmit={handleSubmit} className="mt-6 max-w-xl space-y-6 rounded-2xl border border-crust/10 bg-white p-6">
            <div className="flex items-center gap-5">
                <div className="flex h-24 w-24 shrink-0 items-center justify-center overflow-hidden rounded-full bg-tomato text-3xl font-bold text-cream ring-4 ring-tomato/20">
                    {shownImage ? (
                        <img src={shownImage} alt={user.name} className="h-full w-full object-cover" />
                    ) : (
                        user.name?.[0]?.toUpperCase()
                    )}
                </div>
                <div>
                    <label className="cursor-pointer rounded-full bg-tomato/10 px-4 py-2 text-sm font-semibold text-tomato transition hover:bg-tomato/20">
                        Change photo
                        <input type="file" accept="image/*" onChange={handleFile} className="hidden" />
                    </label>
                    <p className="mt-2 text-xs text-crust/60">JPG or PNG, up to 2MB</p>
                </div>
            </div>

            <div>
                <label className="mb-1 block text-xs font-bold uppercase tracking-wider text-crust/60">Full name</label>
                <input className={field} value={name} onChange={(e) => setName(e.target.value)} required />
            </div>

            <div>
                <label className="mb-1 block text-xs font-bold uppercase tracking-wider text-crust/60">Email</label>
                <input className={`${field} cursor-not-allowed opacity-60`} value={user.email} disabled />
            </div>

            <div>
                <label className="mb-1 block text-xs font-bold uppercase tracking-wider text-crust/60">Role</label>
                <span className="inline-block rounded-full bg-basil/10 px-3 py-1 text-sm font-bold capitalize text-basil">{role}</span>
            </div>

            <button
                disabled={saving || unchanged}
                className="rounded-full bg-tomato px-8 py-3 font-semibold text-cream transition hover:bg-crust disabled:cursor-not-allowed disabled:opacity-50"
            >
                {saving ? "Saving..." : "Save changes"}
            </button>
        </form>
    );
}