import Link from "next/link";
import { Shell, PageHero, CtaBand } from "@/components/Shell";
import { channels } from "@/lib/content";
export const metadata = { title: "Channels" };
export default function P() { return (<Shell><PageHero eyebrow="Channels" title="Better customer experiences everywhere" sub="One brain across every place customers reach you." />
  <section className="py-20"><div className="wrap grid gap-6 md:grid-cols-2 lg:grid-cols-3">{channels.map((c) => <Link key={c.slug} href={`/channels/${c.slug}`} className="card"><h3 className="text-2xl">{c.name}</h3><p className="mt-3 text-ink/70">{c.short}</p></Link>)}</div></section><CtaBand /></Shell>); }
