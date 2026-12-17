# Highland Wheelhouse: alternative version

A rebuild of the [Highland Wheelhouse website](https://github.com/kremendev/highland-wheelhouse) in Next.js and TypeScript, made with AI help for Outcome 3 of J691 47 Emerging Technologies and Experiences.

- **Live site:** https://kremendev.github.io/ai-version/
- **Original site:** https://kremendev.github.io/highland-wheelhouse/index.html
- **How it was made:** [docs/ai-log.md](docs/ai-log.md) (every step, with times) and [docs/evaluation-report.md](docs/evaluation-report.md) (the audit of the original site and the results for this one)

## What's in it

| Page | Path | What it does |
| --- | --- | --- |
| Home | `/` | Hero, what the shop does, three offer bikes, how hire works, brands, visit details. JSON-LD of type `BikeStore`. |
| Bikes | `/bikes/` | All six offer bikes with the client's prices, photos and specs, filtered by type and price. A catalogue only: no basket, checkout or payment. |
| Bike hire | `/bike-hire/` | Hire prices, hire rules and the booking request form (with a price estimate). |
| Servicing | `/servicing/` | Service prices and what every service includes. |
| Trails | `/trails/` | Green, Blue, Red, Black, the free-ride area and Fort Invers; the trail map; a photo gallery. |
| Contact | `/contact/` | Phone, email, address, opening hours, map and the enquiry form. |
| Privacy policy | `/privacy-policy/` | Draft UK GDPR policy for the client to check. |
| 404 | any missing address | Links back to every page. Works at any depth. |

Every page has its own title and meta description. The footer on every page has the Mailchimp newsletter form.

**Stack:** Next.js 16 (App Router) with `output: 'export'`, React 19, TypeScript 6 (strict), CSS Modules, Leaflet with OpenStreetMap tiles. No CSS framework and no UI library. Fonts are served from the site itself.

## Setup

You need Node.js 20.9 or newer (built and tested with Node 24 locally and Node 22 in CI).

```bash
npm ci              # install the exact versions in package-lock.json
npm run dev         # development server at http://localhost:3000/ai-version/
npm run build       # static site in out/
npm run preview     # serve out/ at http://localhost:4320/ai-version/ (run build first)
npm run lint        # ESLint (Next.js core web vitals + TypeScript rules)
npm run typecheck   # TypeScript check without building
```

### Before going live

| What | Where | How |
| --- | --- | --- |
| Formspree form | `src/lib/formspree.ts` → `FORMSPREE_ENDPOINT` | Create a form at formspree.io and replace `YOUR_FORM_ID`. Both the enquiry and the hire booking forms use it; each sends its own `_subject`. Until then the forms say "This form isn't connected yet" and send nothing. |
| Mailchimp newsletter | `src/lib/mailchimp.ts` | In Mailchimp: Audience → Signup forms → Embedded forms. Copy the form `action` URL into `MAILCHIMP_ACTION_URL` and the `b_…` field name into `MAILCHIMP_BOT_FIELD`. Turn on GDPR fields and copy the marketing permission name (`gdpr[…]`) into `MAILCHIMP_CONSENT_FIELD`. |
| GitHub Pages | Repo → Settings → Pages | Source: **GitHub Actions**. The workflow in `.github/workflows/deploy.yml` builds and publishes on every push to `main`. |
| Phone number | `src/data/business.ts` | The client's number, `01999721 724 522`, has 15 digits (UK numbers have 11), so the Call links won't connect. Check it with the client. |
| Bike specs | `src/data/bikes.ts` | Three bikes have sample specs (see below). |
| Privacy policy | `src/app/privacy-policy/page.tsx` | Items marked "to confirm" are business decisions for the client. |

## The map uses a stand-in location

The shop's address (Unit 2, Wilderness Forest, Fort Coe, HH99 HW5) is fictional, so it can't be put on a map. The Contact page map, the "Directions" button and the "Open in OpenStreetMap" link use a real Highland forest trail centre instead:

**Nevis Range, Leanachan Forest, near Fort William** (56.8522, -4.9988, from OpenStreetMap node 418063293).

The page says this in a note above the map. The JSON-LD has no `geo` coordinates for the same reason. To use the real location, change `mapStandIn` in `src/data/business.ts` and remove the note in `src/app/contact/page.tsx`.

The map uses OpenStreetMap's own tile server, which is fine for a small site under the [OSM tile usage policy](https://operations.osmfoundation.org/policies/tiles/). A busy production site should switch to a tile provider with an account (for example MapTiler or Stadia Maps). Leaflet sets no cookies, so the site needs no cookie banner.

## Bike specs: confirmed or sample text

Specs come from each manufacturer's own product pages. Where the exact model couldn't be confirmed, the bike is marked `to-check`, and the Bikes page shows "Sample specs: to be checked".

| Bike | Price | Specs | Source |
| --- | --- | --- | --- |
| Cube Kid 240 | £360 | confirmed | Cube product page, 2019 model, article 223140 |
| Cannondale Synapse Disc Tiagra (2024) | £950 | **to check** | Closest model only: Synapse 2 (2023 page) |
| Cube Attain Race Disc (2025) | £1,099 | confirmed | Cube product page, 2025 model, article 825210 |
| Whyte Women's Ridgeway | £625 | **to check** | Specs only in Whyte PDF sheets, not read |
| Trek Superfly 5 (2025) | £775 | **to check** | No 2025 model; archived 2017 page used |
| Trek Superfly 20 | £279 | confirmed | Trek product page, model 541559 |

Cube Kid 240 and Trek Superfly 20 have no photo yet, so they show a "Photo coming soon" picture. The other photos were recoloured to brand colours on the original site; the Bikes page says the real paint may look different.

## Folder structure

```
ai-version/
├── .github/workflows/deploy.yml   Build and publish to GitHub Pages
├── docs/
│   ├── ai-log.md                  Time log of every AI step
│   ├── evaluation-report.md       12-area audit and results
│   └── audits/                    Lighthouse, pa11y and axe output (before/after)
├── public/                        Files served as they are
│   └── images/
│       ├── desktop/               Photos for wider screens (AVIF + WebP)
│       ├── phone/                 Smaller or re-cropped photos for phones
│       ├── gallery/               Trail photos: 640w thumbnails, 1536w full size
│       └── offer-photo-coming-soon.svg
├── scripts/preview.mjs            Local server for out/ under /ai-version
├── src/
│   ├── app/                       One folder per page (App Router)
│   │   ├── layout.tsx             Shell: fonts, metadata defaults, header, footer
│   │   ├── globals.css            Design tokens and site-wide styles
│   │   ├── page.tsx               Home (+ page.module.css)
│   │   ├── bikes/  bike-hire/  servicing/  trails/  contact/  privacy-policy/
│   │   ├── not-found.tsx          404 page (exported as out/404.html)
│   │   ├── sitemap.ts             out/sitemap.xml
│   │   └── icon.svg               Favicon
│   ├── components/                Shared components, each with its own .module.css
│   │   └── forms/                 Enquiry, hire booking and newsletter forms, shared form parts
│   ├── data/                      Typed content: business, bikes, prices, trails, images, navigation
│   ├── fonts/                     Poppins and Open Sauce Sans (loaded by next/font/local)
│   ├── lib/                       Plain functions: validation, Formspree, Mailchimp, hours, formatting
│   └── types/content.ts           Types for everything in src/data
├── next.config.ts                 Static export, base path, unoptimised images
└── eslint.config.mjs
```

## Naming rules

| What | Rule | Example |
| --- | --- | --- |
| Page folders and URLs | kebab-case, lower case | `bike-hire/`, `privacy-policy/` |
| React components and their files | PascalCase, one component per file | `BikeCard.tsx` |
| Component styles | Same name as the component + `.module.css` | `BikeCard.module.css` |
| Hooks | `use` + camelCase | `useFormspreeForm` |
| Functions and variables | camelCase, starting with a verb for functions | `formatPrice`, `checkEmail` |
| Constants that hold settings | UPPER_SNAKE_CASE | `FORMSPREE_ENDPOINT` |
| Data and lib files | kebab-case | `opening-hours.ts`, `map-links.ts` |
| Types | PascalCase nouns | `OfferBike`, `HirePrice` |
| CSS Module classes | camelCase | `.menuButton` |
| Global CSS classes | kebab-case | `.button-primary`, `.visually-hidden` |
| CSS custom properties | `--group-name` | `--color-green`, `--space-m` |
| Images | `<subject>-<width>w.<format>` | `hero-forest-trail-1379w.avif` |

**CSS order** in every stylesheet: `* { box-sizing: border-box; }` first (in `globals.css`), then structural elements, text elements, links, class styles, and media queries last. Styles are mobile first: wider screens are added in `min-width` media queries.

**Comments:** every component and function has a comment saying what it does and why.

## How the main parts work

- **Images:** `Picture` serves AVIF with a WebP fallback, plus a phone crop where there is one. Large desktop photos also have a smaller width (listed in `widths` in the data files) and a `sizes` hint, so a laptop doesn't download a 1379 px photo to show it at 594 px. Every image has `width` and `height`, so the page doesn't jump while it loads. The hero image loads first (`fetchpriority="high"`); the rest load lazily.
- **Forms:** they work without JavaScript, using the HTML `required`, `type`, `min` and `max` checks and a direct post. With JavaScript, TypeScript checks in `src/lib/validation.ts` take over. There's an error summary that takes focus, an error next to each field (linked with `aria-describedby`), errors that update as you fix them, and a status message once the form is sent. A hidden `_gotcha` field catches spam bots.
- **Newsletter:** a separate form that posts to Mailchimp, with a required consent checkbox and a link to the privacy policy.
- **Map:** Leaflet only downloads when the map is about to scroll into view.
- **Opening status:** "Open now / Closed now" is worked out in UK time (Europe/London), not on the visitor's clock.
- **Accessibility:** skip link, visible focus rings, landmarks, one `h1` per page, `aria-current` on the menu, a disclosure menu on phones, a native `<dialog>` for the gallery, tables with captions and header cells, and tap targets above the WCAG 2.2 minimum of 24px (buttons, filter chips and menu links are 44px or more). Colours were picked for WCAG 2.2 AA contrast.

## Known issues

- **Building on Windows:** Next.js 16.5.3 writes the router's prefetch files with backslashes on Windows (`next/dist/export/index.js`, `collectSegmentPaths` uses `path.relative`). A Windows build therefore gets 404s for `__next.*.txt` prefetch requests: pages still work, but links do a full page load. The GitHub Actions build runs on Linux and is not affected.
- **ESLint 9:** `eslint-config-next` 16.5.3 still needs ESLint 9 (its React and accessibility plugins don't support ESLint 10 yet), so ESLint stays on 9.39.x even though ESLint 9 is out of support. It's a development-only tool and isn't shipped to visitors. Move to ESLint 10 when `eslint-config-next` supports it.
- **TypeScript:** pinned below 6.1 because `eslint-config-next` doesn't support newer versions yet.
