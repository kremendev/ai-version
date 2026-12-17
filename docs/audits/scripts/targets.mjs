// WCAG 2.5.8 check: every target under 24x24 must pass the spacing exception (a 24px circle on its
// centre touches no other target or other undersized target's circle). Also prints computed colours
// for elements axe could not judge. Usage: node targets.mjs <base url>
import puppeteer from 'puppeteer-core';
const base = process.argv[2];
const pages = ['', 'bikes/', 'bike-hire/', 'servicing/', 'trails/', 'contact/', 'privacy-policy/'];
const b = await puppeteer.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: true, args: ['--headless=new'] });
for (const [w, h] of [[1366, 900], [375, 812]]) {
   const p = await b.newPage();
   await p.setViewport({ width: w, height: h });
   for (const path of pages) {
      await p.goto(base + path, { waitUntil: 'networkidle0' });
      await p.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 400) { scrollTo(0, y); await new Promise((r) => setTimeout(r, 60)); } scrollTo(0, 0); });
      await new Promise((r) => setTimeout(r, 1500));
      const out = await p.evaluate(() => {
         const sel = 'a[href], button, input:not([type=hidden]), select, textarea, summary, [role=button], [tabindex]:not([tabindex="-1"])';
         const all = [...document.querySelectorAll(sel)].filter((e) => { const r = e.getBoundingClientRect(); return r.width > 0 && r.height > 0 && getComputedStyle(e).visibility !== 'hidden'; });
         const box = (e) => { const r = e.getBoundingClientRect(); return { l: r.left + scrollX, t: r.top + scrollY, r: r.right + scrollX, b: r.bottom + scrollY, w: r.width, h: r.height }; };
         const inline = (e) => { const d = getComputedStyle(e).display; const parent = e.parentElement; return d === 'inline' && parent && parent.textContent.trim().length > e.textContent.trim().length + 3; };
         const small = all.filter((e) => { const x = box(e); return (x.w < 24 || x.h < 24) && !inline(e); });
         const circleHitsBox = (c, x) => { const dx = Math.max(x.l - c.x, 0, c.x - x.r); const dy = Math.max(x.t - c.y, 0, c.y - x.b); return dx * dx + dy * dy < 144; };
         const centre = (x) => ({ x: (x.l + x.r) / 2, y: (x.t + x.b) / 2 });
         // A label that activates the same control is part of that control, not a neighbour
         const sameControl = (a, o) => (a.labels && [...a.labels].some((l) => l.contains(o))) || (o.labels && [...o.labels].some((l) => l.contains(a)));
         return small.map((e) => {
            const x = box(e); const c = centre(x);
            const clash = all.filter((o) => o !== e && !o.contains(e) && !e.contains(o) && !sameControl(e, o)).find((o) => {
               const ob = box(o);
               if (small.includes(o)) { const oc = centre(ob); return (oc.x - c.x) ** 2 + (oc.y - c.y) ** 2 < 576; }
               return circleHitsBox(c, ob);
            });
            return `${Math.round(x.w)}x${Math.round(x.h)} ${clash ? 'FAIL clashes with ' + clash.outerHTML.slice(0, 60) : 'ok (spacing exception)'} | ${e.outerHTML.slice(0, 70)}`;
         });
      });
      console.log(`== ${w}px /${path}: ${out.length} undersized non-inline targets`);
      for (const line of out) console.log('   ' + line);
   }
   await p.close();
}
await b.close();
