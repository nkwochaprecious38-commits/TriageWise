import { notFound } from "next/navigation";
import Link from "next/link";
import { Shell, PageHero, CtaBand } from "@/components/Shell";
import { solutions } from "@/lib/content";
export function generateStaticParams() { return solutions.map((a) => ({ slug: a.slug })); }
export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params; const s = solutions.find((x) => x.slug === slug); if (!s) notFound();
  return (<Shell>
    <PageHero eyebrow={`${s.group} · ${s.name}`} title={s.headline} sub={s.body} />
    <section className="py-20"><div className="wrap grid gap-6 md:grid-cols-3">{s.points.map((p) => <div key={p} className="card"><h3 className="text-xl">{p}</h3></div>)}</div></section>
    <section className="bg-mint2 py-16"><div className="wrap"><h2 className="h-md">More solutions</h2><div className="mt-6 flex flex-wrap gap-2">{solutions.filter((x) => x.group === s.group && x.slug !== s.slug).map((x) => <Link key={x.slug} href={`/solutions/${x.slug}`} className="btn-ghost !py-2">{x.name}</Link>)}</div></div></section>
    <CtaBand /></Shell>);
}
