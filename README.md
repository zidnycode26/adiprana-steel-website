# Adiprana Steel — Company Website

**English** · [Bahasa Indonesia](README.id.md)

Bilingual company profile website for **Adiprana Steel** (PT Adiprana Sentosa Indovesco), a steel construction contractor and fabricator in North Jakarta. It replaces the company's old WordPress site, keeping its content and URLs while moving to a fast, static, and secure stack.

**Live site:** https://www.adipranasteel.com

> Built as a real client project and published here as a portfolio piece **with the company's permission**. See [Content and license](#content-and-license).

---

## Highlights

- **Static site on the edge:** built with Astro 7 and served from Cloudflare Workers (static assets). There is no server or database to maintain.
- **Bilingual (ID / EN):** Indonesian at the root and English under `/en/`, with translated pages, articles, and UI strings, plus `hreflang` links between the two versions.
- **WordPress migration without losing SEO:**
  - 150 blog articles and 3 service landing pages migrated as Markdown (content only, no WordPress code).
  - Old URLs kept identical. URLs that had to change get 301 redirects in `public/_redirects`.
  - A script checks every old URL (191 in total) against the new site.
- **Client-side article search:**
  - A JSON index is generated at build time and loaded lazily on first focus. No search service or backend.
  - Matches word prefixes, accent-insensitive, with weighted ranking (title, description, section headings).
  - Highlights matches, can deep-link to a matching section, and keeps the query in the URL.
- **Security headers:**
  - Strict Content Security Policy with no inline scripts (`script-src 'self'`). Every script is bundled by Vite as an external file.
  - HSTS, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`, and `nosniff`, all set in `public/_headers`.
- **Performance and accessibility:**
  - Lighthouse: Accessibility, Best Practices, and SEO **100**; Performance **96–100** (December 2026).
  - Responsive images (WebP, `srcset`) via `astro:assets`.
  - Self-hosted fonts.
  - No layout shift (CLS 0).
- **Motion, with `prefers-reduced-motion` respected throughout:**
  - Cross-document View Transitions between pages, and scroll reveal.
  - Animated header dropdowns and a slide-in mobile drawer menu.
  - Smooth `<details>` open and close using `::details-content` and `interpolate-size`, as progressive enhancement.
- **Article reading experience:** automatic table of contents for longer articles, a back-to-top button, related articles, and normalized heading levels through a small hast plugin.
- **SEO:**
  - JSON-LD structured data (GeneralContractor, Article, Service).
  - Canonical URLs, Open Graph images, and a sitemap.
  - `noindex` on the staging domain.
- **Privacy-friendly analytics:** Cloudflare Web Analytics, with no cookies. It loads only on the production hostname.

## Tech stack

| Area | Tools |
| :-- | :-- |
| Framework | [Astro 7](https://astro.build) (static output, content collections, i18n routing) |
| Styling | [Tailwind CSS 4](https://tailwindcss.com) + `@tailwindcss/typography` |
| Markdown | Sätteri Markdown processor + a custom hast plugin (`src/lib/rapikan-heading.mjs`) |
| Hosting | Cloudflare Workers static assets, auto-deployed from GitHub |
| Tooling | Wrangler (local preview with production headers and redirects), Lighthouse |
| Migration | Node.js script with Turndown (WordPress HTML to Markdown) |

## Project structure

```text
src/
├─ components/        UI components; halaman/ holds full page bodies shared by ID and EN
├─ content/           Markdown content collections
│  ├─ artikel/        Indonesian articles (URL = file name)
│  ├─ artikel-en/     English translations
│  ├─ proyek/, proyek-en/   portfolio projects
│  └─ lowongan/       job openings
├─ data/              single source of truth for company info and page content
├─ i18n/              translation strings and locale helpers
├─ layouts/           base layout (meta tags, analytics loader)
├─ lib/               article search index, markdown plugin
├─ pages/             routes: ID at the root, EN under /en/
└─ styles/            global CSS (fonts, animations, details transitions)
public/
├─ _headers           security headers and cache rules
└─ _redirects         301 redirects from old WordPress URLs
scripts/              WordPress migration, old-URL check, EN link helper
docs/old-site-urls.csv  map of every old URL and how it is handled
```

## Running locally

Requires Node.js 22 or newer.

```sh
npm install
npm run dev          # development server at http://localhost:4321
npm run build        # production build to dist/
npm run preview:cf   # build, then preview with Cloudflare's headers and redirects
npm run check:urls -- http://127.0.0.1:8787   # check every old URL against a running preview
```

## Content and license

- The company name, logos, client logos, photos, and all written content (articles, project descriptions, page copy) belong to **PT Adiprana Sentosa Indovesco** and its clients. They are shown here with permission and **may not be reused**.
- No open-source license is granted for this repository. The source code is published for viewing as a portfolio sample; all rights are reserved.

## Credits

Design and development: **Zidny Ilma** ([GitHub](https://github.com/zidnycode26))
