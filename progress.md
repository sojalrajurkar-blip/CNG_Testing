# Project Progress — Cylinder Testing Center Website

**Last Updated:** 2026-12-14  
**Current Phase:** Phase 4 — Deployed on Vercel (`https://cylindertestingcenter.vercel.app/`); Post-Launch Search Console & Google Business Profile Setup In Progress

---

## Completed Work

### Phase 1 — Plan & Inspect
- Read and analyzed `Docs/Cylinder_Testing_Center_Website_Brief.md`.
- Inspected workspace (`d:\ProjectFolder\Cylinder_Testing_Center`), confirming a clean new project containing only `Docs/`.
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

### Phase 2 — Homepage Demo Built & Verified
- Created core website files:
  - `index.html` — Semantic single-page layout (`Hero`, `Our Services`, `Testing Process`, `About`, `Gallery`, `Contact` with embedded Center Location Map + direct Directions button, `Footer`)
  - `css/styles.css` — Responsive mobile-first modern-minimal styles (Navy, White, Light grey, subtle Warm amber accents)
  - `js/script.js` — Complete `EN | मराठी` switcher (`85` i18n keys), dynamic bilingual WhatsApp links, `sessionStorage` persistence, and mobile navigation menu
  - `assets/icons/favicon.svg`
  - `assets/images/hero-facility-placeholder.svg` (explicit `800x540` dimensions)
  - `assets/images/gallery-placeholder.svg` (explicit `640x420` dimensions)
  - `README.md` — Local preview instructions
- Verified:
  - `85` translation keys checked (`0` missing in `en` or `mr`; `0` missing asset files).
  - Updated **Get Directions on Google Maps** to use the direct route URL (`https://www.google.com/maps/dir/?api=1&destination=18.4883511,73.9714463`) and added an embedded Google Map card (`View Listing on Google Maps` linking to `https://maps.app.goo.gl/2cYar17nwnpd2z8f7?g_st=aw`).
  - Tested locally at `http://127.0.0.1:8000/` in Chrome earlier (before the map embed addition): `0` console errors/warnings/image-dimension issues, full EN/MR switching, and desktop (`1280x800`) + mobile (`390x844`) layouts. *(Re-verify live map embed visually in Phase 3 QA.)*

### Global MCP Tooling Setup
- Configured **Inspo MCP** (`"inspo"`: `npx -y inspo-mcp`) in global `~/.gemini/config/mcp_config.json` and verified `tools/list` (15 read-only UI reference tools) and `get_filters` execution.

---

## Remaining Optional / Future Enhancements (Deferred Until Owner Supplies Assets)
1. **Real Facility Photos (Optional Later):** Re-add a Facility Gallery section and Hero photograph once the owner provides real photo files (plus logo if desired).
2. **PESO License Number (Optional):** Add verified license/approval wording only if owner chooses to supply and approve it.
3. **Testing Process Steps (Optional):** Add confirmed high-level public steps if owner provides them.
4. **Additional About Info (Optional):** Add verified facility/equipment details if owner provides them.
5. **Domain Preference:** Confirm whether initial release will use Vercel's free `.vercel.app` URL or a custom domain.

---

## Next Tasks (For New Session — Phase 3 & Phase 4)

### Phase 3 — Refine & Complete *(In Progress)*
- **Completed:**
  - Added `robots.txt` (`Allow: /`).
  - Added verified `LocalBusiness` JSON-LD structured data in `index.html` (name, phone, address, verified coordinates, Google Maps link, `knowsLanguage`, `hasOfferCatalog` for the 3 confirmed CNG cylinder services, and Mon–Sat opening hours — no unverified ratings/claims).
  - Applied Inspo-guided layout & UX polish:
    - Added `<meta name="theme-color" content="#0F2442">`, `og:site_name`, `og:locale` (`en_IN` / `mr_IN`), and semantic `<address>` tags.
    - Refined horizontal container padding (`1.5rem`), responsive vertical section rhythm (`clamp(4rem, 6vw, 5.5rem)`), subtle card hover elevation, and `@media print` styles.
    - Added mobile sticky bottom quick-action bar (`Call` | `WhatsApp` | `Directions` below `768px`) with bilingual `EN | मराठी` support and scroll-based active section nav highlighting.
    - Promoted Google Maps access to the top Hero section (clickable `Shewalewadi, Pune` location badge linking to the Google Maps listing + `Google Maps` / `Google Maps दिशा` directions button in Hero CTAs).
    - **Option 1 Cleanup (No Photos Yet):** Removed all `"Demo note"` and `"Placeholder"` markers/badges, deferred the Gallery section (removed `#gallery` links from header & footer), replaced the Hero placeholder SVG with a navy `Center Overview` quick-info card (`hero-info-card`) with verified center details + Google Maps link, and balanced alternating section backgrounds (`#contact` set to light background).
  - Verified `node --check js/script.js`, JSON-LD parsing (`LocalBusiness`, `3` offers), `83` EN/MR translation keys (`0` missing), and `0` demo/placeholder strings remaining in `index.html` or `js/script.js`. *(Visual browser re-check of the updated layout, mobile quickbar, and map embed pending user/browser review.)*
  - Finalized `sitemap.xml`, `robots.txt` (`Sitemap:` directive), canonical `<link>`, `og:url`, and JSON-LD `url` for `https://cylindertestingcenter.vercel.app/`.
- **Remaining / Optional Later:**
  1. Run final browser QA pass on live URL (`https://cylindertestingcenter.vercel.app/`) across mobile + desktop layouts, `EN | मराठी`, links, and embedded map.
  2. *(Optional later)* Whenever real photos, PESO license number, or process steps are supplied, re-enable Gallery and update copy (and add `og:image`).

### Phase 4 — Deploy & Post-Launch
- **Completed:**
  - Initialized Git repository and pushed `main` to `https://github.com/sojalrajurkar-blip/CNG_Testing.git`.
  - Owner deployed site to Vercel (`https://cylindertestingcenter.vercel.app/`).
- **In Progress / Next:**
  1. Commit and push finalized `sitemap.xml`, `robots.txt`, and canonical/`og:url`/JSON-LD `url` updates to GitHub (pending owner's confirmation).
  2. Submit `https://cylindertestingcenter.vercel.app/sitemap.xml` in Google Search Console and request indexing.
  3. Add `https://cylindertestingcenter.vercel.app/` as the Website URL on the existing Google Business Profile / Google Maps listing.
