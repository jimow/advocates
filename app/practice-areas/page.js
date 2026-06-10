import Link from "next/link";
import { getMergedPracticeAreas } from "@/lib/content";
import { pageMeta, breadcrumbJsonLd } from "@/lib/seo";
import JsonLd from "@/components/JsonLd";

export const revalidate = 600;

export const metadata = pageMeta({
  title: "Practice Areas",
  path: "/practice-areas",
  description: "Comprehensive legal services in Kenya: litigation, corporate & commercial, conveyancing, banking & finance, employment, family law, IP, tax, immigration, and public procurement law.",
  keywords: ["legal services Kenya", "practice areas law firm Nairobi", "advocates Kenya services"],
});

export default async function PracticeAreasPage() {
  const PRACTICE_AREAS = await getMergedPracticeAreas();
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Practice Areas", path: "/practice-areas" }])} />
      <section className="page-hero">
        <div className="container">
          <div className="breadcrumb"><Link href="/">Home</Link> › Practice Areas</div>
          <h1>Areas of Practice</h1>
          <p>Comprehensive legal services delivered with collective expertise and meticulous attention to detail across every sector of Kenyan law.</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="grid grid-3">
            {PRACTICE_AREAS.map((p, i) => (
              <article className="card practice-card" key={p.slug}>
                <div className="card-icon">{p.icon}</div>
                <span className="practice-num">{String(i + 1).padStart(2, "0")}</span>
                <h3>{p.name}</h3>
                <p>{p.intro}</p>
                <Link href={`/practice-areas/${p.slug}`} className="card-link">View details →</Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--soft">
        <div className="container">
          <div className="cta-band">
            <h2>Not Sure Which Area Applies to You?</h2>
            <p>Speak with one of our advocates and we&apos;ll point you to the right expertise.</p>
            <Link href="/consultation" className="btn btn--gold" style={{ marginTop: ".5rem" }}>Book a Consultation</Link>
          </div>
        </div>
      </section>
    </>
  );
}
