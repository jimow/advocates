import Link from "next/link";
import { pageMeta, breadcrumbJsonLd } from "@/lib/seo";
import { getContent } from "@/lib/content";
import JsonLd from "@/components/JsonLd";

export const revalidate = 600;

export const metadata = pageMeta({
  title: "About Our Law Firm",
  path: "/about",
  description: "Adan Kulow & Associates Advocates is a progressive, client-focused law firm in Nairobi, Kenya, built on expertise, integrity, and practical insight. Learn about our story and values.",
  keywords: ["about Adan Kulow Advocates", "law firm Nairobi", "Kenyan advocates"],
});

export default async function AboutPage() {
  const about = await getContent("about_page");
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "About", path: "/about" }])} />
      <section className="page-hero">
        <div className="container">
          <div className="breadcrumb"><Link href="/">Home</Link> › About</div>
          <h1>About the Firm</h1>
          <p>We do not just provide legal services — we build lasting relationships founded on trust, professionalism, and results.</p>
        </div>
      </section>

      <section className="section">
        <div className="container prose">
          <span className="eyebrow">Who We Are</span>
          <p className="lead">{about.lead}</p>
          {about.paragraphs.map((p, i) => <p key={i}>{p}</p>)}
        </div>
      </section>

      <section className="section section--soft">
        <div className="container">
          <div className="section-head center"><span className="eyebrow">Our Foundations</span><h2>The Principles That Guide Us</h2></div>
          <div className="grid grid-3">
            {about.principles.map((v, i) => (
              <div className="card" key={i}><div className="card-icon">{v.icon}</div><h3>{v.title}</h3><p>{v.text}</p></div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--soft" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="cta-band">
            <h2>Partner With a Firm That Delivers</h2>
            <p>Discover how our advocates can help you navigate Kenya&apos;s legal landscape with confidence.</p>
            <div className="hero-actions" style={{ justifyContent: "center" }}>
              <Link href="/consultation" className="btn btn--gold">Book a Consultation</Link>
              <Link href="/team" className="btn btn--ghost">Meet Our Team</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
