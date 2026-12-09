# Development notes: AL Cleaning Pro

Family-owned home cleaning in Brampton and the GTA (residential, deep, move-in/out, office, Airbnb, post-construction).

- Live domain: alcleaningpro.ca (found in code; confirm)
- Host: ❓ (FTP workflow exists; host not recorded)
- Design and audience: see `brand-dna.md`. Placeholders: `PLACEHOLDERS.md` (create it when you find one).

## Studio rules (Jacques' web studio: apply to every task)
- This site must look custom-made for this client, never like a template. Never reuse another client's palette, font pairing, layout rhythm or signature element. No generic AI layout (centered hero + 3 icon cards + testimonial slider + CTA band) unless Jacques asks for it.
- Read `brand-dna.md` in this repo before any design or content change. Items marked ❓ are not confirmed: ask, don't invent.
- Real copy and real photos only. Never invent reviews, testimonials, statistics, people or partner logos. Every placeholder goes in `PLACEHOLDERS.md`.
- Done means: `npm ci && npm run build` passes, you checked desktop and mobile yourself, alt text, AA contrast, page titles/descriptions, compressed images.
- Push to the deploy branch only after the build passes and the change is verified (pushing deploys the live site). Never commit secrets.
- Report to Jacques in plain language, no jargon, with the live link. Anything he must do himself (secrets, DNS, accounts): click-by-click steps.
- Studio stack (zero recurring cost): client's own host via GitHub Actions FTP deploy; Cloudflare free in front; images in Cloudinary or the repo; video on YouTube or Mux (store the public Playback ID, never the Asset ID); forms via Web3Forms; editing via Pages CMS + Sveltia at `/admin`. No Vercel Hobby or Netlify for client sites.
- Commits and pull requests: author is Jacques Mofa <245858745+jacquesmofa@users.noreply.github.com>. No co-author, session or tool attribution lines in commit messages or pull request descriptions (owner decision, 28 Nov 2026).

## Redesign (9 Dec 2026): what the site is now
- Rebuilt from scratch (nothing left from the Readdy export): Vite 8 + React 19 + TypeScript + Tailwind 4 + React Router 7. No i18next, no Stripe, no Firebase/Supabase.
- **Two languages, two addresses**: English at `/services`, French at `/fr/services` (every page). `src/lib/i18n.tsx` (`useLang()`: `t()`, `o()` other language, `to()` links). Every text in `src/content/**` is `{ "en": "...", "fr": "..." }`.
- EN | FR switch: header (every page), mobile action bar (fixed at the bottom on phones, with Call / WhatsApp / Get my price), mobile menu and footer. It keeps the page and the estimate choices. French browsers get a "Ce site est aussi en français" bar (never a forced redirect).
- Pages (21 × 2 languages): `/`, `/services`, `/services/<id>` (6), `/quote` (instant estimate), `/areas`, `/areas/<city>` (7), `/about`, `/faq`, `/book` (Koalendar calendar, loaded only when the visitor opens it), `/contact`. Old `/reviews` → 301 to `/about`.
- **Instant estimate** (`src/components/Estimator.tsx`, maths in `estimate()` in `src/lib/content.ts`): service starting price + bedroom + bathroom amounts − frequency discount, HST 13% shown. Numbers come from `pages/services.json` (`from`) and `pages/quote.json`. The request is sent by WhatsApp, text message or email, pre-filled (no form service needed, nothing stored).
- **Prerendered**: `npm run build` = client build + SSR build of `src/entry-server.tsx` + `scripts/prerender.mjs` → real HTML for all 42 pages + `404.html`, with titles, descriptions, canonical, hreflang en-CA/fr-CA, Open Graph, JSON-LD (LocalBusiness/HouseCleaningService with offer catalogue, Service + FAQPage on service pages, FAQPage on /faq, BreadcrumbList), `sitemap.xml`, `robots.txt`.
- `public/.htaccess`: per-page files, real 404 status, media cached a week.
- Photos: `public/media/photos/<name>.webp` (1600 px) + `-sm.webp` (640 px), free Pexels stock; sizes in `src/lib/photo-sizes.json`. All Readdy/AI pictures and the fake "our work" gallery are gone. Icons and share card (`public/media/share.jpg`) use the "AL" lemon tile until a real logo exists.
- Fonts: Archivo Variable (width axis, expanded uppercase headlines) + Onest, self-hosted.

## Deploy
- Push to `main` → `npm ci && npm run build` → `dist/` saved to the `live` branch → Hostinger pulls it (hPanel > alcleaningpro.ca > Advanced > Git, Auto deployment) → the workflow checks the live site. Never edit `live` by hand.

## Editors
- Pages CMS (`.pages.yml`) and Sveltia (`/admin/`). Generated: `npm run cms:config` from the JSON + `scripts/cms-registry.mjs`. Never edit by hand.
