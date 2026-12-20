"use client";

import { useState } from "react";
import { toast } from "sonner";
import { createOrder } from "@/lib/api";

const field = "w-full rounded-xl border border-crust/15 bg-cream px-4 py-3 text-sm outline-none focus:border-tomato";
const label = "mb-1 block text-xs font-bold uppercase tracking-wider text-crust/60";
const emptyForm = { deliveryDate: "", deliveryAddress: "", message: "" };

export default function OrderPanel({ itemId, customerId }) {
    const [open, setOpen] = useState(false);
    const [form, setForm] = useState(emptyForm);
    const [saving, setSaving] = useState(false);

    const update = (key) => (e) => setForm({ ...form, [key]: e.target.value });

    const handleSubmit = async (e) => {
        e.preventDefault();

        const today = new Date().toLocaleDateString("en-CA"); // YYYY-MM-DD in the visitor's timezone
        if (form.deliveryDate < today) return toast.error("Choose today or a later date");
        if (form.deliveryAddress.trim().length < 5) return toast.error("Please enter a full delivery address");

        setSaving(true);
        try {
            await createOrder({ itemId, customerId, ...form });
            toast.success("Order placed! The restaurant will review it.");
            setForm(emptyForm);
            setOpen(false);
        } catch (err) {
            toast.error(err.message || "Something went wrong");
        } finally {
            setSaving(false);
        }
    };

    if (!open) {
        return (
            <button
                onClick={() => setOpen(true)}
                className="mt-8 w-full rounded-full bg-tomato py-3 font-semibold text-cream shadow-lg transition hover:bg-crust"
            >
                Order Now
            </button>
        );
    }

    return (
        <form onSubmit={handleSubmit} className="mt-8 space-y-4 rounded-2xl border border-crust/10 bg-white p-5">
            <h2 className="font-display text-xl font-extrabold">Place your order</h2>

            <div>
                <label className={label}>Delivery date</label>
                <input
                    className={field}
                    type="date"
                    min={new Date().toLocaleDateString("en-CA")}
                    value={form.deliveryDate}
                    onChange={update("deliveryDate")}
                    required
                />
            </div>

            <div>
                <label className={label}>Delivery address</label>
                <textarea className={field} rows={3} maxLength={300} value={form.deliveryAddress} onChange={update("deliveryAddress")} placeholder="House, road, area, city" required />
            </div>

            <div>
                <label className={label}>Message (optional)</label>
                <textarea className={field} rows={2} maxLength={500} value={form.message} onChange={update("message")} placeholder="Any special instructions?" />
            </div>

            <div className="flex gap-3">
                <button disabled={saving} className="flex-1 rounded-full bg-tomato py-3 font-semibold text-cream transition hover:bg-crust disabled:opacity-60">
                    {saving ? "Placing order..." : "Confirm order"}
                </button>
                <button type="button" onClick={() => setOpen(false)} className="rounded-full border border-crust/20 px-6 py-3 font-semibold transition hover:border-tomato hover:text-tomato">
                    Cancel
                </button>
            </div>
        </form>
    );
}