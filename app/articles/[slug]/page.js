import Link from "next/link";
import { notFound } from "next/navigation";
import { getArticles, getArticleBySlug } from "@/lib/data";
import { pageMeta, breadcrumbJsonLd, articleJsonLd } from "@/lib/seo";
import { fmtDate, gradient, renderBodyToHtml } from "@/lib/utils";
import JsonLd from "@/components/JsonLd";
import PostCard from "@/components/PostCard";

export const revalidate = 300;

export async function generateStaticParams() {
  const articles = await getArticles();
  return articles.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }) {
  const item = await getArticleBySlug(params.slug);
  if (!item) return pageMeta({ title: "Article", path: "/articles" });
  return pageMeta({
    title: item.title,
    path: `/articles/${item.slug}`,
    description: item.excerpt,
    type: "article",
  });
}

export default async function ArticlePage({ params }) {
  const item = await getArticleBySlug(params.slug);
  if (!item) notFound();
  const path = `/articles/${item.slug}`;
  const meta = [fmtDate(item.published_at), item.author].filter(Boolean);
  if (item.read_minutes) meta.push(`${item.read_minutes} min read`);
  const related = (await getArticles({ limit: 4 })).filter((a) => a.slug !== item.slug).slice(0, 3);

  return (
    <>
      <JsonLd data={articleJsonLd(item, { path, section: item.category })} />
      <JsonLd data={breadcrumbJsonLd([
        { name: "Home", path: "/" }, { name: "Articles", path: "/articles" }, { name: item.title, path },
      ])} />

      <article className="section">
        <div className="container">
          <div className="prose">
            <div className="breadcrumb"><Link href="/">Home</Link> › <Link href="/articles">Articles</Link> › {item.category}</div>
            <span className="pill">{item.category || "Article"}</span>
            <h1 style={{ margin: ".8rem 0" }}>{item.title}</h1>
            <div className="post-meta" style={{ fontSize: ".92rem" }}>
              {meta.map((m, i) => <span key={i}>{i ? "· " : ""}{m}</span>)}
            </div>
          </div>
          <div style={{ height: "320px", borderRadius: "var(--radius)", margin: "2rem auto", maxWidth: "900px", background: gradient(item.cover_color), boxShadow: "var(--shadow-md)" }} />
          <div className="prose">
            {item.excerpt && <p className="lead">{item.excerpt}</p>}
            <div dangerouslySetInnerHTML={{ __html: renderBodyToHtml(item.body) }} />
            <div className="disclaimer"><strong>Disclaimer:</strong> This article is provided for general information only and does not constitute legal advice. For advice on your specific circumstances, please <Link href="/consultation">contact the firm</Link>.</div>
            <div style={{ marginTop: "2rem" }}><Link href="/articles" className="btn btn--outline">← Back to Articles</Link></div>
          </div>
        </div>
      </article>

      {related.length > 0 && (
        <section className="section section--soft">
          <div className="container">
            <div className="section-head"><span className="eyebrow">Keep Reading</span><h2>More Articles</h2></div>
            <div className="post-grid">{related.map((a) => <PostCard key={a.id} item={a} type="article" />)}</div>
          </div>
        </section>
      )}
    </>
  );
}
