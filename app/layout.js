import "./globals.css";
import { Inter, Cormorant_Garamond } from "next/font/google";
import { SITE } from "@/lib/config";
import { legalServiceJsonLd, websiteJsonLd } from "@/lib/seo";
import { getFirm } from "@/lib/content";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import JsonLd from "@/components/JsonLd";

const inter = Inter({ subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: "--font-inter", display: "swap" });
const cormorant = Cormorant_Garamond({ subsets: ["latin"], weight: ["500", "600", "700"], style: ["normal", "italic"], variable: "--font-cormorant", display: "swap" });

export const metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: `${SITE.name} | Leading Law Firm in Nairobi, Kenya`,
    template: `%s | ${SITE.shortName}`,
  },
  description: SITE.description,
  applicationName: SITE.name,
  authors: [{ name: SITE.name }],
  generator: "Next.js",
  keywords: [
    "law firm Kenya", "advocates Nairobi", "lawyers Kenya", "Kenyan law firm",
    "litigation lawyers Kenya", "corporate lawyers Nairobi", "conveyancing advocates Kenya",
    "Adan Kulow Advocates", "best law firm Nairobi", "legal services Kenya",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website", locale: "en_KE", url: SITE.url, siteName: SITE.name,
    title: `${SITE.name} | Leading Law Firm in Nairobi, Kenya`,
    description: SITE.description,
  },
  twitter: { card: "summary_large_image", title: SITE.name, description: SITE.description },
  robots: {
    index: true, follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
  },
  verification: SITE.googleVerification ? { google: SITE.googleVerification } : undefined,
  category: "Legal Services",
};

export const viewport = {
  themeColor: "#0a1a30",
  width: "device-width",
  initialScale: 1,
};

export default async function RootLayout({ children }) {
  const firm = await getFirm();
  return (
    <html lang="en-KE" className={`${inter.variable} ${cormorant.variable}`}>
      <body>
        <JsonLd data={legalServiceJsonLd(firm)} />
        <JsonLd data={websiteJsonLd()} />
        <Header firm={firm} />
        <main>{children}</main>
        <Footer firm={firm} />
      </body>
    </html>
  );
}
