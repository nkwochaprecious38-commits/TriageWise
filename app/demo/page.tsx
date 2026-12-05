import { Shell, PageHero } from "@/components/Shell";
import { ContactForm } from "@/components/ContactForm";
export const metadata = { title: "Request a demo" };
export default function P() { return (<Shell><PageHero eyebrow="Request a demo" title="See TriageWise on your own tickets" cta={false} /><section className="py-20"><div className="wrap max-w-2xl"><div className="card"><ContactForm kind="demo" /></div></div></section></Shell>); }
