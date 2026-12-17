// Extra offers-row checks: Shift+Tab back through the card links, arrow states after a keyboard
// scroll, and a touch tap on a half-visible link. Usage: node offers-extra.mjs <base url>
import puppeteer from 'puppeteer-core';
const b = await puppeteer.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: true, args: ['--headless=new'] });
const base = process.argv[2];
const state = (p) => p.evaluate(() => {
   const a = document.activeElement, row = document.querySelector('.offer-row'), rr = row.getBoundingClientRect(), r = a.getBoundingClientRect();
   return { inRow: !!a.closest('.offer-row'), text: a.textContent.trim().slice(0, 22), inside: r.left >= rr.left && r.right <= rr.right, scrollLeft: Math.round(row.scrollLeft), prev: document.querySelector('.slide-arrow-prev').disabled, next: document.querySelector('.slide-arrow-next').disabled };
});
for (const [label, vp] of [['desktop', { width: 1366, height: 900 }], ['phone', { width: 375, height: 812, isMobile: true, hasTouch: true }]]) {
   const p = await b.newPage();
   await p.setViewport(vp);
   await p.goto(base + 'index.html', { waitUntil: 'networkidle0' });
   let seen = 0, last;
   for (let i = 0; i < 80 && seen < 6; i++) { await p.keyboard.press('Tab'); if ((await state(p)).inRow) { seen++; await new Promise((r) => setTimeout(r, 400)); last = await state(p); } }
   console.log(`${label}: forward to last card link: ${last.text} inside ${last.inside}, arrows prev disabled ${last.prev}, next disabled ${last.next}`);
   const back = [];
   for (let i = 0; i < 5; i++) { await p.keyboard.down('Shift'); await p.keyboard.press('Tab'); await p.keyboard.up('Shift'); await new Promise((r) => setTimeout(r, 400)); const s = await state(p); back.push(`${s.text}:${s.inside ? 'in' : 'HIDDEN'}`); }
   console.log(`${label}: Shift+Tab back: ${back.join(' | ')}`);
   const s0 = await state(p);
   console.log(`${label}: back at the first card: scrollLeft ${s0.scrollLeft}, prev disabled ${s0.prev}, next disabled ${s0.next}`);
   await p.close();
}
// Touch: tap a half-visible link on a phone; the row must not move and the link must work
const p = await b.newPage();
await p.setViewport({ width: 375, height: 812, isMobile: true, hasTouch: true });
await p.goto(base + 'index.html', { waitUntil: 'networkidle0' });
const t = await p.evaluate(() => {
   const row = document.querySelector('.offer-row');
   scrollTo({ top: row.getBoundingClientRect().top + scrollY - 200, behavior: 'instant' });
   const now = row.getBoundingClientRect();
   const link = [...row.querySelectorAll('.offer-card-link')].find((l) => { const r = l.getBoundingClientRect(); return r.left < now.right && r.right > now.right; });
   if (!link) return null;
   const r = link.getBoundingClientRect();
   link.addEventListener('click', (e) => { e.preventDefault(); window.__clicked = link.textContent.trim(); });
   return { text: link.textContent.trim(), x: (r.left + now.right) / 2, y: (r.top + r.bottom) / 2 };
});
if (t) { await p.touchscreen.tap(t.x, t.y); await new Promise((r) => setTimeout(r, 500)); }
console.log('phone tap:', t ? `${t.text} -> click reached link: ${await p.evaluate(() => window.__clicked ?? 'no')}, row scrollLeft after: ${await p.evaluate(() => Math.round(document.querySelector('.offer-row').scrollLeft))}` : 'no half-visible link');
await b.close();
