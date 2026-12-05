import { notFound } from "next/navigation";
import { Shell, CtaBand } from "@/components/Shell";
import { posts } from "@/lib/content";
export function generateStaticParams() { return posts.map((a) => ({ slug: a.slug })); }
export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params; const p = posts.find((x) => x.slug === slug); if (!p) notFound();
  return (<Shell><article className="wrap max-w-3xl py-20"><p className="eyebrow text-teal">{p.tag} · {p.date}</p><h1 className="h-lg mt-4">{p.title}</h1><p className="mt-8 text-lg text-ink/80">{p.body}</p></article><CtaBand /></Shell>);
}
