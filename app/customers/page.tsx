import { Shell, PageHero, CtaBand } from "@/components/Shell";
import { customers } from "@/lib/content";
export const metadata = { title: "Customer stories" };
export default function P() { return (<Shell><PageHero eyebrow="Customer stories" title="See how support teams succeed with TriageWise" sub="Illustrative scenarios based on typical pilot outcomes." cta={false} />
  <section className="py-20"><div className="wrap space-y-6">{customers.map((c) => <article key={c.name} className="card grid gap-6 md:grid-cols-[2fr_1fr]"><div><h2 className="text-2xl">{c.name}: {c.result}</h2><p className="mt-3 text-ink/70">“{c.quote}”</p></div><div className="grid grid-cols-3 gap-2 md:grid-cols-1">{c.stats.map(([n, l]) => <div key={l}><span className="font-head text-2xl font-semibold text-leaf">{n}</span> <span className="text-[12px] text-ink/60">{l}</span></div>)}</div></article>)}</div></section><CtaBand /></Shell>); }
