import Link from "next/link";
import { Shell, CtaBand } from "@/components/Shell";
import { TriageDemo } from "@/components/TriageDemo";
import { ContactForm } from "@/components/ContactForm";
import { agents, customers, solutions, posts } from "@/lib/content";

const brands = ["Northwind", "Lumen", "Brightpath", "Cobalt", "Fernhill", "Maple & Co", "Orbital", "Quill", "Harbor", "Tandem"];
const why = [["Fully agentic", "Agents that reason, decide and act using your policies, so a ticket is finished, not just answered."], ["Trained on your data", "Learns from your past tickets and help articles so answers are accurate from the first day."], ["A multi-agent system", "Insight, Resolve, Triage and QA agents work together across the whole customer journey."]];
const stats = [["15x", "Average return on investment"], ["55%", "Average drop in first response time"], ["98%", "Peak resolution rate"]];
const sell = [
  ["Insight Agent", "Fix gaps before they become problems.", "Surface patterns across every conversation, detect knowledge gaps and get ready-to-edit article drafts that lower cost.", "/agents/discover"],
  ["Resolve Agent", "Resolve issues instantly across any channel.", "Personalised, human-like support around the clock on chat, email, voice and more from one platform.", "/agents/solve"],
  ["Triage Agent", "Get every ticket to the right team, fast.", "Pre-built or custom models add context, prioritise cases and tag tickets automatically for faster, steadier responses.", "/agents/triage"],
  ["Copilot", "Empower human agents with an AI copilot.", "Real-time insight, next steps and intelligent replies, all inside the helpdesk.", "/agents/copilot"],
] as const;
const press = [["Industry Weekly", "Support automation moves from chatbots to agents that finish the job.", "How AI is reshaping CX"], ["Startup Digest", "Routing before the agent even opens the ticket changes team economics.", "Triage startups to watch"], ["Operations Review", "Teams cut queue time by a third after adopting automated routing.", "Four ways AI helps small support teams"]];
const rolesInd = [["ROLE", "support-agents"], ["INDUSTRY", "saas"], ["INTEGRATION", "integrations"], ["ROLE", "operations"], ["INDUSTRY", "ecommerce"]] as const;

