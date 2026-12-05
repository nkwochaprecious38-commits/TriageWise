"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { supabaseBrowser } from "@/lib/supabase/client";
export function RuleManager({ rules, userId }: { rules: { id: string; keyword: string; category: string | null; priority: string | null; team: string | null; enabled: boolean }[]; userId: string }) {
  const r = useRouter(); const [err, setErr] = useState("");
  async function add(e: React.FormEvent<HTMLFormElement>) { e.preventDefault(); const f = new FormData(e.currentTarget); const form = e.currentTarget;
    const { error } = await supabaseBrowser().from("tw_triage_rules").insert({ user_id: userId, keyword: String(f.get("keyword")).trim(), category: f.get("category") || null, priority: f.get("priority") || null, team: String(f.get("team") || "").trim() || null });
    if (error) setErr(error.message); else { setErr(""); form.reset(); r.refresh(); } }
  async function tog(id: string, enabled: boolean) { await supabaseBrowser().from("tw_triage_rules").update({ enabled }).eq("id", id); r.refresh(); }
  async function del(id: string) { await supabaseBrowser().from("tw_triage_rules").delete().eq("id", id); r.refresh(); }
  return (<div className="space-y-6">
    <form onSubmit={add} className="card grid gap-3 md:grid-cols-5"><input name="keyword" required placeholder="If text contains…" className="field md:col-span-2" aria-label="Keyword" />
      <select name="category" className="field" aria-label="Category"><option value="">Set category…</option>{["Billing", "Technical issue", "Account access", "Shipping & orders", "Refund / return", "Feature request", "Security", "General question"].map((c) => <option key={c}>{c}</option>)}</select>
      <select name="priority" className="field" aria-label="Priority"><option value="">Set priority…</option>{["low", "normal", "high", "urgent"].map((c) => <option key={c}>{c}</option>)}</select>
      <input name="team" placeholder="Route to team" className="field" aria-label="Team" /><button className="btn-dark md:col-span-5">Add rule</button>{err && <p role="alert" className="text-red-600 md:col-span-5">{err}</p>}</form>
    <div className="space-y-3">{rules.length === 0 && <p className="card text-ink/60">No rules yet. Rules override the default classification when their keyword appears.</p>}
      {rules.map((x) => <div key={x.id} className="card !p-4 flex flex-wrap items-center gap-3"><b>“{x.keyword}”</b><span className="text-ink/60">→ {[x.category, x.priority, x.team].filter(Boolean).join(" · ") || "tag only"}</span><label className="ml-auto flex items-center gap-2"><input type="checkbox" checked={x.enabled} onChange={(e) => tog(x.id, e.target.checked)} />Enabled</label><button onClick={() => del(x.id)} className="text-red-600 underline">Delete</button></div>)}</div></div>);
}
export function KbManager({ items, userId }: { items: { id: string; title: string; body: string }[]; userId: string }) {
  const r = useRouter(); const [err, setErr] = useState("");
  async function add(e: React.FormEvent<HTMLFormElement>) { e.preventDefault(); const f = new FormData(e.currentTarget); const form = e.currentTarget;
    const { error } = await supabaseBrowser().from("tw_knowledge_articles").insert({ user_id: userId, title: String(f.get("title")).trim(), body: String(f.get("body")).trim() });
    if (error) setErr(error.message); else { setErr(""); form.reset(); r.refresh(); } }
  async function del(id: string) { await supabaseBrowser().from("tw_knowledge_articles").delete().eq("id", id); r.refresh(); }
  return (<div className="space-y-6"><form onSubmit={add} className="card space-y-3"><input name="title" required placeholder="Article title" className="field" aria-label="Title" /><textarea name="body" required rows={5} placeholder="Article content" className="field" aria-label="Content" /><button className="btn-dark">Save article</button>{err && <p role="alert" className="text-red-600">{err}</p>}</form>
    {items.length === 0 && <p className="card text-ink/60">No articles yet.</p>}{items.map((a) => <div key={a.id} className="card"><div className="flex justify-between gap-3"><h2 className="text-xl">{a.title}</h2><button onClick={() => del(a.id)} className="text-red-600 underline">Delete</button></div><p className="mt-2 whitespace-pre-wrap text-ink/70">{a.body}</p></div>)}</div>);
}
