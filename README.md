# AyurSite — SriLatha Gayathri Ayurvedic

A polished, **frontend-only** static business website for **SriLatha Gayathri Ayurvedic**, an
Ayurvedic products store in Hyderabad. It showcases products, educates customers with health
articles, collects enquiries via a Formspree-compatible form, and enables ordering through
**WhatsApp deep links**.

> There is **no backend, database, cart, checkout, payment, or login**. All content lives in a
> single typed data file and the site deploys as static files to Netlify or GitHub Pages.

---

## ✨ Features

- **9 routes** including dynamic product & article pages and a custom 404
- Centralized, fully typed content model — edit one file to update the whole site
- Product catalogue with **search, category filters, sorting, and URL-synced state**
- **WhatsApp ordering** with pre-filled, URL-encoded messages (graceful fallback if unset)
- **Formspree-compatible** contact form with React Hook Form + Zod validation and a clearly
  labelled demo mode
- Health-tips blog with structured, reusable article content
- SEO system: per-page titles, meta, Open Graph, Twitter cards, JSON-LD, sitemap & robots
- Accessibility: semantic HTML, keyboard support, focus states, ARIA, reduced-motion support
- Graceful image fallbacks, lazy loading, and layout-shift prevention
- Responsive from 320px mobile to large desktop

---

## 🧰 Technology stack

| Area          | Choice                                   |
| ------------- | ---------------------------------------- |
| Framework     | React 18 + TypeScript                    |
| Build tool    | Vite 6                                    |
| Styling       | Tailwind CSS (custom brand theme tokens) |
| Routing       | React Router 6 (with code splitting)     |
| Icons         | lucide-react                             |
| Animation     | Framer Motion (subtle, reduced-motion aware) |
| Forms         | React Hook Form + Zod                     |
| Form delivery | Formspree (external service)             |
| Deployment    | Netlify / GitHub Pages (static)          |

---

## 🚀 Getting started

### Prerequisites
- Node.js 20+ and npm

### Installation
```bash
npm install
```

### Development
```bash
npm run dev
```
Open the printed local URL (default `http://localhost:5173`).

### Production build
```bash
npm run build      # type-checks then builds to /dist
npm run preview    # preview the production build locally
```

### Linting
```bash
npm run lint
```

---

## 🔐 Environment variables

Copy `.env.example` to `.env` and fill in the values. **All are public, client-safe values — never
put secrets here.** Sensible fallbacks from `src/data/siteData.ts` are used when a variable is blank.

| Variable                  | Purpose                                                            |
| ------------------------- | ----------------------------------------------------------------- |
| `VITE_WHATSAPP_NUMBER`    | WhatsApp number, **country code + digits only** (e.g. `919876543210`) |
| `VITE_FORMSPREE_ENDPOINT` | Formspree form endpoint URL. Blank ⇒ contact form runs in demo mode |
| `VITE_CONTACT_EMAIL`      | Public contact email                                              |
| `VITE_SITE_URL`           | Canonical production URL, no trailing slash (used for SEO/sitemap) |

---

## ⚠️ Demo-content warning

All product details, prices, articles, testimonials and contact information are **demonstration
content** created to make the site look complete. They are clearly marked in
`src/data/siteData.ts` (search for `DEMO`) and surfaced on the site via "Demo content" notices.

**Review, correct and approve every item with the client before launch.** Nothing here implies any
product diagnoses, treats, prevents or cures any condition — keep all wording in responsible
wellness language.

---

## 📝 Editing content

> **Almost all editable content lives in [`src/data/siteData.ts`](src/data/siteData.ts).**
> Components read from this file, so you rarely need to touch component code.

### Replace products
Edit the `products` array in `siteData.ts`. Each product needs a unique `id` and `slug`, plus
name, category, descriptions, benefits, ingredients, usage, precautions, price, pack size,
availability, `featured`, image and alt text. Routes & sitemap entries follow the `slug`.

### Replace images
Image URLs are centralized in the `images` object at the top of `siteData.ts` (and referenced by
each product/article/category). Swap any URL for another royalty-free URL or a **local file**
placed in `/public` (reference it as `/your-image.jpg`) or imported from `/src/assets`. If an image
fails to load, a tasteful branded placeholder is shown automatically — never a broken icon.

