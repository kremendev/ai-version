// Functional checks for the new site. Usage: node functional.mjs <baseUrl ending in />
import puppeteer from 'puppeteer-core';

const BASE = process.argv[2] ?? 'http://localhost:4320/ai-version/';
const PAGES = ['', 'bikes/', 'bike-hire/', 'servicing/', 'trails/', 'contact/', 'privacy-policy/'];
const results = [];
const check = (name, ok, detail = '') => results.push(`${ok ? 'PASS' : 'FAIL'}  ${name}${detail ? `  (${detail})` : ''}`);
const wait = (ms) => new Promise((r) => setTimeout(r, ms));

const browser = await puppeteer.launch({
   executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe',
   headless: true,
   args: ['--headless=new'],
});
const page = await browser.newPage();
const consoleErrors = [];
const failed = [];
page.on('console', (m) => m.type() === 'error' && consoleErrors.push(`${page.url()}: ${m.text()}`));
page.on('pageerror', (e) => consoleErrors.push(`${page.url()}: ${e.message}`));
page.on('response', (r) => r.status() >= 400 && !r.url().includes('/does-not-exist') && failed.push(`${r.status()} ${r.url()}`));

/** Text of the focused element's id or tag. */
const focused = () => page.evaluate(() => document.activeElement?.id || document.activeElement?.tagName);

// 1. Every page loads with no console errors or failed requests
await page.setViewport({ width: 1366, height: 900 });
for (const path of PAGES) {
   const res = await page.goto(BASE + path, { waitUntil: 'networkidle0' });
   const h1 = await page.$$eval('h1', (els) => els.length);
   check(`page ${path || '/'} loads, one h1`, res.status() === 200 && h1 === 1, `status ${res.status()}, h1 ${h1}`);
}

// 2. Nested 404 keeps its styles and links
{
   const res = await page.goto(BASE + 'does-not-exist/deeper/', { waitUntil: 'networkidle0' });
   const bg = await page.evaluate(() => getComputedStyle(document.body).backgroundColor);
   const title = await page.title();
   const homeHref = await page.$eval('main a[href]', (a) => a.getAttribute('href'));
   check('nested 404 is styled', res.status() === 404 && bg === 'rgb(246, 243, 240)', `status ${res.status()}, bg ${bg}, title "${title}", first link ${homeHref}`);
}

// 3. Phone menu: opens, closes with Escape, focus returns to the button
await page.setViewport({ width: 390, height: 844, isMobile: true, hasTouch: true });
await page.goto(BASE, { waitUntil: 'networkidle0' });
{
   const visibleBefore = await page.$eval('#site-menu', (n) => getComputedStyle(n).display !== 'none');
   await page.click('#menu-button');
   const expanded = await page.$eval('#menu-button', (b) => b.getAttribute('aria-expanded'));
   const visibleAfter = await page.$eval('#site-menu', (n) => getComputedStyle(n).display !== 'none');
   await page.focus('#site-menu a');
   await page.keyboard.press('Escape');
   const expandedAfterEsc = await page.$eval('#menu-button', (b) => b.getAttribute('aria-expanded'));
   check('phone menu opens and closes', !visibleBefore && expanded === 'true' && visibleAfter && expandedAfterEsc === 'false' && (await focused()) === 'menu-button',
      `before ${visibleBefore}, expanded ${expanded}, after Esc ${expandedAfterEsc}, focus ${await focused()}`);
   const bar = await page.$eval('nav[aria-label="Quick actions"]', (n) => getComputedStyle(n).display);
   check('phone action bar shown', bar !== 'none', bar);
}
await page.setViewport({ width: 1366, height: 900 });

