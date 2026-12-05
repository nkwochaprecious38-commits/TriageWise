import { Shell, PageHero } from "@/components/Shell";
import { ContactForm } from "@/components/ContactForm";
export const metadata = { title: "Contact us" };
export default function P() { return (<Shell><PageHero eyebrow="Contact us" title="Talk to the TriageWise team" cta={false} /><section className="py-20"><div className="wrap max-w-2xl"><div className="card"><ContactForm kind="contact" /></div></div></section></Shell>); }
