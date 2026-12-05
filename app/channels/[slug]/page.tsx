import { notFound } from "next/navigation";
import Link from "next/link";
import { Shell, PageHero, CtaBand } from "@/components/Shell";
import { channels } from "@/lib/content";
export function generateStaticParams() { return channels.map((a) => ({ slug: a.slug })); }
export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params; const c = channels.find((x) => x.slug === slug); if (!c) notFound();
  return (<Shell>
    <PageHero eyebrow={`Channel · ${c.name}`} title={c.headline} sub={c.body} />
    <section className="py-20"><div className="wrap grid gap-6 md:grid-cols-3">{c.points.map((p) => <div key={p} className="card"><h3 className="text-xl">{p}</h3></div>)}</div></section>
    <section className="bg-mint2 py-16"><div className="wrap flex flex-wrap gap-3">{channels.map((x) => <Link key={x.slug} href={`/channels/${x.slug}`} className={x.slug === c.slug ? "btn-dark" : "btn-ghost"}>{x.name}</Link>)}</div></section>
    <CtaBand /></Shell>);
}
