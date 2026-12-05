import { getContext } from "@/lib/db"; import { KbManager } from "@/components/Crud";
export const metadata = { title: "Knowledge base" };
export default async function P() { const { sb, user, setup } = await getContext(); const { data } = setup ? { data: [] } : await sb.from("tw_knowledge_articles").select("*").order("created_at", { ascending: false });
  return (<div className="max-w-4xl"><h1 className="text-[32px]">Knowledge base</h1><p className="mb-6 text-ink/60">Your own reference articles, kept private to your workspace.</p><KbManager items={(data ?? []) as never} userId={user!.id} /></div>); }