export default function Home() {
  return (
    <Shell>
      {/* 1 hero */}
      <section className="hero-bg relative overflow-hidden text-white">
        <div className="wrap pt-14 text-center md:pt-20">
          <p className="eyebrow text-white/90">AI agents for customer support &amp; service teams</p>
          <h1 className="h-xl mx-auto mt-6 max-w-4xl">Enterprise AI Agents for Any CX Platform</h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-white/75">Triage, route and answer tickets inside the helpdesk you already use.</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3"><Link href="/demo" className="btn-light">Request demo</Link><Link href="/signup" className="btn-lime">Start free</Link></div>
        </div>
        <div className="relative mx-auto mt-12 flex h-[340px] max-w-[1400px] items-end justify-center gap-1 overflow-hidden md:h-[420px]" aria-hidden>
          {Array.from({ length: 23 }).map((_, i) => {
            const d = Math.abs(i - 11), h = Math.max(90, 330 - d * 26);
            const col = d === 0 ? "from-lime to-leaf" : d < 4 ? "from-leaf to-teal" : "from-teal to-ocean";
            return <div key={i} style={{ height: h, opacity: Math.max(0.35, 1 - d * 0.07) }} className={`w-[5%] max-w-[64px] rounded-t-[28px] bg-gradient-to-b ${col} ${d === 0 ? "w-[9%] max-w-[110px] floaty shadow-[0_0_80px_rgba(216,255,145,.5)]" : ""}`} />;
          })}
        </div>
        <div className="border-t border-white/10 py-6"><div className="overflow-hidden"><div className="marquee flex w-max gap-14 px-7">{[...brands, ...brands].map((b, i) => <span key={i} className="font-head text-2xl font-bold text-white/55">{b}</span>)}</div></div></div>
      </section>

      {/* 2 why */}
      <section className="py-24"><div className="wrap">
        <h2 className="h-lg mx-auto max-w-3xl text-center">Why TriageWise is built for modern support</h2>
        <div className="mt-14 grid gap-6 md:grid-cols-3">{why.map(([t, d], i) => (
          <div key={t} className="card"><span className="grid h-12 w-12 place-items-center rounded-2xl bg-ink font-head font-bold text-lime">{i + 1}</span><h3 className="mt-5 text-2xl">{t}</h3><p className="mt-3 text-ink/70">{d}</p></div>))}</div>
      </div></section>

      {/* 3 results */}
      <section className="bg-ink py-24 text-white"><div className="wrap">
        <h2 className="h-lg max-w-3xl">Leading with measurable results</h2>
        <p className="mt-5 max-w-2xl text-white/70">Support teams use TriageWise to reply faster and close more tickets without growing the queue. Want proof? Run a pilot on your own tickets.</p>
        <div className="mt-14 grid gap-5 md:grid-cols-3">{stats.map(([n, l]) => <div key={l} className="rounded-3xl bg-ink2 p-8"><p className="font-head text-[64px] font-semibold leading-none text-lime">{n}</p><p className="mt-4 text-white/75">{l}</p></div>)}</div>
        <Link href="/resources" className="btn-lime mt-10">Read the benchmark report</Link>
      </div></section>

      {/* 4 interactive demo */}
      <section className="py-24"><div className="wrap">
        <div className="mx-auto max-w-3xl text-center"><p className="eyebrow text-teal">TriageWise multi-agent system</p><h2 className="h-lg mt-4">AI agents for smarter customer support</h2><p className="mt-5 text-ink/70">Try the triage engine live. This is the same logic that runs on your tickets.</p></div>
        <div className="mt-12"><TriageDemo /></div>
      </div></section>

      {/* 5 platform */}
      <section className="bg-mint2 py-24"><div className="wrap">
        <div className="max-w-3xl"><p className="eyebrow text-teal">Our multi-agent system</p><h2 className="h-lg mt-4">From insight to resolution, agents that do it all</h2></div>
        <div className="mt-16 space-y-20">{sell.map(([n, t, d, h], i) => (
          <div key={n} className={`grid items-center gap-10 md:grid-cols-2 ${i % 2 ? "md:[&>*:first-child]:order-2" : ""}`}>
            <div><p className="eyebrow text-leaf">{n}</p><h3 className="mt-3 text-[32px] md:text-[40px]">{t}</h3><p className="mt-4 text-lg text-ink/70">{d}</p><Link href={h} className="btn-dark mt-7">Learn more</Link></div>
            <div className="relative aspect-[5/4] overflow-hidden rounded-[32px] bg-ink p-8 text-white">
              <div className="absolute -right-10 -top-10 h-56 w-56 rounded-full bg-leaf/30 blur-3xl" />
              <p className="relative eyebrow text-lime">{n}</p>
              <div className="relative mt-5 space-y-3">{(agents[i === 3 ? 4 : i]?.bullets ?? []).slice(0, 3).map(([b]) => <div key={b} className="rounded-2xl bg-ink2 px-5 py-4 font-head font-semibold">{b}</div>)}</div>
            </div>
          </div>))}</div>
      </div></section>

      {/* 6 customer stories */}
      <section className="py-24"><div className="wrap">
        <h2 className="h-lg">Read customer success stories</h2>
        <div className="mt-12 grid gap-6 lg:grid-cols-3">{customers.map((c) => (
          <article key={c.name} className="card flex flex-col"><h3 className="text-2xl">{c.name}: {c.result}</h3><blockquote className="mt-4 text-ink/70">“{c.quote}”</blockquote>
            <div className="mt-6 grid grid-cols-3 gap-3 border-t border-ink/10 pt-5">{c.stats.map(([n, l]) => <div key={l}><p className="font-head text-2xl font-semibold text-leaf">{n}</p><p className="text-[12px] leading-tight text-ink/60">{l}</p></div>)}</div>
            <Link href="/customers" className="mt-auto pt-6 font-head font-bold underline">Read case study</Link></article>))}</div>
      </div></section>

      {/* 7 solutions by role & industry */}
      <section className="bg-ink py-24 text-white"><div className="wrap">
        <p className="eyebrow text-lime">Solutions by role &amp; industry</p>
        <h2 className="h-lg mt-4 max-w-3xl">Scalable AI agents for support teams</h2>
        <p className="mt-5 max-w-2xl text-white/70">Whether you operate globally or in one region, TriageWise helps teams resolve faster, support agents better and keep customers happy.</p>
        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">{rolesInd.map(([g, slug]) => {
          const s = solutions.find((x) => x.slug === slug);
          const t = s?.name ?? "Helpdesk integrations"; const d = s?.short ?? "Connect TriageWise to leading helpdesks to lower cost and lift key support metrics."; const href = s ? `/solutions/${s.slug}` : "/integrations";
          return <Link key={slug} href={href} className="rounded-3xl bg-ink2 p-8 transition hover:-translate-y-1 hover:bg-ink3"><p className="eyebrow text-lime">{g}</p><h3 className="mt-3 text-2xl">{t}</h3><p className="mt-3 text-white/70">{d}</p><span className="mt-5 inline-block font-head font-bold text-lime">Learn more →</span></Link>; })}
          <Link href="/solutions" className="grid place-items-center rounded-3xl border border-lime p-8 font-head text-xl font-bold text-lime transition hover:bg-lime hover:text-ink">View all solutions</Link></div>
      </div></section>

      {/* 8 trusted by */}
      <section className="py-20"><div className="wrap text-center"><h2 className="h-md">Trusted by brands delivering exceptional service</h2>
        <div className="mt-10 grid grid-cols-2 gap-x-8 gap-y-6 md:grid-cols-5">{brands.map((b) => <span key={b} className="font-head text-xl font-bold text-ink/45">{b}</span>)}</div></div></section>

      {/* 9 press */}
      <section className="bg-mint2 py-24"><div className="wrap"><h2 className="h-md">Recent press</h2>
        <div className="mt-10 grid gap-6 md:grid-cols-3">{press.map(([o, q, t]) => <figure key={o} className="card"><p className="eyebrow text-teal">{o}</p><blockquote className="mt-4 text-lg">“{q}”</blockquote><figcaption className="mt-4 font-head font-semibold">{t}</figcaption></figure>)}</div></div></section>

      {/* 10 explore */}
      <section className="py-24"><div className="wrap"><div className="flex items-end justify-between"><h2 className="h-md">Explore more from TriageWise</h2><Link href="/resources" className="hidden font-head font-bold underline md:block">View resources</Link></div>
        <div className="mt-10 grid gap-6 md:grid-cols-3"><Link href="/resources" className="card bg-ink text-white"><p className="eyebrow text-lime">Report</p><h3 className="mt-3 text-2xl">2026 AI in Support Benchmark Report</h3><p className="mt-6 font-head font-bold text-lime">Get started today →</p></Link>
          {posts.slice(0, 2).map((p) => <Link key={p.slug} href={`/blog/${p.slug}`} className="card"><p className="eyebrow text-teal">Blog</p><h3 className="mt-3 text-2xl">{p.title}</h3><p className="mt-6 font-head font-bold underline">Read more</p></Link>)}</div></div></section>

      {/* 11 demo form + CTA */}
      <section className="hero-bg text-white"><div className="wrap grid gap-12 py-24 lg:grid-cols-2">
        <div><h2 className="h-lg">Support that's faster, smarter and more human</h2><p className="mt-5 max-w-md text-white/70">Tell us about your queue and we'll show you what automated triage would change.</p></div>
        <div className="rounded-3xl bg-white/5 p-6 ring-1 ring-white/15 md:p-8"><ContactForm kind="demo" dark /></div></div></section>

      {/* 12 still deciding */}
      <section className="py-20"><div className="wrap"><h2 className="h-md">Still deciding? Explore how support teams succeed</h2>
        <div className="mt-10 grid gap-8 md:grid-cols-3">
          {([["By industry", solutions.filter((s) => s.group === "Industry")], ["By role", solutions.filter((s) => s.group === "Role")], ["By moment", solutions.filter((s) => s.group === "Moment")]] as const).map(([t, l]) => (
            <div key={t}><p className="eyebrow mb-3 text-teal">{t}</p><ul className="space-y-2">{l.map((s) => <li key={s.slug}><Link className="underline-offset-4 hover:underline" href={`/solutions/${s.slug}`}>{s.name}</Link></li>)}</ul></div>))}</div></div></section>
      <CtaBand />
    </Shell>
  );
}
