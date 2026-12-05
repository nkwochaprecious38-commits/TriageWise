import { redirect } from "next/navigation";
import { getContext } from "@/lib/db";
import { DashShell, SetupBanner } from "@/components/DashShell";
export const dynamic = "force-dynamic";
export default async function L({ children }: { children: React.ReactNode }) {
  const { sb, user, setup } = await getContext(); if (!user) redirect("/login");
  let unread = 0; if (!setup) { const { count } = await sb.from("tw_notifications").select("id", { count: "exact", head: true }).eq("read", false); unread = count ?? 0; }
  return <DashShell email={user.email ?? ""} unread={unread}>{setup && <SetupBanner />}{children}</DashShell>;
}
