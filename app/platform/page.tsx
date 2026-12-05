import Link from "next/link";
import { Shell, PageHero, CtaBand } from "@/components/Shell";
import { agents } from "@/lib/content";
export const metadata = { title: "Platform" };
export default function P() { return (<Shell>
  <PageHero eyebrow="Our platform" title="The multi-agent system for all of customer support" sub="Five agents that share context, so what one learns every other can use." />
  <section className="py-20"><div className="wrap grid gap-6 md:grid-cols-2 lg:grid-cols-3">{agents.map((a) => <Link key={a.slug} href={`/agents/${a.slug}`} className="card"><p className="eyebrow text-leaf">{a.tag}</p><h3 className="mt-3 text-2xl">{a.name}</h3><p className="mt-3 text-ink/70">{a.short}</p></Link>)}
    <Link href="/integrations" className="card"><p className="eyebrow text-leaf">More</p><h3 className="mt-3 text-2xl">Integrations</h3><p className="mt-3 text-ink/70">Works inside your helpdesk.</p></Link>
    <Link href="/security" className="card"><p className="eyebrow text-leaf">More</p><h3 className="mt-3 text-2xl">Security &amp; compliance</h3><p className="mt-3 text-ink/70">Keep customer data safe.</p></Link></div></section><CtaBand /></Shell>); }
