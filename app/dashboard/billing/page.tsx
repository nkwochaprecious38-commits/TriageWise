import { getContext, planName } from "@/lib/db"; import { BillingClient } from "@/components/BillingClient";
export const metadata = { title: "Billing & usage" };
export default async function P({ searchParams }: { searchParams: Promise<{ plan?: string }> }) {
  const { sb, profile, setup } = await getContext(); const sp = await searchParams;
  const { data: claims } = setup ? { data: [] } : await sb.from("tw_payment_claims").select("*").order("created_at", { ascending: false }).limit(10);
  const used = profile?.credits_used ?? 0, limit = profile?.credits_limit ?? 25;
  return (<div className="max-w-4xl"><h1 className="text-[32px]">Billing &amp; usage</h1>
    <div className="card my-6"><p className="text-ink/60">Current plan</p><p className="font-head text-3xl font-semibold">{planName(profile?.plan ?? "free")}</p><p className="mt-2">{used} of {limit} credits used{profile?.plan_renews_at ? ` · renews ${profile.plan_renews_at.slice(0, 10)}` : ""}</p><div className="mt-3 h-2.5 rounded-full bg-mint2"><div className="h-2.5 rounded-full bg-leaf" style={{ width: `${Math.min(100, (used / limit) * 100)}%` }} /></div></div>
    <BillingClient current={profile?.plan ?? "free"} preselect={sp.plan} />
    <h2 className="mb-3 mt-10 text-2xl">Payment history</h2><div className="space-y-2">{(claims ?? []).length === 0 && <p className="text-ink/60">No payments submitted.</p>}{(claims ?? []).map((c) => <div key={c.id} className="card !p-4 flex flex-wrap justify-between gap-2"><span>{c.plan} · {c.order_ref}</span><span className="rounded-full bg-mint2 px-3 py-1 text-[12px] font-semibold">{c.status}</span></div>)}</div></div>);
}
