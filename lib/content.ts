export const BRAND = "TriageWise";

export type Agent = { slug: string; name: string; tag: string; short: string; headline: string; body: string; bullets: [string, string][]; stats: [string, string][] };

export const agents: Agent[] = [
  { slug: "discover", name: "Insight Agent", tag: "Fix knowledge gaps instantly", short: "Find the gaps behind repeat tickets.",
    headline: "Spot the gaps before they turn into tickets",
    body: "Insight Agent reads every conversation, clusters what customers keep asking and shows exactly which help articles are missing, outdated or contradicting each other.",
    bullets: [["Topic clustering", "Groups thousands of tickets into themes ranked by volume and cost."], ["Gap detection", "Flags questions your help center can't answer today."], ["Draft articles", "Generates a first-draft article from resolved tickets for an editor to approve."], ["Impact tracking", "Shows deflection gained after each published fix."]],
    stats: [["31%", "fewer repeat contacts"], ["4 hrs", "to first insight report"], ["120+", "gap suggestions per month"]] },
  { slug: "solve", name: "Resolve Agent", tag: "Solve customer issues end-to-end", short: "Answer and act across chat and email.",
    headline: "Resolve issues end to end, not just reply",
    body: "Resolve Agent answers from your knowledge base and past tickets, follows your policies, and hands over to a person with full context when it should.",
    bullets: [["Grounded answers", "Every reply cites the article or ticket it came from."], ["Policy-aware actions", "Refund limits, eligibility and tone are set by you."], ["Smart handoff", "Escalates with a summary, sentiment and suggested next step."], ["Confidence thresholds", "Only sends when confidence clears the bar you set."]],
    stats: [["Up to 80%", "ticket deflection"], ["24/7", "coverage"], ["< 5 sec", "first reply"]] },
  { slug: "triage", name: "Triage Agent", tag: "Get every ticket to the right team", short: "Classify, prioritize and route automatically.",
    headline: "Get every ticket to the right person, first time",
    body: "Triage Agent labels category, urgency, sentiment and language on arrival, then routes to the best queue before an agent opens the ticket.",
    bullets: [["Pre-built and custom models", "Start with proven categories, then add your own."], ["Priority scoring", "Outage, billing and security signals jump the queue."], ["Auto-tagging", "Consistent tags that make reporting trustworthy."], ["Routing rules", "Map categories to teams, skills and SLAs."]],
    stats: [["90%", "classification accuracy"], ["-50%", "time to resolution"], ["0 clicks", "to route a ticket"]] },
  { slug: "qa", name: "QA Agent", tag: "Score 100% of human agent tickets", short: "Review every conversation, not a sample.",
    headline: "Review every conversation instead of a 2% sample",
    body: "QA Agent scores tone, accuracy, empathy and policy compliance on every ticket and surfaces coaching moments for team leads.",
    bullets: [["Custom scorecards", "Define what good looks like for your team."], ["Coaching queue", "Surfaces the five conversations worth reviewing."], ["Compliance checks", "Catches missing disclosures and risky promises."], ["Trend reporting", "Track quality by agent, team and topic over time."]],
    stats: [["100%", "ticket coverage"], ["12x", "faster QA cycles"], ["+18%", "average CSAT lift"]] },
  { slug: "copilot", name: "Copilot", tag: "Empower human agents", short: "Suggested replies inside the helpdesk.",
    headline: "Give every agent a teammate who read the whole history",
    body: "Copilot summarises long threads, drafts replies in your voice and recommends next steps, all without leaving the helpdesk.",
    bullets: [["Thread summaries", "Long conversations condensed to three lines."], ["Reply drafts", "Editable drafts grounded in your knowledge base."], ["Next-step prompts", "Checklists based on how similar tickets were solved."], ["Tone tools", "Rewrite for warmth, brevity or clarity."]],
    stats: [["-35%", "handle time"], ["2x", "faster onboarding"], ["96%", "draft acceptance"]] },
];

export type Channel = { slug: string; name: string; short: string; headline: string; body: string; points: string[] };
export const channels: Channel[] = [
  { slug: "chat", name: "Chat", short: "Deliver instant, accurate answers", headline: "Instant answers in live chat", body: "Embed TriageWise in your website or app chat so customers get grounded answers in seconds, with a seamless handoff when a person is needed.", points: ["Web and in-app widget", "Conversation memory", "Live handoff with context"] },
  { slug: "email", name: "Email", short: "Resolve emails automatically", headline: "Work through the inbox automatically", body: "Classify, answer and route inbound email, including long threads and attachments, directly inside your existing helpdesk.", points: ["Thread-aware replies", "Signature and quote stripping", "Auto-merge duplicates"] },
  { slug: "voice", name: "Voice", short: "Real-time AI call resolution", headline: "Resolve calls in real time", body: "Handle common calls end to end with natural voice, then transfer to an agent with a transcript and summary.", points: ["Low-latency speech", "Warm transfer with transcript", "After-call summaries"] },
  { slug: "headless", name: "Headless", short: "Embed AI into your systems", headline: "Use the engine inside your own product", body: "Call classification, retrieval and resolution through an API and build the experience you want.", points: ["REST API", "Webhooks", "Per-tenant configuration"] },
  { slug: "slack", name: "Slack", short: "Instant in-workflow support", headline: "Support where your team already works", body: "Let employees and shared-channel customers get answers and open tickets without leaving Slack.", points: ["Shared channel support", "Ticket creation from threads", "Escalation alerts"] },
];

