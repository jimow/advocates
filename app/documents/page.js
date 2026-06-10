import Link from "next/link";
import { getDocuments } from "@/lib/data";
import { pageMeta, breadcrumbJsonLd } from "@/lib/seo";
import DocumentsBrowser from "@/components/DocumentsBrowser";
import JsonLd from "@/components/JsonLd";

export const revalidate = 600;

export const metadata = pageMeta({
  title: "Legal Documents & Forms (Free Downloads)",
  path: "/documents",
  description: "Download free legal document templates and forms — sale agreements, affidavits, employment contracts, demand letters, and more — from Adan Kulow & Associates Advocates.",
  keywords: ["free legal forms Kenya", "legal document templates Kenya", "sale agreement template Kenya", "affidavit template Kenya"],
});

export default async function DocumentsPage() {
  const docs = await getDocuments();
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Documents", path: "/documents" }])} />
      <section className="page-hero">
        <div className="container">
          <div className="breadcrumb"><Link href="/">Home</Link> › Documents</div>
          <h1>Legal Documents &amp; Forms</h1>
          <p>A curated library of legal templates and forms, free to download. Always have a qualified advocate review documents before use.</p>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <DocumentsBrowser documents={docs} />
          <div className="disclaimer">
            <strong>Please note:</strong> These templates are provided as a convenience and for general reference only. They are not a substitute for legal advice. Requirements vary by matter — consult an advocate before relying on any document. <Link href="/consultation">Book a consultation →</Link>
          </div>
        </div>
      </section>
    </>
  );
}
