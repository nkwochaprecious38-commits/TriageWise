import "./globals.css";
import type { Metadata } from "next";
export const metadata: Metadata = {
  title: { default: "TriageWise — AI agents for customer support", template: "%s | TriageWise" },
  description: "TriageWise triages, routes and answers support tickets inside the helpdesk you already use. Smarter support. Happier customers.",
  icons: { icon: "/favicon.svg" },
};
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (<html lang="en"><body>{children}</body></html>);
}
