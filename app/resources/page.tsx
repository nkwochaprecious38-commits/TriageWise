import Link from "next/link";
import { Shell, PageHero } from "@/components/Shell";
export const metadata = { title: "Resource center" };
const r = [["Blog", "/blog", "Guides and opinion for support leaders."], ["Webinars", "/webinars", "Live sessions and recordings."], ["Customer stories", "/customers", "How teams succeed."], ["Support", "/support", "Get help with your account."], ["FAQs", "/faq", "Common questions answered."], ["Pricing", "/pricing", "Plans and billing."]];
export default function P() { return (<Shell><PageHero eyebrow="Resource center" title="Helpful guides, articles and tools" sub="Learn how to use AI to improve customer experience." cta={false} /><section className="py-20"><div className="wrap grid gap-6 md:grid-cols-3">{r.map(([t, h, d]) => <Link key={h} href={h} className="card"><h2 className="text-xl">{t}</h2><p className="mt-2 text-ink/70">{d}</p></Link>)}</div></section></Shell>); }
