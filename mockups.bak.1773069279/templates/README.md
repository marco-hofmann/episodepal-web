# Local Business One-Page Templates

Modern, reusable HTML/CSS templates for small local businesses (beauty, wellness/massage, cafe, retail/kiosk).

## Included files

- `base.css` – shared design system (layout, typography, buttons, cards, grids, responsive behavior)
- `beauty.html` – beauty studio / salon landing page
- `wellness.html` – massage/wellness studio landing page
- `cafe.html` – cafe/coffee spot landing page
- `retail.html` – local shop/kiosk landing page

## Template sections (all pages)

- Sticky header navigation
- Hero with **strong CTA** buttons
- Services/products highlights
- Testimonials placeholder cards
- Map section (Google Maps embed placeholder)
- Instagram section (embed block placeholders)
- Final conversion CTA + contact details

## How to use

1. Open any HTML file in your browser.
2. Replace business-specific text:
   - business name
   - tagline and offers
   - services/prices
   - phone/email/address
3. Update links:
   - `tel:+...`
   - WhatsApp booking link (`https://wa.me/...`)
   - Instagram profile URL
4. Replace embed placeholders:
   - **Map iframe:** paste your Google Maps embed URL in `src`
   - **Instagram blocks:** replace placeholder iframes/divs with real IG embed code (or plugin/widget)
5. Optional brand tweaks in `base.css` variables:
   - `--brand`, `--brand-2`, `--accent`
   - `--bg`, `--surface`, `--text`

## Deployment options

- Serve locally: double-click HTML files or run `python3 -m http.server` in this folder
- Publish quickly with your hosting of choice (Netlify, Vercel static, GitHub Pages, here.now skill, etc.)

## Notes

- Templates are static and dependency-free (no framework build step).
- All pages share `base.css`; update once, affect all templates.
- Keep image/video assets optimized for fast mobile load.
