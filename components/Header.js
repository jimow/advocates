"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { SITE, NAV } from "@/lib/config";

export default function Header({ firm }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const phone = (firm?.phones && firm.phones[0]) || SITE.phones[0];
  const email = firm?.email || SITE.email;
  const address = firm?.address || SITE.address.full;

  return (
    <header className="site-header">
      <div className="topbar">
        <div className="container">
          <div className="tb-left">⚖ {address} · Advocates &amp; Commissioners for Oaths</div>
          <div className="tb-right">
            <a href={`tel:${phone.replace(/\s/g, "")}`}>☎ {phone}</a>
            <a href={`mailto:${email}`}>✉ {email}</a>
            <Link href="/login">Staff Login</Link>
          </div>
        </div>
      </div>
      <div className="container">
        <nav className="nav" aria-label="Primary">
          <Link className="brand" href="/" aria-label={SITE.name}>
            <span className="brand-mark">AK</span>
            <span className="brand-text">
              <strong>Adan Kulow</strong>
              <span>&amp; Associates Advocates</span>
            </span>
          </Link>
          <ul className={`menu${open ? " open" : ""}`}>
            {NAV.map((n) => (
              <li key={n.href}>
                <Link
                  href={n.href}
                  className={pathname === n.href ? "active" : ""}
                  onClick={() => setOpen(false)}
                >
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="nav-cta">
            <Link href="/consultation" className="btn btn--gold btn--sm nav-cta-primary">Book Consultation</Link>
            <button className="hamburger" aria-label="Toggle menu" aria-expanded={open} onClick={() => setOpen(!open)}>
              <span></span><span></span><span></span>
            </button>
          </div>
        </nav>
      </div>
    </header>
  );
}
