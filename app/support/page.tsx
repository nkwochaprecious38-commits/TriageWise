import { Shell, PageHero } from "@/components/Shell";
import { ContactForm } from "@/components/ContactForm";
export const metadata = { title: "Support" };
export default function P() { return (<Shell><PageHero eyebrow="Support" title="Get help with your TriageWise account" cta={false} /><section className="py-20"><div className="wrap max-w-2xl"><div className="card"><ContactForm kind="support" /></div></div></section></Shell>); }
