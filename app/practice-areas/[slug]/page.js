import Link from "next/link";
import { notFound } from "next/navigation";
import { PRACTICE_AREAS, getPracticeArea } from "@/lib/practice";
import { getMergedPracticeArea } from "@/lib/content";
import { pageMeta, breadcrumbJsonLd, serviceJsonLd } from "@/lib/seo";
import JsonLd from "@/components/JsonLd";

export const revalidate = 600;

export function generateStaticParams() {
  return PRACTICE_AREAS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }) {
  const area = await getMergedPracticeArea(params.slug);
  if (!area) return pageMeta({ title: "Practice Area", path: "/practice-areas" });
  return pageMeta({
    title: `${area.name} in Kenya`,
    path: `/practice-areas/${area.slug}`,
    description: `${area.intro} Contact Adan Kulow & Associates Advocates in Nairobi for expert ${area.name.toLowerCase()} services.`,
    keywords: area.keywords,
  });
}

export default async function PracticeAreaPage({ params }) {
  const area = await getMergedPracticeArea(params.slug);
  if (!area) notFound();
  const idx = PRACTICE_AREAS.findIndex((p) => p.slug === area.slug);
  const others = PRACTICE_AREAS.filter((p) => p.slug !== area.slug).slice(0, 3);

  return (
    <>
      <JsonLd data={serviceJsonLd(area)} />
      <JsonLd data={breadcrumbJsonLd([
        { name: "Home", path: "/" },
        { name: "Practice Areas", path: "/practice-areas" },
        { name: area.name, path: `/practice-areas/${area.slug}` },
      ])} />

      <section className="page-hero">
        <div className="container">
          <div className="breadcrumb"><Link href="/">Home</Link> › <Link href="/practice-areas">Practice Areas</Link> › {area.name}</div>
          <h1>{area.name}</h1>
          <p>{area.short}</p>
        </div>
      </section>

      <section className="section">
        <div className="container split" style={{ alignItems: "start" }}>
          <div>
            <span className="eyebrow">Overview</span>
            <h2>Expert {area.name} Counsel in Kenya</h2>
            <p className="lead">{area.intro}</p>
            <p>At Adan Kulow &amp; Associates Advocates, our advocates bring practical, commercially aware judgement to every {area.name.toLowerCase()} matter. We work closely with you to understand your objectives and deliver clear, effective legal solutions.</p>
            <Link href="/consultation" className="btn btn--gold" style={{ marginTop: "1rem" }}>Request Advice on This Area</Link>
          </div>
          <div className="card">
            <h3>How We Can Help</h3>
            <ul style={{ paddingLeft: "1.2rem", color: "var(--slate)", marginTop: ".5rem" }}>
              {area.services.map((s) => <li key={s} style={{ marginBottom: ".55rem" }}>{s}</li>)}
            </ul>
            <hr className="divider" style={{ margin: "1.4rem 0" }} />
            <p className="form-note" style={{ margin: 0 }}>Number {String(idx + 1).padStart(2, "0")} of {PRACTICE_AREAS.length} practice areas at the firm.</p>
          </div>
        </div>
      </section>

      <section className="section section--soft">
        <div className="container">
          <div className="section-head"><span className="eyebrow">Related</span><h2>Other Practice Areas</h2></div>
          <div className="grid grid-3">
            {others.map((p) => (
              <article className="card practice-card" key={p.slug}>
                <div className="card-icon">{p.icon}</div>
                <h3>{p.name}</h3>
                <p>{p.short}</p>
                <Link href={`/practice-areas/${p.slug}`} className="card-link">View details →</Link>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
