# জনতার অধিকার — Jonotar Odhikar (`jonotarodhikar.com`)

> **ন্যায়, সত্য ও গণমানুষের কণ্ঠস্বর**  
> Built with **Next.js 16 + React 19 + Tailwind CSS v4**

A flagship Bangladeshi Bangla digital news portal crafted to match the **জনতার অধিকার** royal emblem (**Civic Royal Navy `#123175`**, **Sovereign Gold `#D4A33A`**, **People's Crimson `#C61E24`**, and **Editorial Ivory `#FAF9F5`** with full **Dark Mode** support).

## Highlights
- **Transparent Circular Emblem Assets:** Crisp anti-aliased cropped PNG logo (`public/images/jonotar-odhikar-logo.png`), `512×512` app icon (`src/app/icon.png`), and `1200×630` OpenGraph card (`public/images/jonotar-odhikar-og.jpg`).
- **100% Backend-Connected Public Portal & Editorial Admin Desk:**
  - Live SSR news feed, categories, 8-division & 64-district explorer, article reader with AI Summary & Audio Player support, breaking ticker, live search, archive calendar, photo stories, video hub, RSS, sitemaps, and Google News JSON-LD.
  - Full Admin Desk (`/admin/*`): Dashboard, Articles CRUD + Editorial Workflow (Draft → Pending → Approve/Reject/Recall), Categories, Editorial Board, 5-Slot Advertisements, 5-Tab Analytics, and Users & Roles.
- **Dual-Mode Backend Compatibility:**
  - Works out of the box with the live multi-tenant Django REST API (`https://newspaper.167.86.79.144.sslip.io` with `X-Tenant-Slug: jonotarodhikar`).
  - Ready for a dedicated Django backend (`https://api.jonotarodhikar.com`) by setting `NEWS_API_BASE_URL` / `NEXT_PUBLIC_NEWS_API_BASE_URL` and leaving `NEWS_TENANT_SLUG=""`.

## Environment Variables

```env
NEWS_API_BASE_URL=https://newspaper.167.86.79.144.sslip.io
NEXT_PUBLIC_NEWS_API_BASE_URL=https://newspaper.167.86.79.144.sslip.io
NEWS_TENANT_SLUG=jonotarodhikar
NEXT_PUBLIC_NEWS_TENANT_SLUG=jonotarodhikar
NEXT_PUBLIC_SITE_URL=https://www.jonotarodhikar.com
```