// 4. Bike filters
await page.goto(BASE + 'bikes/', { waitUntil: 'networkidle0' });
{
   const count = () => page.$eval('[role="status"]', (n) => n.textContent.trim());
   const clickChip = (text) => page.evaluate((t) => [...document.querySelectorAll('[aria-label="Filter bikes"] label')].find((l) => l.textContent.trim() === t).click(), text);
   const start = await count();
   await clickChip('Road');
   const road = await count();
   await clickChip('Over £1,000');
   const roadOver = await count();
   await clickChip('Kids');
   const kidsOver = await count();
   const emptyShown = await page.$$eval('button', (bs) => bs.some((b) => b.textContent.includes('Show all bikes')));
   await page.evaluate(() => [...document.querySelectorAll('button')].find((b) => b.textContent.includes('Show all bikes')).click());
   const reset = await count();
   check('bike filters', start === 'Showing 6 of 6 bikes' && road === 'Showing 2 of 6 bikes' && roadOver === 'Showing 1 of 6 bikes' && kidsOver === 'Showing 0 of 6 bikes' && emptyShown && reset === 'Showing 6 of 6 bikes',
      [start, road, roadOver, kidsOver, reset].join(' / '));
   const cards = await page.$$eval('main article h2', (hs) => hs.map((h) => h.textContent));
   check('six bikes with client names', cards.length === 6, cards.join(', '));
}

// 5. Enquiry form: prefill from link, empty submit, valid submit with placeholder endpoint
await page.goto(BASE + 'contact/?bike=cube-kid-240', { waitUntil: 'networkidle0' });
{
   const topic = await page.$eval('#enquiry-topic', (s) => s.value);
   const message = await page.$eval('#enquiry-message', (t) => t.value);
   check('enquiry prefilled from ?bike=', topic === 'Bikes on offer' && message.includes('Cube Kid 240'), `${topic} / ${message}`);
   await page.$eval('#enquiry-message', (t) => (t.value = ''));
   await page.click('#enquiry-form button[type="submit"]');
   await wait(200);
   const items = await page.$$eval('#enquiry-error-summary li', (lis) => lis.map((l) => l.textContent));
   const invalid = await page.$$eval('#enquiry [aria-invalid="true"]', (els) => els.map((e) => e.id));
   const novalidate = await page.$eval('#enquiry-form', (f) => f.noValidate);
   check('enquiry empty submit shows summary', items.length === 3 && (await focused()) === 'enquiry-error-summary' && novalidate,
      `${items.join(' | ')}; invalid: ${invalid.join(',')}; focus ${await focused()}`);
   await page.type('#enquiry-name', 'Test Person');
   await page.type('#enquiry-email', 'bad-email');
   await wait(100);
   const emailErr = await page.$eval('#enquiry-email-error', (n) => n.textContent).catch(() => null);
   check('enquiry live re-check after first try', emailErr?.includes('right format'), emailErr ?? 'none');
   await page.$eval('#enquiry-email', (i) => (i.value = ''));
   await page.type('#enquiry-email', 'test@example.com');
   await page.type('#enquiry-phone', '123');
   await page.type('#enquiry-message', 'Hello');
   await page.click('#enquiry-form button[type="submit"]');
   await wait(200);
   const phoneErr = await page.$eval('#enquiry-phone-error', (n) => n.textContent).catch(() => null);
   check('enquiry phone too short rejected', phoneErr?.includes('10 to 15 digits'), phoneErr ?? 'none');
   await page.$eval('#enquiry-phone', (i) => (i.value = ''));
   await page.type('#enquiry-phone', '01234 567890');
   await page.click('#enquiry-form button[type="submit"]');
   await wait(400);
   const status = await page.$eval('#enquiry-form [role="status"]', (n) => n.textContent);
   check('enquiry placeholder endpoint says not connected', status.includes('isn’t connected'), `${status}; focus ${await focused()}`);
}

