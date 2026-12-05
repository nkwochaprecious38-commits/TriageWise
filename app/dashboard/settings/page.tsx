import { getContext } from "@/lib/db"; import { SettingsForm } from "@/components/SettingsForm";
export const metadata = { title: "Settings" };
export default async function P() { const { user, profile } = await getContext();
  return (<div className="max-w-2xl"><h1 className="mb-1 text-[32px]">Settings</h1><p className="mb-6 text-ink/60">{user?.email}</p><SettingsForm id={user!.id} name={profile?.full_name ?? ""} company={profile?.company ?? ""} /></div>); }
