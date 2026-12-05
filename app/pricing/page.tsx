import Link from "next/link";
import { Shell, PageHero, CtaBand } from "@/components/Shell";
import { plans, faqs, FREE_CREDITS } from "@/lib/content";
export const metadata = { title: "Pricing" };
export default function P() { return (<Shell>
  <PageHero eyebrow="Pricing" title="Simple plans that scale with your queue" sub={`Start free with ${FREE_CREDITS} triaged tickets. Upgrade when you're ready.`} cta={false} />
  <section className="py-20"><div className="wrap grid gap-6 lg:grid-cols-3">{plans.map((p) => (
    <div key={p.id} className={`card flex flex-col ${p.popular ? "ring-2 ring-leaf" : ""}`}>{p.popular && <span className="mb-3 w-fit rounded-full bg-lime px-3 py-1 text-[12px] font-bold">Most popular</span>}
      <h3 className="text-2xl">{p.name}</h3><p className="mt-2 text-ink/70">{p.blurb}</p>
      <p className="mt-6"><span className="font-head text-5xl font-semibold">{p.price}</span><span className="text-ink/60">{p.period}</span></p>
      <ul className="my-6 space-y-2.5">{p.features.map((f) => <li key={f} className="flex gap-2"><span className="text-leaf">✓</span>{f}</li>)}</ul>
      <Link href={`/signup?plan=${p.id}`} className={`${p.popular ? "btn-dark" : "btn-ghost"} mt-auto`}>Get {p.name}</Link></div>))}</div>
    <p className="wrap mt-8 text-center text-[13px] text-ink/60">Payments are processed by Selar. Your plan is activated after the order is verified.</p></section>
  <section className="bg-mint2 py-20"><div className="wrap max-w-3xl"><h2 className="h-md">Pricing questions</h2><div className="mt-8 space-y-3">{faqs.map(([q, a]) => <details key={q} className="rounded-2xl bg-white p-5"><summary className="cursor-pointer font-head font-semibold">{q}</summary><p className="mt-3 text-ink/70">{a}</p></details>)}</div></div></section><CtaBand /></Shell>); }
