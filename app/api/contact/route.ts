import { NextResponse } from "next/server";
import { z } from "zod";
import { supabaseServer } from "@/lib/supabase/server";
import { isMissingTable } from "@/lib/db";
const Body = z.object({ kind: z.enum(["demo", "contact", "support"]).default("contact"), name: z.string().trim().min(1).max(120), email: z.string().email(), company: z.string().max(160).optional(), message: z.string().trim().min(5).max(4000) });
export async function POST(req: Request) {
  const p = Body.safeParse(await req.json().catch(() => null));
  if (!p.success) return NextResponse.json({ error: p.error.issues[0]?.message ?? "Invalid input" }, { status: 400 });
  const sb = await supabaseServer();
  const { error } = await sb.from("tw_contact_requests").insert(p.data);
  if (isMissingTable(error)) return NextResponse.json({ error: "Messages can't be saved until the database schema is installed." }, { status: 503 });
  if (error) return NextResponse.json({ error: "Could not send your message." }, { status: 500 });
  return NextResponse.json({ ok: true });
}
