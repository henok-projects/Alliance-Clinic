import Link from "next/link";
import PageLayout from "@/components/page-layout";

export default function NotFound() {
  return (
    <PageLayout>
      <main id="main-content" className="not-found-page">
        <section className="container not-found-card" aria-labelledby="not-found-title">
          <span className="eyebrow">Alliance Specialty Clinic</span>
          <p className="not-found-code" aria-hidden="true">404</p>
          <h1 id="not-found-title">This page is not available.</h1>
          <p>The page may have moved, or the link may be out of date. You can return to the clinic home page or contact our team for assistance.</p>
          <div className="action-row">
            <Link className="button button-lg" href="/">Go to Home</Link>
            <Link className="button button-lg button-outline" href="/contact">Contact Alliance</Link>
          </div>
        </section>
      </main>
    </PageLayout>
  );
}
