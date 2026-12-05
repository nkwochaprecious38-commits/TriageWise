import { getContext } from "@/lib/db";
export const metadata = { title: "Insights" };
function Bars({ title, data, color = "bg-leaf" }: { title: string; data: [string, number][]; color?: string }) {
  const max = Math.max(1, ...data.map((d) => d[1]));
  return (<div className="card"><h2 className="text-xl">{title}</h2><div className="mt-5 space-y-3">{data.length === 0 && <p className="text-ink/60">No data yet.</p>}{data.map(([k, v]) => <div key={k}><div className="flex justify-between text-[13px]"><span>{k}</span><span>{v}</span></div><div className="mt-1 h-2.5 rounded-full bg-mint2"><div className={`h-2.5 rounded-full ${color}`} style={{ width: `${(v / max) * 100}%` }} /></div></div>)}</div></div>);
}
const tally = (a: (string | null)[]) => Object.entries(a.reduce<Record<string, number>>((m, k) => { if (k) m[k] = (m[k] ?? 0) + 1; return m; }, {})).sort((x, y) => y[1] - x[1]) as [string, number][];
export default async function P() {
  const { sb, setup } = await getContext();
  const { data } = setup ? { data: [] } : await sb.from("tw_tickets").select("category,priority,sentiment,team,confidence,tags,status");
  const t = data ?? []; const avg = t.length ? Math.round((t.reduce((s, x) => s + Number(x.confidence ?? 0), 0) / t.length) * 100) : 0;
  const gaps = tally(t.flatMap((x) => (x.tags ?? []) as string[]).filter((x: string) => !x.startsWith("rule:") && x !== "at-risk" && x !== "escalate")).slice(0, 5);
  return (<div className="max-w-5xl"><h1 className="text-[32px]">Insights</h1><p className="mb-6 text-ink/60">{t.length} tickets analysed · average confidence {avg}% · {t.filter((x) => x.status === "resolved").length} resolved</p>
    <div className="grid gap-5 md:grid-cols-2"><Bars title="By category" data={tally(t.map((x) => x.category))} /><Bars title="By priority" data={tally(t.map((x) => x.priority))} color="bg-teal" /><Bars title="By sentiment" data={tally(t.map((x) => x.sentiment))} color="bg-ocean" /><Bars title="By team" data={tally(t.map((x) => x.team))} color="bg-ink" /></div>
    <div className="mt-5"><Bars title="Top topics worth a help article" data={gaps} color="bg-lime" /></div></div>);
}
