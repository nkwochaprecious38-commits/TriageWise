import Link from "next/link";
export function Mark({ size = 40 }: { size?: number }) {
  return (
    <svg width={size} height={size * 0.82} viewBox="0 0 100 82" fill="none" aria-hidden>
      <circle cx="37" cy="5" r="4" fill="#fff" /><rect x="35.5" y="8" width="3" height="9" fill="#fff" />
      <rect x="9" y="16" width="56" height="48" rx="22" fill="#fff" stroke="#0d212d" strokeWidth="3" />
      <rect x="17" y="25" width="40" height="30" rx="14" fill="#eef0ff" />
      <path d="M26 43q4-6 8 0M42 43q4-6 8 0" stroke="#0d212d" strokeWidth="3" strokeLinecap="round" />
      <rect x="2" y="32" width="8" height="18" rx="4" fill="#fff" />
      <path d="M8 56q4 8 20 8" stroke="#fff" strokeWidth="3" strokeLinecap="round" />
      <path d="M60 30h28a6 6 0 0 1 6 6v20a6 6 0 0 1-6 6h-6v10l-10-10H60a6 6 0 0 1-6-6V36a6 6 0 0 1 6-6Z" fill="#52b880" />
      <rect x="62" y="40" width="24" height="3.5" rx="1.7" fill="#fff" /><rect x="62" y="48" width="16" height="3.5" rx="1.7" fill="#fff" />
    </svg>
  );
}
export function Logo({ dark = false }: { dark?: boolean }) {
  return (
    <Link href="/" className="flex items-center gap-2.5" aria-label="TriageWise home">
      <Mark size={38} />
      <span className={`font-head text-[22px] font-extrabold tracking-tight ${dark ? "text-ink" : "text-white"}`}>
        Triage<span className="text-leaf">Wise</span>
      </span>
    </Link>
  );
}
