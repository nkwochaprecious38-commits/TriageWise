import { z } from "zod";

export const CATEGORIES = ["Billing", "Technical issue", "Account access", "Shipping & orders", "Refund / return", "Feature request", "Security", "General question"] as const;
export const TEAMS: Record<string, string> = {
  "Billing": "Billing team", "Technical issue": "Tier 2 support", "Account access": "Account team", "Shipping & orders": "Fulfilment team",
  "Refund / return": "Billing team", "Feature request": "Product feedback", "Security": "Security on-call", "General question": "Tier 1 support",
};
export const PRIORITIES = ["low", "normal", "high", "urgent"] as const;
export const SENTIMENTS = ["positive", "neutral", "negative"] as const;

export const TriageResult = z.object({
  category: z.enum(CATEGORIES),
  priority: z.enum(PRIORITIES),
  sentiment: z.enum(SENTIMENTS),
  confidence: z.number().min(0).max(1),
  team: z.string(),
  tags: z.array(z.string()).max(8),
  summary: z.string(),
  suggested_reply: z.string(),
  engine: z.enum(["rules", "gemini"]),
});
export type TriageResult = z.infer<typeof TriageResult>;

export type Rule = { id?: string; keyword: string; category?: string | null; priority?: string | null; team?: string | null; enabled?: boolean };

const KW: Record<string, string[]> = {
  "Billing": ["invoice", "charge", "charged", "billing", "payment", "subscription", "card", "receipt", "price", "overcharged"],
  "Technical issue": ["error", "bug", "crash", "broken", "not working", "doesn't work", "cannot load", "slow", "timeout", "500", "failed", "is down", "are down", "went down", "outage", "not loading", "unavailable", "unreachable", "can't load"],
  "Account access": ["password", "login", "log in", "sign in", "locked", "2fa", "reset", "cannot access", "can't access", "verification"],
  "Shipping & orders": ["order", "shipping", "delivery", "tracking", "package", "arrived", "delayed", "courier"],
  "Refund / return": ["refund", "return", "money back", "cancel", "exchange", "chargeback"],
  "Feature request": ["feature", "would be great", "please add", "suggestion", "wish", "integrate", "request"],
  "Security": ["hacked", "breach", "unauthorized", "unauthorised", "phishing", "stolen", "fraud", "compromised", "vulnerability"],
};
const URGENT = ["outage", "down for", "production", "urgent", "asap", "immediately", "hacked", "breach", "unauthorized", "fraud", "lawsuit", "legal action"];
const HIGH = ["cannot", "can't", "unable", "blocked", "deadline", "charged twice", "double charged", "refund", "angry", "third time", "again"];
const NEG = ["angry", "terrible", "awful", "worst", "unacceptable", "frustrated", "disappointed", "ridiculous", "useless", "furious", "still waiting", "third time", "!!"];
const POS = ["thanks", "thank you", "great", "love", "awesome", "appreciate", "happy", "helpful"];

const REPLIES: Record<string, string> = {
  "Billing": "Thanks for flagging this. I've looked at the billing details on your account and will confirm the charge and any correction within one business day.",
  "Technical issue": "Sorry you're running into this. Could you share the steps that lead to the error and a screenshot if possible? Meanwhile our technical team has been alerted.",
  "Account access": "I can help you get back in. Use the reset link on the sign-in page; if that email doesn't arrive in five minutes, reply here and we'll verify your identity manually.",
  "Shipping & orders": "Thanks for your patience. I'm checking the carrier status for your order and will send you an update with the latest tracking details shortly.",
  "Refund / return": "I'm sorry this didn't work out. I've started a review of your request and will confirm the refund or return label by email.",
  "Feature request": "Thank you for the suggestion. I've logged it with our product team along with how many customers ask for the same thing.",
  "Security": "Thank you for reporting this. We've escalated to our security on-call right away. Please change your password now and do not click any suspicious links.",
  "General question": "Thanks for getting in touch. Here's what I found, and a teammate will follow up if anything is unclear.",
};

const has = (t: string, w: string) => t.includes(w);

export function triageRules(subject: string, body: string, rules: Rule[] = []): TriageResult {
  const text = `${subject} ${body}`.toLowerCase();
  const scores = Object.entries(KW).map(([cat, ws]) => [cat, ws.filter((w) => has(text, w)).length] as const).sort((a, b) => b[1] - a[1]);
  let category: string = scores[0][1] > 0 ? scores[0][0] : "General question";
  const hit = scores[0][1];
  let priority: string = URGENT.some((w) => has(text, w)) ? "urgent" : HIGH.some((w) => has(text, w)) ? "high" : category === "Feature request" || category === "General question" ? "low" : "normal";
  if (category === "Security") priority = "urgent";
  const neg = NEG.filter((w) => has(text, w)).length, pos = POS.filter((w) => has(text, w)).length;
  const sentiment = neg > pos ? "negative" : pos > neg ? "positive" : "neutral";
  if (sentiment === "negative" && priority === "normal") priority = "high";
  let team: string = TEAMS[category];
  const tags = new Set<string>();
  if (sentiment === "negative") tags.add("at-risk");
  if (priority === "urgent") tags.add("escalate");
  scores.filter(([, n]) => n > 0).slice(0, 3).forEach(([c]) => tags.add(c.toLowerCase().replace(/[^a-z]+/g, "-")));
  for (const r of rules) {
    if (r.enabled === false || !r.keyword) continue;
    if (has(text, r.keyword.toLowerCase())) {
      if (r.category) category = r.category;
      if (r.priority) priority = r.priority;
      team = r.team || (r.category ? TEAMS[r.category] ?? team : team);
      tags.add(`rule:${r.keyword.toLowerCase()}`);
    }
  }
  const confidence = Math.min(0.97, 0.5 + hit * 0.14 + (rules.length ? 0.03 : 0));
  const first = body.trim().split(/(?<=[.!?])\s+/)[0] ?? "";
  return {
    category: category as TriageResult["category"], priority: priority as TriageResult["priority"], sentiment, confidence: Math.round(confidence * 100) / 100,
    team, tags: [...tags].slice(0, 8), summary: first.length > 160 ? first.slice(0, 157) + "…" : first || subject,
    suggested_reply: REPLIES[category] ?? REPLIES["General question"], engine: "rules",
  };
}

export async function triageGemini(subject: string, body: string, apiKey: string): Promise<TriageResult | null> {
  const prompt = `You triage customer support tickets. Return JSON only with keys: category (one of ${CATEGORIES.join(", ")}), priority (low|normal|high|urgent), sentiment (positive|neutral|negative), confidence (0-1), tags (array of short strings), summary (one sentence), suggested_reply (2-3 polite sentences, do not promise specific refunds).\n\nSubject: ${subject}\nBody: ${body}`;
  try {
    const r = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${apiKey}`, {
      method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ contents: [{ parts: [{ text: prompt }] }], generationConfig: { responseMimeType: "application/json", temperature: 0.2 } }),
      signal: AbortSignal.timeout(15000),
    });
    if (!r.ok) return null;
    const j = await r.json();
    const raw = JSON.parse(j.candidates?.[0]?.content?.parts?.[0]?.text ?? "{}");
    const parsed = TriageResult.safeParse({ ...raw, team: TEAMS[raw.category] ?? "Tier 1 support", engine: "gemini" });
    return parsed.success ? parsed.data : null;
  } catch { return null; }
}
