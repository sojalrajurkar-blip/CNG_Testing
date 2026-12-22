# Project Progress — Cylinder Testing Center Website

**Last Updated:** 2026-12-22  
**Current Phase:** Phase 4 — Live on Custom Domain (`https://www.cngcylindertesting.in/`); Domain SEO Configuration Updated (Search Console & Google Business Profile Setup Pending)

---

## Completed Work

### Phase 1 — Plan & Inspect
- Read and analyzed `Docs/Cylinder_Testing_Center_Website_Brief.md`.
- Inspected workspace (`d:\ProjectFolder\Cylinder_Testing_Center`).
- Defined folder structure, section breakdown, bilingual strategy, and missing information checklist.

### Business Information Gathering & Confirmations
- Inspected the owner's Google Maps listing (`https://maps.app.goo.gl/2cYar17nwnpd2z8f7?g_st=aw`).
- Owner confirmed:
  - **Business Name:** `Cylinder Testing Center` (EN) / `सिलेंडर टेस्टिंग सेंटर` (MR)
  - **Phone & WhatsApp:** `098508 84191` (`+91 98508 84191`)
  - **Address:** `Near Mahadev Temple, Shewalewadi, Pune, Maharashtra 412307`
  - **Hours:** Monday – Saturday `10:00 AM – 6:00 PM`, Sunday `Closed`
  - **Contact Workflow:** Option A (direct Call Now, WhatsApp Enquiry, and Get Directions buttons only — no enquiry form)
  - **Services (CNG cylinders only):** CNG Cylinder Hydrostatic Testing, CNG Cylinder Leakage Testing, CNG Cylinder Inspection
  - **PESO Approval:** Show title only (`PESO Approved` / `PESO मान्यताप्राप्त`) for now; license details optional later

### Phase 2 & Phase 3 — Website Build, Cleanup & Full SEO Optimization
- **Core Files & Bilingual Architecture:**
  - `index.html` (`/`, English canonical) & `mr/index.html` (`/mr`, pre-rendered Marathi canonical) with full `<link rel="alternate" hreflang="en" / "mr" / "x-default">` and crawlable language links.
  - `css/styles.css` — Responsive mobile-first modern-minimal styles (Navy, White, Light grey, subtle Warm amber accents), alternating section backgrounds, customer/service-area strip, FAQ grid, and custom 404 layout.
  - `js/script.js` — Bilingual language switcher supporting HTTP route navigation (`/`, `/mr`) plus `file://` in-place translation fallback, dynamic WhatsApp links, mobile menu, and scroll-based active nav highlighting.
  - `404.html` — Custom branded 404 error page (`noindex, follow`) linking back to `/` and `/mr` plus direct phone CTA.
- **Technical, Social & Structured Data SEO:**
  - Generated branded `assets/images/og-cng-testing-card.png` (`1200x630`), `assets/icons/apple-touch-icon.png` (`180x180`), and `favicon.ico` (`48x48`).
  - Added unique EN & MR `<title>`, `<meta name="description">`, `<meta name="robots">`, Open Graph, and Twitter Card metadata.
  - Added unified `@graph` JSON-LD on both `/` and `/mr` (`WebSite`, `LocalBusiness`, `WebPage`, `BreadcrumbList`, `FAQPage`) with verified NAP, geo coordinates, Mon–Sat hours, `areaServed`, and 3 verified CNG cylinder services.
  - Fixed sticky `#top` scroll-to-top bug (`id="top"` moved from sticky `<header>` to `<body>`), converted Google Fonts to non-blocking `preload` + `noscript`, added `defer` to JS, and added explicit `width`/`height` on the map `<iframe>`.
  - Added customer segment & nearby Pune coverage details (`Shewalewadi`, `Hadapsar`, `Phursungi / Fursungi`, `Manjari`, `Uruli Devachi`) and a 6-question factual `#faq` section in both English and Marathi.
  - Added `vercel.json` (`cleanUrls: true`, `trailingSlash: false`, security & cache headers) and updated `sitemap.xml` with bilateral `xhtml:link` `hreflang` annotations.

### Phase 4 — Deployment & Post-Launch
- **Completed:**
  - Pushed initial commits (`f2cf4c9`, `ed2866c`) to `https://github.com/sojalrajurkar-blip/CNG_Testing.git`.
  - Deployed site on Vercel (`https://cylindertestingcenter.vercel.app/`).
  - Executed live browser QA on `https://cylindertestingcenter.vercel.app/` (0 console/network errors on main site; identified `#top` sticky scroll bug, fixed locally).
  - Committed and pushed complete bilingual (`/`, `/mr`), structured data (`@graph` JSON-LD), `404.html`, `vercel.json`, `sitemap.xml`, FAQ/local coverage content, and branded PNG/ICO assets with owner approval.
  - Migrated SEO configuration (`sitemap.xml`, `robots.txt`, canonicals, `hreflang`, Open Graph, Twitter Card, and JSON-LD URLs) from `https://cylindertestingcenter.vercel.app/` to primary domain `https://www.cngcylindertesting.in/`.
- **Pending Manual Action / Post-Deploy Check:**
  1. Verify live production endpoints across `https://www.cngcylindertesting.in/`, `/mr`, `/sitemap.xml`, and `/robots.txt`.
  2. Verify ownership in Google Search Console for `https://www.cngcylindertesting.in/`, submit `https://www.cngcylindertesting.in/sitemap.xml`, and request indexing for `/` and `/mr`.
  3. Update the existing Google Business Profile / Google Maps listing with `https://www.cngcylindertesting.in/` and apply the GBP checklist recommendations.

---

## Optional Future Enhancements (Deferred Until Owner Supplies Assets)
1. **Real Facility Photos (Optional Later):** Add real facility Gallery and Hero photograph once owner provides real photo files.
2. **PESO License Number (Optional):** Add verified license/approval wording only if owner chooses to supply and approve exact wording.
3. **Custom Domain (Optional):** Update canonicals, `hreflang`, JSON-LD, and `sitemap.xml` if a custom domain is added later.
