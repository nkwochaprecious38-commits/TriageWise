import { TriageWorkspace } from "@/components/TriageWorkspace";
export const metadata = { title: "Triage workspace" };
export default function P() { return (<div className="max-w-5xl"><h1 className="text-[32px]">Triage workspace</h1><p className="mb-6 text-ink/60">Paste a customer message. TriageWise classifies it, routes it with your rules and drafts a reply.</p><TriageWorkspace /></div>); }
