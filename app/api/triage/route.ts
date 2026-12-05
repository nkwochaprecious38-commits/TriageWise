import { NextResponse } from "next/server";
import { z } from "zod";
import { supabaseServer } from "@/lib/supabase/server";
import { triageRules, triageGemini } from "@/lib/triage";
import { isMissingTable } from "@/lib/db";

const Body = z.object({ subject: z.string().trim().min(2).max(200), body: z.string().trim().min(5).max(8000), customer_email: z.string().email().optional().or(z.literal("")) });

export async function POST(req: Request) {
  const sb = await supabaseServer();
  const { data: { user } } = await sb.auth.getUser();
  if (!user) return NextResponse.json({ error: "Please log in." }, { status: 401 });
  const parsed = Body.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: parsed.error.issues[0]?.message ?? "Invalid input" }, { status: 400 });
  const { subject, body, customer_email } = parsed.data;

  // Usage limit: atomic server-side credit consumption.
  const { data: ok, error: cErr } = await sb.rpc("tw_consume_credit");
  if (isMissingTable(cErr)) return NextResponse.json({ error: "Database not set up yet. Run supabase/schema.sql in your Supabase SQL editor.", setupRequired: true }, { status: 503 });
  if (cErr) return NextResponse.json({ error: cErr.message }, { status: 500 });
  if (!ok) return NextResponse.json({ error: "You've used all your triage credits. Upgrade your plan to continue.", limit: true }, { status: 402 });

  const { data: rules } = await sb.from("tw_triage_rules").select("keyword,category,priority,team,enabled");
  let result = triageRules(subject, body, rules ?? []);
  const key = process.env.GEMINI_API_KEY;
  if (key) {
    const g = await triageGemini(subject, body, key);
    if (g) { // rules (user-defined) still win on routing overrides
      const r = triageRules(subject, body, rules ?? []);
      result = r.tags.some((t) => t.startsWith("rule:")) ? { ...g, category: r.category, priority: r.priority, team: r.team, tags: [...new Set([...g.tags, ...r.tags])].slice(0, 8) } : g;
    }
  }
  const { data: ticket, error } = await sb.from("tw_tickets").insert({ user_id: user.id, customer_email: customer_email || null, subject, body, ...result }).select().single();
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  if (result.priority === "urgent") await sb.from("tw_notifications").insert({ user_id: user.id, title: "Urgent ticket routed", body: `${subject} → ${result.team}` });
  return NextResponse.json({ ticket, result });
}
