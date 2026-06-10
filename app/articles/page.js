import Link from "next/link";
import { getArticles } from "@/lib/data";
import { pageMeta, breadcrumbJsonLd } from "@/lib/seo";
import ArticleFilters from "@/components/ArticleFilters";
import JsonLd from "@/components/JsonLd";

export const revalidate = 300;

export const metadata = pageMeta({
  title: "Legal Articles & Guides",
  path: "/articles",
  description: "Practical legal articles and guides on Kenyan law — corporate, property, employment, tax, and more — from the advocates at Adan Kulow & Associates.",
  keywords: ["legal articles Kenya", "Kenyan law guides", "legal advice blog Nairobi"],
});

export default async function ArticlesPage() {
  const articles = await getArticles();
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Articles", path: "/articles" }])} />
      <section className="page-hero">
        <div className="container">
          <div className="breadcrumb"><Link href="/">Home</Link> › Articles</div>
          <h1>Legal Articles</h1>
          <p>Practical guides and analysis to help you understand your rights and obligations under Kenyan law.</p>
        </div>
      </section>
      <section className="section">
        <div className="container">
          {articles.length ? (
            <ArticleFilters articles={articles} />
          ) : (
            <div className="empty-state"><h3>Nothing here yet</h3><p>Check back soon for new articles.</p></div>
          )}
        </div>
      </section>
    </>
  );
}
