import Link from "next/link";
import { Shell, PageHero } from "@/components/Shell";
import { posts } from "@/lib/content";
export const metadata = { title: "Blog" };
export default function P() { return (<Shell><PageHero eyebrow="Blog" title="Ideas for modern support teams" cta={false} /><section className="py-20"><div className="wrap grid gap-6 md:grid-cols-2">{posts.map((p) => <Link key={p.slug} href={`/blog/${p.slug}`} className="card"><p className="eyebrow text-teal">{p.tag} · {p.date}</p><h2 className="mt-3 text-2xl">{p.title}</h2><p className="mt-3 text-ink/70">{p.body}</p></Link>)}</div></section></Shell>); }
