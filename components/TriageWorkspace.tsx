"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import type { TriageResult } from "@/lib/triage";
export function TriageWorkspace() {
  const r = useRouter(); const [busy, setBusy] = useState(false); const [err, setErr] = useState(""); const [res, setRes] = useState<TriageResult | null>(null);
  async function go(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault(); setBusy(true); setErr(""); setRes(null);
    const fd = Object.fromEntries(new FormData(e.currentTarget));
    const x = await fetch("/api/triage", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(fd) });
    const j = await x.json().catch(() => ({})); setBusy(false);
    if (!x.ok) return setErr(j.error || "Triage failed."); setRes(j.result); r.refresh();
  }
  return (<div className="grid gap-6 lg:grid-cols-2">
    <form onSubmit={go} className="card space-y-4"><div><label className="label" htmlFor="ce">Customer email (optional)</label><input id="ce" name="customer_email" type="email" className="field" /></div>
      <div><label className="label" htmlFor="s">Subject</label><input id="s" name="subject" required minLength={2} className="field" /></div>
      <div><label className="label" htmlFor="b">Message</label><textarea id="b" name="body" required minLength={5} rows={8} className="field" /></div>
      {err && <p role="alert" className="rounded-xl bg-red-50 px-4 py-3 text-red-700">{err}</p>}
      <button disabled={busy} className="btn-dark w-full disabled:opacity-60">{busy ? "Triaging…" : "Triage ticket (1 credit)"}</button></form>
    <div className="card">{!res ? <p className="text-ink/60">Results appear here and the ticket is saved to your Tickets list.</p> : (<div className="space-y-3">
      <div className="flex flex-wrap gap-2 text-[13px]"><span className="rounded-full bg-ink px-3 py-1 text-white">{res.category}</span><span className="rounded-full bg-lime px-3 py-1 font-semibold">{res.priority}</span><span className="rounded-full bg-mint2 px-3 py-1">{res.sentiment}</span><span className="rounded-full bg-mint2 px-3 py-1">{Math.round(res.confidence * 100)}% · {res.engine}</span></div>
      <p><b>Routed to:</b> {res.team}</p><p><b>Summary:</b> {res.summary}</p><p><b>Tags:</b> {res.tags.join(", ") || "—"}</p>
      <div className="rounded-xl bg-mint2 p-4"><p className="mb-1 text-[12px] font-bold uppercase tracking-wider text-teal">Suggested reply</p>{res.suggested_reply}</div></div>)}</div></div>);
}
