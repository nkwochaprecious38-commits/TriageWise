import { Shell, PageHero } from "@/components/Shell";
const w = [["Triage 101: categories that map to teams", "Dec 17, 2026"], ["Measuring deflection honestly", "Jan 14, 2027"], ["Building a coaching loop with QA scoring", "Feb 11, 2027"]];
export const metadata = { title: "Webinars" };
export default function P() { return (<Shell><PageHero eyebrow="Webinars" title="Educational sessions for CX teams" cta={false} /><section className="py-20"><div className="wrap max-w-3xl space-y-4">{w.map(([t, d]) => <div key={t} className="card flex flex-wrap items-center justify-between gap-3"><div><h2 className="text-xl">{t}</h2><p className="text-ink/60">{d}</p></div><a href="/contact" className="btn-dark">Register interest</a></div>)}</div></section></Shell>); }
