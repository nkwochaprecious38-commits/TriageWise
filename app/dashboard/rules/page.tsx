import { getContext } from "@/lib/db"; import { RuleManager } from "@/components/Crud";
export const metadata = { title: "Routing rules" };
export default async function P() { const { sb, user, setup } = await getContext(); const { data } = setup ? { data: [] } : await sb.from("tw_triage_rules").select("*").order("created_at", { ascending: false });
  return (<div className="max-w-4xl"><h1 className="text-[32px]">Routing rules</h1><p className="mb-6 text-ink/60">Keyword rules run after classification and win on category, priority and team.</p><RuleManager rules={(data ?? []) as never} userId={user!.id} /></div>); }
