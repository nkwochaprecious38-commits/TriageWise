"use client";
import { useState } from "react";
import { triageRules, type TriageResult } from "@/lib/triage";
const SAMPLES = [
  ["Charged twice for my plan", "Hi, I was charged twice this month for my subscription and I'm really frustrated. Please fix this today."],
  ["Dashboard down for our whole team", "Our production dashboard is down for the entire team since 9am and we have a client deadline. This is urgent!"],
  ["Where is my order?", "My order from last week still hasn't arrived and the tracking hasn't updated in four days."],
];
const pill: Record<string, string> = { urgent: "bg-red-100 text-red-700", high: "bg-orange-100 text-orange-700", normal: "bg-sky-100 text-sky-700", low: "bg-gray-100 text-gray-700" };
export function TriageDemo() {
  const [s, setS] = useState(SAMPLES[0][0]); const [b, setB] = useState(SAMPLES[0][1]);
  const [r, setR] = useState<TriageResult | null>(null);
  return (
    <div className="grid gap-6 rounded-[32px] bg-white p-6 text-ink shadow-xl md:grid-cols-2 md:p-10">
      <div>
        <div className="mb-4 flex flex-wrap gap-2">{SAMPLES.map(([t, x]) => <button key={t} onClick={() => { setS(t); setB(x); setR(null); }} className="rounded-full border border-ink/15 px-3 py-1.5 text-[12.5px] transition hover:bg-lime">{t}</button>)}</div>
        <label className="label" htmlFor="ds">Subject</label><input id="ds" className="field" value={s} onChange={(e) => setS(e.target.value)} />
        <label className="label mt-4" htmlFor="db">Message</label><textarea id="db" rows={5} className="field" value={b} onChange={(e) => setB(e.target.value)} />
        <button className="btn-dark mt-5 w-full" onClick={() => setR(triageRules(s, b))}>Triage this ticket</button>
      </div>
      <div className="rounded-2xl bg-mint2 p-6">
        {!r ? <p className="grid h-full place-items-center text-center text-ink/60">Pick a sample or write your own, then run triage to see category, priority, routing and a suggested reply.</p> : (
          <div className="space-y-3 text-[14px]">
            <div className="flex flex-wrap gap-2"><span className="rounded-full bg-ink px-3 py-1 text-white">{r.category}</span><span className={`rounded-full px-3 py-1 font-semibold ${pill[r.priority]}`}>{r.priority}</span><span className="rounded-full bg-white px-3 py-1">{r.sentiment}</span><span className="rounded-full bg-white px-3 py-1">{Math.round(r.confidence * 100)}% confidence</span></div>
            <p><b>Routed to:</b> {r.team}</p><p><b>Tags:</b> {r.tags.join(", ") || "none"}</p>
            <div className="rounded-xl bg-white p-4"><p className="mb-1 text-[12px] font-semibold uppercase tracking-wider text-teal">Suggested reply</p>{r.suggested_reply}</div>
          </div>)}
      </div>
    </div>
  );
}
