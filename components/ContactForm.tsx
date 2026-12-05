"use client";
import { useState } from "react";
export function ContactForm({ kind = "demo", dark = false }: { kind?: "demo" | "contact" | "support"; dark?: boolean }) {
  const [st, setSt] = useState<"idle" | "busy" | "ok" | "err">("idle"); const [msg, setMsg] = useState("");
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault(); setSt("busy");
    const fd = Object.fromEntries(new FormData(e.currentTarget)); 
    const r = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...fd, kind }) });
    const j = await r.json().catch(() => ({}));
    if (r.ok) { setSt("ok"); setMsg("Thanks! We'll be in touch shortly."); (e.target as HTMLFormElement).reset(); } else { setSt("err"); setMsg(j.error || "Something went wrong. Please try again."); }
  }
  const lc = dark ? "text-white/80" : "";
  return (
    <form onSubmit={submit} className="grid gap-4 text-left" noValidate={false}>
      <div className="grid gap-4 sm:grid-cols-2">
        <div><label className={`label ${lc}`} htmlFor="name">Full name</label><input id="name" name="name" required className="field" /></div>
        <div><label className={`label ${lc}`} htmlFor="email">Work email</label><input id="email" name="email" type="email" required className="field" /></div>
      </div>
      <div><label className={`label ${lc}`} htmlFor="company">Company</label><input id="company" name="company" className="field" /></div>
      <div><label className={`label ${lc}`} htmlFor="message">How can we help?</label><textarea id="message" name="message" rows={4} required minLength={5} className="field" /></div>
      <button disabled={st === "busy"} className="btn-lime w-full disabled:opacity-60">{st === "busy" ? "Sending…" : kind === "demo" ? "Request demo" : "Send message"}</button>
      {st !== "idle" && st !== "busy" && <p role="status" className={st === "ok" ? "text-leaf" : "text-red-500"}>{msg}</p>}
    </form>
  );
}
