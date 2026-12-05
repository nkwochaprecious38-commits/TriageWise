import Link from "next/link";
import { getContext, planName } from "@/lib/db";
export const metadata = { title: "Dashboard" };
const pill: Record<string, string> = { urgent: "bg-red-100 text-red-700", high: "bg-orange-100 text-orange-700", normal: "bg-sky-100 text-sky-700", low: "bg-gray-100 text-gray-700" };
export default async function Page() {
  const { sb, user, profile, setup } = await getContext();
  const { data: tickets } = setup ? { data: [] } : await sb.from("tw_tickets").select("id,subject,category,priority,team,created_at").order("created_at", { ascending: false }).limit(6);
  const { count: total } = setup ? { count: 0 } : await sb.from("tw_tickets").select("id", { count: "exact", head: true });
  const used = profile?.credits_used ?? 0, limit = profile?.credits_limit ?? 25, pct = Math.min(100, Math.round((used / limit) * 100));
  return (<div className="max-w-5xl">
    <h1 className="text-[32px]">Welcome{profile?.full_name ? `, ${profile.full_name.split(" ")[0]}` : ""}</h1><p className="text-ink/60">{user?.email}</p>
    <div className="mt-8 grid gap-5 md:grid-cols-3">
      <div className="card"><p className="text-[13px] text-ink/60">Plan</p><p className="font-head text-3xl font-semibold">{planName(profile?.plan ?? "free")}</p><Link href="/dashboard/billing" className="mt-2 inline-block underline">Manage</Link></div>
      <div className="card"><p className="text-[13px] text-ink/60">Credits used</p><p className="font-head text-3xl font-semibold">{used} / {limit}</p><div className="mt-3 h-2 rounded-full bg-mint2"><div className="h-2 rounded-full bg-leaf" style={{ width: `${pct}%` }} /></div></div>
      <div className="card"><p className="text-[13px] text-ink/60">Tickets triaged</p><p className="font-head text-3xl font-semibold">{total ?? 0}</p><Link href="/dashboard/triage" className="mt-2 inline-block underline">Triage a ticket</Link></div>
    </div>
    <h2 className="mt-10 text-2xl">Recent tickets</h2>
    <div className="mt-4 space-y-3">{(tickets ?? []).length === 0 && <p className="card text-ink/60">No tickets yet. Open the <Link className="underline" href="/dashboard/triage">triage workspace</Link> to classify your first one.</p>}
      {(tickets ?? []).map((t) => <div key={t.id} className="card !p-4 flex flex-wrap items-center justify-between gap-2"><span className="font-semibold">{t.subject}</span><span className="flex gap-2 text-[12px]"><span className="rounded-full bg-mint2 px-3 py-1">{t.category}</span><span className={`rounded-full px-3 py-1 font-semibold ${pill[t.priority]}`}>{t.priority}</span><span className="rounded-full bg-white px-3 py-1 ring-1 ring-ink/10">{t.team}</span></span></div>)}</div>
  </div>);
}
