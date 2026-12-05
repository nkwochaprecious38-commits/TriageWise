"use client";
import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { supabaseBrowser } from "@/lib/supabase/client";
type T = { id: string; subject: string; body: string; category: string; priority: string; sentiment: string; team: string; status: string; summary: string; suggested_reply: string; created_at: string; customer_email: string | null };
const pill: Record<string, string> = { urgent: "bg-red-100 text-red-700", high: "bg-orange-100 text-orange-700", normal: "bg-sky-100 text-sky-700", low: "bg-gray-100 text-gray-700" };
export function TicketList({ tickets }: { tickets: T[] }) {
  const r = useRouter(); const [q, setQ] = useState(""); const [pr, setPr] = useState(""); const [open, setOpen] = useState<string | null>(null); const [err, setErr] = useState("");
  const rows = useMemo(() => tickets.filter((t) => (!pr || t.priority === pr) && (t.subject + t.body + t.category).toLowerCase().includes(q.toLowerCase())), [tickets, q, pr]);
  async function setStatus(id: string, status: string) { const { error } = await supabaseBrowser().from("tw_tickets").update({ status }).eq("id", id); if (error) setErr(error.message); else r.refresh(); }
  async function del(id: string) { if (!confirm("Delete this ticket?")) return; const { error } = await supabaseBrowser().from("tw_tickets").delete().eq("id", id); if (error) setErr(error.message); else r.refresh(); }
  function csv() { const h = ["subject", "category", "priority", "sentiment", "team", "status", "created_at"]; const esc = (v: unknown) => `"${String(v ?? "").replace(/"/g, '""')}"`; const b = new Blob([[h.join(","), ...rows.map((t) => h.map((k) => esc((t as Record<string, unknown>)[k])).join(","))].join("\n")], { type: "text/csv" }); const a = document.createElement("a"); a.href = URL.createObjectURL(b); a.download = "tickets.csv"; a.click(); }
  return (<div>
    <div className="mb-5 flex flex-wrap gap-3"><input aria-label="Search" placeholder="Search tickets…" className="field max-w-xs" value={q} onChange={(e) => setQ(e.target.value)} />
      <select aria-label="Priority" className="field max-w-[160px]" value={pr} onChange={(e) => setPr(e.target.value)}><option value="">All priorities</option>{["urgent", "high", "normal", "low"].map((p) => <option key={p}>{p}</option>)}</select>
      <button onClick={csv} className="btn-ghost !py-2.5">Export CSV</button></div>
    {err && <p role="alert" className="mb-3 text-red-600">{err}</p>}
    <div className="space-y-3">{rows.length === 0 && <p className="card text-ink/60">No tickets match.</p>}
      {rows.map((t) => (<div key={t.id} className="card !p-5"><button className="flex w-full flex-wrap items-center justify-between gap-2 text-left" onClick={() => setOpen(open === t.id ? null : t.id)}><span className="font-semibold">{t.subject}</span>
        <span className="flex flex-wrap gap-2 text-[12px]"><span className="rounded-full bg-mint2 px-3 py-1">{t.category}</span><span className={`rounded-full px-3 py-1 font-semibold ${pill[t.priority]}`}>{t.priority}</span><span className="rounded-full px-3 py-1 ring-1 ring-ink/10">{t.status}</span></span></button>
        {open === t.id && <div className="mt-4 space-y-3 border-t border-ink/10 pt-4 text-[14px]"><p className="whitespace-pre-wrap text-ink/80">{t.body}</p><p><b>Team:</b> {t.team} · <b>Sentiment:</b> {t.sentiment}</p><div className="rounded-xl bg-mint2 p-3"><b>Suggested reply:</b> {t.suggested_reply}</div>
          <div className="flex gap-2">{["open", "pending", "resolved"].map((s) => <button key={s} onClick={() => setStatus(t.id, s)} className={t.status === s ? "btn-dark !px-4 !py-2 !text-[13px]" : "btn-ghost !px-4 !py-2 !text-[13px]"}>{s}</button>)}<button onClick={() => del(t.id)} className="ml-auto text-red-600 underline">Delete</button></div></div>}</div>))}</div></div>);
}
