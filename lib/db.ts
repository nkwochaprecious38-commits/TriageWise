import { supabaseServer } from "./supabase/server";
import { FREE_CREDITS, plans } from "./content";

export const isMissingTable = (e: { code?: string; message?: string } | null | undefined) =>
  !!e && (e.code === "42P01" || e.code === "PGRST205" || e.code === "PGRST202" || /schema cache|does not exist/i.test(e.message || ""));

export type Profile = { id: string; full_name: string | null; company: string | null; plan: "free" | "starter" | "growth" | "scale"; credits_limit: number; credits_used: number; plan_renews_at: string | null };

export async function getContext() {
  const sb = await supabaseServer();
  const { data: { user } } = await sb.auth.getUser();
  if (!user) return { sb, user: null, profile: null, setup: false };
  let { data: profile, error } = await sb.from("tw_profiles").select("*").eq("id", user.id).maybeSingle();
  if (isMissingTable(error)) return { sb, user, profile: null, setup: true };
  if (!profile) {
    const ins = await sb.from("tw_profiles").insert({ id: user.id, full_name: user.user_metadata?.full_name ?? null, company: user.user_metadata?.company ?? null, plan: "free", credits_limit: FREE_CREDITS, credits_used: 0 }).select().maybeSingle();
    profile = ins.data;
    if (ins.data) await sb.from("tw_notifications").insert({ user_id: user.id, title: "Welcome to TriageWise", body: `You have ${FREE_CREDITS} free triage credits. Try the Triage workspace.` });
  }
  return { sb, user, profile: profile as Profile | null, setup: false };
}
export const planName = (id: string) => (id === "free" ? "Free" : plans.find((p) => p.id === id)?.name ?? id);
