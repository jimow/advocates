import Link from "next/link";

export const metadata = { title: "Page Not Found", robots: { index: false } };

export default function NotFound() {
  return (
    <section className="section">
      <div className="container empty-state" style={{ padding: "5rem 1rem" }}>
        <h1 style={{ fontSize: "5rem", color: "var(--gold-500)", margin: 0 }}>404</h1>
        <h2>Page Not Found</h2>
        <p>The page you are looking for may have been moved or no longer exists.</p>
        <div className="flex gap" style={{ justifyContent: "center", marginTop: "1.5rem" }}>
          <Link href="/" className="btn btn--navy">Return Home</Link>
          <Link href="/contact" className="btn btn--outline">Contact Us</Link>
        </div>
      </div>
    </section>
  );
}
