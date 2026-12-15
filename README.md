# Cylinder Testing Center — Website

Official local business website for **Cylinder Testing Center** (`सिलेंडर टेस्टिंग सेंटर`) in **Shewalewadi, Pune, Maharashtra, India**.

- **Live Site (English):** https://cylindertestingcenter.vercel.app/
- **Live Site (Marathi):** https://cylindertestingcenter.vercel.app/mr

## Technical Overview
- Built with lightweight semantic **HTML5**, **CSS3**, and **Vanilla JavaScript** (no frameworks or external JS dependencies).
- Bilingual English (`/`) and Marathi (`/mr`) pages with `hreflang`, localized metadata, and localized JSON-LD structured data (`WebSite`, `LocalBusiness`, `WebPage`, `BreadcrumbList`, `FAQPage`), plus `file://` in-page translation fallback.
- Direct **Call Now**, **WhatsApp Enquiry**, and **Google Maps Directions** actions (Option A workflow).
- Hosted on Vercel with clean URLs (`vercel.json`), custom `404.html`, `robots.txt`, and `sitemap.xml`.

## Project Structure

```text
Cylinder_Testing_Center/
├── Docs/
│   └── Cylinder_Testing_Center_Website_Brief.md
├── assets/
│   ├── icons/
│   │   ├── apple-touch-icon.png
│   │   └── favicon.svg
│   └── images/
│       ├── gallery-placeholder.svg
│       ├── hero-facility-placeholder.svg
│       └── og-cng-testing-card.png
├── css/
│   └── styles.css
├── js/
│   └── script.js
├── mr/
│   └── index.html
├── 404.html
├── favicon.ico
├── index.html
├── progress.md
├── README.md
├── robots.txt
├── sitemap.xml
└── vercel.json
```

## Local Preview

Open a terminal in the project root and run any static server, for example:

```powershell
python -m http.server 8000
```

Then visit `http://localhost:8000/` (English) or `http://localhost:8000/mr/` (Marathi).
