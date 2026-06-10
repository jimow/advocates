import Link from "next/link";
import { SITE } from "@/lib/config";
import { pageMeta, breadcrumbJsonLd } from "@/lib/seo";
import ConsultationForm from "@/components/ConsultationForm";
import JsonLd from "@/components/JsonLd";

export const metadata = pageMeta({
  title: "Book a Consultation",
  path: "/consultation",
  description: "Book a confidential legal consultation with Adan Kulow & Associates Advocates in Nairobi. Tell us about your matter and we'll arrange a meeting.",
  keywords: ["book lawyer consultation Kenya", "legal consultation Nairobi", "advocate appointment Kenya"],
});

export default function ConsultationPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Book Consultation", path: "/consultation" }])} />
      <section className="page-hero">
        <div className="container">
          <div className="breadcrumb"><Link href="/">Home</Link> › Book Consultation</div>
          <h1>Book a Consultation</h1>
          <p>Tell us a little about your matter and the area of law involved. Our team will review your request and arrange a convenient time to speak.</p>
        </div>
      </section>

      <section className="section">
        <div className="container split" style={{ alignItems: "start" }}>
          <div>
            <span className="eyebrow">How It Works</span>
            <h2>Confidential. Practical. Prompt.</h2>
            <div className="value-row"><span className="ico">1</span><div><strong>Share your matter</strong><p>Complete the form with a short description and the relevant practice area.</p></div></div>
            <div className="value-row"><span className="ico">2</span><div><strong>We review</strong><p>An advocate assesses your request and identifies the right expertise.</p></div></div>
            <div className="value-row"><span className="ico">3</span><div><strong>We arrange a meeting</strong><p>We contact you to confirm a date, time, and format that suits you.</p></div></div>
            <div className="hero-card" style={{ background: "var(--bg-tint)", borderColor: "var(--line)", marginTop: "2rem" }}>
              <h3 style={{ color: "var(--navy-900)" }}>Prefer to call?</h3>
              <p style={{ color: "var(--slate)", margin: "0 0 .8rem" }}>Reach us directly during office hours.</p>
              <a href={`tel:${SITE.phones[0].replace(/\s/g, "")}`} className="btn btn--navy btn--sm">☎ {SITE.phones[0]}</a>
            </div>
          </div>
          <ConsultationForm />
        </div>
      </section>
    </>
  );
}
