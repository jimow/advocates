"use client";
import { useEffect, useState, useCallback } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { getBrowserClient, isSupabaseConfigured } from "@/lib/supabase";
import { fmtDate } from "@/lib/utils";
import SiteContentEditor from "@/components/SiteContentEditor";

const SCHEMAS = {
  news: { label: "News Post", fields: [
    { name: "title", label: "Title", type: "text", required: true },
    { name: "slug", label: "URL Slug (e.g. firm-wins-award)", type: "text", required: true },
    { name: "category", label: "Category", type: "text" },
    { name: "excerpt", label: "Excerpt / Summary", type: "textarea" },
    { name: "body", label: "Body (## headings, 1. lists)", type: "textarea", big: true },
    { name: "author", label: "Author", type: "text" },
    { name: "cover_color", label: "Cover Colour", type: "color", default: "#12305a" },
    { name: "published_at", label: "Publish Date", type: "date" },
    { name: "status", label: "Status", type: "select", options: ["published", "draft"], default: "published" },
  ]},
  articles: { label: "Article", fields: [
    { name: "title", label: "Title", type: "text", required: true },
    { name: "slug", label: "URL Slug", type: "text", required: true },
    { name: "category", label: "Category", type: "text" },
    { name: "excerpt", label: "Excerpt / Summary", type: "textarea" },
    { name: "body", label: "Body (## headings, 1. lists)", type: "textarea", big: true },
    { name: "author", label: "Author", type: "text" },
    { name: "read_minutes", label: "Read Time (minutes)", type: "number" },
    { name: "cover_color", label: "Cover Colour", type: "color", default: "#12305a" },
    { name: "published_at", label: "Publish Date", type: "date" },
    { name: "status", label: "Status", type: "select", options: ["published", "draft"], default: "published" },
  ]},
  documents: { label: "Document", fields: [
    { name: "title", label: "Title", type: "text", required: true },
    { name: "category", label: "Category", type: "text" },
    { name: "description", label: "Description", type: "textarea" },
    { name: "file_url", label: "File URL (Supabase Storage public link)", type: "text" },
    { name: "file_type", label: "File Type", type: "select", options: ["PDF", "DOCX", "DOC", "XLSX"], default: "PDF" },
    { name: "file_size", label: "File Size (label)", type: "text" },
  ]},
};
const TABLES = {
  news: { cols: ["title", "category", "status", "published_at"], order: "published_at" },
  articles: { cols: ["title", "category", "status", "published_at"], order: "published_at" },
  documents: { cols: ["title", "category", "file_type"], order: "created_at" },
  consultations: { cols: ["name", "email", "practice_area", "source", "created_at"], order: "created_at" },
};
const slugify = (s) => String(s || "").toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
const head = (c) => c.replace(/_/g, " ").replace(/\b\w/g, (m) => m.toUpperCase());

