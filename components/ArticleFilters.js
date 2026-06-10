"use client";
import { useMemo, useState } from "react";
import PostCard from "./PostCard";

export default function ArticleFilters({ articles }) {
  const [cat, setCat] = useState("All");
  const cats = useMemo(
    () => ["All", ...Array.from(new Set(articles.map((a) => a.category).filter(Boolean)))],
    [articles]
  );
  const filtered = cat === "All" ? articles : articles.filter((a) => a.category === cat);

  return (
    <>
      <div className="tag-row" style={{ marginBottom: "2rem" }}>
        {cats.map((c) => (
          <button key={c} className={`chip-toggle${cat === c ? " active" : ""}`} onClick={() => setCat(c)}>{c}</button>
        ))}
      </div>
      <div className="post-grid">
        {filtered.map((a) => <PostCard key={a.id} item={a} type="article" />)}
      </div>
    </>
  );
}
