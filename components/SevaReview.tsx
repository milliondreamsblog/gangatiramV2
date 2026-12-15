"use client";

import { useState } from "react";

export type SevaRecord = {
  id: number;
  reference: string;
  name: string;
  whatsapp: string;
  amount: number;
  created_at: string;
  status: "pending" | "review" | "verified" | "fulfilled";
  utr: string | null;
};

export function SevaReview({ records, refresh }: { records: SevaRecord[]; refresh: () => Promise<void> }) {
  const [search, setSearch] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const confirmed = records.filter(r => r.status === "verified" || r.status === "fulfilled");
  const filtered = records.filter(row =>
    [row.reference, row.name, row.whatsapp, row.status, row.utr].join(" ").toLowerCase().includes(search.trim().toLowerCase())
  );

  async function update(id: number, status: SevaRecord["status"], utr?: string) {
    setBusy(true);
    setError("");
    try {
      const res = await fetch("/api/admin/gangasagar", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, status, utr }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) setError(data.error || "Refresh and try again.");
      else await refresh();
    } catch {
      setError("Couldn’t confirm this change. Refresh and check the current status.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <section>
      <h2 className="text-2xl font-medium">Gangasagar Mela 2027</h2>
      <p className="my-3">{records.length - confirmed.length} awaiting review · {confirmed.length} verified · ₹{confirmed.reduce((n, r) => n + r.amount, 0).toLocaleString("en-IN")} verified total</p>
      <p className="text-sm">Match the ₹101 credit to the bank statement before verifying. Mark fulfilled after both the diya and the meal have been offered.</p>
      <input aria-label="Search Gangasagar offerings" placeholder="Name, phone, reference, UTR or status" type="search" value={search}
        onChange={e => setSearch(e.target.value)} className="my-4 w-full max-w-md rounded-full border px-4 py-3 text-sm" />
      {error && <p className="sticky top-0 bg-red-50 p-3 text-red-800" role="alert">{error}</p>}
      {!filtered.length && <p>{records.length ? "No matches." : "No proofs submitted yet."}</p>}
      {filtered.map(row => (
        <article key={row.id} className="flex flex-wrap items-center justify-between gap-4 border-t py-5 text-sm">
          <div>
            <strong>{row.name} · ₹{row.amount}</strong>
            <p>{row.whatsapp} · {row.reference}</p>
            <p>{new Date(row.created_at).toLocaleString("en-IN")} · <span className="font-medium capitalize">{row.status}</span>{row.utr && " · UTR " + row.utr}</p>
          </div>
          <a className="underline" target="_blank" rel="noopener noreferrer" href={`/api/admin/screenshot?kind=gangasagar&id=${row.id}`}>View proof</a>
          <div className="flex flex-wrap items-center gap-3">
            {(row.status === "pending" || row.status === "review") &&
              <form className="flex flex-wrap gap-2" onSubmit={e => {
                e.preventDefault();
                void update(row.id, "verified", String(new FormData(e.currentTarget).get("utr")));
              }}>
                <input aria-label="Bank UPI reference" required name="utr" pattern="[0-9]{12}" inputMode="numeric"
                  maxLength={12} placeholder="12-digit UPI reference" className="rounded-lg border p-2" />
                <button disabled={busy} className="rounded-full bg-black px-4 py-2 text-white">Verify ₹{row.amount}</button>
              </form>}
            {row.status === "verified" && <button disabled={busy} onClick={() => update(row.id, "fulfilled")}
              className="rounded-full bg-black px-4 py-2 text-white">Mark fulfilled</button>}
            {(row.status === "verified" || row.status === "pending") &&
              <button disabled={busy} onClick={() => update(row.id, "review")} className="underline">Flag for review</button>}
          </div>
        </article>
      ))}
    </section>
  );
}
