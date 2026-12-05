import { getContext } from "@/lib/db";
import { TicketList } from "@/components/TicketList";
export const metadata = { title: "Tickets" };
export default async function P() {
  const { sb, setup } = await getContext();
  const { data } = setup ? { data: [] } : await sb.from("tw_tickets").select("*").order("created_at", { ascending: false }).limit(300);
  return (<div className="max-w-5xl"><h1 className="mb-6 text-[32px]">Tickets</h1><TicketList tickets={(data ?? []) as never} /></div>);
}
