import Link from "next/link";
import PageLayout from "@/components/page-layout";

export default function NotFound() {
  return <PageLayout><main id="main-content" className="not-found"><div className="container"><p className="not-found-code">404</p><h1>We couldn’t find that page.</h1><p>The page may have moved, or the address may be incorrect. Let’s get you back to the information you need.</p><div className="action-row center-actions"><Link href="/" className="button button-lg">Return Home</Link><Link href="/contact" className="button button-lg button-outline">Contact Our Team</Link></div></div></main></PageLayout>;
}
