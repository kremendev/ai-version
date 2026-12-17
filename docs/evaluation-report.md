# Evaluation report: Highland Wheelhouse website

**Unit:** J691 47 Emerging Technologies and Experiences, Outcome 3
**Site checked:** <https://kremendev.github.io/highland-wheelhouse/index.html> (repo `kremendev/highland-wheelhouse`, branch `main`, commit `465a05b`)
**Date of checks:** 17 December 2026
**Checked with AI:** Claude Code (Claude Opus 5.5), with every measurement run by real tools; nothing below is based on opinion alone.
**After:** the results for the new version (`kremendev/ai-version`) are in [Phase 4](#phase-4-results-for-the-new-version) at the end, with a before-and-after table.
**Old site, branch `ai-streamline`:** the items Phase 2 left open are fixed there; see [Phase 2 follow-up](#phase-2-follow-up-the-open-items-on-the-old-site) at the very end.

---

## How the checks were done

| Check | Tool and version | What was run | Evidence file |
| --- | --- | --- | --- |
| Performance, SEO, best practice | Lighthouse 13.9.0 CLI, Chrome (headless) | 3 mobile runs (default simulated throttling), 1 desktop run, 1 mobile run with applied (DevTools) throttling | `docs/audits/before/lh-*.report.html` / `.json` |
| Accessibility, automated | pa11y 10.0.0 with two engines: axe-core and HTML_CodeSniffer, standard WCAG 2 AA | `index.html` and `404.html` | `docs/audits/before/pa11y-*.json` |
| Accessibility, automated after images load | axe-core 4.14.1 through Puppeteer, rules for WCAG 2.0, 2.1 and 2.2 A/AA plus best practice | desktop 1366 × 900 and phone 390 × 844 | `docs/audits/before/axe-keyboard-desktop.txt` |
| Keyboard only | Own Puppeteer script: presses Tab through the whole page, records every stop and whether a focus outline is drawn; opens the contact dialog with Enter, tabs, closes with Escape | desktop | `docs/audits/before/axe-keyboard-desktop.txt` |
| Reflow and target size | Same script: page at 320 px wide (WCAG 1.4.10) and every control under 24 × 24 px (WCAG 2.2, 2.5.8) | desktop and phone | same file |
| HTML validity | W3C Nu HTML Checker (online) | `index.html`, `404.html` | output quoted below |
| Broken paths | Puppeteer: opened a missing nested URL `/highland-wheelhouse/trails/green` and logged failed requests | | `docs/audits/before/nested-404-broken.png` |
| Code | Read every HTML, CSS and JS file; searched for `TODO`, focus styles, `prefers-reduced-motion`, brand colours | | file and line references below |

### Headline numbers (before)

| Measurement | Mobile run 1 | Mobile run 2 | Mobile run 3 | **Mobile median** | Desktop | Mobile, applied throttling |
| --- | --- | --- | --- | --- | --- | --- |
| Performance score | 100 | 100 | 100 | **100** | 100 | 68 |
| LCP | 1.7 s | 1.7 s | 1.8 s | **1.7 s** | 0.6 s | **7.4 s** |
| FCP | 1.2 s | 1.2 s | 1.1 s | 1.2 s | 0.3 s | 2.7 s |
| TBT | 0 ms | 0 ms | 0 ms | 0 ms | 0 ms | 10 ms |
| CLS | 0 | 0 | 0 | 0 | 0.015 | 0.019 |
| Accessibility / Best practice / SEO | 100 / 100 / 100 | 100 / 100 / 100 | 100 / 100 / 100 | 100 / 100 / 100 | 100 / 100 / 100 | n/a |
| Page weight | 1,254 KiB, 52 requests (images 1,133 KiB) | | | | 1,470 KiB, 52 requests | |

**Note on your earlier figure (mobile 89, LCP 3.5 s).** I could not reproduce it with the Lighthouse CLI: simulated throttling gave 100 and 1.7 s three times in a row. Lighthouse scores move with the test machine, the network and the version, and PageSpeed Insights runs on Google's servers (I tried its API, but the shared daily quota was used up). The run with *applied* throttling (a real slowed-down 4G connection and CPU) is closer to a cheap phone on a weak signal, and there LCP is **7.4 s**: 6.4 s of that is the hero photo downloading while about 1 MB of photos further down the page download at the same time. So your 3.5 s sits between the best case and the worst case, and the cause is the same in all of them (see area 3).

**Note on the accessibility score.** Lighthouse gives 100, and axe finds 0 violations once all photos have loaded. That doesn't mean there are no problems: pa11y found **31 issues on the home page and 10 on the 404 page**, Lighthouse itself flags two table problems that carry zero weight in its score, and some problems (contrast over photos, state of the hire buttons, a missing skip link) can only be found by a person. Details are in area 4.

---

## Summary

| # | Area | Rating | Most important fix |
| --- | --- | --- | --- |
| 1 | Content and data structure | Fair | Fix offer prices and the missing bikes; show the address and hours early; real tables |
| 2 | Layout and design | Good | Keep the look; split the one long page into pages for each task |
| 3 | Performance | Good on fast connections, poor on slow ones | Lazy-load photos below the fold, `fetchpriority="high"` on the hero, phone image sizes |
| 4 | Accessibility | Fair | Skip link, focus styles, real form/table semantics, contrast on photo tiles |
| 5 | UX | Fair | Contact form sends nothing; nav wraps on phones; page is 11 screens tall on a phone |
| 6 | Analytics | None | Cookieless analytics with a short event plan (plan below) |
| 7 | Backend | None | Form service for enquiries and hire requests; newsletter service |
| 8 | New features | n/a | Hire booking request form, catalogue with filters, OpenStreetMap map |
| 9 | Legal | Missing | Privacy policy; separate newsletter consent; keep the site cookie-free |
| 10 | SEO | Fair | Separate pages, JSON-LD `BikeStore`, sitemap, robots.txt, canonical, Open Graph |
| 11 | Code quality | Fair | Comments, README, consistent naming, ES modules, brand tokens |
| 12 | Own suggestions | | Broken nested 404, open/closed badge uses the visitor's clock, recoloured product photos |

---

## 1. Content and data structure

**What works**
- One `h1` ("Ride Wilderness Forest"), sections in a sensible order, `lang="en-GB"`, landmarks for `header`, `nav` (×2, both labelled), `main` and `footer`.
- Today's hours and the phone number are in the hero strip (`index.html:93-99`), so they are visible on the first screen on desktop and phone.
- Trail grades are explained in plain English with who each grade suits and which hire bike to take (`js/trails/trails-data.js`).
- Hire and servicing prices match the client content exactly (`index.html:397-434`, `js/hire/hire-form.js:1-5`).

**Problems (with evidence)**
- **Offer prices and bikes don't match the client.** `js/offer-cards/offer-cards-data.js:6` Whyte £649 (client £625), `:15` Cannondale £975 (client £950), `:33` Trek Superfly 5 £799 (client £775). Cube Kid 240 (£360) and Trek Superfly 20 (£279) are missing; Orange Crush (`:40-46`) and Genesis Croix de Fer 20 (`:48-54`) are on the site but not in the client's offer list.
- **The address appears only near the bottom.** It is in the "Visit the shop" card (`index.html:490-493`), about 5,700 px down a 6,779 px page on desktop and about 8,000 px down a 9,260 px page on a phone (full-page screenshots), and in the footer.
- **Price tables are not real data tables.** The hire table has an `h3` inside a `td` and no header cells (`index.html:391-412`); Lighthouse fails `td-has-header`. The "Every service includes" table uses a `th colspan="2"` as a fake caption (`index.html:438-441`); Lighthouse fails `table-fake-caption`. The opening-hours table has no header cells either (`index.html:494-503`). "Every service includes" is a list, not a table.
- **Heading order is broken in the hire widget.** `h3` "Plan your hire" → `h4` "Bike", "How long", "Your price" → `h2` "£30" (`index.html:358-376`). A screen reader user who jumps by heading hears a price as a section title.
- **Emoji used as icons in text**: 📍 📞 ✉️ (`index.html:491`, `505`, `507`). Screen readers read them out ("round pushpin", "telephone receiver").
- **The email address doesn't match the client**: `hello@HighlandWheelhouse.co.uk` (`index.html:506`, `582`) vs `hello@highlandwheelhouse.co.uk`. Email addresses are not case-sensitive in practice, but it should match the client's copy.
- **Alt text**: the trails photo is "rider in yellow" (`index.html:330`), which says nothing useful; the "New bikes" tile reuses the Whyte offer photo with the alt text "Ridgeway hybrid bike" (`index.html:160-165`).
- **Offer cards are built only by JavaScript** (`js/offer-cards/offer-cards-function.js:44-45`). With JS off, or if a script fails, the offers section is an empty box.

**Fixes**
- **High:** correct the offer data to the client's six bikes and prices; turn the price tables into real tables (`caption`, `th scope="col"`/`scope="row"`); fix heading levels in the hire widget (the price is a `p` or `output`, not a heading).
- **Medium:** show the address with a "Directions" link in the hero strip or right under it; replace emoji with inline SVG icons that have `aria-hidden="true"` and a visible text label; change the "Every service includes" table to a `ul`; use the client's lowercase email.
- **Low:** better alt text ("Rider in a yellow jersey on a rooty forest descent"); render the offers in HTML and use JS only for the slider.

---

## 2. Layout and design

**What works**
- Strong, consistent visual identity: Poppins headings, big type, rounded 20 px cards, a bento grid of services, deep green sections for rhythm (screenshot `docs/audits/before/screenshot-desktop-top.png`).
- Fonts are self-hosted with `font-display: swap` (`css/base.css:1-39`), so no third-party font requests.
- The grid system is simple and readable (`css/layout.css`: 12 columns, one container).

**Problems (with evidence)**
- **Brand colours are not the ones in the brand guide.** `css/tokens.css:5` orange is `#d98326` (brand `#D48424`), `:15` cream is `#f6f3ef` (brand `#F6F3F0`); the brand grey `#989187` and dark `#383838` are not used anywhere (searched all CSS). The deep green `#18261f` (`:7`) is not a brand colour.
- **Everything is on one page.** Hire, servicing, offers, trails and contact compete for space: the phone page is about 11 screens tall, and anyone who only wants opening times scrolls past everything.
- **Phone header**: five links wrap onto two lines under the logo (`css/components/media.css:51-61`, screenshot `screenshot-phone-top.png`), with "Bike Hire" alone on the second line.
- **Text on busy photos**: the "New bikes" tile puts white text over a white product photo (`index.html:157-172`, screenshot `new-bikes-tile-phone.png`). It is readable only where the dark gradient is strongest.
- Inline styles in the markup (`index.html:218`, `229`) bypass the stylesheet.

**Alternative layout and design (only where it is needed)**

Web design in 2026 has moved away from long single pages and heavy animation towards fast, task-first pages: one clear job per page, big readable type, bento-style grids, honest real photos, motion that respects `prefers-reduced-motion`, and accessibility built in rather than added later. The current look already follows most of that, so the proposal keeps the visual style and changes the structure:

1. **Split into task pages**: Home, Bikes, Bike hire, Servicing, Trails, Contact, Privacy policy, 404. Each page answers one search ("bike hire Highlands", "bike servicing Fort Coe", "mountain bike trails Highlands").
2. **Home becomes a hub**: hero with live open/closed status, address and phone; a bento grid where each tile links to its page; a short offers strip (three bikes and "See all bikes"); a visit card with a small map.
3. **Header**: sticky, slim, with a "Book hire" button; on phones a proper menu button (disclosure pattern, `aria-expanded`), not wrapped links.
4. **Phone action bar**: Call, Directions and Book in a slim bar at the bottom of the screen on small screens only. It's the most common task on a local-shop site and saves scrolling. The page gets bottom padding so the bar never covers focused content (WCAG 2.2, 2.4.11).
5. **Brand tokens**: use exactly `#2E574B`, `#D48424`, `#F6F3F0`, `#989187`, `#383838`. Orange `#D48424` reaches only 2.7:1 on cream, so it is used for buttons with dark text (about 5.7:1) and for decoration, never for small text. Grey `#989187` (2.8:1 on cream) is for decoration only.
6. **Motion**: one gentle reveal on scroll using CSS only, switched off under `prefers-reduced-motion`. No carousels that move by themselves, no parallax.
7. **Trails** get their own page with grade cards (colour *and* a text label and shape, so colour is never the only signal) and an accessible photo gallery.

This structure is what the AI version in Phase 3 builds.

**Fixes**
- **High:** use the real brand colours in `tokens.css`; fix the white-on-white "New bikes" tile (darker overlay, or put the text under the photo).
- **Medium:** split the site into pages; a menu button on phones.
- **Low:** remove inline styles; add the phone action bar.

---

## 3. Performance

**What works**
- Mobile Lighthouse 100 with simulated throttling, desktop 100, CLS 0 on mobile, TBT 0 ms (table above).
- Images are already AVIF with WebP backup and phone sizes exist for most photos (`assets/images/README.txt`).
- Scripts use `defer` (`index.html:19-28`), so they don't block rendering.

**Problems (with evidence)**
- **The hero photo fights 1 MB of other photos.** With applied throttling, LCP is 7.4 s and its breakdown is TTFB 929 ms, load delay 51 ms, **load duration 6,408 ms**, render delay 25 ms (`lh-mobile-applied-throttling.report.json`). None of the 21 images use `loading="lazy"` (audit script: "21 total, 0 lazy"), so every offer card, bento tile and the visit photo download at the same time as the hero.
- **No `fetchpriority="high"` on the LCP image.** Lighthouse `lcp-discovery-insight`: "fetchpriority=high should be applied: false". LCP element: `main > section.hero > picture.hero-media > img`.
- **Phones download desktop images.** The bento tiles have a single `img` with no phone `source` (`index.html:116` has the TODO "SOURCE AND MEDIA FOR PICTURES"). On a phone, `bike-hire-riders-1400w.webp` (270 KiB) is downloaded to show at about 350 px wide. Lighthouse `image-delivery-insight`: about 703 KiB could be saved on mobile.
- **The offer photos grew.** The README lists the offer AVIFs at about 24-26 KB each; the files on the site are 78-88 KB each (e.g. `offer-trek-superfly-5-800w.avif` 88,190 bytes), probably from the recolouring.
- **CSS is a chain of 15 render-blocking requests.** `css/main.css:3-16` uses `@import` for 14 files, so the browser only finds them after downloading `main.css`. Lighthouse `render-blocking-insight`: about 190-290 ms could be saved. `libs/lightbox3/lightbox3.css` is also render-blocking although the gallery is hidden until clicked (`index.html:16`).
- **Images without width and height** (9, including all offer photos and the trails photo) can shift the layout while loading; Lighthouse `unsized-images` fails.
- **Cache lifetime is 10 minutes** on every file (Lighthouse `cache-insight`). That is a GitHub Pages setting and can't be changed there; a host with custom headers (Cloudflare Pages, Netlify) could fix it.

**Fixes**
- **High:** `loading="lazy"` and `decoding="async"` on every image below the first screen; `fetchpriority="high"` on the hero image; phone `source` elements for the bento tiles.
- **Medium:** bundle the CSS into one file (or `link` the files directly instead of `@import`); load the lightbox CSS only when the gallery opens; add `width`/`height` to every image.
- **Low:** re-export the recoloured offer photos at the original quality; preload the two fonts used above the fold; consider a host with long cache headers for fingerprinted files.

---

## 4. Accessibility

**What works**
- `lang="en-GB"`, a labelled `nav` and a native `dialog` for the contact form: the dialog takes focus when it opens, Escape closes it and focus goes back to the button that opened it (keyboard script).
- All form fields have visible labels that wrap the inputs (`index.html:608-641`); the first invalid field gets focus on submit (`js/contact/contact-modal.js:78`).
- Trails use `details`/`summary`, which work with a keyboard out of the box.
- Reflow at 320 px works: no horizontal scrolling (audit script).
- Tab order follows the visual order: 45 stops, all reachable, none hidden.
- HTML is valid: the W3C checker shows 0 errors and 0 warnings on both pages (only "info" notes about the `/>` on void elements, which is Prettier's style and harmless).

**Problems (with evidence)**
- **No skip link.** A keyboard user has to tab through 6 header links on every visit (audit script: "skip link: false").
- **No custom focus styles anywhere.** There are no `:focus` or `:focus-visible` rules in the CSS (searched all CSS files). The browser's default 1 px ring (`auto 1px rgb(16,16,16)` in the audit) is thin and hard to see on the dark photos and green sections.
- **Hire options don't announce their state.** The bike and time buttons show the choice only with a CSS class `.active` (`index.html:361-369`, `js/hire/hire-form.js:30-34`); there is no `aria-pressed` or radio group, so a screen reader can't tell which bike is chosen. The new price is not announced either (no `aria-live`, `index.html:376`).
- **Form errors are not linked to fields.** The `span.error` elements (`index.html:611`, `616`, `626`, `635`) aren't connected with `aria-describedby`, and fields don't get `aria-invalid`, so screen readers don't read the error with the field.
- **Input borders are too faint.** `rgb(31 31 31 / 0.3)` on white (`css/components/contact-modal.css:38`, `css/components/hire-bike-form.css:40`) works out at about 1.9:1; WCAG 1.4.11 asks for 3:1 for the edges of form fields.
- **pa11y issues: 31 on the home page, 10 on 404.**
  - 24 + 10 `color-contrast` from axe: white text over photos. axe reports them as failures when it runs before the photos load and as "needs review" after they load, because it can't measure text over a photo. The risk is real: there is no solid background colour behind the white text, so if a photo is slow or blocked, the text is white on white. The "New bikes" tile fails even with the photo loaded (screenshot).
  - 6 × HTML_CodeSniffer `H91.A.NoContent`: the hidden gallery links have no text (`index.html:242-271`).
  - 1 × `NoSuchID`: "Home" links to `#top`, but no element has `id="top"` (`index.html:43`). Browsers still scroll to the top, but tools and some assistive tech treat it as broken.
- **Lighthouse table audits**: `td-has-header` and `table-fake-caption` fail (zero weight, so the score still shows 100).
- **Colour-only state**: the open/closed badge uses green or grey plus text, which is fine; the trail dots have the grade name next to them, which is fine.
- **Small targets**: "View bike" and "Hire a bike for it" links are 23 px tall. They pass WCAG 2.2 (2.5.8) only because of the spacing exception; 44 px is the comfortable size for thumbs.
- **No `prefers-reduced-motion`** in the site's own CSS, while `html { scroll-behavior: smooth }` is set (`css/base.css:59-61`) and images scale on hover.

**Fixes**
- **High:** add a skip link; add a visible `:focus-visible` style (for example a 3 px outline in a colour that works on both cream and green); use radio buttons (`fieldset` + `legend`) or `aria-pressed` for the hire choices, with the price in an `output` or `aria-live="polite"` region; link errors with `aria-describedby` and set `aria-invalid`.
- **Medium:** a dark solid `background-color` under every photo with white text; fix the "New bikes" tile; darker input borders (for example `#6b6b6b`, about 5.3:1); real table headers; remove the empty gallery links (open the gallery from a button that builds its list in JS).
- **Low:** `id="top"` on the body or header; wrap smooth scrolling and hover zoom in `@media (prefers-reduced-motion: no-preference)`; bigger link targets.

---

## 5. UX

**What works**
- Clear first screen: what the shop does, "Hire a bike" as the main action, today's hours and the phone number.
- The hire price calculator gives a price in two clicks and pre-fills the contact form (`js/hire/hire-form.js:46-53`).
- The trails accordion lets people open only the grade they care about.
- The open/closed badge updates every minute (`js/open-time/open-time.js:33`).

**Problems (with evidence)**
- **The contact form sends nothing.** `form method="dialog"` (`index.html:597`) closes the dialog, and the script shows `alert('Thank you! We will get back to you soon.')` (`js/contact/contact-modal.js:82`). The visitor thinks the message went; the shop never gets it. This is the biggest UX problem on the site.
- **"Reserve this bike" only opens the general contact form** (`index.html:383-385`). There is no date, no number of bikes, and no way to know whether the bikes are free.
- **10 dead links** (`href="#"`): 6 × "View bike" (`js/offer-cards/offer-cards-function.js:33-37`), Facebook, Instagram, YouTube (`index.html:554-577`) and Privacy policy (`index.html:588`). Clicking them jumps to the top of the page.
- **Phone navigation** wraps to two lines and there's no menu button (see area 2).
- **Offers slider**: on a phone one card is visible and the next is cut off, which hints at swiping (good), but the arrows sit above the cards and far from the thumb.
- **"Get directions" opens Google Maps for a place that doesn't exist** (`index.html:513`); for a fictional address this needs a real stand-in or a note.
- `alert()` for success is jarring and blocks the page.

**Fixes**
- **High:** send enquiries to a real form service (area 7) and show the result in the page; replace the 10 `#` links (real manufacturer pages for bikes, a real privacy policy, social links only when profiles exist).
- **Medium:** a proper hire request form (date, bike, duration, number of bikes, rules shown before sending); a menu button on phones.
- **Low:** an inline success message instead of `alert()`; directions to a real stand-in location.

---

## 6. Analytics (plan only)

The site has no tracking at all today (no scripts, no cookies). That is good for privacy, but the shop can't tell which pages work. The plan is to add the smallest useful measurement without cookies.

**Recommended tool:** **Plausible Analytics** (EU-hosted, no cookies, no personal data stored, open source, paid) or **Umami** (open source, free to self-host, also cookieless). Both give page views, sources and custom events in a simple dashboard. Avoid Google Analytics 4 for this site: it sets cookies, so it would need a consent banner, which the site doesn't otherwise need.

**What to track**

| Question | Metric or event | Where |
| --- | --- | --- |
| Which pages people visit | Page views per page, entry pages | all pages |
| Where people leave | Exit pages; scroll depth on Home (25/50/75/100%) | all pages |
| Do people want to hire? | `hire_form_start` (first field touched), `hire_form_submit`, `hire_form_error` (which field) | Bike hire |
| Do enquiries work? | `enquiry_submit`, `enquiry_error` | Contact |
| Newsletter | `newsletter_submit` | all pages (footer) |
| Calls and directions | `click_phone`, `click_email`, `click_directions` | header, action bar, contact |
| Interest in bikes | `bike_filter` (type, price), `click_manufacturer` (bike name) | Bikes |
| Trails | `gallery_open`, which grade card was opened | Trails |
| Broken links | page views of the 404 page with the address that was asked for | 404 |

**Funnel to watch:** Home → Bike hire → hire form started → hire form sent. A big drop between "started" and "sent" points at the form itself; the `hire_form_error` field shows which question causes it.

**Privacy:** cookieless analytics stores nothing on the visitor's device, so under PECR no consent banner is needed; it should still be listed in the privacy policy. Never send names, emails or phone numbers as event properties.

---

## 7. Backend

**Today:** none. GitHub Pages serves static files only, so forms can't send anything without an outside service. The contact form is a dead end (area 5) and the "newsletter" is only a checkbox in the contact form (`index.html:637-641`), which doesn't add anyone to a list.

**Options**

| Need | Simple (no server) | More control (serverless) |
| --- | --- | --- |
| Enquiries and hire requests to email | **Formspree**: the form posts to `https://formspree.io/f/<id>`; spam filtering and a honeypot field; free plan has a monthly submission limit (check the current plan) | A Cloudflare Worker or Vercel function that validates the data again on the server and sends it with an email API (Resend, Postmark) |
| Keep a record | Formspree dashboard / CSV export | Same function writes to a database (Supabase/Postgres) |
| Newsletter | **Mailchimp** embedded form (double opt-in gives proof of consent) or MailerLite, Brevo, Buttondown | The provider's API from a serverless function |

**Security points (worth knowing for cybersecurity):**
- Browser validation is for the user's convenience only; anything can be posted to the form endpoint directly, so the service (or your own function) must check the data again on the server.
- Add a honeypot field (`_gotcha` for Formspree) and turn on the service's spam filtering; a public form endpoint will be found by bots.
- Never put API keys in front-end code. A Formspree form ID or a Mailchimp list URL is public by design; an email-API key is not and belongs only in a serverless function's environment variables.
- Don't send form data in the URL (GET); use POST over HTTPS.

**Fixes**
- **High:** enquiries and hire requests through Formspree with a placeholder endpoint the owner fills in.
- **Medium:** a separate newsletter form through Mailchimp with its own consent checkbox.
- **Low:** move to a serverless function later if the shop wants its own database.

---

## 8. New features

**Online hire booking**
- **Now:** a booking *request* form (date, bike type, 4 hours or full day, number of bikes, name, email, phone, a tick to confirm the ID/deposit/under-16/5pm rules), with a live price estimate from the same price data as the table. The shop confirms by email. No payment online. This works on static hosting with Formspree.
- **Later:** a hire booking service with live availability and deposits (rental-specific tools such as Booqable or Rentle, or general ones such as Checkfront). They handle card payments on their side, which keeps the site out of PCI-DSS scope. Never build a card form yourself.

**Shop**
- **Now:** a catalogue: each offer bike with the client's price, a photo, specs from the manufacturer, and filters by type and price. "Ask about this bike" goes to the enquiry form with the bike's name filled in.
- **Later:** if the client wants online sales, use a hosted checkout (Shopify Buy Button or a Shopify store). Selling online adds legal duties: the Consumer Contracts Regulations 2013 (14-day cancellation for distance sales), clear delivery and returns terms, and VAT on the receipt.

**Map**
- **Leaflet + OpenStreetMap tiles**: no cookies, no API key, free with attribution. Load it only when the map scrolls into view.
- Avoid the Google Maps embed: it sets cookies, so it would need consent.
- The address is fictional, so a real Highland trail centre is used as a stand-in, clearly labelled.

---

## 9. Legal (UK GDPR, Data Protection Act 2018, PECR)

**What works**
- No cookies, no trackers and no third-party scripts or fonts at all (all files are self-hosted). Today the site needs no cookie banner.
- The newsletter checkbox in the contact form is unticked by default (`index.html:638`), which is what UK GDPR consent requires.

**Problems**
- **No privacy policy.** The footer link is `#` (`index.html:588`). As soon as a form collects a name, email or phone number, the shop must tell people who it is, why it collects the data, the lawful basis, who receives it (Formspree, Mailchimp), how long it keeps it, and what rights people have (UK GDPR Articles 13-14).
- **The marketing consent is bundled into the contact form and links to nothing.** Consent must be specific and informed: a separate newsletter form, an unticked box, and a link to the privacy policy.
- **Photos changed to brand colours** (known issue) may show bikes in colours they're not sold in. Product images that mislead about the main features of a product can be an unfair commercial practice under the Digital Markets, Competition and Consumers Act 2024 (which replaced the 2008 Consumer Protection Regulations for this). Use the manufacturer's photos or the shop's own.
- **Data sent abroad**: Formspree and Mailchimp are US services. The privacy policy should say so and name the safeguard (the UK extension to the EU-US Data Privacy Framework, or the provider's standard contractual clauses with the UK addendum).

**Fixes**
- **High:** a privacy policy page linked from every page and from every form; separate newsletter consent.
- **Medium:** keep the site cookie-free (self-hosted fonts, OpenStreetMap instead of Google Maps, cookieless analytics), so no banner is needed; mention the map tile server and the analytics tool in the policy anyway.
- **Low:** the business should check whether it must pay the ICO data protection fee (most businesses that process personal data electronically must); an accessibility statement page (good practice).

---

## 10. SEO

**What works**
- A unique, descriptive `title` and `meta name="description"` on the home page (`index.html:6-10`), `lang`, valid HTML, fast load, mobile friendly. Lighthouse SEO 100.

**Problems**
- **One URL for everything.** Bike hire, servicing, sales and trails all share one page, so Google can't rank a page for "bike hire Highlands" separately from "bike servicing".
- **No structured data.** No JSON-LD, so search engines don't get the address, hours, phone and price range in a machine-readable form.
- **No `robots.txt` and no `sitemap.xml`** (both return 404).
- **No canonical link, no Open Graph or Twitter tags**: shared links show no image or summary.
- **404 page has no meta description** (`404.html:6-7`), a known issue (it should also be `noindex`).
- Two `h4` labels and an `h2` price break the heading outline (area 1).

**Fixes**
- **High:** separate pages with their own titles and descriptions; JSON-LD `BikeStore` (name, address, geo, phone, email, opening hours, price range) on the home page.
- **Medium:** `sitemap.xml`, `robots.txt`, canonical links, Open Graph tags with an image.
- **Low:** the client should set up a Google Business Profile with exactly the same name, address and phone (the biggest local-search factor outside the site itself).

---

## 11. Code quality

**What works**
- Clear file structure: `css/tokens.css` for variables, `css/components/*` per component, `css/pages/*` per page, `js/<feature>/*` per feature.
- Data is kept apart from rendering (`offer-cards-data.js` / `offer-cards-function.js`, `trails-data.js` / `trails-table-function.js`).
- Safe DOM building: cards and trails use `textContent`, never `innerHTML`, so data can't inject HTML (no XSS path).
- Prettier formatting is consistent; the third-party library is in `libs/` with its MIT licence.

**Problems (with evidence)**
- **Almost no comments**: one comment in all 9 JS files, and it's a TODO (`js/offer-cards/offer-cards-function.js:33`). Three TODOs are left in shipped code (`index.html:116`, `index.html:552`, that JS line).
- **No README** in the repo: nothing explains the structure, how to run it, or the naming rules.
- **Mixed naming**: `.chosen-bikeNtime`, `.bikeNtime-container` (camelCase inside kebab-case, `index.html:373-374`); the brand green is called `--bento-background` (`css/tokens.css:14`) but is used for buttons, prices and links; `trails-table-function.js` builds a list, not a table, into a variable called `table` (`:56`).
- **Global scope**: ten classic scripts share one global scope (`index.html:19-28`). Top-level `const row`, `list`, `table`, `bikes` live in the same space, so two files declaring the same name would break the page. ES modules (`type="module"`) would give each file its own scope.
- **Brittle logic**: the hire price is looked up by each button's visible text (`js/hire/hire-form.js:17-25`), so changing a label breaks the price; the open-time script uses the visitor's own clock (area 12).
- **CSS ordering** doesn't follow the college checklist: `@font-face` rules come before `* { box-sizing }` (`css/base.css:1-45`), and media queries are spread over `media.css` and `home-media.css`.
- **10 hard-coded `#fff`/`#ffffff`** values alongside a `--white` token.
- **No linting or tests** (HTML, CSS or JS).

**TypeScript?** Worth it for the data and the forms: typed bike, trail and price data catches a missing price or a typo in a grade at build time, and typed validation functions make the rules clear. For a static site this size it is a learning and maintenance win, not a performance one. The AI version uses it.

**Fixes**
- **High:** comment every JS function and each CSS section; add a README with structure, setup and naming rules.
- **Medium:** one naming rule (kebab-case BEM-style classes, camelCase JS), brand tokens with honest names (`--color-green`, `--color-orange`...), ES modules.
- **Low:** Stylelint and html-validate in an npm script; TypeScript for the data.

---

## 12. My own suggestions (things not in the brief)

1. **The 404 page breaks on any nested address (High).** GitHub Pages serves `404.html` for every missing URL, but the page uses relative paths (`404.html:9-10`, `16-17`). On `/highland-wheelhouse/trails/green` the browser asks for `/highland-wheelhouse/trails/css/main.css`, so the CSS, the logo, the photo and the favicon all fail with 404 and the page shows in Times New Roman with no styles (evidence: `docs/audits/before/nested-404-broken.png`). Fix: root-relative paths (`/highland-wheelhouse/css/main.css`) or a `<base href="/highland-wheelhouse/">`.
2. **"Open now" uses the visitor's clock, not UK time (Medium).** `js/open-time/open-time.js:6-8` uses `new Date().getHours()`, which is the visitor's local time. Someone checking from Canada sees the wrong status. Use `Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/London', ... })`. The hero also hard-codes "Open today 09:30 – 18:00" (`index.html:94`) until the script runs, so without JS weekend visitors see weekday hours.
3. **The phone number is not a dialable UK number (Low, for the client).** "01999721 724 522" is 15 digits; UK numbers have 11. It's client content, so it stays, but the `tel:` link won't work. Ask the client to confirm it.
4. **Product photos (Medium).** Recolouring bikes to brand colours means the photo may not show the bike the customer buys (area 9). Use real photos; if a photo isn't available yet, say "photo coming soon" rather than showing a different bike.
5. **Social icons (Low).** Show them only when the client gives real profile links; until then, remove them rather than link to `#`.
6. **Security headers (Low).** GitHub Pages can't set headers. A `Content-Security-Policy` in a `meta` tag is possible for the static site. If the client moves to Cloudflare Pages or Netlify, set CSP, `Referrer-Policy`, `Permissions-Policy` and long cache headers there.
7. **Content updates (Low).** Offers change monthly, but changing one now means editing JavaScript. Keeping the bikes in one typed data file (done in the AI version) is the first step; a Git-based CMS (Decap CMS) would let the client edit offers without code.

---

## Evidence files (`docs/audits/before/`)

- `lh-mobile-run1..3.report.html|json`, `lh-desktop.report.html|json`: Lighthouse reports (open the HTML in a browser)
- `lh-mobile-applied-throttling.report.json`: Lighthouse with applied throttling (LCP 7.4 s)
- `pa11y-index.json`, `pa11y-404.json`: pa11y issues (axe + HTML_CodeSniffer)
- `axe-keyboard-desktop.txt`: axe after images loaded, structure, small targets, reflow, full keyboard tab order and dialog test
- `screenshot-desktop-top.png`, `screenshot-phone-top.png`, `new-bikes-tile-phone.png`, `nested-404-broken.png`

The scripts used for the keyboard test and the summaries are in `docs/audits/scripts/`.

---

## Phase 4: results for the new version

**Site checked:** <https://kremendev.github.io/ai-version/> (repo `kremendev/ai-version`, branch `main`, commit `a6ed04d`)
**Date of checks:** 17 December 2026
**How:** the same tools as Phase 1, run against the live GitHub Pages site, plus the W3C checker on every page and four new scripts (focus rings, target size, functional tests, and the reasons behind axe's "needs review" results).

### Build checks

| Check | Command | Result |
| --- | --- | --- |
| Lint | `npm run lint` (ESLint 9.39, `eslint-config-next` 16.5.3) | 0 errors, 0 warnings |
| Types | `npm run typecheck` (TypeScript 6.0, `strict` and `noUncheckedIndexedAccess`) | 0 errors |
| Build | `npm run build` (Next.js 16.5.3, static export) | 10 routes, all static: 7 pages, the 404 page, `sitemap.xml` and `icon.svg` |
| Dependencies | `npm audit` | 0 vulnerabilities |
| CI | GitHub Actions run `50055793980` on Ubuntu | lint, build and type-check pass; deployed to GitHub Pages |

### How the checks were done

| Check | Tool and version | What was run | Evidence (in `docs/audits/after/`) |
| --- | --- | --- | --- |
| Performance, SEO, best practice | Lighthouse 13.9.0 CLI, Chrome (headless) | Home: 3 mobile runs, 1 desktop run, 1 mobile run with applied throttling (the same set as before). The other 6 pages: 1 mobile and 1 desktop run each | `lighthouse/` (`summary.txt` lists every score) |
| Accessibility, automated | pa11y 10.0.0 with axe-core and HTML_CodeSniffer, WCAG 2 AA | all 8 pages, including the 404 page | `accessibility/pa11y-*.json` |
| Accessibility after images load, keyboard, reflow | axe-core 4.14.1 through Puppeteer, plus the Phase 1 tab-order script | 8 pages × desktop (1366 × 900) and phone (375 × 812) | `accessibility/axe-keyboard-*.txt` |
| Reasons behind "needs review" | `axe-review.mjs` | 8 pages | `accessibility/axe-needs-review-*.txt` |
| Focus rings (new) | `focus-clip.mjs`: tabs through each page and checks that a ring is drawn (on the element or a parent) and that no parent with `overflow` cuts it off | 8 pages, desktop and phone | `accessibility/focus-rings-*.txt` |
| Target size (new) | `targets.mjs`: every control under 24 × 24 px must pass the WCAG 2.2 spacing exception (2.5.8) | 7 pages, desktop and phone | `accessibility/target-size.txt` |
| HTML validity | W3C Nu HTML Checker (online) | all 8 pages as served | `accessibility/w3c-*.json` |
| Functional | `functional.mjs`: 26 checks covering pages, the phone menu and action bar, bike filters, all three forms, the gallery dialog, the map, cookies and failed requests | live site | `accessibility/functional-live.txt` |
| Contrast | WCAG formula on the colour tokens in `src/app/globals.css` | every text and background pair in the design | table below |

Lighthouse can't score the 404 page: it stops on any page that answers with HTTP 404 (`ERRORED_DOCUMENT_REQUEST`). That page is covered by pa11y, axe, the keyboard script, the W3C checker and the functional tests instead.

### Headline numbers: before and after (home page)

| Measurement | Before: mobile median | **After: mobile median** | Before: desktop | **After: desktop** | Before: applied throttling | **After: applied throttling** |
| --- | --- | --- | --- | --- | --- | --- |
| Performance score | 100 | **99** (runs: 100, 99, 99) | 100 | **100** | 68 | **81** |
| LCP | 1.7 s | **1.7 s** (runs: 1.7, 1.7, 2.0) | 0.6 s | **0.7 s** | 7.4 s | **4.6 s** |
| FCP | 1.2 s | **1.0 s** | 0.3 s | **0.3 s** | 2.7 s | **2.2 s** |
| TBT | 0 ms | **20 ms** | 0 ms | **0 ms** | 10 ms | **60 ms** |
| CLS | 0 | **0** | 0.015 | **0** | 0.019 | **0** |
| Accessibility / Best practice / SEO | 100 / 100 / 100 | **100 / 100 / 100** | 100 / 100 / 100 | **100 / 100 / 100** | n/a | **100 / 100 / 100** |
| Page weight | 1,254 KiB, 52 requests | **610 KiB, 37 requests** | 1,470 KiB, 52 requests | **849 KiB, 51 requests** | | 567 KiB, 36 requests |
| of which images | 1,133 KiB | **348 KiB** | 1,349 KiB | **567 KiB** | 1,133 KiB (18 images) | 305 KiB (7 images) |
| of which JavaScript | 23 KiB | **149 KiB** | 23 KiB | **157 KiB** | | |
| pa11y issues, home / 404 | 31 / 10 | **0 / 0** | | | | |
| W3C errors, home / 404 | 0 / 0 | **0 / 0 (and 0 on the other 6 pages)** | | | | |

With simulated throttling the home page was already at the top of the scale, so the mobile score and LCP barely move: 100 to 99 and 1.7 s to 1.7 s are within the spread between runs (run 3 alone gave 2.0 s). The real differences show in the page weight and in the run with applied throttling.

**What changed and why**
- **Images fell from 1,133 KiB to 348 KiB on a phone.** Every photo below the first screen is lazy-loaded (9 of the 11 images on the home page; the hero photo and the logo load first), the big photos have a phone crop, and large desktop photos have a smaller width with a `sizes` hint, so a laptop no longer downloads a 1379 px photo to show it at 594 px.
- **On a slow connection LCP fell from 7.4 s to 4.6 s.** The hero photo now has `fetchpriority="high"`, and 7 photos (305 KiB) load at the start instead of 18 (1,133 KiB). What's left: time to first byte 921 ms, load delay 66 ms, load duration 3,563 ms, render delay 38 ms. Most of that is the 109 KiB phone hero sharing a slow line with 149 KiB of JavaScript, 79 KiB of fonts and the photos near the top of the page.
- **The cost is JavaScript: 23 KiB before, 149 KiB now.** That's the React and Next.js runtime that every page loads. Total blocking time went from 0 to 20 ms on mobile, still far under the 200 ms "good" line. The old site's plain JavaScript was lighter; in exchange the new site has typed data, reusable components and a page for each task.

### Every page (final run)

| Page | Mobile: Perf / A11y / BP / SEO | Mobile LCP | Mobile weight | Desktop: Perf / A11y / BP / SEO | Desktop LCP | Desktop weight |
| --- | --- | --- | --- | --- | --- | --- |
| Home (median of 3 mobile runs) | 99 / 100 / 100 / 100 | 1.7 s | 610 KiB | 100 / 100 / 100 / 100 | 0.7 s | 849 KiB |
| Bikes | 100 / 100 / 100 / 100 | 1.0 s | 412 KiB | 100 / 100 / 100 / 100 | 0.5 s | 425 KiB |
| Bike hire | 100 / 100 / 100 / 100 | 0.9 s | 329 KiB | 100 / 100 / 100 / 100 | 0.6 s | 445 KiB |
| Servicing | 100 / 100 / 100 / 100 | 0.9 s | 283 KiB | 100 / 100 / 100 / 100 | 0.3 s | 306 KiB |
| Trails | 100 / 100 / 100 / 100 | 0.9 s | 561 KiB | 100 / 100 / 100 / 100 | 0.3 s | 754 KiB |
| Contact | 100 / 100 / 100 / 100 | 0.9 s | 279 KiB | 100 / 100 / 100 / 100 | 0.3 s | 531 KiB |
| Privacy policy | 100 / 100 / 100 / 100 | 0.9 s | 272 KiB | 100 / 100 / 100 / 100 | 0.3 s | 289 KiB |
| 404 | not scored (Lighthouse stops on HTTP 404) | | | | | |

CLS is 0 on every page, mobile and desktop. Desktop weights are higher because desktop gets wider photos and the map loads more tiles on Contact.

### Accessibility and validity, every page (final run)

| Page | pa11y issues | axe violations (desktop / phone) | axe "needs review" (desktop / phone) | Tab stops (desktop / phone) | Reflow at 320 px | W3C errors / warnings |
| --- | --- | --- | --- | --- | --- | --- |
| Home | 0 | 0 / 0 | 0 / 0 | 34 / 32 | no sideways scroll | 0 / 0 |
| Bikes | 0 | 0 / 0 | 0 / 0 | 35 / 33 | no sideways scroll | 0 / 0 |
| Bike hire | 0 | 0 / 0 | 0 / 0 | 36 / 34 | no sideways scroll | 0 / 0 |
| Servicing | 0 | 0 / 0 | 0 / 0 | 25 / 23 | no sideways scroll | 0 / 0 |
| Trails | 0 | 0 / 0 | 0 / 0 | 28 / 26 | no sideways scroll | 0 / 0 |
| Contact | 1 (item 1 below) | 0 / 0 | 2 / 2 (items 1 and 2 below) | 38 / 31 | no sideways scroll | 0 / 0 |
| Privacy policy | 0 | 0 / 0 | 0 / 0 | 24 / 22 | no sideways scroll | 0 / 0 |
| 404 | 0 | 0 / 0 | 0 / 0 | 28 / 26 | no sideways scroll | 0 / 0 |

The W3C checker only adds "info" notes about the slash at the end of void elements (`<img ... />`). That is how React writes HTML, and it does no harm: the same kind of note the old site got from Prettier's style.

- **Focus rings:** on all 8 pages, desktop and phone, every tab stop has a ring and nothing cuts it off (`focus-rings-*.txt`).
- **Target size:** 26 controls are under 24 × 24 px across desktop and phone: the 22 px radio buttons and checkboxes, and the 22 px tall spec source links on Bikes. All 26 pass by the spacing exception; 0 fail.
- **Functional tests:** 25 of 26 pass. The one "fail" is a console message caused by the test itself: it opens `/ai-version/does-not-exist/deeper/` on purpose to check the nested 404 page, and the browser logs that 404. There are no other console errors and no failed requests.

### What the first pass found, and the fixes

The first pass ran on commit `ee88100`, the end of Phase 3. Its results are in `docs/audits/after/first-pass/`. Everything below was fixed, deployed and checked again.

| # | Found by | Problem | Fix | Commit |
| --- | --- | --- | --- | --- |
| 1 | HTML_CodeSniffer (pa11y), Bike hire | Duplicate `id="booking"`: the section and the form both used it | Every form's id is now `<name>-form`; the `#booking` links still land on the section | `5a5c83e` |
| 2 | HTML_CodeSniffer (pa11y), Bikes | The bike filters were a `form` with no submit button | The filters apply at once, so they are now a labelled group (`role="group"`), not a form | `5a5c83e` |
| 3 | axe (pa11y), Bike hire and Contact | axe couldn't measure the selects' contrast because of a CSS gradient arrow | The browser's own select arrow | `5a5c83e` |
| 4 | axe (pa11y), Contact | The map label sat on the map tiles, so its contrast depended on the map | A legend under the map (`figcaption`) with the same marker colours | `5a5c83e` |
| 5 | axe (pa11y), Contact | The map credit box was see-through and its Leaflet link held an SVG flag | A solid white box, text-only credit, brand-green links (8.14:1) | `5a5c83e` |
| 6 | Lighthouse `image-delivery-insight`, desktop | Desktop photos were up to 2.3 times wider than shown (661 KiB could be saved) | Smaller widths (720, 480, 400, 200 px) with `sizes`; desktop home weight 1,228 → 849 KiB | `5a5c83e` |
| 7 | Screenshot of keyboard focus | The four home tiles showed **no** focus ring: the tile's `overflow: hidden` cut off the ring drawn on the link | The tile draws the ring with `:has(:focus-visible)`; browsers without `:has()` keep the ring on the link | `158f00e` |
| 8 | `focus-clip.mjs` | The ring on the map's credit links was cut off by the rounded map edge | Credit box moved 0.5rem in from the edge | `158f00e` |
| 9 | Tab order in the keyboard script | Newsletter: "Sign up" came before the consent checkbox, so keyboard and screen reader users reached the button first | Button moved after the checkbox | `158f00e` |
| 10 | W3C checker, every page | `srcset` width descriptors without `sizes` (photos with no extra widths still got a `602w` descriptor), and phone `source` elements without descriptors next to an `img` that had them | Plain file URLs when a photo has one size; width descriptors and `sizes` on every source when it has several. The same files load at the same sizes (checked on phone and desktop) | `73200b9` |
| 11 | W3C checker, Contact and Bike hire | `required` on selects whose first option is a real choice (HTML only allows it with an empty first option) | `required` removed: a topic and a bike are always chosen | `73200b9` |
| 12 | Image count in the audit script ("11 total, 10 lazy") | Fix 6 had dropped `priority` from the header logo, which also made it lazy-loaded although it's on screen when every page opens | `priority` back on the logo | `a6ed04d` |

Fixes 7, 8, 9 and 11 were problems left from Phase 3 that Lighthouse and axe missed: both gave those pages 100 and 0 violations. A screenshot, the new focus-ring script, the tab order and the W3C checker found them. Fixes 10 and 12 were mistakes I made in fix 6, and the next run caught them.

### What automated tools still flag, and why it stays

1. **pa11y: 1 issue on Contact, the "Leaflet" credit link.** axe reports "Axe encountered an error". Run in debug mode, axe throws `blendFunctions[blendMode] is not a function`. Leaflet 1.9.4 sets `mix-blend-mode: plus-lighter` on the map tiles (`leaflet.css:63-65`, a workaround for a Chrome bug, Chromium issue 600120), and axe-core 4.14.1's colour code has no function for that blend mode, so its contrast check crashes on text near the tiles. pa11y counts the crash as an error. Checked by hand: `#2e574b` on a solid white box is 8.14:1 (AA needs 4.5:1). I left the blend mode alone: removing it would bring back the Chrome bug only to quiet a testing tool.
2. **axe "needs review" on the map zoom buttons** (`label-content-name-mismatch`). The visible labels are the symbols "+" and "−"; the accessible names are "Zoom in" and "Zoom out". WCAG 2.5.3 (Label in Name) is about visible words, and a symbol isn't a text label, so this passes on review.
3. **axe "needs review" with "overlapped by another element"** in `axe-needs-review-*.txt`. That script finishes with the page scrolled to the bottom, so the sticky header covers some text when axe runs. The full-page scans of the same pages (`axe-keyboard-*.txt`) have 0 "needs review", and every text colour is in the contrast table below.
4. **"indicator: NO" in the keyboard script** for the four home tiles and the hire date field. The script only reads the outline of the focused element itself. The tiles draw their ring on the tile, and the date field's ring is there after Tab (`accessibility/bike-hire-date-focus-ring.png`, `home-tile-focus-ring.png`). `focus-clip.mjs`, which also checks parents, finds every ring drawn and none cut off.

### Contrast (worked out from the colour tokens)

| Text or element | Colours | Ratio | AA needs |
| --- | --- | --- | --- |
| Body text on cream / on white | `#383838` on `#f6f3f0` / `#ffffff` | 10.61:1 / 11.73:1 | 4.5:1 |
| Muted text (hints, captions) on cream / white / sand | `#5c5852` | 6.39:1 / 7.06:1 / 5.81:1 | 4.5:1 |
| Links and headings in brand green, on cream / white / sand | `#2e574b` | 7.36:1 / 8.14:1 / 6.69:1 | 4.5:1 |
| White text on brand green / deep green (footer, dark sections) | `#ffffff` on `#2e574b` / `#1e3a32` | 8.14:1 / 12.31:1 | 4.5:1 |
| Primary button: dark text on brand orange, and on hover | `#1f1f1f` on `#d48424` / `#e8a75a` | 5.59:1 / 7.93:1 | 4.5:1 |
| Section label on deep green | `#e8a75a` on `#1e3a32` | 5.92:1 | 4.5:1 |
| Error text on white / on the error box | `#a4251c` on `#ffffff` / `#fbeceb` | 7.34:1 / 6.40:1 | 4.5:1 |
| Error text in the footer | `#ffc4bd` on `#1e3a32` | 8.14:1 | 4.5:1 |
| Spec badges ("to be checked" / "confirmed") | `#1f1f1f` on `#fbe9d3` / `#e6efe9` | 13.89:1 / 14.04:1 | 4.5:1 |
| Form field borders | `#6e6a64` on `#ffffff` | 5.37:1 | 3:1 |
| Focus ring on light / dark backgrounds | `#1f1f1f` on cream, white on deep green | 14.91:1 / 12.31:1 | 3:1 |
| Skip link (shown only when focused) | white on `#1f1f1f`, on the cream header | 16.48:1 | 4.5:1 |

Brand orange on cream is only 2.67:1, so orange is never used for text on light backgrounds; it is a button colour with dark text, and a decoration. The trail grade dots (green 4.05:1, orange 2.95:1 and stone 3.12:1 on white) always have the grade name in text next to them, so colour is never the only way the grade is shown.

### Before and after, area by area

| # | Area | Before (main problems) | Now | Rating now |
| --- | --- | --- | --- | --- |
| 1 | Content and data structure | Wrong offer prices, 2 bikes missing; address only near the bottom; fake tables; emoji as icons | Client prices and all 6 bikes from one typed file (functional test "six bikes with client names"); address and hours in every footer and on Contact; real tables with `caption` and `th scope`; one `h1` per page; the 3 SVG icons are `aria-hidden` | Good (3 bikes' specs still to check) |
| 2 | Layout and design | One page 11 screens tall on a phone | 8 pages, one per task; mobile first; bento home; brand colours and fonts | Good |
| 3 | Performance | LCP 7.4 s with applied throttling; 1,133 KiB of images on a phone | LCP 4.6 s; 348 KiB of images; every image has `width`/`height` (CLS 0) | Good, fair on slow lines |
| 4 | Accessibility | No skip link, no focus styles, hire state not announced, errors not linked, faint borders, pa11y 31 + 10 | Skip link; 3 px rings checked on every tab stop; radio buttons in a `fieldset` with the estimate in an `output` that is announced; error summary, `aria-describedby` and `aria-invalid`; borders 5.37:1; pa11y 0 on 7 of 8 pages (1 tool crash) | Good (screen reader test still to do) |
| 5 | UX | Contact form sent nothing; nav wrapped on phones | Formspree forms with clear messages; phone menu and a Call / Directions / Book bar; "Ask about this bike" fills in the enquiry | Good (forms need connecting) |
| 6 | Analytics | None | Still none, on purpose: the site sets no cookies (functional test: 0 cookies). The Phase 1 plan stands if the client wants it | Plan only |
| 7 | Backend | None | Formspree for enquiries and hire requests, Mailchimp for the newsletter, each in one constant | Ready, needs the client's accounts |
| 8 | New features | None | Hire booking request with a live estimate; bike catalogue with type and price filters; OpenStreetMap map without cookies; trail photo gallery | Done |
| 9 | Legal | No privacy policy, no newsletter consent | Privacy policy page (UK GDPR draft); separate, unticked consent box with a privacy link; no cookies; no payment forms | Good draft; the client fills in the "to confirm" items |
| 10 | SEO | One page; no JSON-LD, sitemap or canonical | A title, description, canonical link and Open Graph tags on every page (the 404 page has `noindex` instead of a canonical link); JSON-LD `BikeStore` on Home; `sitemap.xml` | Good |
| 11 | Code quality | Few comments, no README, mixed naming, global scripts | TypeScript strict; ESLint; a comment on every component and function; README with setup, structure and naming rules; CI runs lint, build and type-check | Good |
| 12 | Own suggestions | Broken nested 404; "open now" on the visitor's clock | Nested 404 styled (functional test); open status in Europe/London time; "photo coming soon" instead of a different bike | Mostly done (phone number and security headers below) |

`robots.txt` was left out on purpose: on a GitHub project site it would live at `/ai-version/robots.txt`, and crawlers only read it from the root of the domain, so it would do nothing until the site has its own domain.

### Known issues and limits

- **Forms send nothing yet.** The Formspree endpoint and the Mailchimp form URL are placeholders; until they are set, the forms say so and send nothing (functional tests check this).
- **No screen reader test.** Everything above is automated tools, keyboard tests and screenshots. A 10-minute pass with NVDA (Windows) on Bike hire and Contact is the next check worth doing.
- **Slow connections.** LCP with applied throttling is 4.6 s. Next steps: re-encode the phone hero (109 KiB) at a lower quality and cut the two fonts (79 KiB) down to the characters used.
- **JavaScript weight.** 149 KiB, against 23 KiB on the old site (see above).
- **Cache lifetime.** GitHub Pages sends a 10-minute cache time on every file (Lighthouse `cache-insight`). That needs a different host to fix.
- **Security headers.** GitHub Pages can't set them, the same as before.
- **Development-only issues** (README "Known issues"): Next.js 16.5.3 writes broken prefetch files when built on Windows (the live site is built on Linux and is fine); ESLint stays on 9 and TypeScript below 6.1 until `eslint-config-next` supports newer versions.
- **Client content to confirm.** The phone number has 15 digits; three bikes' specs are marked "Sample specs: to be checked" (README table).

### What this phase showed about checking with AI and automated tools

- **One tool is not enough.** Lighthouse scored accessibility 100 on every page it ran on, all through this phase. Meanwhile pa11y found 11 issues in the first pass, a screenshot showed four home tiles with no focus ring, and only the W3C checker caught the invalid `select` and `srcset` markup.
- **The tools have bugs too.** axe-core crashes on Leaflet's map tiles, and the keyboard script reported five false "no focus ring" results. Each was checked by hand, with the evidence above, before being kept or dismissed.
- **The AI made mistakes, and checking caught them.** Fix 6 introduced the problems behind fixes 10 and 12, and the next run found both. The evidence for every result is in `docs/audits/`.

### Evidence files (`docs/audits/after/`)

- `lighthouse/home-mobile-run1..3.report.html|json`, `home-desktop.report.html|json`, `home-mobile-applied-throttling.report.json`: the same set as before
- `lighthouse/<page>-mobile.report.html`, `<page>-desktop.report.html`: the other six pages; `summary.txt`: every score in one list
- `accessibility/`: pa11y, axe and keyboard, "needs review" reasons, focus rings, target size, W3C and functional results for the final run, plus three focus-ring screenshots
- `first-pass/`: the results that led to fixes 1 to 6

The scripts are in `docs/audits/scripts/`. They need Node, Chrome and the packages named at the top of each file.

---

## Phase 2 follow-up: the open items on the old site

**Branch checked:** `kremendev/highland-wheelhouse`, branch `ai-streamline`, commits `c473bb6` and `8a2c09c` (not merged: `main` and the live site are unchanged)
**Date of checks:** 17 December 2026
**How:** the branch isn't deployed (GitHub Pages serves `main`), so it was served locally by `gh-pages-server.mjs`, which serves a folder the way GitHub Pages serves a project site: everything under `/highland-wheelhouse/`, and `404.html` with status 404 for any missing address. Every check ran twice: on the branch as Phase 2 left it (`06d599a`, "baseline") and after this follow-up.

Phase 2 streamlined the code and fixed the content, but left eight items from this report open on the old site. They are done now, plus a ninth that the checks found on the way (item 9).

| # | Item (report area) | Baseline (`06d599a`) | Fix | Checked by |
| --- | --- | --- | --- | --- |
| 1 | Nested 404 (12) | At `/highland-wheelhouse/trails/green` 6 files failed (CSS, logo, photo, favicon) and the page showed in Times New Roman | Every path on `404.html` starts at the site root. Not `<base href>`: that would also send the skip link's `#main` to the home page | 3 nested addresses: 0 failed requests, styled, every link answers 200 (`nested-404-before-after.png`) |
| 2 | Skip link (4) | None | "Skip to main content" is the first Tab stop on all three pages, hidden until it is focused | First Tab stop, visible, and the next Tab lands inside `<main>` on the same page (`skip-link.png`) |
| 3 | Focus styles (4) | Browser default, `auto 1px` | A 3 px `:focus-visible` ring with a 3 px gap, in `--color-focus`: `#1f1f1f` on light backgrounds, white in the header, hero, kit tile, trails section, 404 page and footer (`focus-ring-header.png`). The offers row got 6 px of padding, taken back with negative margins, because as a scroll box it cut the ring off | `focus-clip.mjs` and `offer-focus.mjs`; card positions before and after the change, at the start and after one "next" click (`offer-geom.mjs`): identical |
| 4 | Table semantics (1, 4) | Lighthouse `table-fake-caption` and `td-has-header` failed | `<caption>` and `th scope="col"` / `scope="row"` in the hire and servicing tables, row headers in the opening hours. "Every service includes" is now a list: it has no rows or columns to compare | Both Lighthouse audits pass, mobile and desktop. The one visible change: "4 hours" and "Full day" sit on their own row under "Bike hire" (`prices-before.png`, `prices-after.png`) |
| 5 | Hire choices (4) | The chosen bike and time shown by colour only; the price change was silent | `aria-pressed` kept in step with `.active`; each group is `role="group"`, named by its heading; the price area is `aria-live="polite"` | The pressed state follows the clicks; road bike and 4 hours gives £18 |
| 6 | `alert()` on the contact form (5) | "Thank you! We will get back to you soon.", although nothing is sent | The dialog stays open and shows a `role="status"` message: the form isn't connected yet, nothing was sent, plus the email and phone number. Errors still stop it | No alert; message shown; form cleared; message gone when the dialog opens again (`contact-message.png`) |
| 7 | Brand colours (2) | Orange `#d98326`, cream `#f6f3ef` | The client's `#d48424` and `#f6f3f0` | Computed values in the browser |
| 8 | The TODO and the unused `--color-black` (11) | `<!-- TODO SOURCE AND MEDIA FOR PICTURES -->` on the bento tiles; `--color-black` used nowhere | Every tile photo is AVIF with a WebP fallback. Phones get the 700 px hire photo (57 KB instead of 156 KB) and the 500 px new-bikes photo (43 KB instead of 79 KB). The servicing tile keeps its desktop photo: its phone crop is portrait and the phone tile is landscape. The trails and free-ride "phone" files are byte-for-byte the desktop ones. `--color-black` removed | `currentSrc` of each tile on desktop and phone |
| 9 | Focused link hidden in the offers row (found by this follow-up's checks) | Tab onto a link in a card half outside the row: the browser scrolls towards it, then the snapping (`scroll-snap-type: x mandatory`) pulls the row back, so the focused link stays out of sight (138 px on desktop, up to 237 px on a phone) | When a link gets keyboard focus (`:focus-visible`) and its card is cut off at the edge of the row, the card scrolls to the start of the row (`8a2c09c`). Cards already in view don't move, and a mouse click or a tap doesn't scroll, so the link never moves under the pointer | All 6 card links fully in view when focused, on desktop and phone, forwards and with Shift+Tab; the arrows still switch off at each end; a mouse click and a phone tap on a half-visible link still work and don't move the row (`offers-row-keyboard-and-touch.txt`) |

### Results: baseline and after

| Check | Baseline (`06d599a`) | After (`8a2c09c`) |
| --- | --- | --- |
| Follow-up checks (`old-site-check.mjs`, 57 checks) | 20 pass, 37 fail | **57 pass** (`c473bb6`, before item 9: 55 pass, 2 fail) |
| Lighthouse accessibility, home (mobile / desktop) | 100 / 100, with `table-fake-caption` and `td-has-header` failing (they carry no weight in the score) | **100 / 100, no failed audits** |
| Lighthouse best practice / SEO, home and privacy | 100 / 100 | 100 / 100 |
| pa11y: home / privacy / nested 404 | 31 / 0 / 0 | 31 / 0 / 10 (both explained below) |
| axe after images load: home, privacy, nested 404 | not run | 0 violations, desktop and phone; no sideways scroll at 320 px |
| Focus ring on every Tab stop (66: 47 home, 10 privacy, 9 nested 404) | browser default, 1 px | **3 px, drawn on every stop, cut off on none**, desktop and phone |
| HTML validity | W3C: 0 errors (Phase 2) | html-validate (`standard` preset): 0 errors on all three pages, baseline and after. The W3C checker began answering automated requests with a Cloudflare bot check during this follow-up, so it was not rerun |

- **pa11y on the home page: the same 31 before and after.** 24 are text on photos, which axe lists as "needs review" because it can't measure contrast against a photo; 6 are the empty gallery links Lightbox reads its list from; 1 is the "Home" link to `#top`, an id the page doesn't have.
- **pa11y on the nested 404: 0 to 10 is not a regression.** Before the fix the page had no styles, so there was nothing to measure. The 10 are the same 10 the styled 404 page one level deep gets on the baseline: white text on the photo.

**The checks caught problems in this follow-up's own first tries.** The "Every service includes" table with a caption was flagged by pa11y as a layout table with a caption, so it became a list (as area 1 recommended). And the new, thicker ring was cut off by the offers row (3 links on desktop, 6 on a phone), which led to the padding fix in item 3. Measuring that fix then showed that some focused links weren't in view at all, which became item 9; the first version of that fix moved the row on every Tab, even for cards already in view, so it now only moves a card that is cut off.

### Still open on the old site

- **Text on photos** (24 places on the home page, 10 on the 404 page): a solid dark colour under the photo text (area 4).
- **The 6 empty gallery links and the `#top` link** (area 4).
- **Other Phase 1 recommendations that the new site meets but the old site doesn't:** the hire price is an `h2` inside the "Plan your hire" card (area 1); contact form errors aren't linked to their fields with `aria-describedby` and `aria-invalid` (the newsletter form's are) (area 4); no `loading="lazy"` or `fetchpriority` (area 3).

### Evidence files (`docs/audits/old-site-followup/`)

- `checks-baseline.txt` (`06d599a`), `checks-c473bb6.txt`, `checks-after.txt` (`8a2c09c`): the 57 follow-up checks
- `lighthouse/`: baseline and after, home and privacy, mobile and desktop (accessibility, best practice, SEO)
- `accessibility/`: pa11y (baseline and after), axe and keyboard, focus rings, the offers row with keyboard, mouse and touch, html-validate, W3C (baseline)
- `screenshots/`: the nested 404 before and after, the price tables before and after, the skip link, a focus ring in the header, the contact message

The scripts are in `docs/audits/scripts/`: `old-site-check.mjs`, `gh-pages-server.mjs`, `offers-extra.mjs`, `offer-focus.mjs`, `offer-geom.mjs`, `lightbox-focus.mjs`, `shots-old.mjs`, and `focus-clip.mjs` (which now takes `--pages=`).