// 6. Hire booking form
await page.goto(BASE + 'bike-hire/', { waitUntil: 'networkidle0' });
{
   const min = await page.$eval('#booking-date', (i) => i.min);
   await page.click('#booking-form button[type="submit"]');
   await wait(200);
   const items = await page.$$eval('#booking-error-summary li', (lis) => lis.map((l) => l.textContent));
   check('booking empty submit lists 5 problems', items.length === 5, items.join(' | '));
   await page.select('#booking-bike', 'Junior hardtail');
   await page.click('#booking-duration-full-day');
   await page.$eval('#booking-bikes', (i) => i.focus());
   await page.keyboard.press('ArrowUp');
   await wait(100);
   const estimate = await page.$eval('#booking-form output', (o) => o.textContent);
   check('booking estimate updates', estimate.includes('£50') && estimate.includes('2 × Junior hardtail'), estimate.slice(0, 80));
   await page.$eval('#booking-date', (i) => (i.value = '2020-01-01'));
   await page.$eval('#booking-date', (i) => i.dispatchEvent(new Event('input', { bubbles: true })));
   await page.click('#booking-form button[type="submit"]');
   await wait(200);
   const dateErr = await page.$eval('#booking-date-error', (n) => n.textContent).catch(() => null);
   check('booking past date rejected', dateErr?.includes('today or in the future'), `${dateErr}; min=${min}`);
}

// 7. Newsletter form
{
   await page.click('#newsletter-form button[type="submit"]');
   await wait(150);
   const first = await focused();
   await page.type('#newsletter-email', 'test@example.com');
   await page.click('#newsletter-form button[type="submit"]');
   await wait(150);
   const second = await focused();
   await page.click('#newsletter-consent');
   const pagesBefore = (await browser.pages()).length;
   await page.click('#newsletter-form button[type="submit"]');
   await wait(400);
   const pagesAfter = (await browser.pages()).length;
   const msg = await page.$eval('#newsletter-form [role="status"]', (n) => n.textContent);
   check('newsletter validation and placeholder', first === 'newsletter-email' && second === 'newsletter-consent' && msg.includes('isn’t connected') && pagesAfter === pagesBefore,
      `focus ${first} then ${second}; ${msg}; tabs ${pagesBefore}->${pagesAfter}`);
}

// 8. Gallery dialog
await page.goto(BASE + 'trails/', { waitUntil: 'networkidle0' });
{
   const thumbs = await page.$$('main ul li a[href*="/images/gallery/"]');
   await thumbs[0].focus();
   await page.keyboard.press('Enter');
   await wait(300);
   const open = await page.$eval('dialog', (d) => d.open);
   const cap1 = await page.$eval('dialog figcaption', (n) => n.textContent);
   await page.keyboard.press('ArrowRight');
   await wait(200);
   const cap2 = await page.$eval('dialog figcaption', (n) => n.textContent);
   const counter = await page.$eval('dialog h2', (n) => n.textContent);
   await page.keyboard.press('Escape');
   await wait(200);
   const closed = await page.$eval('dialog', (d) => !d.open);
   const backHref = await page.evaluate(() => document.activeElement.getAttribute('href'));
   check('gallery dialog keyboard', open && cap1.startsWith('Green') && cap2.startsWith('Blue') && closed && backHref?.includes('trail-green'),
      `${cap1.slice(0, 20)} -> ${cap2.slice(0, 20)}; ${counter}; focus back ${backHref}`);
}

// 9. Map loads tiles after scrolling
await page.goto(BASE + 'contact/', { waitUntil: 'networkidle0' });
{
   await page.$eval('[role="region"][aria-label^="Map"]', (n) => n.scrollIntoView());
   await wait(2500);
   const tiles = await page.$$eval('.leaflet-tile-loaded', (t) => t.length);
   const attribution = await page.$eval('.leaflet-control-attribution', (n) => n.textContent).catch(() => '');
   const cookies = await page.cookies();
   check('map tiles and attribution', tiles > 0 && attribution.includes('OpenStreetMap'), `${tiles} tiles; ${attribution}`);
   check('no cookies set', cookies.length === 0, `${cookies.length} cookies`);
}

check('no console errors', consoleErrors.length === 0, consoleErrors.slice(0, 5).join(' || '));
check('no failed requests', failed.length === 0, failed.slice(0, 5).join(' || '));
await browser.close();
console.log(results.join('\n'));
