export function fmtDate(d) {
  if (!d) return "";
  const dt = new Date(d);
  if (isNaN(dt)) return d;
  return dt.toLocaleDateString("en-GB", { year: "numeric", month: "long", day: "numeric" });
}

export function shade(hex, percent) {
  const n = parseInt(String(hex || "#12305a").replace("#", ""), 16);
  let r = (n >> 16) + percent, g = ((n >> 8) & 255) + percent, b = (n & 255) + percent;
  r = Math.max(0, Math.min(255, r)); g = Math.max(0, Math.min(255, g)); b = Math.max(0, Math.min(255, b));
  return `#${((r << 16) | (g << 8) | b).toString(16).padStart(6, "0")}`;
}

export function gradient(color) {
  const c = color || "#12305a";
  return `linear-gradient(150deg, ${c}, ${shade(c, -22)})`;
}

export function initials(name) {
  return String(name || "").trim().split(/\s+/).slice(0, 2).map((w) => w[0]).join("").toUpperCase();
}

/* Small, safe markdown-ish renderer → returns React-ready blocks */
export function renderBodyToHtml(text) {
  if (!text) return "";
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  return String(text)
    .split(/\n{2,}/)
    .map((b) => {
      const t = b.trim();
      if (/^##\s/.test(t)) return `<h2>${esc(t.replace(/^##\s/, ""))}</h2>`;
      if (/^#\s/.test(t)) return `<h2>${esc(t.replace(/^#\s/, ""))}</h2>`;
      if (/^\d+\.\s/.test(t)) return `<ol>${t.split(/\n/).map((l) => `<li>${esc(l.replace(/^\d+\.\s/, ""))}</li>`).join("")}</ol>`;
      if (/^[-*]\s/.test(t)) return `<ul>${t.split(/\n/).map((l) => `<li>${esc(l.replace(/^[-*]\s/, ""))}</li>`).join("")}</ul>`;
      return `<p>${esc(t).replace(/\n/g, "<br/>")}</p>`;
    })
    .join("");
}
