"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { plans } from "@/lib/content";
export function BillingClient({ current, preselect }: { current: string; preselect?: string }) {
  const r = useRouter(); const [plan, setPlan] = useState(preselect && plans.some((p) => p.id === preselect) ? preselect : "growth"); const [ref, setRef] = useState(""); const [msg, setMsg] = useState(""); const [err, setErr] = useState("");
  const sel = plans.find((p) => p.id === plan)!;
  async function claim(e: React.FormEvent) { e.preventDefault(); setErr(""); setMsg("");
    const x = await fetch("/api/billing/claim", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ plan, order_ref: ref }) }); const j = await x.json().catch(() => ({}));
    if (!x.ok) return setErr(j.error || "Could not submit."); setMsg("Submitted. Your plan activates once we verify the order in Selar."); setRef(""); r.refresh(); }
  return (<div className="space-y-6">
    <div className="grid gap-5 md:grid-cols-3">{plans.map((p) => <button key={p.id} onClick={() => setPlan(p.id)} className={`card text-left ${plan === p.id ? "ring-2 ring-leaf" : ""}`}><p className="font-head text-xl font-semibold">{p.name} {current === p.id && <span className="ml-1 rounded-full bg-lime px-2 py-0.5 text-[11px]">current</span>}</p><p className="mt-1 text-3xl font-semibold">{p.price}<span className="text-sm text-ink/60">{p.period}</span></p><p className="mt-2 text-[13px] text-ink/60">{p.credits.toLocaleString()} credits / month</p></button>)}</div>
    <div className="card space-y-4"><h2 className="text-xl">Upgrade to {sel.name}</h2>
      <ol className="list-decimal space-y-3 pl-5 text-ink/80"><li>Pay securely on Selar: <a className="font-semibold underline" target="_blank" rel="noopener noreferrer" href={sel.link}>Open {sel.name} checkout ↗</a></li>
        <li>Enter the order reference from your Selar receipt. A redirect alone does <b>not</b> activate your plan; each order is verified before access changes.</li></ol>
      <form onSubmit={claim} className="flex flex-wrap gap-3"><input required minLength={4} value={ref} onChange={(e) => setRef(e.target.value)} placeholder="Selar order reference" className="field max-w-sm" aria-label="Order reference" /><button className="btn-dark">Submit for verification</button></form>
      {msg && <p role="status" className="text-leaf">{msg}</p>}{err && <p role="alert" className="text-red-600">{err}</p>}</div></div>);
}
