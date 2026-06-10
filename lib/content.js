import { getServerClient } from "./supabase";
import { defaultContent, sectionDef } from "./content-defaults";
import { PRACTICE_AREAS } from "./practice";

/* Fetch one editable content section. Falls back to defaults if the section
   has not been edited (or if Supabase/table is unavailable). */
export async function getContent(key) {
  const def = defaultContent(key);
  const sb = getServerClient();
  if (!sb) return def;
  try {
    const { data, error } = await sb.from("site_content").select("data").eq("key", key).maybeSingle();
    if (error || !data) return def;
    const stored = data.data;
    const s = sectionDef(key);
    if (s?.type === "object") return { ...def, ...(stored || {}) };
    return stored ?? def; // array sections
  } catch {
    return def;
  }
}

/* Practice areas merged: editable text (name/short/intro/services) from the CMS,
   plus fixed fields (icon, image, keywords) from code, keyed by slug. */
export async function getMergedPracticeAreas() {
  const overrides = await getContent("practice_areas");
  const bySlug = Object.fromEntries((overrides || []).map((o) => [o.slug, o]));
  return PRACTICE_AREAS.map((base) => ({ ...base, ...(bySlug[base.slug] || {}) }));
}

export async function getMergedPracticeArea(slug) {
  const base = PRACTICE_AREAS.find((p) => p.slug === slug);
  if (!base) return null;
  const overrides = await getContent("practice_areas");
  const o = (overrides || []).find((x) => x.slug === slug);
  return { ...base, ...(o || {}) };
}

/* Build a firm object used by header/footer/contact, defaults from SITE config. */
export async function getFirm() {
  return await getContent("firm");
}