export type Solution = { slug: string; name: string; group: "Role" | "Industry" | "Moment"; short: string; headline: string; body: string; points: string[] };
export const solutions: Solution[] = [
  { slug: "cx-teams", name: "CX Teams", group: "Role", short: "Lead a support organisation that scales without extra headcount.", headline: "Scale support without scaling headcount", body: "Give CX leaders one view of volume, quality and cost, plus agents that absorb the repetitive work.", points: ["Executive dashboards", "Cost-per-ticket tracking", "Staffing forecasts"] },
  { slug: "support-agents", name: "Support Agents", group: "Role", short: "Resolve issues faster with context on every ticket.", headline: "Spend your day on the hard conversations", body: "Pre-sorted queues, summaries and suggested replies remove the busywork so agents can focus on people.", points: ["Pre-sorted queues", "One-click drafts", "Shortcuts for common fixes"] },
  { slug: "operations", name: "Operations", group: "Role", short: "Streamline routing, SLAs and volume.", headline: "Run support operations on rails", body: "Keep queues balanced, SLAs visible and routing rules in one place.", points: ["SLA alerts", "Skill-based routing", "Backlog forecasting"] },
  { slug: "security-it", name: "Security & IT", group: "Role", short: "Review data handling, access and compliance.", headline: "Security teams can say yes", body: "Role-based access, row-level isolation and an auditable record of every automated decision.", points: ["Tenant isolation", "Audit logs", "PII redaction"] },
  { slug: "engineering", name: "Engineering", group: "Role", short: "Fewer pings from support, cleaner bug reports.", headline: "Bug reports engineers can act on", body: "Auto-detect bug tickets, attach reproduction details and route to the right on-call.", points: ["Bug detection", "Repro extraction", "Issue-tracker links"] },
  { slug: "product", name: "Product", group: "Role", short: "Turn feedback into a ranked backlog.", headline: "Hear what customers actually say", body: "Cluster feedback by theme and see which requests are growing.", points: ["Feature request clustering", "Churn-risk themes", "Voice-of-customer reports"] },
  { slug: "saas", name: "SaaS", group: "Industry", short: "Fast answers for fast-moving products.", headline: "Support for products that ship weekly", body: "Keep answers current with release notes, plan-aware replies and in-app help.", points: ["Plan-aware answers", "Release-note sync", "Onboarding help"] },
  { slug: "ecommerce", name: "Ecommerce & Retail", group: "Industry", short: "Orders, returns and delivery handled instantly.", headline: "Handle peak season without panic", body: "Order status, returns and exchanges resolved automatically, even on the busiest days.", points: ["Order lookup", "Returns workflows", "Peak-season scaling"] },
  { slug: "fintech", name: "Fintech", group: "Industry", short: "Careful automation for regulated money questions.", headline: "Automate carefully where it matters", body: "Strict guardrails, redaction and escalation for sensitive financial questions.", points: ["Compliance guardrails", "Fraud escalation", "Redaction"] },
  { slug: "health-wellness", name: "Health, Wellness & Fitness", group: "Industry", short: "Friendly support for members and patients.", headline: "Support members, not just tickets", body: "Handle bookings, memberships and billing with a tone that fits wellness brands.", points: ["Booking help", "Membership changes", "Safe-escalation rules"] },
  { slug: "mobile-apps", name: "Mobile Apps", group: "Industry", short: "In-app help and store review follow-up.", headline: "Help users inside the app", body: "Answer in-app, triage store reviews and catch crashes early.", points: ["In-app messaging", "Review triage", "Crash-report routing"] },
  { slug: "education", name: "Education", group: "Industry", short: "Students and staff answered all term long.", headline: "Answer at the start-of-term rush", body: "Enrolment, access and billing questions resolved at scale.", points: ["Seasonal surge handling", "Multi-language", "Accessibility-first"] },
  { slug: "engage", name: "Engage", group: "Moment", short: "Greet visitors with helpful answers.", headline: "Engage visitors the moment they have a question", body: "Turn pre-sale questions into conversations.", points: ["Proactive prompts", "Lead capture", "Product Q&A"] },
  { slug: "expand", name: "Expand", group: "Moment", short: "Spot upgrade signals in support threads.", headline: "Find expansion in everyday conversations", body: "Surface upgrade interest for account teams.", points: ["Upsell signals", "Account alerts", "Usage-based nudges"] },
  { slug: "retain", name: "Retain", group: "Moment", short: "Catch churn risk early.", headline: "Catch churn before the cancel button", body: "Detect frustration and route at-risk customers to senior staff.", points: ["Sentiment tracking", "Save playbooks", "Escalation rules"] },
  { slug: "qualify", name: "Qualify", group: "Moment", short: "Sort leads from support noise.", headline: "Qualify without a form", body: "Capture intent in conversation and pass it to sales.", points: ["Intent scoring", "CRM sync", "Routing to reps"] },
  { slug: "enable", name: "Enable", group: "Moment", short: "Train new agents with real cases.", headline: "Ramp new agents in days", body: "Use resolved tickets as living training material.", points: ["Case libraries", "Guided practice", "Coaching feedback"] },
  { slug: "support", name: "Support", group: "Moment", short: "The everyday queue, handled.", headline: "Everyday support, handled", body: "Faster first response and cleaner handoffs across the queue.", points: ["Queue hygiene", "SLA tracking", "Self-serve answers"] },
];

