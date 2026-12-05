import { Shell, PageHero, CtaBand } from "@/components/Shell";
import { integrations } from "@/lib/content";
export const metadata = { title: "Integrations" };
export default function P() { return (<Shell><PageHero eyebrow="Integrations" title="Works inside the helpdesk you already use" sub="Connect via native apps, webhooks or the API. No migration, no new inbox." />
  <section className="py-20"><div className="wrap grid grid-cols-2 gap-5 md:grid-cols-4">{integrations.map((i) => <div key={i} className="card grid h-28 place-items-center text-center font-head text-lg font-bold">{i}</div>)}</div>
  <p className="wrap mt-8 text-center text-[13px] text-ink/55">Native connectors are on the roadmap; today ticket data arrives via the dashboard, CSV import and the API.</p></section><CtaBand /></Shell>); }
