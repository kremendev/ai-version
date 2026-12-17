// Tabs through each page and checks that every focus ring is drawn and not cut off by an ancestor
// with overflow other than visible. The ring counts if it is on the element or on an ancestor
// (for example a card drawn with :has()). Usage: node focus-clip.mjs <base url> [--mobile] [--pages=a,b,c]
import puppeteer from 'puppeteer-core';
const base = process.argv[2];
const mobile = process.argv.includes('--mobile');
const pagesArg = process.argv.find((a) => a.startsWith('--pages='));
const pages = pagesArg ? pagesArg.slice(8).split(',') : ['', 'bikes/', 'bike-hire/', 'servicing/', 'trails/', 'contact/', 'privacy-policy/', 'missing-page/'];
const b = await puppeteer.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: true, args: ['--headless=new'] });
const p = await b.newPage();
await p.setViewport(mobile ? { width: 375, height: 812, isMobile: true, hasTouch: true } : { width: 1366, height: 900 });
let problems = 0;
for (const path of pages) {
   await p.goto(base + path, { waitUntil: 'networkidle0' });
   const seen = new Set();
   let first = null;
   let stops = 0;
   for (let i = 0; i < 150; i++) {
      await p.keyboard.press('Tab');
      await new Promise((r) => setTimeout(r, 40));
      const res = await p.evaluate(() => {
         const el = document.activeElement;
         if (!el || el === document.body) return null;
         const key = el.outerHTML.slice(0, 120) + el.getBoundingClientRect().top;
         // Find who draws the ring: the element, or the nearest ancestor with an outline
         let ringEl = el, cs = getComputedStyle(el);
         while (ringEl && (cs.outlineStyle === 'none' || parseFloat(cs.outlineWidth) === 0) && cs.boxShadow === 'none') {
            ringEl = ringEl.parentElement;
            if (!ringEl) break;
            cs = getComputedStyle(ringEl);
         }
         if (!ringEl) return { key, desc: el.outerHTML.slice(0, 80), ok: false, why: 'no ring found' };
         const r = ringEl.getBoundingClientRect();
         const grow = cs.outlineStyle !== 'none' ? parseFloat(cs.outlineOffset) + parseFloat(cs.outlineWidth) : 0;
         const ring = { l: r.left - grow, t: r.top - grow, r: r.right + grow, b: r.bottom + grow };
         let clippedBy = null;
         for (let a = ringEl.parentElement; a && a !== document.documentElement; a = a.parentElement) {
            const s = getComputedStyle(a);
            if (s.overflowX === 'visible' && s.overflowY === 'visible' && s.overflow !== 'clip') continue;
            const ar = a.getBoundingClientRect();
            const cut = (s.overflowX !== 'visible' && (ring.l < ar.left - 1 || ring.r > ar.right + 1)) || (s.overflowY !== 'visible' && (ring.t < ar.top - 1 || ring.b > ar.bottom + 1));
            // Scroll containers like the page body are fine: the ring scrolls into view
            if (cut && !(a.scrollHeight > a.clientHeight + 2 && s.overflowY !== 'hidden')) { clippedBy = a.tagName + '.' + String(a.className).slice(0, 40); break; }
         }
         return { key, desc: el.outerHTML.slice(0, 80), ok: !clippedBy, why: clippedBy ? `ring (${ringEl === el ? 'own' : 'on ' + ringEl.tagName}) cut by ${clippedBy}` : '' };
      });
      if (!res) break;
      if (res.key === first) break; // wrapped round to the start
      if (first === null) first = res.key;
      if (seen.has(res.key)) continue; // same control again, e.g. the parts of a date field
      seen.add(res.key); stops++;
      if (!res.ok) { problems++; console.log(`  /${path}: ${res.why} | ${res.desc}`); }
   }
   console.log(`/${path}: ${stops} stops checked`);
}
console.log(problems ? `${problems} PROBLEMS` : 'All focus rings drawn and not cut off');
await b.close();
