# Cylinder Testing Center — Repository Memory

This file provides persistent project context across Antigravity sessions for the **Cylinder Testing Center** website (`d:\ProjectFolder\Cylinder_Testing_Center`).

## 1. Authoritative Brief & Current Progress
- Always follow [Cylinder_Testing_Center_Website_Brief.md](Docs/Cylinder_Testing_Center_Website_Brief.md) for all business, accuracy, bilingual, design, SEO, and deployment rules.
- Check [progress.md](progress.md) at the start of each session for completed phases, pending assets/decisions, and next tasks.

## 2. Strict Business Scope & Accuracy Rules
- **CNG cylinders/tanks only:** Never state or imply LPG cylinders, vehicle servicing, or unrelated products.
- **Zero fabrication:** Never invent license/PESO numbers, government/accreditation claims, test pressures, standards, validity periods, guaranteed safety/results, turnaround times, years of experience, customer counts, ratings, reviews, or pricing.
- **Real photos only:** Never present stock images or AI-generated visuals as actual center photos. Keep placeholders clearly marked until the owner supplies real photos.
- **Approval before publishing:** Never `git commit`, `git push`, or deploy without the owner's explicit approval.

## 3. Confirmed Owner Decisions & Business Details
- **Business Name (EN / MR):** `Cylinder Testing Center` / `सिलेंडर टेस्टिंग सेंटर` (confirmed from Google Maps listing + owner).
- **Phone & WhatsApp (same number):** `098508 84191` (`tel:+919850884191`, `https://wa.me/919850884191`).
- **Address (EN):** `Near Mahadev Temple, Shewalewadi, Pune, Maharashtra 412307`
- **Address (MR):** `महादेव मंदिराजवळ, शेवाळेवाडी, पुणे, महाराष्ट्र ४१२३०७`
- **Opening Hours:** Monday – Saturday `10:00 AM – 6:00 PM` | Sunday `Closed`
- **Google Maps Listing & Directions:**
  - Listing share link: `https://maps.app.goo.gl/2cYar17nwnpd2z8f7?g_st=aw`
  - Direct Directions link (coordinates resolved from owner's listing): `https://www.google.com/maps/dir/?api=1&destination=18.4883511,73.9714463`
- **Contact Workflow:** **Option A** — Direct contact buttons only (`Call Now`, `WhatsApp Enquiry`, `Get Directions`). Do **not** add an enquiry form unless the owner changes this decision.
- **Confirmed Services (CNG cylinders only):**
  1. `CNG Cylinder Hydrostatic Testing`
  2. `CNG Cylinder Leakage Testing`
  3. `CNG Cylinder Inspection`
- **PESO Approval:** Owner confirmed the center has PESO approval and requested showing **only the PESO title** (`PESO Approved` / `PESO मान्यताप्राप्त`) for now; license number/details may be added later if the owner supplies and approves exact wording.

## 4. Technical & Design Conventions
- **Stack:** Lightweight static **HTML5**, **CSS3** (variables, mobile-first), and **Vanilla JavaScript** — no frameworks, backend, or heavy dependencies.
- **Hosting & VCS Target:** GitHub + Vercel free plan (Phase 4).
- **Palette:** Navy blue (`#0B1B32` / `#0F2442`), White (`#FFFFFF`), Light grey (`#F4F6F9`), and subtle Warm orange/amber (`#B45309` / `#FEF3E2`) used sparingly for key CTAs and highlights.
- **Bilingual (`EN | मराठी`):**
  - Default language is English (`en`), switchable to Marathi (`mr`) via header buttons, persisted in `sessionStorage` (`ctc_selected_lang`).
  - All translatable text, `alt` attributes, `aria-label` attributes, `<title>`, meta description, `<html lang>`, and WhatsApp prefilled message URLs are driven by `data-i18n*` attributes in `index.html` and `TRANSLATIONS` in `js/script.js`. Keep `en` and `mr` dictionaries in 100% key parity.
  - Font stack includes `Inter` + `Noto Sans Devanagari` with system Devanagari fallbacks.

## 5. Available Tooling Note
- **Inspo MCP (`inspo`):** Installed globally in `~/.gemini/config/mcp_config.json` (`npx -y inspo-mcp`). If connected in the session's MCP server list, it can be used for UI/layout reference in Phase 3 polish if desired.
