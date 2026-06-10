"use client";
import { useMemo, useState } from "react";

const fileIcon = (t) => ({ PDF: "📕", DOCX: "📘", DOC: "📘", XLSX: "📗" }[(t || "").toUpperCase()] || "📄");

export default function DocumentsBrowser({ documents }) {
  const [cat, setCat] = useState("All");
  const [q, setQ] = useState("");

  const cats = useMemo(
    () => ["All", ...Array.from(new Set(documents.map((d) => d.category).filter(Boolean)))],
    [documents]
  );

  const filtered = documents.filter((d) => {
    const okCat = cat === "All" || d.category === cat;
    const okQ = !q || (d.title + " " + (d.description || "")).toLowerCase().includes(q.toLowerCase());
    return okCat && okQ;
  });

  return (
    <>
      <div className="doc-toolbar">
        <div className="tag-row">
          {cats.map((c) => (
            <button key={c} className={`chip-toggle${cat === c ? " active" : ""}`} onClick={() => setCat(c)}>{c}</button>
          ))}
        </div>
        <input
          placeholder="Search documents…"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          style={{ padding: ".7rem 1rem", border: "1.5px solid var(--line)", borderRadius: "10px", fontFamily: "var(--sans)", minWidth: "240px" }}
        />
      </div>

      <div className="doc-list">
        {filtered.length === 0 && (
          <div className="empty-state"><h3>No documents found</h3><p>Try a different category or search term.</p></div>
        )}
        {filtered.map((d) => {
          const url = d.file_url && d.file_url !== "#" ? d.file_url : null;
          return (
            <div className="doc-item" key={d.id}>
              <span className="doc-file">{fileIcon(d.file_type)}</span>
              <div className="doc-info">
                <strong>{d.title}</strong>
                <span>{d.description}</span>
              </div>
              <span className="doc-cat-pill">{d.category || "General"}</span>
              <span className="doc-cat-pill">{(d.file_type || "FILE").toUpperCase()}{d.file_size ? ` · ${d.file_size}` : ""}</span>
              {url ? (
                <a className="btn btn--navy btn--sm" href={url} download target="_blank" rel="noopener noreferrer">⬇ Download</a>
              ) : (
                <a className="btn btn--outline btn--sm" href="/consultation">Request</a>
              )}
            </div>
          );
        })}
      </div>
    </>
  );
}
