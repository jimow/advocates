import { SITE } from "@/lib/config";
import { PRACTICE_AREAS } from "@/lib/practice";
import { getNews, getArticles } from "@/lib/data";

export default async function sitemap() {
  const base = SITE.url;
  const now = new Date();

  const staticPages = [
    { url: "/", priority: 1.0, changeFrequency: "weekly" },
    { url: "/about", priority: 0.8, changeFrequency: "monthly" },
    { url: "/practice-areas", priority: 0.9, changeFrequency: "monthly" },
    { url: "/team", priority: 0.7, changeFrequency: "monthly" },
    { url: "/news", priority: 0.8, changeFrequency: "daily" },
    { url: "/articles", priority: 0.8, changeFrequency: "daily" },
    { url: "/documents", priority: 0.7, changeFrequency: "weekly" },
    { url: "/contact", priority: 0.6, changeFrequency: "yearly" },
    { url: "/consultation", priority: 0.7, changeFrequency: "yearly" },
  ].map((p) => ({ url: base + p.url, lastModified: now, changeFrequency: p.changeFrequency, priority: p.priority }));

  const areaPages = PRACTICE_AREAS.map((p) => ({
    url: `${base}/practice-areas/${p.slug}`, lastModified: now, changeFrequency: "monthly", priority: 0.8,
  }));

  let dynamicPages = [];
  try {
    const [news, articles] = await Promise.all([getNews(), getArticles()]);
    dynamicPages = [
      ...news.map((n) => ({ url: `${base}/news/${n.slug}`, lastModified: new Date(n.updated_at || n.published_at || now), changeFrequency: "monthly", priority: 0.7 })),
      ...articles.map((a) => ({ url: `${base}/articles/${a.slug}`, lastModified: new Date(a.updated_at || a.published_at || now), changeFrequency: "monthly", priority: 0.7 })),
    ];
  } catch (e) { /* ignore */ }

  return [...staticPages, ...areaPages, ...dynamicPages];
}
