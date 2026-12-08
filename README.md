# getlumenworks.com

Astro site for LumenWorks (Durham, NC home cleaning). Design: Claude Design "A3. Refined", final brand (glint logo, navy, amber #F2A33A, fuchsia #F31CB6 accents, deep green panels).

## Run
```
npm install
npm run dev      # http://localhost:4321
npm run build    # outputs dist/
```
Netlify reads `netlify.toml` (build `npm run build`, publish `dist`).

## Where things live
- `src/data/site.ts`: phone, email, quote link, socials, service area, promo dates, add-on prices, fees.
- `src/data/pricing.ts`: the pricing calculator formula. The "from" prices are computed from it (smallest home, normal condition).
  **Keep in sync:** if prices change in the calculator, Tally form or lead auto-quote script, change them here too.
- `src/data/photos.ts`: before/after pairs and optional hero/service photos.

## Adding before/after photos
1. Put the files in `src/assets/photos/` (JPG or PNG, any size; Astro resizes them).
2. Import them in `src/data/photos.ts` and add `{ before, after, caption }` entries to `BEFORE_AFTER`.
   The "Recent work" section appears once the array has entries. Keep captions about the job, not the city.
3. Optional: set `HERO_PHOTO`, `HOMES_PHOTO`, `RENTALS_PHOTO` to replace the green brand panels.

## Promo
The $50-off banner hides itself after `PROMO.ends` (in the browser, and at build time).
