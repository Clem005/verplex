# Verplex website

Marketing site for Verplex. React, Vite, Tailwind CSS.

## Run locally

```
npm install
npm run dev
```

## Before launch

1. Fill in `src/config.ts`: domain (`url`), booking link, email, phone, city, LinkedIn.
   The domain switches on canonical links, `sitemap.xml`, share images and breadcrumbs.
2. Copy `.env.example` to `.env` and add the Supabase URL and anon key.
3. Run `supabase/migrations/20261221000000_create_leads.sql` in the Supabase SQL editor.
4. Have the privacy notice in `src/pages/Privacy.tsx` checked.
5. Swap in the final logo: `src/components/Logo.tsx`, `public/favicon.svg`,
   `public/apple-touch-icon.png` (180x180) and `public/og-image.png` (1200x630 share image).

## SEO

`npm run build` pre-renders every page to static HTML (`scripts/prerender.mjs`) so
search engines see the full text, title, description and structured data without
running JavaScript. Page titles and descriptions live in `src/seo.ts`.
Add a new page there and in `src/App.tsx`.

## Hosting

Upload `dist/` to Netlify, Vercel or Cloudflare Pages. `vercel.json` and
`public/_redirects` give clean URLs and a proper 404 page.
