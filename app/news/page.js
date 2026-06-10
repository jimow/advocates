import Link from "next/link";
import { getNews } from "@/lib/data";
import { pageMeta, breadcrumbJsonLd } from "@/lib/seo";
import PostCard from "@/components/PostCard";
import JsonLd from "@/components/JsonLd";

export const revalidate = 300;

export const metadata = pageMeta({
  title: "News & Insights",
  path: "/news",
  description: "Latest news, announcements, and recognitions from Adan Kulow & Associates Advocates, a leading law firm in Nairobi, Kenya.",
  keywords: ["law firm news Kenya", "legal news Nairobi", "advocates announcements"],
});

export default async function NewsPage() {
  const news = await getNews();
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "News", path: "/news" }])} />
      <section className="page-hero">
        <div className="container">
          <div className="breadcrumb"><Link href="/">Home</Link> › News</div>
          <h1>News &amp; Insights</h1>
          <p>Firm announcements, recognitions, and developments shaping the practice and our clients.</p>
        </div>
      </section>
      <section className="section">
        <div className="container">
          {news.length ? (
            <div className="post-grid">{news.map((n) => <PostCard key={n.id} item={n} type="news" />)}</div>
          ) : (
            <div className="empty-state"><h3>Nothing here yet</h3><p>Check back soon for firm news.</p></div>
          )}
        </div>
      </section>
    </>
  );
}
