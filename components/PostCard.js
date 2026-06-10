import Link from "next/link";
import { fmtDate, gradient } from "@/lib/utils";

export default function PostCard({ item, type }) {
  const href = `/${type === "news" ? "news" : "articles"}/${item.slug}`;
  const meta = [fmtDate(item.published_at), item.author].filter(Boolean);
  if (type === "article" && item.read_minutes) meta.push(`${item.read_minutes} min read`);
  return (
    <article className="post">
      <Link href={href} className="post-thumb" style={{ background: gradient(item.cover_color) }} aria-label={item.title}>
        <span className="cat">{item.category || "Insight"}</span>
      </Link>
      <div className="post-body">
        <div className="post-meta">
          {meta.map((m, i) => <span key={i}>{i ? "· " : ""}{m}</span>)}
        </div>
        <h3><Link href={href}>{item.title}</Link></h3>
        <p>{item.excerpt}</p>
        <Link href={href} className="card-link">Read {type === "news" ? "story" : "article"} →</Link>
      </div>
    </article>
  );
}