### Update contact details
Edit `siteData.business` (address, phone, email, hours) and `siteData.social`.

### Change the WhatsApp number
Set `VITE_WHATSAPP_NUMBER` in `.env` (preferred), **or** edit
`siteData.business.whatsappNumber`. Use country code + digits only. If no valid number is set,
WhatsApp buttons gracefully link to the contact page instead of producing a broken link.

### Connect Formspree
1. Create a free form at <https://formspree.io>.
2. Copy its endpoint URL (e.g. `https://formspree.io/f/abcwxyz`).
3. Set `VITE_FORMSPREE_ENDPOINT` in `.env` and rebuild.
Until then the form runs in **demo mode** — it validates input but clearly tells the visitor that
nothing was actually sent.

### Replace the logo
The temporary logo is an inline SVG in `src/components/common/Logo.tsx`. To use an official logo,
place the file in `/public` and set `siteData.logo.imageSrc` (e.g. `/logo.svg`).

### Enable the developer credit
Disabled by default. Set `siteData.developerCredit.enabled = true` (with the client's approval).

---

## 🌐 Deploying to Netlify

This repo includes `netlify.toml` and `public/_redirects` for SPA routing.

1. Push the repo to GitHub/GitLab.
2. In Netlify: **New site → import from Git**.
3. Build command: `npm run build` · Publish directory: `dist` (already in `netlify.toml`).
4. Add the environment variables from the table above under **Site settings → Environment**.
5. Deploy. Direct links like `/products/triphala-churna` work via the SPA redirect.

> **GitHub Pages:** run `npm run build` and publish `/dist`. The included `public/_redirects` is
> Netlify-specific; for Pages, copy `dist/index.html` to `dist/404.html` so deep links resolve.

---

## ✅ Verifying WhatsApp ordering

1. Set a real `VITE_WHATSAPP_NUMBER` and rebuild.
2. Open any product and click **Order on WhatsApp**.
3. Confirm WhatsApp opens with a pre-filled message containing the product name, pack size, price
   and an availability request.
4. With no number configured, confirm buttons instead point to the contact page (no broken link).

---

## 📋 Final client-content checklist

- [ ] Replace all **DEMO** content in `src/data/siteData.ts` with verified client content
- [ ] Confirm every **product** detail, **price**, ingredient list and claim
- [ ] Confirm all product wording stays in responsible wellness language (no medical claims)
- [ ] Replace **images** with the client's official product/lifestyle photography
- [ ] Add the official **logo** (`siteData.logo.imageSrc`)
- [ ] Set the real **store address, phone, email and opening hours**
- [ ] Set `VITE_WHATSAPP_NUMBER` to the real business number
- [ ] Connect a real **Formspree** endpoint (`VITE_FORMSPREE_ENDPOINT`)
- [ ] Replace **testimonials** with genuine, consented customer feedback
- [ ] Set the production **domain** in `.env`, `robots.txt`, `sitemap.xml` and `siteData.seo`
- [ ] Replace `public/og-image.svg` with a branded 1200×630 PNG social image
- [ ] Embed the exact **Google Map** location on the Contact page
- [ ] Decide whether to enable the **developer credit** in the footer

---

## 📂 Project structure

```text
src/
  assets/                 # local images (optional)
  components/
    common/               # Seo, ImageWithFallback, Logo, states, disclaimers, CTA…
    layout/               # AnnouncementBar, Header, MobileNav, Footer, Floating/Scroll buttons
    home/                 # Hero
    products/             # ProductCard, CategoryCard, ProductFilters
    articles/             # ArticleCard, ArticleBody
    testimonials/         # TestimonialCard
    forms/                # ContactForm + Zod schema
  config/                 # env resolution with safe fallbacks
  data/siteData.ts        # ← single source of truth for ALL content
  hooks/                  # scroll-to-top, reduced-motion
  layouts/                # RootLayout (header/footer shell)
  pages/                  # one component per route
  routes/                 # AppRoutes (code-split router)
  types/                  # TypeScript interfaces for all data
  utils/                  # whatsapp, format, content lookups/filter/sort, seo
```

---

© SriLatha Gayathri Ayurvedic. Built as a static React site.