export default function AdminPage() {
  const router = useRouter();
  const sb = getBrowserClient();
  const [ready, setReady] = useState(false);
  const [user, setUser] = useState(null);
  const [profile, setProfile] = useState(null);
  const [tab, setTab] = useState("news");
  const [rows, setRows] = useState([]);
  const [staff, setStaff] = useState([]);
  const [loading, setLoading] = useState(false);
  const [editing, setEditing] = useState(null);
  const [viewing, setViewing] = useState(null);
  const [modalErr, setModalErr] = useState("");

  const isAdmin = profile?.role === "admin" && profile?.approved;
  const tabs = [["news", "📰 News"], ["articles", "📄 Articles"], ["documents", "📎 Documents"], ["consultations", "📬 Consultations"], ["content", "🎨 Site Content"]];
  if (isAdmin) tabs.push(["staff", "👥 Staff"]);

  const load = useCallback(async (t) => {
    if (!sb || t === "staff" || t === "content") return;
    setLoading(true);
    const { data, error } = await sb.from(t).select("*").order(TABLES[t].order, { ascending: false });
    setRows(error ? [] : data);
    setLoading(false);
  }, [sb]);

  const loadStaff = useCallback(async () => {
    if (!sb) return;
    setLoading(true);
    const { data } = await sb.from("profiles").select("*").order("created_at", { ascending: true });
    setStaff(data || []);
    setLoading(false);
  }, [sb]);

  useEffect(() => {
    if (!sb) { setReady(true); return; }
    (async () => {
      const { data: { user } } = await sb.auth.getUser();
      if (!user) { router.replace("/login"); return; }
      setUser(user);
      let { data: prof } = await sb.from("profiles").select("*").eq("id", user.id).maybeSingle();
      // First-admin bootstrap: if no admin exists yet, claim it for this user.
      const { data: open } = await sb.rpc("installation_open");
      if (open) {
        await sb.rpc("claim_first_admin");
        ({ data: prof } = await sb.from("profiles").select("*").eq("id", user.id).maybeSingle());
      }
      setProfile(prof);
      setReady(true);
      if (prof?.approved) load("news");
    })();
  }, [sb, router, load]);

  function switchTab(t) {
    setTab(t);
    if (t === "staff") loadStaff();
    else if (t === "content") { /* SiteContentEditor loads itself */ }
    else load(t);
  }

  async function save(e) {
    e.preventDefault();
    setModalErr("");
    const schema = SCHEMAS[tab];
    const fd = new FormData(e.currentTarget);
    const payload = {};
    schema.fields.forEach((f) => {
      let v = fd.get(f.name);
      if (f.type === "number") v = v ? Number(v) : null;
      if (v === "") v = null;
      payload[f.name] = v;
    });
    try {
      const q = editing.record
        ? sb.from(tab).update(payload).eq("id", editing.record.id)
        : sb.from(tab).insert(payload);
      const { error } = await q;
      if (error) throw error;
      setEditing(null); load(tab);
    } catch (err) { setModalErr(err.message || "Save failed."); }
  }

  async function remove(id) {
    if (!confirm("Delete this record permanently?")) return;
    const { error } = await sb.from(tab).delete().eq("id", id);
    if (error) { alert("Delete failed: " + error.message); return; }
    load(tab);
  }

  // ---- Staff management ----
  async function setApproved(id, approved) {
    const { error } = await sb.from("profiles").update({ approved }).eq("id", id);
    if (error) alert("Failed: " + error.message); else loadStaff();
  }
  async function setRole(id, role) {
    const { error } = await sb.from("profiles").update({ role }).eq("id", id);
    if (error) alert("Failed: " + error.message); else loadStaff();
  }
  async function removeStaff(id) {
    if (!confirm("Remove this staff profile? They will lose dashboard access.")) return;
    const { error } = await sb.from("profiles").delete().eq("id", id);
    if (error) alert("Failed: " + error.message); else loadStaff();
  }

  async function logout() { await sb.auth.signOut(); router.replace("/login"); }

  if (!ready) return <div className="section"><div className="container"><p className="form-note">Checking your session…</p></div></div>;

  if (!isSupabaseConfigured) {
    return (
      <div className="section"><div className="container" style={{ textAlign: "center", maxWidth: 560, margin: "0 auto" }}>
        <h2>Supabase not configured</h2>
        <p className="form-note">Add <code>NEXT_PUBLIC_SUPABASE_URL</code> and <code>NEXT_PUBLIC_SUPABASE_ANON_KEY</code> to <code>.env.local</code>, run <code>supabase/schema.sql</code>, then create the first admin at <code>/install</code>.</p>
        <Link href="/" className="btn btn--navy">Return Home</Link>
      </div></div>
    );
  }

  // Pending / unapproved user
  if (!profile?.approved) {
    return (
      <div className="section"><div className="container" style={{ textAlign: "center", maxWidth: 560, margin: "0 auto" }}>
        <span className="brand-mark" style={{ margin: "0 auto 1rem" }}>AK</span>
        <h2>Awaiting Approval</h2>
        <p className="form-note">Your account{user?.email ? ` (${user.email})` : ""} is registered but not yet approved. A firm administrator must approve your access before you can use the dashboard.</p>
        <div className="flex gap" style={{ justifyContent: "center", marginTop: "1.5rem" }}>
          <Link href="/" className="btn btn--outline">Return to Website</Link>
          <button className="btn btn--navy" onClick={logout}>Sign Out</button>
        </div>
        <p className="form-note" style={{ marginTop: "1.5rem" }}>No administrator yet? Set one up at <Link href="/install">/install</Link>.</p>
      </div></div>
    );
  }

  const cols = tab !== "staff" ? TABLES[tab].cols : [];
  const editable = tab !== "consultations" && tab !== "staff";

  return (
    <section className="section">
      <div className="container">
        <div className="flex between center-y wrap" style={{ gap: "1rem", marginBottom: "2rem" }}>
          <div>
            <span className="eyebrow">Content Management</span>
            <h1 style={{ margin: 0 }}>Admin Dashboard</h1>
            {user && <p className="form-note">Signed in as {user.email} · <strong>{profile.role}</strong></p>}
          </div>
          <div className="flex gap">
            <Link href="/" className="btn btn--outline btn--sm">View Site ↗</Link>
            <button className="btn btn--navy btn--sm" onClick={logout}>Sign Out</button>
          </div>
        </div>

        <div className="tag-row" style={{ marginBottom: "1.6rem" }}>
          {tabs.map(([k, label]) => (
            <button key={k} className={`chip-toggle${tab === k ? " active" : ""}`} onClick={() => switchTab(k)}>{label}</button>
          ))}
        </div>

        {tab === "content" ? (
          <SiteContentEditor />
        ) : tab === "staff" ? (
          <StaffPanel staff={staff} loading={loading} meId={user?.id} onApprove={setApproved} onRole={setRole} onRemove={removeStaff} />
        ) : (
          <>
            <div className="flex between center-y" style={{ marginBottom: "1.2rem" }}>
              <h2 style={{ margin: 0, textTransform: "capitalize" }}>{tab}</h2>
              {editable && <button className="btn btn--gold btn--sm" onClick={() => { setModalErr(""); setEditing({ record: null }); }}>+ New</button>}
            </div>
            {loading ? <p className="form-note">Loading…</p> : rows.length === 0 ? (
              <div className="empty-state"><p>No records yet.</p></div>
            ) : (
              <div style={{ overflowX: "auto" }}>
                <table style={{ width: "100%", borderCollapse: "collapse", background: "#fff", borderRadius: "var(--radius)", overflow: "hidden", boxShadow: "var(--shadow-sm)" }}>
                  <thead><tr>{cols.map((c) => <th key={c} style={th}>{head(c)}</th>)}<th style={th}></th></tr></thead>
                  <tbody>
                    {rows.map((r) => (
                      <tr key={r.id}>
                        {cols.map((c) => <td key={c} style={td}>{cellVal(c, r[c])}</td>)}
                        <td style={td}>
                          <div className="flex gap" style={{ gap: ".4rem" }}>
                            {editable
                              ? <button className="chip-toggle" onClick={() => { setModalErr(""); setEditing({ record: r }); }}>Edit</button>
                              : <button className="chip-toggle" onClick={() => setViewing(r)}>View</button>}
                            <button className="chip-toggle" onClick={() => remove(r.id)}>Delete</button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </>
        )}
      </div>

      {editing && (
        <Modal title={`${editing.record ? "Edit" : "New"} ${SCHEMAS[tab].label}`} onClose={() => setEditing(null)}>
          {modalErr && <div className="alert alert--error">{modalErr}</div>}
          <form onSubmit={save}>
            {SCHEMAS[tab].fields.map((f) => {
              const val = editing.record ? (editing.record[f.name] ?? "") : (f.default ?? "");
              return (
                <div className="field" key={f.name}>
                  <label>{f.label}{f.required ? " *" : ""}</label>
                  {f.type === "textarea" ? (
                    <textarea name={f.name} defaultValue={val} style={f.big ? { minHeight: 180 } : undefined} />
                  ) : f.type === "select" ? (
                    <select name={f.name} defaultValue={val || f.default}>{f.options.map((o) => <option key={o}>{o}</option>)}</select>
                  ) : f.type === "color" ? (
                    <input type="color" name={f.name} defaultValue={val || "#12305a"} style={{ height: 46, padding: 4 }} />
                  ) : (
                    <input type={f.type} name={f.name} defaultValue={val} required={f.required}
                      placeholder={f.name === "slug" ? "auto-fills from title" : undefined}
                      onFocus={(e) => { if (f.name === "slug" && !e.target.value) { const t = e.target.form.title; if (t && t.value) e.target.value = slugify(t.value); } }}
                    />
                  )}
                </div>
              );
            })}
            <div className="flex gap" style={{ marginTop: "1rem" }}>
              <button type="submit" className="btn btn--gold">{editing.record ? "Save Changes" : "Create"}</button>
              <button type="button" className="btn btn--outline" onClick={() => setEditing(null)}>Cancel</button>
            </div>
          </form>
        </Modal>
      )}

      {viewing && (
        <Modal title="Consultation Request" onClose={() => setViewing(null)}>
          {["name", "email", "phone", "practice_area", "subject", "message", "source", "created_at"].map((k) => viewing[k] ? (
            <div className="field" key={k}>
              <label>{head(k)}</label>
              <div style={{ padding: ".7rem 1rem", background: "var(--bg-soft)", borderRadius: 10 }}>{k.includes("_at") ? fmtDate(viewing[k]) : viewing[k]}</div>
            </div>
          ) : null)}
          <div className="flex gap" style={{ marginTop: "1rem" }}>
            <a className="btn btn--gold" href={`mailto:${viewing.email}`}>Reply by Email</a>
            <button type="button" className="btn btn--outline" onClick={() => setViewing(null)}>Close</button>
          </div>
        </Modal>
      )}
    </section>
  );
}

function StaffPanel({ staff, loading, meId, onApprove, onRole, onRemove }) {
  const pending = staff.filter((s) => !s.approved);
  return (
    <>
      <div className="flex between center-y" style={{ marginBottom: "1.2rem" }}>
        <h2 style={{ margin: 0 }}>Staff &amp; Access</h2>
        {pending.length > 0 && <span className="pill" style={{ background: "#fdecea", color: "var(--danger)" }}>{pending.length} pending approval</span>}
      </div>
      {loading ? <p className="form-note">Loading…</p> : staff.length === 0 ? (
        <div className="empty-state"><p>No staff yet.</p></div>
      ) : (
        <div style={{ overflowX: "auto" }}>
          <table style={{ width: "100%", borderCollapse: "collapse", background: "#fff", borderRadius: "var(--radius)", overflow: "hidden", boxShadow: "var(--shadow-sm)" }}>
            <thead><tr>{["Name", "Email", "Role", "Status", "Joined"].map((c) => <th key={c} style={th}>{c}</th>)}<th style={th}></th></tr></thead>
            <tbody>
              {staff.map((s) => (
                <tr key={s.id}>
                  <td style={td}>{s.full_name || "—"}{s.id === meId && <span className="pill" style={{ marginLeft: 6 }}>you</span>}</td>
                  <td style={td}>{s.email}</td>
                  <td style={td}><span className="pill">{s.role}</span></td>
                  <td style={td}>{s.approved ? <span style={{ color: "var(--success)", fontWeight: 600 }}>● Approved</span> : <span style={{ color: "var(--gold-500)", fontWeight: 600 }}>● Pending</span>}</td>
                  <td style={td}>{fmtDate(s.created_at)}</td>
                  <td style={td}>
                    <div className="flex gap wrap" style={{ gap: ".4rem" }}>
                      {!s.approved
                        ? <button className="chip-toggle" style={{ borderColor: "var(--success)", color: "var(--success)" }} onClick={() => onApprove(s.id, true)}>Approve</button>
                        : <button className="chip-toggle" onClick={() => onApprove(s.id, false)} disabled={s.id === meId}>Revoke</button>}
                      {s.role === "admin"
                        ? <button className="chip-toggle" onClick={() => onRole(s.id, "staff")} disabled={s.id === meId}>Make Staff</button>
                        : <button className="chip-toggle" onClick={() => onRole(s.id, "admin")}>Make Admin</button>}
                      <button className="chip-toggle" style={{ borderColor: "var(--danger)", color: "var(--danger)" }} onClick={() => onRemove(s.id)} disabled={s.id === meId}>Remove</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      <p className="form-note" style={{ marginTop: "1rem" }}>Approve new registrations here. “Make Admin” lets a person approve others. You cannot revoke or remove your own account.</p>
    </>
  );
}

function Modal({ title, onClose, children }) {
  return (
    <div onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
      style={{ position: "fixed", inset: 0, background: "rgba(10,26,48,.55)", display: "grid", placeItems: "center", zIndex: 100, padding: "1.5rem" }}>
      <div style={{ background: "#fff", borderRadius: "var(--radius)", width: "min(640px,100%)", maxHeight: "90vh", overflow: "auto", padding: "2rem", boxShadow: "var(--shadow-lg)" }}>
        <div className="flex between center-y"><h3 style={{ marginTop: 0 }}>{title}</h3><button className="chip-toggle" onClick={onClose}>✕</button></div>
        {children}
      </div>
    </div>
  );
}

const th = { textAlign: "left", padding: ".9rem 1.1rem", borderBottom: "1px solid var(--line)", background: "var(--bg-soft)", fontSize: ".74rem", letterSpacing: ".08em", textTransform: "uppercase", color: "var(--slate)" };
const td = { textAlign: "left", padding: ".9rem 1.1rem", borderBottom: "1px solid var(--line)", fontSize: ".92rem" };
function cellVal(c, v) {
  if (v == null || v === "") return "—";
  if (c.includes("_at") || c.includes("date")) return fmtDate(v);
  const s = String(v);
  return s.length > 60 ? s.slice(0, 60) + "…" : s;
}
