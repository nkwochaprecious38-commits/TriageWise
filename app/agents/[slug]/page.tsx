import { notFound } from "next/navigation";
import Link from "next/link";
import { Shell, PageHero, CtaBand } from "@/components/Shell";
import { agents } from "@/lib/content";
export function generateStaticParams() { return agents.map((a) => ({ slug: a.slug })); }
export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params; const a = agents.find((x) => x.slug === slug); if (!a) notFound();
  return (<Shell>
    <PageHero eyebrow={a.name} title={a.headline} sub={a.body} />
    <section className="py-20"><div className="wrap grid gap-5 md:grid-cols-3">{a.stats.map(([n, l]) => <div key={l} className="card text-center"><p className="font-head text-5xl font-semibold text-leaf">{n}</p><p className="mt-2 text-ink/70">{l}</p></div>)}</div></section>
    <section className="bg-mint2 py-20"><div className="wrap"><h2 className="h-md max-w-2xl">What {a.name} does</h2><div className="mt-10 grid gap-6 md:grid-cols-2">{a.bullets.map(([t, d]) => <div key={t} className="card"><h3 className="text-xl">{t}</h3><p className="mt-2 text-ink/70">{d}</p></div>)}</div></div></section>
    <section className="py-20"><div className="wrap"><h2 className="h-md">Other agents</h2><div className="mt-8 grid gap-4 md:grid-cols-4">{agents.filter((x) => x.slug !== a.slug).map((x) => <Link key={x.slug} href={`/agents/${x.slug}`} className="card"><h3 className="text-lg">{x.name}</h3><p className="mt-1 text-[13px] text-ink/60">{x.short}</p></Link>)}</div></div></section>
    <CtaBand /></Shell>);
}
