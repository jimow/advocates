import Link from "next/link";
import { SITE } from "@/lib/config";
import { pageMeta, breadcrumbJsonLd } from "@/lib/seo";
import { getFirm } from "@/lib/content";
import ContactForm from "@/components/ContactForm";
import JsonLd from "@/components/JsonLd";

export const revalidate = 600;

export const metadata = pageMeta({
  title: "Contact Us",
  path: "/contact",
  description: "Contact Adan Kulow & Associates Advocates in Nairobi, Kenya. Call +254 722 793 115 or send us a message — we respond promptly.",
  keywords: ["contact law firm Nairobi", "advocates contact Kenya", "lawyer near me Nairobi"],
});

export default async function ContactPage() {
  const firm = await getFirm();
  const phones = firm?.phones?.length ? firm.phones : SITE.phones;
  const email = firm?.email || SITE.email;
  const address = firm?.address || SITE.address.full;
  const hours = firm?.hoursDisplay || "Monday – Friday, 8:00am – 5:00pm";
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Contact", path: "/contact" }])} />
      <section className="page-hero">
        <div className="container">
          <div className="breadcrumb"><Link href="/">Home</Link> › Contact</div>
          <h1>Contact Us</h1>
          <p>We are ready to help. Reach out and one of our advocates will respond promptly.</p>
        </div>
      </section>

      <section className="section">
        <div className="container contact-grid">
          <div>
            <span className="eyebrow">Get in Touch</span>
            <h2>Speak With Our Team</h2>
            <p className="lead">Whether you have a quick question or a complex matter, we&apos;re here to provide clear, practical guidance.</p>
            <div style={{ marginTop: "2rem" }}>
              <div className="contact-item"><span className="ico">☎</span><div><strong>Phone</strong>{phones.map((p) => <div key={p}><a href={`tel:${p.replace(/\s/g, "")}`}>{p}</a></div>)}</div></div>
              <div className="contact-item"><span className="ico">✉</span><div><strong>Email</strong><a href={`mailto:${email}`}>{email}</a></div></div>
              <div className="contact-item"><span className="ico">📍</span><div><strong>Office</strong><span>{address}</span></div></div>
              <div className="contact-item"><span className="ico">🕑</span><div><strong>Hours</strong><span>{hours}</span></div></div>
            </div>
          </div>
          <ContactForm />
        </div>
      </section>
    </>
  );
}
