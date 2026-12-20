"use client";

import { useState } from "react";
import { toast } from "sonner";
import { CATEGORY_NAMES } from "@/lib/categories";
import { uploadImage } from "@/lib/imgbb";
import { API_URL } from "@/lib/api";

const field = "w-full rounded-xl border border-crust/15 bg-cream px-4 py-3 text-sm outline-none focus:border-tomato";
const label = "mb-1 block text-xs font-bold uppercase tracking-wider text-crust/60";
const MAX_IMAGES = 4;
const MAX_SIZE = 2 * 1024 * 1024;

const emptyForm = { itemName: "", category: CATEGORY_NAMES[0], price: "", location: "", description: "" };

export default function AddItemForm({ user }) {
    const [form, setForm] = useState(emptyForm);
    const [files, setFiles] = useState([]);
    const [previews, setPreviews] = useState([]);
    const [inputKey, setInputKey] = useState(0);
    const [saving, setSaving] = useState(false);

    const update = (key) => (e) => setForm({ ...form, [key]: e.target.value });

    const handleFiles = (e) => {
        const picked = Array.from(e.target.files);
        const room = MAX_IMAGES - files.length;
        const accepted = [];
        let skipped = 0;

        for (const file of picked) {
            const valid = file.type.startsWith("image/") && file.size <= MAX_SIZE;
            if (valid && accepted.length < room) accepted.push(file);
            else skipped++;
        }

        if (skipped) toast.error(`${skipped} file(s) skipped: images only, 2MB max, up to ${MAX_IMAGES} total`);

        setFiles([...files, ...accepted]);
        setPreviews([...previews, ...accepted.map((f) => URL.createObjectURL(f))]);
        setInputKey((k) => k + 1); // clears the input so the same file can be picked again
    };

    const removeImage = (index) => {
        URL.revokeObjectURL(previews[index]);
        setFiles(files.filter((_, i) => i !== index));
        setPreviews(previews.filter((_, i) => i !== index));
    };

    const resetForm = () => {
        previews.forEach((p) => URL.revokeObjectURL(p));
        setForm(emptyForm);
        setFiles([]);
        setPreviews([]);
        setInputKey((k) => k + 1);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        const price = Number(form.price);
        if (!form.itemName.trim() || !form.location.trim() || !form.description.trim()) {
            return toast.error("Please fill in every field");
        }
        if (!Number.isFinite(price) || price <= 0) return toast.error("Price must be a number above 0");
        if (files.length === 0) return toast.error("Add at least one image");

        setSaving(true);
        try {
            const images = await Promise.all(files.map(uploadImage));

            const res = await fetch(`${API_URL}/menu-items`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    ...form,
                    price,
                    images,
                    vendorId: user.id, // TODO: remove once the server reads this from a verified token
                    vendorName: user.name,
                }),
            });

            if (!res.ok) {
                const data = await res.json().catch(() => ({}));
                throw new Error(data.message || "Failed to add item");
            }

            toast.success("Item submitted for approval");
            resetForm();
        } catch (err) {
            toast.error(err.message || "Something went wrong");
        } finally {
            setSaving(false);
        }
    };

    return (
        <form onSubmit={handleSubmit} className="mt-6 max-w-2xl space-y-5 rounded-2xl border border-crust/10 bg-white p-6">
            <div>
                <label className={label}>Item name</label>
                <input className={field} value={form.itemName} onChange={update("itemName")} required />
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
                <div>
                    <label className={label}>Category</label>
                    <select className={field} value={form.category} onChange={update("category")}>
                        {CATEGORY_NAMES.map((c) => <option key={c}>{c}</option>)}
                    </select>
                </div>
                <div>
                    <label className={label}>Price (৳)</label>
                    <input className={field} type="number" min="1" value={form.price} onChange={update("price")} required />
                </div>
            </div>

            <div>
                <label className={label}>Location</label>
                <input className={field} value={form.location} onChange={update("location")} placeholder="e.g. Shaheb Bazar" required />
            </div>

            <div>
                <label className={label}>Description</label>
                <textarea className={field} rows={4} value={form.description} onChange={update("description")} required />
            </div>

            <div>
                <label className={label}>Images ({files.length}/{MAX_IMAGES})</label>
                <input
                    key={inputKey}
                    type="file"
                    accept="image/*"
                    multiple
                    onChange={handleFiles}
                    disabled={files.length >= MAX_IMAGES}
                    className="text-sm file:mr-3 file:rounded-full file:border-0 file:bg-tomato/10 file:px-4 file:py-2 file:font-semibold file:text-tomato"
                />
                <div className="mt-3 flex flex-wrap gap-3">
                    {previews.map((src, i) => (
                        <div key={src} className="relative h-20 w-24 overflow-hidden rounded-lg border border-crust/10">
                            <img src={src} alt="" className="h-full w-full object-cover" />
                            <button
                                type="button"
                                onClick={() => removeImage(i)}
                                aria-label="Remove image"
                                className="absolute right-1 top-1 flex h-5 w-5 items-center justify-center rounded-full bg-crust/80 text-xs text-cream"
                            >
                                ×
                            </button>
                        </div>
                    ))}
                </div>
            </div>

            <button
                disabled={saving}
                className="rounded-full bg-tomato px-8 py-3 font-semibold text-cream transition hover:bg-crust disabled:opacity-60"
            >
                {saving ? "Submitting..." : "Submit for approval"}
            </button>
        </form>
    );
}