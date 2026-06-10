"use client";
import { useEffect, useState } from "react";
import { getBrowserClient } from "@/lib/supabase";
import { CONTENT_SECTIONS } from "@/lib/content-defaults";

const clone = (v) => JSON.parse(JSON.stringify(v));

export default function SiteContentEditor() {
  const sb = getBrowserClient();
  const [key, setKey] = useState(CONTENT_SECTIONS[0].key);
  const [value, setValue] = useState(null);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [msg, setMsg] = useState("");

  const section = CONTENT_SECTIONS.find((s) => s.key === key);

  async function loadSection(k) {
    setMsg(""); setLoading(true);
    const def = CONTENT_SECTIONS.find((s) => s.key === k).default;
    const sec = CONTENT_SECTIONS.find((s) => s.key === k);
    let v = clone(def);
    if (sb) {
      const { data } = await sb.from("site_content").select("data").eq("key", k).maybeSingle();
      if (data?.data) v = sec.type === "object" ? { ...clone(def), ...data.data } : data.data;
    }
    setValue(v); setLoading(false);
  }

  useEffect(() => { loadSection(key); /* eslint-disable-next-line */ }, [key]);

  function cleanLines(arr) {
    return (arr || []).map((s) => String(s).trim()).filter(Boolean);
  }
  function cleanValue() {
    const v = clone(value);
    const cleanItem = (fields, obj) => {
      fields.forEach((f) => {
        if (f.type === "lines") obj[f.name] = cleanLines(obj[f.name]);
        if (f.type === "repeater") obj[f.name] = (obj[f.name] || []).map((it) => cleanItem(f.item, it));
      });
      return obj;
    };
    if (section.type === "object") return cleanItem(section.fields, v);
    return (v || []).map((it) => cleanItem(section.item, it));
  }

  async function save() {
    if (!sb) { setMsg("Connect Supabase to save."); return; }
    setSaving(true); setMsg("");
    const payload = cleanValue();
    const { error } = await sb.from("site_content").upsert(
      { key, data: payload, updated_at: new Date().toISOString() },
      { onConflict: "key" }
    );
    setSaving(false);
    setMsg(error ? "Error: " + error.message : "Saved. Changes appear on the site within a few minutes (or immediately after redeploy).");
    if (!error) setValue(payload);
  }

  function resetDefault() {
    if (!confirm("Reset this section to the original built-in text? (Not saved until you click Save.)")) return;
    setValue(clone(section.default));
    setMsg("Reset to defaults — click Save to apply.");
  }

  return (
    <div>
      <div className="flex between center-y" style={{ marginBottom: "1.2rem" }}>
        <h2 style={{ margin: 0 }}>Site Content</h2>
      </div>

      <div className="tag-row" style={{ marginBottom: "1.6rem" }}>
        {CONTENT_SECTIONS.map((s) => (
          <button key={s.key} className={`chip-toggle${key === s.key ? " active" : ""}`} onClick={() => setKey(s.key)}>{s.label}</button>
        ))}
      </div>

      {msg && <div className={`alert ${msg.startsWith("Error") ? "alert--error" : "alert--success"}`}>{msg}</div>}

      {loading || value == null ? (
        <p className="form-note">Loading…</p>
      ) : (
        <div className="form-card">
          {section.type === "object" ? (
            <Fields fields={section.fields} obj={value} onChange={setValue} />
          ) : (
            <Repeater itemFields={section.item} items={value} onChange={setValue} addLabel={`Add ${section.label}`} />
          )}
          <div className="flex gap" style={{ marginTop: "1.4rem" }}>
            <button className="btn btn--gold" onClick={save} disabled={saving}>{saving ? "Saving…" : "Save Changes"}</button>
            <button className="btn btn--outline" onClick={resetDefault} disabled={saving}>Reset to default</button>
          </div>
        </div>
      )}
    </div>
  );
}

function Fields({ fields, obj, onChange }) {
  const set = (name, val) => onChange({ ...obj, [name]: val });
  return fields.map((f) => (
    <Field key={f.name} field={f} value={obj[f.name]} onChange={(v) => set(f.name, v)} />
  ));
}

function Field({ field, value, onChange }) {
  if (field.type === "repeater") {
    return (
      <div className="field">
        <label>{field.label}</label>
        <Repeater itemFields={field.item} items={value || []} onChange={onChange} addLabel="Add item" />
      </div>
    );
  }
  return (
    <div className="field">
      <label>{field.label}</label>
      {field.type === "textarea" ? (
        <textarea value={value || ""} readOnly={field.readOnly} onChange={(e) => onChange(e.target.value)} />
      ) : field.type === "lines" ? (
        <textarea value={(value || []).join("\n")} onChange={(e) => onChange(e.target.value.split("\n"))} style={{ minHeight: 110 }} />
      ) : (
        <input type="text" value={value || ""} readOnly={field.readOnly} onChange={(e) => onChange(e.target.value)}
          style={field.readOnly ? { background: "var(--bg-soft)", color: "var(--muted)" } : undefined} />
      )}
    </div>
  );
}

function Repeater({ itemFields, items, onChange, addLabel }) {
  const list = items || [];
  const update = (idx, newItem) => onChange(list.map((it, i) => (i === idx ? newItem : it)));
  const add = () => {
    const blank = {};
    itemFields.forEach((f) => { blank[f.name] = f.type === "lines" ? [] : ""; });
    onChange([...list, blank]);
  };
  const remove = (idx) => onChange(list.filter((_, i) => i !== idx));
  const move = (idx, dir) => {
    const j = idx + dir;
    if (j < 0 || j >= list.length) return;
    const copy = [...list];
    [copy[idx], copy[j]] = [copy[j], copy[idx]];
    onChange(copy);
  };

  return (
    <div>
      {list.map((item, idx) => (
        <div key={idx} style={{ border: "1px solid var(--line)", borderRadius: "10px", padding: "1rem 1.1rem", marginBottom: "1rem", background: "var(--bg-soft)" }}>
          <div className="flex between center-y" style={{ marginBottom: ".6rem" }}>
            <strong style={{ fontSize: ".82rem", color: "var(--slate)" }}>#{idx + 1}</strong>
            <div className="flex gap" style={{ gap: ".3rem" }}>
              <button type="button" className="chip-toggle" onClick={() => move(idx, -1)} title="Move up">↑</button>
              <button type="button" className="chip-toggle" onClick={() => move(idx, 1)} title="Move down">↓</button>
              <button type="button" className="chip-toggle" style={{ borderColor: "var(--danger)", color: "var(--danger)" }} onClick={() => remove(idx)}>Remove</button>
            </div>
          </div>
          <Fields fields={itemFields} obj={item} onChange={(newItem) => update(idx, newItem)} />
        </div>
      ))}
      <button type="button" className="btn btn--outline btn--sm" onClick={add}>+ {addLabel}</button>
    </div>
  );
}
