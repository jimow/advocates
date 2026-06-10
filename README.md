# Adan Kulow & Associates Advocates — Next.js Website

A production-grade, **server-rendered** law-firm website built with **Next.js 14 (App Router)** and **Supabase**, engineered for maximum technical SEO so the firm can compete for top rankings in Kenya.

The site runs in **demo mode** out of the box and becomes fully dynamic once you connect Supabase.

---

## Why this beats a plain static site (for SEO)

| | Old vanilla site | This Next.js site |
|---|---|---|
| Content in HTML | Rendered by JS in the browser — Google saw empty pages | **Server-rendered** — all text is in the HTML on first load |
| Per-page meta | One shared title/description | **Unique title, description, canonical** per page |
| Structured data | None | **JSON-LD**: LegalService, Article, FAQ, Breadcrumbs, Person |
| Sitemap / robots | Manual | **Auto-generated** `/sitemap.xml` + `/robots.txt` |
| Social sharing | None | **Open Graph + Twitter cards** with auto-generated image |
| Performance | OK | Optimised fonts, ISR caching, image formats |
| Clean URLs | `post.html?id=…` | `/articles/buying-land-in-kenya` |

---

## Quick start (demo mode)

```bash
npm install
npm run dev      # http://localhost:3000
```

Sample news, articles, and documents appear immediately. Forms simulate success; the admin dashboard prompts you to connect Supabase.

Build for production:

```bash
npm run build
npm run start
```

---

## Connect Supabase

1. Create a free project at <https://supabase.com>.
2. **SQL Editor → New query** → paste & run [`supabase/schema.sql`](supabase/schema.sql).
3. Copy `.env.local.example` to **`.env.local`** and fill in:

   ```
   NEXT_PUBLIC_SITE_URL=https://www.adkadvocates.co.ke
   NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
   ```

4. **Authentication → Users → Add user** to create a staff login.
5. Visit `/login`, sign in, manage content at `/admin`.

> The `NEXT_PUBLIC_*` prefix is required — it tells Next.js these values are safe for the browser. The anon key is public by design; **Row Level Security** (in the schema) protects your data.

---

## Content management

Everything is managed from **`/admin`** (no code):

- **News / Articles** — title, **URL slug**, category, excerpt, body, author, cover colour, publish date, published/draft status.
- **Documents** — title, category, description, file URL (from Supabase Storage), type, size.
- **Consultations** — read and reply to enquiries submitted through the site.

Article/news **body** supports light formatting: `## Heading`, `1.` numbered lists, `-` bullets, blank-line paragraphs.

New content is **revalidated every 5 minutes** (ISR), so it appears on the live site automatically.

### Uploading downloadable files
Supabase → **Storage → `documents` bucket → Upload** → copy the public URL → paste into a Document's **File URL** in `/admin`.

---

## Project structure

```
app/
  layout.js            Root layout, global SEO metadata, JSON-LD org schema
  page.js              Home (SSR, FAQ schema)
  about/ team/         Static pages
  practice-areas/      List + [slug] detail (Service + Breadcrumb schema)
  news/ articles/      List + [slug] detail (Article + Breadcrumb schema)
  documents/           Downloadable forms (search/filter)
  contact/ consultation/  Forms → Supabase
  login/ admin/        Auth + CMS dashboard
  sitemap.js robots.js manifest.js   Auto-generated SEO files
  opengraph-image.js   Auto-generated social share image
  icon.svg             Favicon
components/             Header, Footer, PostCard, forms, browsers
lib/
  config.js            Firm details + nav (edit firm info here)
  practice.js          11 practice areas (slugs, content, keywords)
  data.js              Data layer (Supabase + demo fallback)
  seo.js               Metadata + JSON-LD builders
  supabase.js utils.js
supabase/schema.sql    Database + RLS + storage + seed
```

---

## Deploy (recommended: Vercel)

1. Push this folder to a GitHub repo.
2. Import it at <https://vercel.com> (it auto-detects Next.js).
3. Add the three `NEXT_PUBLIC_*` environment variables in Vercel project settings.
4. Deploy. Point your domain `adkadvocates.co.ke` at Vercel.

Also works on Netlify, Cloudflare Pages, or any Node host (`npm run build && npm run start`).

---

## ✅ SEO launch checklist (do these after deploy)

Technical SEO is built in. **Rankings also depend on these off-page steps** — they matter as much as the code:

1. **Use the real domain** — set `NEXT_PUBLIC_SITE_URL` to your live HTTPS domain (canonical URLs and sitemap depend on it).
2. **Google Search Console** (<https://search.google.com/search-console>):
   - Verify the domain (paste the token into `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION`).
   - Submit `https://yourdomain/sitemap.xml`.
3. **Google Business Profile** (<https://business.google.com>) — create/claim the firm listing with address, phone, hours, and photos. This is the **single biggest factor** for local "lawyer near me" searches.
4. **Bing Webmaster Tools** — submit the sitemap there too.
5. **Citations & directories** — list the firm on Kenyan legal directories, LSK listings, Yellow Pages Kenya, etc. (consistent name/address/phone).
6. **Backlinks** — get reputable Kenyan sites to link to you (the strongest ranking signal). Guest articles, bar association pages, partnerships.
7. **Publish consistently** — add a fresh article every 1–2 weeks targeting real questions ("how to transfer land in Kenya", "employee rights on termination"). Each becomes a ranking page.
8. **Reviews** — encourage clients to leave Google reviews.
9. **Add real social profiles** in `lib/config.js` (`social`) — strengthens the knowledge graph.
10. **Set the exact office address & geo** in `lib/config.js` for accurate local SEO.

> **Realistic expectation:** technical SEO (done here) gets you *eligible* to rank. Reaching the top 3 for competitive terms takes the off-page work above plus a few months of consistent content and link-building. No code alone can guarantee position — but this foundation removes every technical barrier and is stronger than most competing firm sites.

---

## Tech
Next.js 14 (App Router, SSR/SSG/ISR) · React 18 · Supabase (Postgres, Auth, Storage) · `next/font` · `next/og` · JSON-LD structured data.
