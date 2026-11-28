# Sadananda Paul — Portfolio

A lightweight, SEO-first personal portfolio built with **Next.js 15 (App Router) + React 19 + TypeScript**, animated with **GSAP + ScrollTrigger** and **Lenis** smooth scrolling.

Design lineage: rebuilt from the uploaded Pratham-style clone (beige/cream/taupe, giant typography, black pill nav, sunflower parallax, tilted service cards, polaroid toolkit, pinned archive) — fully rebranded and re-contented for **Sadananda Paul**.

## Why this stack

- **Next.js App Router** — every section is a React Server Component; only the motion engine and the project tabs ship as client JS. Static rendering, `next/font` (no layout shift), `next/image` (AVIF/WebP), built-in metadata / sitemap / robots.
- **GSAP + Lenis** — one clock (Lenis driven by GSAP's ticker), transform/opacity-only animation, scrub lag of 1–1.2s so motion trails the hand. `prefers-reduced-motion` is fully respected.
- **No CSS framework** — the design system is one hand-written `globals.css` ported from the original clone. Smaller than a utility build for a single-page site, and pixel-faithful.

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build
npm start
```

## Deploy

Any Node host or Vercel:

```bash
# Vercel
npx vercel
```

Set your real domain first (canonical URL, Open Graph, sitemap):

```bash
cp .env.example .env.local
# edit NEXT_PUBLIC_SITE_URL=https://your-domain
```

## Editing content

**All content lives in `data/site.ts`** — facts, projects, experience, leadership, toolkit, achievements and the Mashup Verge tracklist. Edit that one file; components read from it.

Sections (`app/page.tsx`): Hero → About/Education → Expertise → Selected Signals (parallax archive) → Toolkit → Work (filterable projects) → Experience & Leadership → Recognition → **Mashup Verge** → CTA → Footer.

Motion lives in `components/Motion.tsx` — documented with the easing / scrub / cursor system.

## Content sources

Resume of Sadananda Paul (SRM IST Ramapuram, B.Tech CSE Cybersecurity, CGPA 9.49), GitHub `SadanandaPaul89`, Indian Patent IN202641112818 A, and Mashup Verge's public releases (YouTube — "Mix and master: Sadananda Paul (Max)"; JioSaavn / Gaana credits as composer & lyricist, 2025).

## Notes / honest limits

- The hero centrepiece is a spinning vinyl + code card instead of a portrait photo — drop a real photo into `public/assets/` and swap it in `app/page.tsx` when you want your face there.
- The Muse mascot from the source clone is kept at `public/assets/muse-mascot.png` but is **not** used as Sadananda's image.
- Contact email shown is `sadanandapaul321@gmail.com` (your confirmed applications email). Change it in `data/site.ts` if you want the official Gmail on the site instead.
