import Link from "next/link";
import { notFound } from "next/navigation";
import { getNews, getNewsBySlug } from "@/lib/data";
import { pageMeta, breadcrumbJsonLd, articleJsonLd } from "@/lib/seo";
import { fmtDate, gradient, renderBodyToHtml } from "@/lib/utils";
import JsonLd from "@/components/JsonLd";
import PostCard from "@/components/PostCard";

export const revalidate = 300;

export async function generateStaticParams() {
  const news = await getNews();
  return news.map((n) => ({ slug: n.slug }));
}

export async function generateMetadata({ params }) {
  const item = await getNewsBySlug(params.slug);
  if (!item) return pageMeta({ title: "News", path: "/news" });
  return pageMeta({
    title: item.title,
    path: `/news/${item.slug}`,
    description: item.excerpt,
    type: "article",
  });
}

export default async function NewsArticlePage({ params }) {
  const item = await getNewsBySlug(params.slug);
  if (!item) notFound();
  const path = `/news/${item.slug}`;
  const related = (await getNews({ limit: 4 })).filter((n) => n.slug !== item.slug).slice(0, 3);

  return (
    <>
      <JsonLd data={articleJsonLd(item, { path, section: "News" })} />
      <JsonLd data={breadcrumbJsonLd([
        { name: "Home", path: "/" }, { name: "News", path: "/news" }, { name: item.title, path },
      ])} />

      <article className="section">
        <div className="container">
          <div className="prose">
            <div className="breadcrumb"><Link href="/">Home</Link> › <Link href="/news">News</Link> › {item.category}</div>
            <span className="pill">{item.category || "News"}</span>
            <h1 style={{ margin: ".8rem 0" }}>{item.title}</h1>
            <div className="post-meta" style={{ fontSize: ".92rem" }}>
              <span>{fmtDate(item.published_at)}</span>{item.author && <span>· {item.author}</span>}
            </div>
          </div>
          <div style={{ height: "320px", borderRadius: "var(--radius)", margin: "2rem auto", maxWidth: "900px", background: gradient(item.cover_color), boxShadow: "var(--shadow-md)" }} />
          <div className="prose">
            {item.excerpt && <p className="lead">{item.excerpt}</p>}
            <div dangerouslySetInnerHTML={{ __html: renderBodyToHtml(item.body) }} />
            <div className="disclaimer"><strong>Disclaimer:</strong> This publication is provided for general information only and does not constitute legal advice. For advice on your specific circumstances, please <Link href="/consultation">contact the firm</Link>.</div>
            <div style={{ marginTop: "2rem" }}><Link href="/news" className="btn btn--outline">← Back to News</Link></div>
          </div>
        </div>
      </article>

      {related.length > 0 && (
        <section className="section section--soft">
          <div className="container">
            <div className="section-head"><span className="eyebrow">Keep Reading</span><h2>More News</h2></div>
            <div className="post-grid">{related.map((n) => <PostCard key={n.id} item={n} type="news" />)}</div>
          </div>
        </section>
      )}
    </>
  );
}
