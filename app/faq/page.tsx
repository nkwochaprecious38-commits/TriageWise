import { Shell, PageHero } from "@/components/Shell";
import { faqs } from "@/lib/content";
export const metadata = { title: "FAQs" };
export default function P() { return (<Shell><PageHero eyebrow="FAQs" title="Answers to common questions" cta={false} /><section className="py-20"><div className="wrap max-w-3xl space-y-3">{faqs.map(([q, a]) => <details key={q} className="card !p-5"><summary className="cursor-pointer font-head font-semibold">{q}</summary><p className="mt-3 text-ink/70">{a}</p></details>)}</div></section></Shell>); }
