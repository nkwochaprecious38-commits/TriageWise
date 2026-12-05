import { Shell, PageHero, CtaBand } from "@/components/Shell";
import { timeline } from "@/lib/content";
export const metadata = { title: "About" };
export default function P() { return (<Shell><PageHero eyebrow="About us" title="We're building the support team's smartest teammate" sub="TriageWise exists so that every ticket reaches the right person, and every customer feels heard." />
  <section className="py-20"><div className="wrap max-w-3xl"><h2 className="h-md">Our story</h2><ol className="mt-8 space-y-5 border-l-2 border-leaf pl-6">{timeline.map((t) => <li key={t} className="text-lg">{t}</li>)}</ol></div></section>
  <section className="bg-mint2 py-20"><div className="wrap grid gap-6 md:grid-cols-3">{[["Be useful first", "Ship what a support lead would pay for on day one."], ["Stay honest", "Show confidence, not certainty. Escalate when unsure."], ["Respect customers", "Faster is good; kind is better."]].map(([t, d]) => <div key={t} className="card"><h3 className="text-xl">{t}</h3><p className="mt-2 text-ink/70">{d}</p></div>)}</div></section>
  <section id="careers" className="py-20"><div className="wrap text-center"><h2 className="h-md">Join our team</h2><p className="mt-3 text-ink/70">We're hiring across engineering and customer success.</p><a href="/contact" className="btn-dark mt-6">We're hiring</a></div></section><CtaBand /></Shell>); }
