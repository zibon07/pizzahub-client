"use client";

import { useEffect, useState } from "react";
import PageTitle from "@/components/PageTitle";
import { getTransactions } from "@/lib/authed-api";
import { formatRequested } from "@/lib/format";

export default function TransactionsPage() {
  const [rows, setRows] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    getTransactions().then(setRows).catch((err) => setError(err.message));
  }, []);

  return (
    <>
      <PageTitle>Transactions</PageTitle>
      {error ? (
        <p className="mt-6 rounded-2xl bg-tomato/10 p-6 text-tomato">{error}</p>
      ) : !rows ? (
        <div className="mt-6 h-48 animate-pulse rounded-2xl bg-crust/10" />
      ) : rows.length === 0 ? (
        <p className="mt-6 rounded-2xl border border-crust/10 bg-white p-8 text-center text-crust/70">No transactions yet.</p>
      ) : (
        <div className="mt-6 overflow-x-auto rounded-2xl border border-crust/10 bg-white">
          <table className="w-full min-w-[560px] text-left text-sm">
            <thead className="text-xs uppercase text-crust/60">
              <tr>{["Vendor", "Plan", "Amount", "Status", "Date"].map((h) => <th key={h} className="p-4">{h}</th>)}</tr>
            </thead>
            <tbody>
              {rows.map((t) => (
                <tr key={t._id} className="border-t border-crust/10">
                  <td className="p-4">
                    <p className="font-semibold">{t.vendor?.name ?? "Unknown"}</p>
                    <p className="text-xs text-crust/60">{t.vendor?.email}</p>
                  </td>
                  <td className="p-4 capitalize">{t.plan}</td>
                  <td className="p-4">{t.amount} {t.currency.toUpperCase()}</td>
                  <td className={`p-4 font-bold capitalize ${t.status === "paid" ? "text-basil" : "text-tomato"}`}>{t.status}</td>
                  <td className="p-4">{formatRequested(t.createdAt)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </>
  );
}