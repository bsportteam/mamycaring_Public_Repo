# bsportteam.com

Bilingual (EN / VI) website for **Bsportteam** — data engineering & Business Intelligence on the Microsoft stack.

Built with [Astro](https://astro.build) + [Tailwind CSS](https://tailwindcss.com). Fully static output, deployable to Vercel.

## Develop

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # outputs to dist/
npm run preview  # serve the production build
```

## Structure

```
src/
  i18n/content.ts   # ALL copy, in English and Vietnamese — edit text here
  layouts/Base.astro# <head>, SEO tags, hreflang, header/footer
  components/       # Header, Footer, cards, pipeline illustration, CTA band
  views/            # One view per page, shared by both languages
  pages/            # Routes: /, /services, /case-studies, /about, /contact
  pages/vi/         # Same routes under /vi
public/             # favicon, robots.txt
```

English is served at `/`, Vietnamese at `/vi/`. The language switch in the header keeps you on the same page.

## Before launch

- [ ] Confirm the contact email in `src/i18n/content.ts` (`CONTACT_EMAIL`)
- [ ] Add `public/og.png` (1200×630 social preview image)
- [ ] Replace the mailto contact form with a real endpoint (planned: Supabase)
- [ ] Add analytics with your own account
- [ ] Point `bsportteam.com` DNS to Vercel

Case studies are clearly labelled **Demo** — they are demonstration projects on public or synthetic data, not client work.
