import Link from "next/link";
import { SITE } from "@/lib/config";
import { PRACTICE_AREAS } from "@/lib/practice";

export default function Footer({ firm }) {
  const email = firm?.email || SITE.email;
  const phones = (firm?.phones && firm.phones.length ? firm.phones : SITE.phones);
  const address = firm?.address || SITE.address.full;
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <Link className="brand" href="/" style={{ marginBottom: "1rem" }}>
              <span className="brand-mark">AK</span>
              <span className="brand-text">
                <strong style={{ color: "#fff" }}>Adan Kulow</strong>
                <span>&amp; Associates Advocates</span>
              </span>
            </Link>
            <p>A progressive, client-focused law firm delivering exceptional legal services grounded in expertise, integrity, and practical insight across Kenya.</p>
            <Link href="/consultation" className="btn btn--gold btn--sm">Book a Consultation</Link>
          </div>
          <div>
            <h4>Explore</h4>
            <ul>
              <li><Link href="/about">About the Firm</Link></li>
              <li><Link href="/team">Our Team</Link></li>
              <li><Link href="/news">News &amp; Insights</Link></li>
              <li><Link href="/articles">Legal Articles</Link></li>
              <li><Link href="/documents">Legal Documents</Link></li>
            </ul>
          </div>
          <div>
            <h4>Practice Areas</h4>
            <ul>
              {PRACTICE_AREAS.slice(0, 6).map((p) => (
                <li key={p.slug}><Link href={`/practice-areas/${p.slug}`}>{p.name}</Link></li>
              ))}
            </ul>
          </div>
          <div>
            <h4>Contact</h4>
            <ul>
              <li>✉ <a href={`mailto:${email}`}>{email}</a></li>
              {phones.map((p) => (
                <li key={p}>☎ <a href={`tel:${p.replace(/\s/g, "")}`}>{p}</a></li>
              ))}
              <li>📍 {address}</li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© 2026 {SITE.name}. All rights reserved.</span>
          <span>Advocates · Commissioners for Oaths · Notaries Public</span>
        </div>
      </div>
    </footer>
  );
}
