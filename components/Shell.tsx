import { Nav } from "./Nav"; import { Footer } from "./Footer";
export function Shell({ children }: { children: React.ReactNode }) { return (<><Nav />{children}<Footer /></>); }
export function PageHero({ eyebrow, title, sub, cta = true }: { eyebrow?: string; title: string; sub?: string; cta?: boolean }) {
  return (
    <section className="hero-bg text-white"><div className="wrap py-20 text-center md:py-28">
      {eyebrow && <p className="eyebrow mb-5 text-lime">{eyebrow}</p>}
      <h1 className="h-lg mx-auto max-w-4xl">{title}</h1>
      {sub && <p className="mx-auto mt-6 max-w-2xl text-lg text-white/75">{sub}</p>}
      {cta && <div className="mt-9 flex flex-wrap justify-center gap-3"><a href="/demo" className="btn-light">Request demo</a><a href="/signup" className="btn-lime">Start free</a></div>}
    </div></section>
  );
}
export function CtaBand() {
  return (
    <section className="bg-ink text-white"><div className="wrap py-24 text-center">
      <h2 className="h-lg mx-auto max-w-3xl">Support that's faster, smarter and more human</h2>
      <p className="mx-auto mt-5 max-w-xl text-white/70">Free your team to spend time on the conversations that build relationships.</p>
      <a href="/demo" className="btn-light mt-9">Request a demo</a>
    </div></section>
  );
}
