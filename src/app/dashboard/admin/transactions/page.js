"use client";

import { useEffect, useState } from "react";
import PageTitle from "@/components/PageTitle";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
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
        <p className="mt-6 text-tomato">{error}</p>
      ) : !rows ? (
        <div className="mt-6 h-48 animate-pulse rounded-2xl bg-crust/10" />
      ) : rows.length === 0 ? (
        <p className="mt-6 text-crust/70">No transactions yet.</p>
      ) : (
        <div className="mt-6 rounded-2xl border border-crust/10 bg-white p-2">
          <Table>
            <TableHeader>
              <TableRow>
                {["Vendor", "Plan", "Amount", "Status", "Date"].map((h) => <TableHead key={h}>{h}</TableHead>)}
              </TableRow>
            </TableHeader>
            <TableBody>
              {rows.map((t) => (
                <TableRow key={t._id}>
                  <TableCell>
                    <p className="font-semibold">{t.vendor?.name ?? "Unknown"}</p>
                    <p className="text-xs text-crust/60">{t.vendor?.email}</p>
                  </TableCell>
                  <TableCell className="capitalize">{t.plan}</TableCell>
                  <TableCell>{t.amount} {t.currency?.toUpperCase()}</TableCell>
                  <TableCell className={`font-bold capitalize ${t.status === "paid" ? "text-basil" : "text-tomato"}`}>{t.status}</TableCell>
                  <TableCell>{formatRequested(t.createdAt)}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      )}
    </>
  );
}