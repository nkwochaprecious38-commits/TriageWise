import { NextResponse } from "next/server";
import { z } from "zod";
import { createClient } from "@supabase/supabase-js";
import { plans } from "@/lib/content";
// Trusted administrative activation: call after verifying the payment in your Selar dashboard.
// POST /api/admin/activate  Authorization: Bearer $ADMIN_ACTIVATION_SECRET  { claim_id }
const Body = z.object({ claim_id: z.string().uuid(), reject: z.boolean().optional() });
export async function POST(req: Request) {
  const secret = process.env.ADMIN_ACTIVATION_SECRET, svc = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!secret || !svc) return NextResponse.json({ error: "Admin activation not configured." }, { status: 501 });
  if (req.headers.get("authorization") !== `Bearer ${secret}`) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const p = Body.safeParse(await req.json().catch(() => null)); if (!p.success) return NextResponse.json({ error: "claim_id required" }, { status: 400 });
  const db = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, svc, { auth: { persistSession: false } });
  const { data: claim } = await db.from("tw_payment_claims").select("*").eq("id", p.data.claim_id).maybeSingle();
  if (!claim || claim.status !== "pending") return NextResponse.json({ error: "Claim not found or already processed" }, { status: 404 });
  if (p.data.reject) { await db.from("tw_payment_claims").update({ status: "rejected" }).eq("id", claim.id); return NextResponse.json({ ok: true, status: "rejected" }); }
  const plan = plans.find((x) => x.id === claim.plan)!;
  const renews = new Date(Date.now() + 30 * 864e5).toISOString();
  await db.from("tw_profiles").update({ plan: plan.id, credits_limit: plan.credits, credits_used: 0, plan_renews_at: renews }).eq("id", claim.user_id);
  await db.from("tw_payment_claims").update({ status: "verified", verified_at: new Date().toISOString() }).eq("id", claim.id);
  await db.from("tw_notifications").insert({ user_id: claim.user_id, title: `${plan.name} plan activated`, body: `${plan.credits} credits available until ${renews.slice(0, 10)}.` });
  return NextResponse.json({ ok: true, status: "verified" });
}
