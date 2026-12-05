"use client";
import { useState } from "react"; import { useRouter } from "next/navigation"; import { supabaseBrowser } from "@/lib/supabase/client";
export function SettingsForm({ id, name, company }: { id: string; name: string; company: string }) {
  const r = useRouter(); const [m, setM] = useState(""); const [e, setE] = useState("");
  async function prof(ev: React.FormEvent<HTMLFormElement>) { ev.preventDefault(); const f = new FormData(ev.currentTarget); setM(""); setE("");
    const { error } = await supabaseBrowser().from("tw_profiles").update({ full_name: String(f.get("name")), company: String(f.get("company")) }).eq("id", id); if (error) setE(error.message); else { setM("Profile saved."); r.refresh(); } }
  async function pw(ev: React.FormEvent<HTMLFormElement>) { ev.preventDefault(); const f = new FormData(ev.currentTarget); setM(""); setE(""); const p = String(f.get("password"));
    if (p.length < 8) return setE("Password must be at least 8 characters."); const { error } = await supabaseBrowser().auth.updateUser({ password: p }); if (error) setE(error.message); else { setM("Password updated."); ev.currentTarget.reset(); } }
  return (<div className="space-y-6"><form onSubmit={prof} className="card space-y-4"><h2 className="text-xl">Profile</h2><div><label className="label" htmlFor="n">Full name</label><input id="n" name="name" defaultValue={name} className="field" /></div><div><label className="label" htmlFor="c">Company</label><input id="c" name="company" defaultValue={company} className="field" /></div><button className="btn-dark">Save profile</button></form>
    <form onSubmit={pw} className="card space-y-4"><h2 className="text-xl">Change password</h2><div><label className="label" htmlFor="p">New password</label><input id="p" name="password" type="password" minLength={8} required className="field" autoComplete="new-password" /></div><button className="btn-dark">Update password</button></form>
    {m && <p role="status" className="text-leaf">{m}</p>}{e && <p role="alert" className="text-red-600">{e}</p>}</div>);
}
