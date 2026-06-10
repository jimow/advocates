import { getServerClient, isSupabaseConfigured } from "./supabase";

/* ---------------- Demo content (used until Supabase is connected) ---------- */
const DEMO_BODY = [
  "This article is provided for general information only and does not constitute legal advice. For advice tailored to your circumstances, please contact Adan Kulow & Associates Advocates.",
  "## Overview",
  "Kenya's legal and regulatory landscape continues to evolve rapidly. Businesses and individuals alike must stay informed of their rights and obligations to avoid costly disputes and ensure compliance.",
  "## Key Considerations",
  "Each matter turns on its own facts. The relevant statutes, case law, and regulatory guidance must be read together to arrive at a sound position. Our team translates complex legal requirements into practical, commercially sensible steps.",
  "## Practical Steps",
  "1. Identify the legal framework that applies to your situation.\n2. Gather and review all relevant documentation.\n3. Assess your risk exposure and available remedies.\n4. Engage qualified counsel early to protect your position.",
  "## Conclusion",
  "Proactive legal planning is far less expensive than reactive litigation. If any of the issues raised here affect you or your business, our advocates are ready to assist.",
].join("\n\n");

const DEMO_NEWS = [
  { id: "n1", slug: "adk-advises-on-2-4b-banking-facility", title: "ADK Advocates Advises on Landmark KES 2.4B Banking Facility", category: "Firm News", excerpt: "Our Banking & Finance team acted as lead counsel on a syndicated facility agreement for a leading regional lender.", body: DEMO_BODY, author: "Adan Kulow Maalim", published_at: "2026-05-18", status: "published", cover_color: "#12305a" },
  { id: "n2", slug: "firm-expands-conveyancing-with-digital-tools", title: "Firm Expands Conveyancing Practice with New Digital Land Registry Tools", category: "Announcement", excerpt: "In response to Kenya's digitised land registry, we have invested in faster, more secure property transactions.", body: DEMO_BODY, author: "Abdiqafar Ali Teno", published_at: "2026-05-04", status: "published", cover_color: "#0d2240" },
  { id: "n3", slug: "adk-recognised-for-dispute-resolution-excellence", title: "ADK Advocates Recognised for Excellence in Dispute Resolution", category: "Recognition", excerpt: "The firm's litigation department was commended for its track record in commercial arbitration and civil litigation.", body: DEMO_BODY, author: "Adan Kulow Maalim", published_at: "2026-04-21", status: "published", cover_color: "#1b4178" },
];

const DEMO_ARTICLES = [
  { id: "a1", slug: "data-protection-act-compliance-guide-kenya", title: "Understanding the Data Protection Act: A Compliance Guide for Kenyan Businesses", category: "Corporate & Commercial", excerpt: "A practical walkthrough of registration, consent, and data subject rights every business handling personal data must understand.", body: DEMO_BODY, author: "Adan Kulow Maalim", published_at: "2026-05-12", read_minutes: 7, status: "published", cover_color: "#12305a" },
  { id: "a2", slug: "land-due-diligence-checklist-kenya", title: "Buying Land in Kenya: Key Due Diligence Steps Before You Sign", category: "Conveyancing & Property", excerpt: "From title searches to Land Control Board consent, here is the conveyancing checklist that protects your investment.", body: DEMO_BODY, author: "Abdiqafar Ali Teno", published_at: "2026-04-30", read_minutes: 6, status: "published", cover_color: "#0d2240" },
  { id: "a3", slug: "employee-or-contractor-kenyan-labour-law", title: "Employee or Contractor? Classifying Workers Under Kenyan Labour Law", category: "Employment & Labour", excerpt: "Misclassification carries real liability. We unpack the legal tests the courts apply and the consequences of getting it wrong.", body: DEMO_BODY, author: "Adan Kulow Maalim", published_at: "2026-04-15", read_minutes: 5, status: "published", cover_color: "#1b4178" },
  { id: "a4", slug: "public-procurement-disputes-administrative-review", title: "An Introduction to Public Procurement Disputes and Administrative Review", category: "Public Procurement", excerpt: "How aggrieved bidders can challenge a tender award through the Public Procurement Administrative Review Board.", body: DEMO_BODY, author: "Adan Kulow Maalim", published_at: "2026-03-28", read_minutes: 8, status: "published", cover_color: "#12305a" },
];

