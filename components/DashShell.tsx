import Link from "next/link";
import { Logo } from "./Logo";
import { Gauge, Inbox, Sparkles, BarChart3, ListChecks, BookOpen, CreditCard, Settings, Bell } from "lucide-react";
const nav = [["/dashboard", "Overview", Gauge], ["/dashboard/triage", "Triage workspace", Sparkles], ["/dashboard/tickets", "Tickets", Inbox], ["/dashboard/insights", "Insights", BarChart3], ["/dashboard/rules", "Routing rules", ListChecks], ["/dashboard/knowledge", "Knowledge base", BookOpen], ["/dashboard/notifications", "Notifications", Bell], ["/dashboard/billing", "Billing & usage", CreditCard], ["/dashboard/settings", "Settings", Settings]] as const;
export function DashShell({ children, email, unread }: { children: React.ReactNode; email: string; unread: number }) {
  return (
    <div className="min-h-screen lg:grid lg:grid-cols-[260px_1fr]">
      <aside className="bg-ink text-white lg:sticky lg:top-0 lg:h-screen">
        <div className="flex items-center justify-between px-5 py-5 lg:block"><Logo />
          <form action="/auth/signout" method="post" className="lg:hidden"><button className="text-sm text-lime underline">Log out</button></form></div>
        <nav className="flex gap-1 overflow-x-auto px-3 pb-3 lg:block lg:space-y-1 lg:overflow-visible">
          {nav.map(([h, l, I]) => (<Link key={h} href={h} className="flex shrink-0 items-center gap-3 rounded-xl px-3 py-2.5 text-[14px] text-white/80 transition hover:bg-ink2 hover:text-white"><I size={17} />{l}{l === "Notifications" && unread > 0 && <span className="rounded-full bg-lime px-2 text-[11px] font-bold text-ink">{unread}</span>}</Link>))}
        </nav>
        <div className="mt-6 hidden px-5 text-[12px] text-white/50 lg:block"><p className="truncate">{email}</p>
          <form action="/auth/signout" method="post"><button className="mt-2 text-lime underline">Log out</button></form></div>
      </aside>
      <main className="min-w-0 p-5 md:p-10">{children}</main>
    </div>
  );
}
export function SetupBanner() {
  return <div className="mb-6 rounded-2xl border border-orange-300 bg-orange-50 p-5 text-orange-900"><b>Database not set up.</b> Run <code>supabase/schema.sql</code> once in your Supabase SQL editor, then refresh. Until then, saving tickets, rules and usage tracking are unavailable.</div>;
}
