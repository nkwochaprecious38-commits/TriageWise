import Link from "next/link";
import { Shell, PageHero, CtaBand } from "@/components/Shell";
import { solutions } from "@/lib/content";
export const metadata = { title: "Solutions" };
export default function P() { return (<Shell><PageHero eyebrow="Solutions" title="Agentic AI for CX, designed for every role and industry" />
  {(["Role", "Industry", "Moment"] as const).map((g, i) => (<section key={g} className={`py-16 ${i % 2 ? "bg-mint2" : ""}`}><div className="wrap"><h2 className="h-md">By {g === "Moment" ? "customer moment" : g.toLowerCase()}</h2><div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">{solutions.filter((s) => s.group === g).map((s) => <Link key={s.slug} href={`/solutions/${s.slug}`} className="card"><h3 className="text-xl">{s.name}</h3><p className="mt-2 text-ink/70">{s.short}</p></Link>)}</div></div></section>))}
  <CtaBand /></Shell>); }
