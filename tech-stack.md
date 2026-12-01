# Tech Stack — Kinal Kotheeya Portfolio

> Companion to `portfolio-content.md`. Next.js + Tailwind CSS, built SEO-first.

---

## 1. Core Stack

| Layer | Choice | Why |
|---|---|---|
| Framework | **Next.js 15 (App Router)** | Server Components, static generation, built-in metadata API, image/font optimization |
| Language | **TypeScript** | Type-safe content and components |
| Styling | **Tailwind CSS v4** | Utility-first, tiny CSS output, consistent design tokens |
| UI primitives | **ShadCN UI** (optional) | Accessible, copy-in components (Button, Sheet, Form) |
| Icons | **lucide-react** | Tree-shakeable SVG icons |
| Animation | **Framer Motion** (light use) | Subtle section reveals; keep client JS small |
| Forms | **React Hook Form + Zod** | Contact form validation (same stack as 3MTrade) |
| Email delivery | **Resend** or **EmailJS** | Contact form without running a backend |
| Hosting | **Vercel** | Zero-config Next.js deploys, edge CDN, preview URLs |
| Analytics | **Vercel Analytics** + **Google Search Console** | Traffic and indexing insight |

---

## 2. Rendering Strategy (SEO-critical)

- **Static Site Generation (SSG)** for all pages — the content is fixed, so every route is pre-rendered HTML that crawlers read instantly.
- **Server Components by default**; use `"use client"` only for the navbar toggle, contact form, and animations.
- Content lives in typed data files (`/content/*.ts`) generated from `portfolio-content.md`, not hard-coded in JSX.
- No client-side-only rendering of main content (never hide text behind `useEffect`).

---

## 3. SEO Checklist

### Metadata
- [ ] `metadata` export in `app/layout.tsx` with `title.template`, `description`, `keywords`, `authors`, `metadataBase`
- [ ] Per-page `generateMetadata` (title + description unique per route)
- [ ] Canonical URL on every page
- [ ] Open Graph + Twitter card tags, with a 1200×630 OG image (`app/opengraph-image.tsx` or static PNG)

### Crawlability
- [ ] `app/sitemap.ts` — auto-generated sitemap.xml
- [ ] `app/robots.ts` — allow all, point to sitemap
- [ ] Clean, semantic URLs (`/`, `/projects/3mtrade`)
- [ ] Submit sitemap in Google Search Console and Bing Webmaster Tools

### Structured Data (JSON-LD)
- [ ] `Person` schema (name, jobTitle, address, sameAs → GitHub, LinkedIn)
- [ ] `WebSite` schema
- [ ] `ProfilePage` schema on the home/about page

```tsx
// components/JsonLd.tsx
export default function JsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Kinal Kotheeya",
    jobTitle: "Frontend Engineer",
    url: "https://your-domain.com",
    address: { "@type": "PostalAddress", addressLocality: "Surat", addressRegion: "Gujarat", addressCountry: "IN" },
    sameAs: ["https://github.com/kinal31", "https://linkedin.com/in/kinal-kotheeya"],
    knowsAbout: ["React.js", "Next.js", "TypeScript", "Redux Toolkit", "Tailwind CSS"],
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;
}
```

### Semantic HTML & Accessibility
- [ ] One `<h1>` per page (the hero); logical `h2` → `h3` order
- [ ] Landmarks: `<header>`, `<nav>`, `<main>`, `<section>`, `<footer>`
- [ ] Meaningful `alt` text on every image; `aria-label` on icon-only links
- [ ] Visible focus states, sufficient color contrast (WCAG AA)
- [ ] `lang="en"` on `<html>`

### Performance (Core Web Vitals)
- [ ] `next/image` for all images (AVIF/WebP, lazy loading, explicit width/height to avoid CLS)
- [ ] `next/font` for self-hosted fonts with `display: swap`
- [ ] Priority-load the hero/headshot image only
- [ ] Dynamic-import heavy, below-the-fold client components
- [ ] Target Lighthouse **95+** on Performance, Accessibility, Best Practices, SEO
- [ ] Targets: LCP < 2.5s, CLS < 0.1, INP < 200ms

---

## 4. Suggested Project Structure

```
portfolio/
├─ app/
│  ├─ layout.tsx            # global metadata, fonts, JSON-LD
│  ├─ page.tsx              # Home (Hero, About, Skills, Experience, Projects, Education, Contact)
│  ├─ projects/[slug]/page.tsx   # optional case-study pages
│  ├─ sitemap.ts
│  ├─ robots.ts
│  ├─ opengraph-image.tsx
│  └─ api/contact/route.ts  # contact form handler
├─ components/
│  ├─ sections/             # Hero, About, Skills, Experience, Projects, Education, Contact
│  ├─ ui/                   # ShadCN primitives
│  └─ JsonLd.tsx
├─ content/                 # typed data from portfolio-content.md
│  ├─ site.ts  skills.ts  experience.ts  projects.ts
├─ lib/                     # utils, zod schemas
├─ public/                  # resume.pdf, favicon, images
└─ tailwind / globals.css
```

---

## 5. Tailwind Setup Notes

- Define brand colors, fonts and radius as **design tokens** in `globals.css` (`@theme`).
- Support **dark mode** via `class` strategy (`next-themes`) — avoid flash with the provided script.
- Mobile-first breakpoints; test at 360px, 768px, 1280px.
- Use `@tailwindcss/typography` only if you add blog/case-study pages.

---

## 6. Contact Form

- Client: React Hook Form + Zod (Name, Email, Subject, Message).
- Server: `app/api/contact/route.ts` re-validates with the same Zod schema, then sends via Resend.
- Add a honeypot field and basic rate limiting to block spam.

---

## 7. Tooling & Quality

| Purpose | Tool |
|---|---|
| Package manager | pnpm (or npm) |
| Linting | ESLint (`next/core-web-vitals`) |
| Formatting | Prettier + `prettier-plugin-tailwindcss` |
| Git hooks | Husky + lint-staged |
| Testing (optional) | Playwright smoke test for nav + contact form |
| CI | GitHub Actions → Vercel preview/production deploys |

---

## 8. Environment Variables

```
NEXT_PUBLIC_SITE_URL=https://your-domain.com
RESEND_API_KEY=...
CONTACT_TO_EMAIL=...
```

---

## 9. Launch Checklist

- [ ] Custom domain connected, HTTPS enforced
- [ ] `metadataBase` set to the production URL
- [ ] Resume PDF in `/public` and linked from CTA
- [ ] Sitemap submitted in Search Console
- [ ] Rich Results Test passes for the Person schema
- [ ] Lighthouse 95+ on mobile and desktop
- [ ] Open Graph preview verified (LinkedIn, WhatsApp, X)
