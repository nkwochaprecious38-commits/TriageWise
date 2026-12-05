import Link from "next/link";
import { Logo } from "./Logo";
import { agents, channels, solutions } from "@/lib/content";
const col = (t: string, l: [string, string][]) => (
  <div><p className="eyebrow mb-4 text-lime">{t}</p><ul className="space-y-2.5">{l.map(([a, h]) => <li key={h}><Link href={h} className="text-white/75 transition hover:text-white">{a}</Link></li>)}</ul></div>
);
export function Footer() {
  const by = (g: string) => solutions.filter((s) => s.group === g).map((s) => [s.name, `/solutions/${s.slug}`] as [string, string]);
  return (
    <footer className="bg-ink text-white">
      <div className="wrap py-16">
        <div className="grid gap-10 md:grid-cols-4 lg:grid-cols-7">
          <div className="lg:col-span-2"><Logo /><p className="mt-4 max-w-xs text-white/70">Smarter support. Happier customers. AI agents that triage, route and answer tickets inside the helpdesk you already use.</p><Link href="/signup" className="btn-lime mt-6">Start free</Link></div>
          {col("By industry", by("Industry"))}
          {col("By role", by("Role"))}
          {col("Product", [...agents.map((a) => [a.name, `/agents/${a.slug}`] as [string, string]), ["Integrations", "/integrations"], ["Security", "/security"], ["Pricing", "/pricing"]])}
          {col("Channels", [["Overview", "/channels"], ...channels.map((c) => [c.name, `/channels/${c.slug}`] as [string, string])])}
          <div className="space-y-10">
            {col("Company", [["About us", "/about"], ["Contact us", "/contact"], ["Careers", "/about#careers"]])}
            {col("Resources", [["Resource center", "/resources"], ["Customer stories", "/customers"], ["Blog", "/blog"], ["Webinars", "/webinars"], ["Support", "/support"], ["FAQs", "/faq"]])}
          </div>
        </div>
        <div className="mt-14 flex flex-col gap-4 border-t border-white/15 pt-6 text-[13px] text-white/60 md:flex-row md:justify-between">
          <p>© {new Date().getFullYear()} TriageWise. All rights reserved.</p>
          <div className="flex flex-wrap gap-5"><Link href="/privacy">Privacy policy</Link><Link href="/terms">Terms and conditions</Link><Link href="/subprocessors">Data subprocessors</Link></div>
        </div>
      </div>
    </footer>
  );
}
