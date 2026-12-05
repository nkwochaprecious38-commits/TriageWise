import { NextResponse } from "next/server";
import { z } from "zod";
import { supabaseServer } from "@/lib/supabase/server";
import { isMissingTable } from "@/lib/db";
const Body = z.object({ plan: z.enum(["starter", "growth", "scale"]), order_ref: z.string().trim().min(4).max(80) });
// A claim is NOT activation. It only tells the admin which Selar order to verify.
export async function POST(req: Request) {
  const sb = await supabaseServer(); const { data: { user } } = await sb.auth.getUser();
  if (!user) return NextResponse.json({ error: "Please log in." }, { status: 401 });
  const p = Body.safeParse(await req.json().catch(() => null)); if (!p.success) return NextResponse.json({ error: "Enter the plan and your Selar order reference." }, { status: 400 });
  const { error } = await sb.from("tw_payment_claims").insert({ user_id: user.id, ...p.data, status: "pending" });
  if (isMissingTable(error)) return NextResponse.json({ error: "Database not set up yet." }, { status: 503 });
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  await sb.from("tw_notifications").insert({ user_id: user.id, title: "Payment under review", body: `Order ${p.data.order_ref} for ${p.data.plan} is awaiting verification.` });
  return NextResponse.json({ ok: true });
}
