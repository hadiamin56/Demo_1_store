# Chinar House — premium multi-category storefront template

A static, build-free storefront demo (vanilla ES modules, History-API router). Deploy to **Netlify** as-is: `netlify.toml` and `_redirects` are included, publish directory is the repo root, no build command.

```bash
npm install        # only needed for the image pipeline / local dev
npm run dev        # http://localhost:5173 (SPA fallback like Netlify)
```

## Re-skinning for another business
| What | Where |
|---|---|
| Brand name, tagline, hero copy, story, promos, testimonials, shipping, promo codes | `js/config/brand.js` |
| Logo mark / wordmark | `logoMark()` + `logo()` in `js/core/util.js`, `assets/favicon.svg` |
| Palettes & fonts (live switch with `?theme=fabric\|grocery\|boutique` or the footer presets) | `js/config/themes.js` (+ Google Fonts link in `index.html`) |
| Category names, taglines, **which attributes become filters** | `js/data/collections.js` |
| Products, variants (swatch / chip / price deltas), free-form `attrs`, units (`metre`, `jar`…) | `js/data/products.js` |
| Photography | `js/data/images.js` → `npm run images` |
| Support / policy pages | `js/config/info.js` |

A fabric merchant filters on Material/Width/Colour; a grocer on Type/Origin/Weight — set per collection, no component changes.

## Photography
All images are Unsplash photos (Unsplash License) downloaded and converted to responsive WebP in `assets/img/` (480/960/1600 px + auto detail crops for product galleries). **Replace them with the client's own product photography before pitching** — edit `js/data/images.js` (or drop your own files using the same names) and run `npm run images`.

## Notes
* Cart, wishlist, account, orders persist in `localStorage`. Checkout is a demo: no payment is processed.
* Routing uses clean URLs; `_redirects` rewrites everything to `index.html`. `sitemap.xml` contains a placeholder domain — replace `YOUR-SITE.netlify.app`.
