# TriageWise

AI triage for customer support: classify, prioritise, route and draft replies for tickets. Next.js 15 · React 19 · TypeScript · Tailwind 3 · Supabase.

## Setup
1. `npm install`
2. Copy `.env.example` to `.env.local` and fill it in (never commit it).
3. **Run `supabase/schema.sql` once in the Supabase SQL editor.** Every object is prefixed `tw_` and nothing on `auth.users` is touched, so it is safe in a shared project. Until it is run the dashboard shows a "Database not set up" banner.
4. `npm run dev`

## Environment variables
| Name | Where | Purpose |
|---|---|---|
| `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY` | client+server | Auth and RLS-protected data |
| `SUPABASE_SERVICE_ROLE_KEY` | **server only** | Payment activation route |
| `ADMIN_ACTIVATION_SECRET` | server only | Bearer secret for `/api/admin/activate` |
| `GEMINI_API_KEY` | server only, optional | Enables Gemini classification; otherwise the deterministic rules engine runs |
| `NEXT_PUBLIC_PAYLINK_STARTER/GROWTH/SCALE` | client | Selar links ($47 / $57 / $97) |

## Payments
Selar checkout is opened from Billing. A redirect never activates a plan: the user submits their order reference (`tw_payment_claims`, status `pending`). After you verify the order in Selar, call
`POST /api/admin/activate` with `Authorization: Bearer $ADMIN_ACTIVATION_SECRET` and `{ "claim_id": "<uuid>" }` (add `"reject": true` to reject). This sets plan, credit limit and renewal date. Clients cannot change those columns (DB trigger).

## What is implemented
- Public site: home (12 sections), 5 agent pages, 5 channel pages, 18 solution pages, platform, integrations, security, pricing, about, customers, blog (+posts), webinars, resources, FAQ, support, contact, demo, legal.
- Auth: sign-up, log-in, log-out, password recovery, protected `/dashboard` (middleware), session refresh.
- App: overview, triage workspace, tickets (search, filter, status, delete, CSV export), insights, routing rules, knowledge base, notifications, billing & usage, settings.
- Triage: Zod-validated API, atomic server-side credit limit, user rules override, optional Gemini.

## Known limitations (honest list)
- Reference-site audit covered the homepage, nav/footer and design tokens; inner pages of the reference were not individually inspected, so inner pages follow the same design system and the reference's information architecture rather than a page-by-page copy.
- No pixel-level visual diff has been run; hero art is CSS, not the reference's imagery. Customer names, press quotes and stats are illustrative placeholders, not real claims.
- Helpdesk connectors (Zendesk etc.) are not built; tickets enter via the dashboard.
- Voice channel and the QA/Insights agents are product pages and dashboard summaries (insights are computed from stored tickets); there is no real voice or per-agent QA scoring engine.
- Gemini path is untested (no key supplied). Selar payments untested end to end.
- Password-reset email needs a real, deliverable address and Supabase email settings.
- `supabase/schema.sql` has not yet been executed against the project (no DB credentials available to the build).

