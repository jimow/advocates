import Link from "next/link";
import { pageMeta, breadcrumbJsonLd, personJsonLd } from "@/lib/seo";
import { getContent } from "@/lib/content";
import JsonLd from "@/components/JsonLd";

export const revalidate = 600;

export const metadata = pageMeta({
  title: "Our Team of Advocates",
  path: "/team",
  description: "Meet the advocates and professional team behind Adan Kulow & Associates Advocates — led by founding partner Adan Kulow Maalim.",
  keywords: ["Adan Kulow Maalim advocate", "law firm team Nairobi", "advocates Kenya"],
});

export default async function TeamPage() {
  const TEAM = await getContent("team");
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Our Team", path: "/team" }])} />
      {TEAM.map((p) => <JsonLd key={p.name} data={personJsonLd(p)} />)}

      <section className="page-hero">
        <div className="container">
          <div className="breadcrumb"><Link href="/">Home</Link> › Our Team</div>
          <h1>Our Team</h1>
          <p>Highly skilled and specialised advocates, supported by dedicated professional staff, working collaboratively for every client.</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head center"><span className="eyebrow">Leadership</span><h2>The People Behind the Practice</h2></div>
          <div className="grid grid-3" style={{ maxWidth: "880px", marginInline: "auto" }}>
            {TEAM.map((p) => (
              <article className="card team-card" key={p.name}>
                <div className="team-photo">{p.initials}</div>
                <h3>{p.name}</h3>
                <div className="team-role">{p.role}</div>
                <p className="bio">{p.bio}</p>
                <div className="tag-row" style={{ justifyContent: "center" }}>
                  {p.tags.map((t) => <span className="pill" key={t}>{t}</span>)}
                </div>
              </article>
            ))}
            <article className="card team-card" style={{ display: "grid", placeContent: "center", background: "var(--bg-tint)", borderStyle: "dashed" }}>
              <div style={{ textAlign: "center" }}>
                <div className="card-icon" style={{ marginInline: "auto" }}>➕</div>
                <h3 style={{ fontSize: "1.2rem" }}>Join Our Team</h3>
                <p className="bio">We are always interested in talented advocates and staff.</p>
                <Link href="/contact" className="btn btn--outline btn--sm">Get in Touch</Link>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section className="section section--navy">
        <div className="container split">
          <div>
            <span className="eyebrow">Our Approach</span>
            <h2>Collective Expertise, Personal Attention</h2>
            <p>Our collaborative approach ensures that every client benefits from the firm&apos;s collective expertise. We pair specialised knowledge with meticulous attention to detail, so that no matter who you work with, you receive the full strength of the firm.</p>
          </div>
          <div className="hero-card">
            <h3>What You Can Expect</h3>
            <ul>
              <li>A dedicated advocate accountable for your matter</li>
              <li>Clear communication at every stage</li>
              <li>Pragmatic strategies tailored to your goals</li>
              <li>Discretion and the highest ethical standards</li>
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}