export const integrations = ["Zendesk", "Salesforce Service Cloud", "Freshdesk", "Intercom", "HubSpot", "Help Scout", "Gorgias", "Front", "Slack", "Jira", "Shopify", "Notion"];

export type Plan = { id: "free" | "starter" | "growth" | "scale"; name: string; price: string; period: string; blurb: string; credits: number; link?: string; features: string[]; popular?: boolean };
export const plans: Plan[] = [
  { id: "starter", name: "Starter", price: "$47", period: "/month", blurb: "For small teams starting to automate triage.", credits: 500, link: process.env.NEXT_PUBLIC_PAYLINK_STARTER || "https://selar.com/47plan?currency=USD", features: ["500 triaged tickets / month", "Triage + Copilot agents", "Rules engine (10 rules)", "Email support"] },
  { id: "growth", name: "Growth", price: "$57", period: "/month", blurb: "For growing teams that want insight and automation.", credits: 2500, popular: true, link: process.env.NEXT_PUBLIC_PAYLINK_GROWTH || "https://selar.com/57plan?currency=USD", features: ["2,500 triaged tickets / month", "All agents including Insights", "Unlimited rules", "Priority support", "CSV import and export"] },
  { id: "scale", name: "Scale", price: "$97", period: "/month", blurb: "For high-volume support organisations.", credits: 10000, link: process.env.NEXT_PUBLIC_PAYLINK_SCALE || "https://selar.com/97plan?currency=USD", features: ["10,000 triaged tickets / month", "QA scoring on every ticket", "Custom categories and SLAs", "Dedicated onboarding", "Audit log"] },
];
export const FREE_CREDITS = 25;

export const faqs: [string, string][] = [
  ["Does TriageWise replace our helpdesk?", "No. It sits next to the tools you already use, classifying and routing tickets and drafting answers."],
  ["How does it learn about our business?", "You add knowledge articles and routing rules. Triage uses them to ground every suggestion."],
  ["Is customer data used to train shared models?", "No. Your tickets are stored in your own isolated workspace and protected by row-level security."],
  ["What happens when the AI is unsure?", "It returns a low confidence score and the ticket goes to a human queue instead of being auto-answered."],
  ["How does billing work?", "Plans are paid through Selar. After payment, your plan is activated once the order is verified."],
  ["Can I cancel at any time?", "Yes. Your plan stays active until the end of the paid period."],
];

export const posts = [
  { slug: "triage-playbook", title: "A practical playbook for ticket triage", tag: "Guide", date: "2026-11-12", body: "Good triage starts with a short list of categories that map to real teams. Add urgency signals, then measure misroutes weekly." },
  { slug: "deflection-vs-resolution", title: "Deflection is not resolution", tag: "Opinion", date: "2026-10-28", body: "A closed chat is not a solved problem. Track repeat contacts within seven days alongside deflection." },
  { slug: "priority-signals", title: "Seven signals that should raise ticket priority", tag: "Guide", date: "2026-10-05", body: "Outage language, payment failure, security words, VIP accounts, repeated contacts, negative sentiment and deadlines." },
  { slug: "knowledge-gaps", title: "Finding knowledge gaps in your own tickets", tag: "How-to", date: "2026-09-19", body: "Cluster your last 90 days, rank by volume and write the top three articles first." },
];
export const customers = [
  { name: "Northwind Outfitters", result: "Cut time to resolution by 46%", quote: "Routing is invisible now. Tickets are simply where they should be.", stats: [["46%", "faster resolution"], ["88%", "classification accuracy"], ["62%", "self-serve rate"]] },
  { name: "Lumen Fitness", result: "Deflected 71% of repeat questions", quote: "We stopped hiring for the Monday rush.", stats: [["71%", "deflection"], ["4.4", "CSAT"], ["3", "agent-hires avoided"]] },
  { name: "Brightpath Learning", result: "Handled term-start volume with the same team", quote: "The first week of term used to be chaos.", stats: [["2.3x", "volume handled"], ["-38%", "first response time"], ["4.6", "CSAT"]] },
];
export const timeline = ["Founded around one idea: sorting tickets is work software should do.", "First routing model shipped to a pilot support team.", "Added grounded answers and handoff.", "Launched Insights and QA for full-queue visibility."];