const DEMO_DOCS = [
  { id: "d1", title: "Client Intake & Engagement Form", category: "Firm Forms", description: "Standard onboarding form to open a new matter with the firm.", file_url: "#", file_type: "PDF", file_size: "182 KB" },
  { id: "d2", title: "Sale Agreement Template (Land)", category: "Conveyancing", description: "Template agreement for the sale and purchase of immovable property.", file_url: "#", file_type: "DOCX", file_size: "96 KB" },
  { id: "d3", title: "Letter of Demand Template", category: "Litigation", description: "Pre-litigation demand letter to commence debt recovery.", file_url: "#", file_type: "DOCX", file_size: "54 KB" },
  { id: "d4", title: "Employment Contract Template", category: "Employment", description: "Compliant contract of service under the Employment Act, 2007.", file_url: "#", file_type: "DOCX", file_size: "120 KB" },
  { id: "d5", title: "Power of Attorney (General)", category: "Conveyancing", description: "General power of attorney for property and financial matters.", file_url: "#", file_type: "PDF", file_size: "88 KB" },
  { id: "d6", title: "Affidavit Template", category: "Litigation", description: "General-purpose sworn affidavit template for court filings.", file_url: "#", file_type: "DOCX", file_size: "40 KB" },
  { id: "d7", title: "NDA / Confidentiality Agreement", category: "Corporate", description: "Mutual non-disclosure agreement for commercial negotiations.", file_url: "#", file_type: "DOCX", file_size: "72 KB" },
  { id: "d8", title: "Consultation Booking Checklist", category: "Firm Forms", description: "What to prepare and bring to your first consultation.", file_url: "#", file_type: "PDF", file_size: "60 KB" },
];

/* ------------------------------- Fetchers --------------------------------- */
export async function getNews({ limit } = {}) {
  const sb = getServerClient();
  if (sb) {
    let q = sb.from("news").select("*").eq("status", "published").order("published_at", { ascending: false });
    if (limit) q = q.limit(limit);
    const { data, error } = await q;
    if (error) { console.error(error); return []; }
    return data;
  }
  return limit ? DEMO_NEWS.slice(0, limit) : DEMO_NEWS;
}

export async function getNewsBySlug(slug) {
  const sb = getServerClient();
  if (sb) {
    const { data } = await sb.from("news").select("*").eq("slug", slug).eq("status", "published").maybeSingle();
    return data || null;
  }
  return DEMO_NEWS.find((n) => n.slug === slug) || null;
}

export async function getArticles({ limit, category } = {}) {
  const sb = getServerClient();
  if (sb) {
    let q = sb.from("articles").select("*").eq("status", "published").order("published_at", { ascending: false });
    if (category && category !== "All") q = q.eq("category", category);
    if (limit) q = q.limit(limit);
    const { data, error } = await q;
    if (error) { console.error(error); return []; }
    return data;
  }
  let list = DEMO_ARTICLES;
  if (category && category !== "All") list = list.filter((a) => a.category === category);
  return limit ? list.slice(0, limit) : list;
}

export async function getArticleBySlug(slug) {
  const sb = getServerClient();
  if (sb) {
    const { data } = await sb.from("articles").select("*").eq("slug", slug).eq("status", "published").maybeSingle();
    return data || null;
  }
  return DEMO_ARTICLES.find((a) => a.slug === slug) || null;
}

export async function getDocuments() {
  const sb = getServerClient();
  if (sb) {
    const { data, error } = await sb.from("documents").select("*").order("created_at", { ascending: false });
    if (error) { console.error(error); return []; }
    return data;
  }
  return DEMO_DOCS;
}

export { isSupabaseConfigured };
