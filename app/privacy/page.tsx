import { Shell, PageHero } from "@/components/Shell";
export const metadata = { title: "Privacy policy" };
export default function P() { return (<Shell><PageHero title="Privacy policy" cta={false} /><section className="py-16"><div className="wrap max-w-3xl text-lg text-ink/80">We collect the account and ticket data you provide so we can run the service. Data is stored in your isolated workspace, never sold, and you can delete it at any time. This is a template; have counsel review it before launch.</div></section></Shell>); }
