import Link from "next/link";
import { getNews, getArticles } from "@/lib/data";
import { getContent, getMergedPracticeAreas } from "@/lib/content";
import { SITE } from "@/lib/config";
import { faqJsonLd } from "@/lib/seo";
import PostCard from "@/components/PostCard";
import JsonLd from "@/components/JsonLd";

export const revalidate = 600;

export default async function HomePage() {
  const [news, articles, hero, about, faqs, practice] = await Promise.all([
    getNews({ limit: 3 }),
    getArticles({ limit: 3 }),
    getContent("home_hero"),
    getContent("home_about"),
    getContent("home_faq"),
    getMergedPracticeAreas(),
  ]);

  return (
    <>
      <JsonLd data={faqJsonLd(faqs)} />

      {/* HERO */}
      <section className="hero">
        <div className="container">
          <div className="hero-grid">
            <div>
              <span className="eyebrow">{hero.eyebrow}</span>
              <h1>{hero.title}<br /><span className="accent">{hero.titleAccent}</span></h1>
              <p>{hero.paragraph}</p>
              <div className="hero-actions">
                <Link href="/consultation" className="btn btn--gold">Book a Consultation</Link>
                <Link href="/practice-areas" className="btn btn--ghost">Our Practice Areas</Link>
              </div>
              <div className="hero-stats">
                {hero.stats.map((s, i) => (
                  <div className="hero-stat" key={i}><strong>{s.value}</strong><span>{s.label}</span></div>
                ))}
              </div>
            </div>
            <div className="hero-card">
              <h3>{hero.cardTitle}</h3>
              <ul>{hero.cardItems.map((it, i) => <li key={i}>{it}</li>)}</ul>
              <Link href="/contact" className="btn btn--gold btn--block" style={{ marginTop: "1.4rem" }}>Speak to an Advocate</Link>
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section className="section">
        <div className="container split">
          <div className="about-media">
            <svg className="seal" width="180" height="180" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" aria-hidden="true"><path d="M12 3l8 4v5c0 5-3.5 8-8 9-4.5-1-8-4-8-9V7l8-4z" /><path d="M12 8v6M9 11h6" /></svg>
          </div>
          <div>
            <span className="eyebrow">{about.eyebrow}</span>
            <h2>{about.heading}</h2>
            <p className="lead">{about.lead}</p>
            <p>{about.paragraph}</p>
            {about.values.map((v, i) => (
              <div className="value-row" key={i}><span className="ico">{v.icon}</span><div><strong>{v.title}</strong><p>{v.text}</p></div></div>
            ))}
            <Link href="/about" className="btn btn--outline" style={{ marginTop: "1.5rem" }}>Read More About Us</Link>
          </div>
        </div>
      </section>

      {/* PRACTICE AREAS */}
      <section className="section section--soft">
        <div className="container">
          <div className="section-head center">
            <span className="eyebrow">What We Do</span>
            <h2>Comprehensive Areas of Practice</h2>
            <p className="lead">Specialised legal services across a wide range of practice areas, delivered with collective expertise and meticulous attention to detail.</p>
          </div>
          <div className="grid grid-4">
            {practice.slice(0, 8).map((p, i) => (
              <article className="card practice-card" key={p.slug}>
                <div className="card-icon">{p.icon}</div>
                <span className="practice-num">{String(i + 1).padStart(2, "0")}</span>
                <h3>{p.name}</h3>
                <p>{p.short}</p>
                <Link href={`/practice-areas/${p.slug}`} className="card-link">Learn more →</Link>
              </article>
            ))}
          </div>
          <div className="text-center" style={{ marginTop: "2.5rem" }}>
            <Link href="/practice-areas" className="btn btn--navy">Explore All Practice Areas</Link>
          </div>
        </div>
      </section>

      {/* NEWS */}
      <section className="section">
        <div className="container">
          <div className="section-head flex between center-y wrap" style={{ maxWidth: "none" }}>
            <div><span className="eyebrow">Latest Updates</span><h2>News &amp; Insights</h2></div>
            <Link href="/news" className="btn btn--outline">View All News</Link>
          </div>
          <div className="post-grid">{news.map((n) => <PostCard key={n.id} item={n} type="news" />)}</div>
        </div>
      </section>

      {/* ARTICLES */}
      <section className="section section--soft">
        <div className="container">
          <div className="section-head flex between center-y wrap" style={{ maxWidth: "none" }}>
            <div><span className="eyebrow">Legal Knowledge</span><h2>Featured Legal Articles</h2></div>
            <Link href="/articles" className="btn btn--outline">Browse All Articles</Link>
          </div>
          <div className="post-grid">{articles.map((a) => <PostCard key={a.id} item={a} type="article" />)}</div>
        </div>
      </section>

      {/* CTA */}
      <section className="section">
        <div className="container">
          <div className="cta-band">
            <span className="eyebrow" style={{ justifyContent: "center" }}>Ready When You Are</span>
            <h2>Let&apos;s Discuss Your Legal Needs</h2>
            <p>Whether you are an individual, a growing business, or an institution, our advocates are ready to provide the clear, strategic counsel you deserve.</p>
            <div className="hero-actions" style={{ justifyContent: "center" }}>
              <Link href="/consultation" className="btn btn--gold">Book a Consultation</Link>
              <Link href="/contact" className="btn btn--ghost">Contact the Firm</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
