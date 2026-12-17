# Evaluation report: Highland Wheelhouse website

**Unit:** J691 47 Emerging Technologies and Experiences, Outcome 3
**Site checked:** <https://kremendev.github.io/highland-wheelhouse/index.html> (repo `kremendev/highland-wheelhouse`, branch `main`, commit `465a05b`)
**Date of checks:** 17 December 2026
**Checked with AI:** Claude Code (Claude Opus 5.5), with every measurement run by real tools; nothing below is based on opinion alone.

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
