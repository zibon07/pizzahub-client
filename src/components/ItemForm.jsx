"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { toast } from "sonner";
import { CATEGORY_NAMES } from "@/lib/categories";
import { createItem, updateItem } from "@/lib/api";
import { uploadImage } from "@/lib/imgbb";

const field = "w-full rounded-xl border border-crust/15 bg-cream px-4 py-3 text-sm outline-none focus:border-tomato";
const label = "mb-1 block text-xs font-bold uppercase tracking-wider text-crust/60";
const MAX_IMAGES = 4;
const MAX_SIZE = 2 * 1024 * 1024;

const emptyForm = { itemName: "", category: CATEGORY_NAMES[0], price: "", location: "", description: "" };

export default function ItemForm({ user, item }) {
    const router = useRouter();
    const editing = Boolean(item);

    const [form, setForm] = useState(
        editing
            ? {
                itemName: item.itemName,
                category: item.category,
                price: String(item.price),
                location: item.location,
                description: item.description,
            }
            : emptyForm
    );
    const [existing, setExisting] = useState(item?.images ?? []); // image URLs already saved
    const [files, setFiles] = useState([]);                       // new files to upload
    const [previews, setPreviews] = useState([]);
    const [inputKey, setInputKey] = useState(0);
    const [saving, setSaving] = useState(false);

    const total = existing.length + files.length;
    const update = (key) => (e) => setForm({ ...form, [key]: e.target.value });

    const handleFiles = (e) => {
        const picked = Array.from(e.target.files);
        const room = MAX_IMAGES - total;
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
        setInputKey((k) => k + 1);
    };

    const removeExisting = (index) => setExisting(existing.filter((_, i) => i !== index));

    const removeNew = (index) => {
        URL.revokeObjectURL(previews[index]);
        setFiles(files.filter((_, i) => i !== index));
        setPreviews(previews.filter((_, i) => i !== index));
    };

    const resetForm = () => {
        previews.forEach((p) => URL.revokeObjectURL(p));
        setForm(emptyForm);
        setExisting([]);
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
        if (total === 0) return toast.error("Add at least one image");

        setSaving(true);
        try {
            const uploaded = await Promise.all(files.map(uploadImage));
            const images = [...existing, ...uploaded];
            const payload = { ...form, price, images, vendorId: user.id }; // TODO: remove vendorId once the server reads it from a verified token

            if (editing) {
                await updateItem(item._id, payload);
                toast.success("Saved. The item is back in review.");
                router.push("/dashboard/vendor/my-items");
            } else {
                await createItem({ ...payload, vendorName: user.name });
                toast.success("Item submitted for approval");
                resetForm();
            }
        } catch (err) {
            toast.error(err.message || "Something went wrong");
        } finally {
            setSaving(false);
        }
    };

    return (
        <form onSubmit={handleSubmit} className="mt-6 max-w-2xl space-y-5 rounded-2xl border border-crust/10 bg-white p-6">
            {editing && (
                <p className="rounded-xl bg-cheese/30 p-3 text-sm text-crust">
                    Saving your changes sends this item back to the admin for review, and it will be hidden from the menu until it&apos;s approved again.
                </p>
            )}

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
                <label className={label}>Images ({total}/{MAX_IMAGES})</label>
                <input
                    key={inputKey}
                    type="file"
                    accept="image/*"
                    multiple
                    onChange={handleFiles}
                    disabled={total >= MAX_IMAGES}
                    className="text-sm file:mr-3 file:rounded-full file:border-0 file:bg-tomato/10 file:px-4 file:py-2 file:font-semibold file:text-tomato"
                />
                <div className="mt-3 flex flex-wrap gap-3">
                    {existing.map((src, i) => (
                        <div key={`${src}-${i}`} className="relative h-20 w-24 overflow-hidden rounded-lg border border-crust/10">
                            <img src={src} alt="" className="h-full w-full object-cover" />
                            <button type="button" onClick={() => removeExisting(i)} aria-label="Remove image" className="absolute right-1 top-1 flex h-5 w-5 items-center justify-center rounded-full bg-crust/80 text-xs text-cream">×</button>
                        </div>
                    ))}
                    {previews.map((src, i) => (
                        <div key={src} className="relative h-20 w-24 overflow-hidden rounded-lg border-2 border-dashed border-tomato/40">
                            <img src={src} alt="" className="h-full w-full object-cover" />
                            <button type="button" onClick={() => removeNew(i)} aria-label="Remove image" className="absolute right-1 top-1 flex h-5 w-5 items-center justify-center rounded-full bg-crust/80 text-xs text-cream">×</button>
                        </div>
                    ))}
                </div>
                {files.length > 0 && <p className="mt-2 text-xs text-crust/60">Dashed images are new and upload when you save.</p>}
            </div>

            <div className="flex flex-wrap gap-3">
                <button
                    disabled={saving}
                    className="rounded-full bg-tomato px-8 py-3 font-semibold text-cream transition hover:bg-crust disabled:opacity-60"
                >
                    {saving ? "Saving..." : editing ? "Save and resubmit" : "Submit for approval"}
                </button>
                {editing && (
                    <button
                        type="button"
                        onClick={() => router.push("/dashboard/vendor/my-items")}
                        className="rounded-full border border-crust/20 px-8 py-3 font-semibold transition hover:border-tomato hover:text-tomato"
                    >
                        Cancel
                    </button>
                )}
            </div>
        </form>
    );
}