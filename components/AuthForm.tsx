"use client";
import Link from "next/link";
import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { supabaseBrowser } from "@/lib/supabase/client";
import { Logo } from "./Logo";

type Mode = "login" | "signup" | "forgot" | "reset";
const copy = {
  login: { t: "Welcome back", b: "Log in" }, signup: { t: "Create your account", b: "Create account" },
  forgot: { t: "Reset your password", b: "Send reset link" }, reset: { t: "Choose a new password", b: "Update password" },
};
export function AuthForm({ mode }: { mode: Mode }) {
  const r = useRouter(); const sp = useSearchParams();
  const [err, setErr] = useState(""); const [ok, setOk] = useState(""); const [busy, setBusy] = useState(false);
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault(); setErr(""); setOk(""); setBusy(true);
    const f = new FormData(e.currentTarget); const email = String(f.get("email") || ""); const password = String(f.get("password") || "");
    const sb = supabaseBrowser();
    try {
      if (mode === "signup") {
        if (password.length < 8) throw new Error("Password must be at least 8 characters.");
        const { data, error } = await sb.auth.signUp({ email, password, options: { data: { full_name: String(f.get("name") || ""), company: String(f.get("company") || "") }, emailRedirectTo: `${location.origin}/auth/callback` } });
        if (error) throw error;
        if (data.session) { r.replace(`/dashboard${sp.get("plan") ? "/billing?plan=" + sp.get("plan") : ""}`); r.refresh(); }
        else setOk("Check your email to confirm your account, then log in.");
      } else if (mode === "login") {
        const { error } = await sb.auth.signInWithPassword({ email, password });
        if (error) throw error;
        r.replace(sp.get("next") || "/dashboard"); r.refresh();
      } else if (mode === "forgot") {
        const { error } = await sb.auth.resetPasswordForEmail(email, { redirectTo: `${location.origin}/auth/callback?next=/reset-password` });
        if (error) throw error; setOk("If that email has an account, a reset link is on its way.");
      } else {
        if (password.length < 8) throw new Error("Password must be at least 8 characters.");
        const { error } = await sb.auth.updateUser({ password }); if (error) throw error;
        setOk("Password updated. Redirecting…"); setTimeout(() => { r.replace("/dashboard"); r.refresh(); }, 900);
      }
    } catch (x) { setErr(x instanceof Error ? x.message : "Something went wrong."); } finally { setBusy(false); }
  }
  return (
    <main className="grid min-h-screen lg:grid-cols-2">
      <div className="hero-bg hidden flex-col justify-between p-12 text-white lg:flex">
        <Logo /><div><h2 className="h-md max-w-md">Every ticket to the right team, first time.</h2><p className="mt-4 max-w-md text-white/70">Triage, route and answer support tickets with AI that explains its confidence.</p></div><p className="text-[13px] text-white/50">Smarter Support. Happier Customers.</p>
      </div>
      <div className="grid place-items-center px-5 py-12">
        <div className="w-full max-w-md">
          <div className="mb-8 lg:hidden"><Logo dark /></div>
          <h1 className="text-[34px]">{copy[mode].t}</h1>
          <form onSubmit={submit} className="mt-8 space-y-4">
            {mode === "signup" && (<><div><label className="label" htmlFor="name">Full name</label><input id="name" name="name" required className="field" autoComplete="name" /></div>
              <div><label className="label" htmlFor="company">Company</label><input id="company" name="company" className="field" autoComplete="organization" /></div></>)}
            {mode !== "reset" && <div><label className="label" htmlFor="email">Email</label><input id="email" name="email" type="email" required className="field" autoComplete="email" /></div>}
            {mode !== "forgot" && <div><label className="label" htmlFor="password">{mode === "reset" ? "New password" : "Password"}</label><input id="password" name="password" type="password" required minLength={mode === "login" ? 1 : 8} className="field" autoComplete={mode === "login" ? "current-password" : "new-password"} /></div>}
            {err && <p role="alert" className="rounded-xl bg-red-50 px-4 py-3 text-red-700">{err}</p>}
            {ok && <p role="status" className="rounded-xl bg-mint2 px-4 py-3 text-ink">{ok}</p>}
            <button disabled={busy} className="btn-dark w-full disabled:opacity-60">{busy ? "Please wait…" : copy[mode].b}</button>
          </form>
          <div className="mt-6 space-y-2 text-[14px] text-ink/70">
            {mode === "login" && <><p><Link className="underline" href="/forgot-password">Forgot your password?</Link></p><p>New here? <Link className="font-semibold underline" href="/signup">Create an account</Link></p></>}
            {mode === "signup" && <p>Already registered? <Link className="font-semibold underline" href="/login">Log in</Link></p>}
            {(mode === "forgot" || mode === "reset") && <p><Link className="underline" href="/login">Back to log in</Link></p>}
          </div>
        </div>
      </div>
    </main>
  );
}
