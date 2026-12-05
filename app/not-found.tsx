import Link from "next/link"; import { Shell } from "@/components/Shell";
export default function NF() { return (<Shell><section className="wrap py-32 text-center"><h1 className="h-lg">Page not found</h1><Link href="/" className="btn-dark mt-8">Back home</Link></section></Shell>); }
