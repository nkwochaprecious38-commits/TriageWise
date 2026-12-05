"use client";
import Link from "next/link";
import { useState } from "react";
import { Menu, X, ChevronDown } from "lucide-react";
import { Logo } from "./Logo";
import { agents, channels, solutions } from "@/lib/content";

const roles = solutions.filter((s) => s.group === "Role");
const inds = solutions.filter((s) => s.group === "Industry");
const moments = solutions.filter((s) => s.group === "Moment");

function Col({ title, items }: { title: string; items: { href: string; label: string; sub?: string }[] }) {
  return (
    <div>
      <p className="eyebrow mb-3 text-teal">{title}</p>
      <ul className="space-y-2.5">
        {items.map((i) => (
          <li key={i.href}>
            <Link href={i.href} className="block rounded-lg px-2 py-1 transition hover:bg-mint2">
              <span className="font-head text-[15px] font-semibold text-ink">{i.label}</span>
              {i.sub && <span className="block text-[12.5px] text-ink/60">{i.sub}</span>}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Nav() {
  const [open, setOpen] = useState(false);
  const [bar, setBar] = useState(true);
  const items = [
    { k: "Solutions", href: "/solutions" }, { k: "Agents", href: "/platform" }, { k: "Channels", href: "/channels" },
    { k: "Resources", href: "/resources" }, { k: "Pricing", href: "/pricing" },
  ];
  return (
    <header className="sticky top-0 z-50">
      {bar && (
        <div className="relative hidden items-center justify-center gap-4 bg-white px-4 py-3 text-[13px] md:flex">
          <span>New: TriageWise Voice is in early access.</span>
          <Link href="/channels/voice" className="font-head font-bold underline">Learn more</Link>
          <button aria-label="Dismiss" onClick={() => setBar(false)} className="absolute right-6"><X size={16} /></button>
        </div>
      )}
      <div className="bg-ink">
        <div className="wrap flex h-[88px] items-center justify-between">
          <Logo />
          <nav className="hidden items-center gap-1 lg:flex" aria-label="Main">
            {items.map((i) => (
              <div key={i.k} className="group relative">
                <Link href={i.href} className="flex items-center gap-1 px-4 py-8 font-head text-[17px] font-semibold text-white transition hover:text-lime">
                  {i.k}{i.k !== "Pricing" && <ChevronDown size={14} className="transition group-hover:rotate-180" />}
                </Link>
                {i.k !== "Pricing" && (
                  <div className="invisible absolute left-1/2 top-full w-max -translate-x-1/2 translate-y-2 rounded-3xl bg-white p-8 opacity-0 shadow-2xl transition-all duration-200 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100">
                    {i.k === "Solutions" && (
                      <div className="grid grid-cols-[200px_200px_220px_160px] gap-8">
                        <Col title="By role" items={roles.map((s) => ({ href: `/solutions/${s.slug}`, label: s.name }))} />
                        <Col title="By industry" items={inds.map((s) => ({ href: `/solutions/${s.slug}`, label: s.name }))} />
                        <Col title="By customer moment" items={moments.map((s) => ({ href: `/solutions/${s.slug}`, label: s.name }))} />
                        <div className="rounded-2xl bg-ink p-5 text-white"><p className="font-head font-semibold">Agentic AI for CX, built for every role.</p><Link href="/solutions" className="mt-3 inline-block text-lime underline">See all</Link></div>
                      </div>
                    )}
                    {i.k === "Agents" && (
                      <div className="grid grid-cols-[280px_260px] gap-8">
                        <Col title="Agents" items={agents.map((a) => ({ href: `/agents/${a.slug}`, label: a.name, sub: a.tag }))} />
                        <Col title="More" items={[{ href: "/platform", label: "Our platform", sub: "The multi-agent system" }, { href: "/integrations", label: "Integrations" }, { href: "/security", label: "Security & compliance" }]} />
                      </div>
                    )}
                    {i.k === "Channels" && (
                      <Col title="Channels" items={channels.map((c) => ({ href: `/channels/${c.slug}`, label: c.name, sub: c.short }))} />
                    )}
                    {i.k === "Resources" && (
                      <div className="grid grid-cols-2 gap-10">
                        <Col title="Learn" items={[{ href: "/blog", label: "Blog" }, { href: "/webinars", label: "Webinars" }, { href: "/customers", label: "Customer stories" }]} />
                        <Col title="Help" items={[{ href: "/support", label: "Support" }, { href: "/faq", label: "FAQs" }, { href: "/resources", label: "Resource center" }]} />
                      </div>
                    )}
                  </div>
                )}
              </div>
            ))}
          </nav>
          <div className="hidden items-center gap-3 lg:flex">
            <Link href="/login" className="px-3 font-head font-semibold text-white hover:text-lime">Log in</Link>
            <Link href="/demo" className="btn-light">Request demo</Link>
          </div>
          <button className="text-white lg:hidden" aria-label="Menu" onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
        </div>
        {open && (
          <div className="wrap max-h-[75vh] overflow-y-auto pb-8 lg:hidden">
            {[["Solutions", "/solutions"], ["Agents", "/platform"], ["Channels", "/channels"], ["Resources", "/resources"], ["Pricing", "/pricing"], ["Log in", "/login"]].map(([l, h]) => (
              <Link key={h} href={h} onClick={() => setOpen(false)} className="block border-b border-white/10 py-4 font-head text-xl font-semibold text-white">{l}</Link>
            ))}
            <Link href="/demo" onClick={() => setOpen(false)} className="btn-lime mt-6 w-full">Request demo</Link>
          </div>
        )}
      </div>
    </header>
  );
}
