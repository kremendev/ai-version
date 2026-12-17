// Checks the open Phase 2 items on the old site (branch ai-streamline): nested 404 paths, skip link,
// focus ring, table headers, hire button state, contact form message, brand tokens, the TODO and
// the bento photo sources. Usage: node old-site-check.mjs <base url ending in /highland-wheelhouse/>
import puppeteer from 'puppeteer-core';
const base = process.argv[2];
const b = await puppeteer.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: true, args: ['--headless=new'] });
let pass = 0, fail = 0;
const check = (name, ok, detail = '') => { ok ? pass++ : fail++; console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${detail ? '  [' + detail + ']' : ''}`); };
const phone = { width: 375, height: 812, deviceScaleFactor: 2, isMobile: true, hasTouch: true };
const desktop = { width: 1366, height: 900 };

async function open(path, viewport = desktop) {
   const p = await b.newPage();
   await p.setViewport(viewport);
   const failed = [], dialogs = [], errors = [];
   p.on('response', (r) => { if (r.status() >= 400 && r.url() !== base + path) failed.push(r.status() + ' ' + r.url().replace(base, '')); });
   p.on('dialog', async (d) => { dialogs.push(d.message()); await d.dismiss(); });
   p.on('pageerror', (e) => errors.push(e.message));
   await p.goto(base + path, { waitUntil: 'networkidle0' });
   return { p, failed, dialogs, errors };
}

// 1. 404 page at nested addresses: every file loads, the page is styled, and its links work
for (const path of ['missing-page', 'trails/green', 'a/b/c/d/']) {
   const { p, failed } = await open(path);
   const font = await p.$eval('h1', (h) => getComputedStyle(h).fontFamily);
   check(`404 at /${path}: no failed requests`, failed.length === 0, failed.join(', '));
   check(`404 at /${path}: styled (h1 in Poppins)`, font.includes('Poppins'), font);
   const hrefs = [...new Set(await p.$$eval('a[href]:not([href^="#"])', (as) => as.map((a) => a.href.split('#')[0])))];
   const bad = [];
   for (const h of hrefs) { const r = await fetch(h); if (r.status !== 200) bad.push(r.status + ' ' + h.replace(base, '')); }
   check(`404 at /${path}: all ${hrefs.length} link targets answer 200`, bad.length === 0, bad.join(', '));
   await p.close();
}

// 2. Skip link: first Tab stop, visible when focused, moves focus into <main> on the same page
for (const path of ['index.html', 'privacy.html', 'trails/green']) {
   const { p } = await open(path);
   await p.keyboard.press('Tab');
   const first = await p.evaluate(() => {
      const el = document.activeElement, r = el.getBoundingClientRect(), cs = getComputedStyle(el);
      return { text: el.textContent.trim(), href: el.getAttribute('href'), visible: r.top >= 0 && r.bottom <= innerHeight && r.width > 0, outline: `${cs.outlineStyle} ${cs.outlineWidth}` };
   });
   check(`skip link on /${path}: first Tab stop`, /skip to main content/i.test(first.text), first.text.slice(0, 40));
   check(`skip link on /${path}: visible when focused`, first.visible);
   const before = await p.evaluate(() => location.pathname);
   await p.keyboard.press('Enter');
   await new Promise((r) => setTimeout(r, 300));
   await p.keyboard.press('Tab');
   const after = await p.evaluate(() => ({ path: location.pathname, inMain: !!document.activeElement.closest('main') }));
   check(`skip link on /${path}: next Tab lands inside <main>, same page`, after.inMain && after.path === before, JSON.stringify(after));
   await p.close();
}

// 3. Focus ring: the nav links and a button draw a 3 px solid ring
{
   const { p } = await open('index.html');
   const rings = await p.evaluate(async () => {
      const out = [];
      for (const sel of ['nav a', '.button-main', '.hire-choice-bike button', 'footer a']) {
         const el = document.querySelector(sel);
         el.focus({ focusVisible: true });
         const cs = getComputedStyle(el);
         out.push(`${sel}: ${el.matches(':focus-visible') ? cs.outlineStyle + ' ' + cs.outlineWidth + ' ' + cs.outlineColor : 'no :focus-visible'}`);
      }
      return out;
   });
   for (const r of rings) check(`focus ring ${r.split(':')[0]}`, /solid 3px/.test(r), r);
   await p.close();
}

// 4. Tables: header cells with scope, real captions, no colspan "captions"
{
   const { p } = await open('index.html');
   const t = await p.evaluate(() => [...document.querySelectorAll('table')].map((tb) => ({
      cls: tb.className,
      caption: tb.caption ? tb.caption.textContent.trim() : '',
      col: tb.querySelectorAll('th[scope="col"]').length,
      row: tb.querySelectorAll('th[scope="row"]').length,
      colspan: tb.querySelectorAll('[colspan]').length,
   })));
   const [hire, servicing, hours] = t;
   const includes = await p.evaluate(() => ({ tables: document.querySelectorAll('.price-includes table').length, items: document.querySelectorAll('.price-includes ul > li').length }));
   check('hire table: 2 column headers, 3 row headers, caption', hire.col === 2 && hire.row === 3 && /bike hire/i.test(hire.caption), JSON.stringify(hire));
   check('servicing table: 3 row headers, caption', servicing.row === 3 && /servicing/i.test(servicing.caption), JSON.stringify(servicing));
   check('includes: a list of 4 points, not a table', includes.tables === 0 && includes.items === 4, JSON.stringify(includes));
   check('opening hours table: 2 row headers', hours.row === 2, JSON.stringify(hours));
   await p.close();
}

// 5. Hire buttons: aria-pressed follows the choice, the price updates and is announced
{
   const { p } = await open('index.html');
   const state = () => p.evaluate(() => ({
      pressed: [...document.querySelectorAll('.hire-choice-bike button, .hire-time-toggle button')].map((b) => b.getAttribute('aria-pressed')).join(','),
      price: document.querySelector('.hire-price h2').textContent.trim(),
      live: document.querySelector('.hire-price').getAttribute('aria-live'),
      groups: [...document.querySelectorAll('.hire-choice-bike, .hire-time-toggle')].map((g) => g.getAttribute('role') + ':' + (document.getElementById(g.getAttribute('aria-labelledby'))?.textContent.trim() ?? '')).join(' | '),
   }));
   const s0 = await state();
   check('hire: starting state pressed = MTB + full day', s0.pressed === 'true,false,false,false,true', s0.pressed);
   check('hire: groups labelled "Bike" and "How long"', s0.groups === 'group:Bike | group:How long', s0.groups);
   check('hire: price region is aria-live="polite"', s0.live === 'polite', String(s0.live));
   const btns = await p.$$('.hire-choice-bike button, .hire-time-toggle button');
   await btns[1].click(); await btns[3].click();
   const s1 = await state();
   check('hire: road bike + 4 hours -> pressed follows, price £18', s1.pressed === 'false,true,false,true,false' && s1.price === '£18', `${s1.pressed} ${s1.price}`);
   await p.close();
}

// 6. Contact form: no alert(); an in-page message that says nothing was sent; errors still stop it
{
   const { p, dialogs, errors } = await open('index.html');
   await p.click('header .open-contact');
   await p.click('.contact-form button[type="submit"]');
   const invalid = await p.evaluate(() => ({ open: document.querySelector('.contact-modal').open, focused: document.activeElement.name, status: document.querySelector('.contact-status')?.textContent.trim() ?? '(none)' }));
   check('contact: empty form stays open, focus on first error, no message', invalid.open && invalid.focused === 'name' && invalid.status === '', JSON.stringify(invalid));
   await p.type('.contact-form [name="name"]', 'Test Person');
   await p.type('.contact-form [name="email"]', 'test@example.com');
   await p.type('.contact-form [name="message"]', 'Checking the contact form message.');
   await p.click('.contact-form button[type="submit"]');
   await new Promise((r) => setTimeout(r, 300));
   const done = await p.evaluate(() => {
      const s = document.querySelector('.contact-status');
      return { open: document.querySelector('.contact-modal').open, role: s?.getAttribute('role'), text: s?.textContent.trim() ?? '', name: document.querySelector('.contact-form [name="name"]').value };
   });
   check('contact: valid form shows no alert()', dialogs.length === 0, dialogs.join(' | '));
   check('contact: message shown in the dialog (role=status)', done.open && done.role === 'status' && done.text.length > 0, done.text.slice(0, 90));
   check('contact: message says nothing was sent and gives the email', /not .*sent|wasn.t sent|nothing was sent/i.test(done.text) && done.text.includes('hello@highlandwheelhouse.co.uk'));
   check('contact: form cleared after the message', done.name === '');
   if (done.open) await p.click('.contact-close');
   await p.click('header .open-contact');
   const reopened = await p.evaluate(() => document.querySelector('.contact-status')?.textContent.trim() ?? '');
   check('contact: message cleared when the dialog opens again', reopened === '');
   check('contact: no script errors', errors.length === 0, errors.join(' | '));
   await p.close();
}

// 7. Brand tokens, unused variable and TODO
{
   const { p } = await open('index.html');
   const tokens = await p.evaluate(() => { const cs = getComputedStyle(document.documentElement); return ['--color-orange', '--color-cream', '--color-black'].map((v) => cs.getPropertyValue(v).trim()); });
   check('token --color-orange = #d48424 (client)', tokens[0].toLowerCase() === '#d48424', tokens[0]);
   check('token --color-cream = #f6f3f0 (client)', tokens[1].toLowerCase() === '#f6f3f0', tokens[1]);
   check('unused --color-black removed', tokens[2] === '', tokens[2]);
   const html = await (await fetch(base + 'index.html')).text();
   check('no TODO left in index.html', !/TODO/.test(html));
   await p.close();
}

// 8. Bento photos: phone gets the smaller phone files where they exist, every tile gets AVIF
for (const [label, vp, expect] of [
   ['desktop', desktop, { hire: 'desktop/bike-hire-riders-1400w.avif', servicing: 'desktop/servicing-cassette-640w.avif', bikes: 'desktop/offer-whyte-ridgeway-800w.avif', trails: 'desktop/trails-sunset-ridge-602w.avif', freeride: 'desktop/free-ride-jump-602w.avif' }],
   ['phone', phone, { hire: 'phone/bike-hire-riders-700w.avif', servicing: 'desktop/servicing-cassette-640w.avif', bikes: 'phone/offer-whyte-ridgeway-500w.avif', trails: 'desktop/trails-sunset-ridge-602w.avif', freeride: 'desktop/free-ride-jump-602w.avif' }],
]) {
   const { p, failed } = await open('index.html', vp);
   const got = await p.evaluate(() => Object.fromEntries([['hire', '.bento-hire'], ['servicing', '.bento-servicing'], ['bikes', '.bento-new-bikes'], ['trails', '.bento-trails'], ['freeride', '.bento-free-ride']].map(([k, s]) => [k, document.querySelector(s + ' img').currentSrc.replace(/^.*\/images\//, '')])));
   for (const k of Object.keys(expect)) check(`bento ${k} on ${label}: ${expect[k]}`, got[k] === expect[k], got[k]);
   check(`index.html on ${label}: no failed requests`, failed.length === 0, failed.join(', '));
   await p.close();
}

// 9. Offers row: a card link focused from the keyboard is fully in view; a mouse click on a half-visible
//    link still works (scrolling on a mouse focus could move the link away before the click lands)
for (const [label, vp] of [['desktop', desktop], ['phone', phone]]) {
   const { p } = await open('index.html', vp);
   const hidden = [];
   let seen = 0;
   for (let i = 0; i < 80 && seen < 6; i++) {
      await p.keyboard.press('Tab');
      if (!(await p.evaluate(() => !!document.activeElement.closest('.offer-row')))) continue;
      await new Promise((r) => setTimeout(r, 500));
      const res = await p.evaluate(() => {
         const a = document.activeElement, r = a.getBoundingClientRect(), rr = a.closest('.offer-row').getBoundingClientRect();
         return { text: a.textContent.trim().slice(0, 24), inside: r.left >= rr.left && r.right <= rr.right && r.top >= rr.top && r.bottom <= rr.bottom };
      });
      seen++;
      if (!res.inside) hidden.push(res.text);
   }
   check(`offers on ${label}: all 6 card links fully in view when focused from the keyboard`, seen === 6 && hidden.length === 0, `${seen} seen; hidden: ${hidden.join(', ')}`);
   await p.close();
}
{
   const { p, errors } = await open('index.html', desktop);
   const target = await p.evaluate(() => {
      const row = document.querySelector('.offer-row'), rr = row.getBoundingClientRect();
      scrollTo({ top: rr.top + scrollY - 200, behavior: 'instant' }); // the page has scroll-behavior: smooth
      const now = row.getBoundingClientRect();
      const link = [...row.querySelectorAll('.offer-card-link')].find((l) => { const r = l.getBoundingClientRect(); return r.left < now.right && r.right > now.right; });
      if (!link) return null;
      const r = link.getBoundingClientRect();
      return { text: link.textContent.trim(), x: (r.left + now.right) / 2, y: (r.top + r.bottom) / 2 };
   });
   if (target) await p.mouse.click(target.x, target.y);
   await new Promise((r) => setTimeout(r, 400));
   const opened = await p.evaluate(() => document.querySelector('.contact-modal').open);
   check('offers: mouse click on the half-visible link still works', !!target && target.text === 'Ask about this bike' && opened, target ? `${target.text}, dialog open: ${opened}` : 'no half-visible link found');
   check('offers: no script errors', errors.length === 0, errors.join(' | '));
   await p.close();
}

console.log(`\n${pass} passed, ${fail} failed`);
await b.close();
