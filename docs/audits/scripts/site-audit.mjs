// Accessibility and keyboard audit with puppeteer-core + axe-core.
// Usage: node site-audit.mjs <url> [--mobile] [--keyboard] [--dialog=<css selector of opener>]
// Prints: axe violations (after images load), keyboard tab order with focus visibility,
// reflow at 320px, small target sizes (WCAG 2.2 SC 2.5.8) and a dialog focus test.
import puppeteer from 'puppeteer-core';
import { AxePuppeteer } from '@axe-core/puppeteer';

const url = process.argv[2];
const mobile = process.argv.includes('--mobile');
const doKeyboard = process.argv.includes('--keyboard');
const dialogArg = process.argv.find((a) => a.startsWith('--dialog='));
const CHROME = 'C:/Program Files/Google/Chrome/Application/chrome.exe';

const browser = await puppeteer.launch({ executablePath: CHROME, headless: true, args: ['--headless=new'] });
const page = await browser.newPage();
await page.setViewport(mobile ? { width: 390, height: 844, deviceScaleFactor: 2, isMobile: true, hasTouch: true } : { width: 1366, height: 900 });
await page.goto(url, { waitUntil: 'networkidle0', timeout: 60000 });
// Scroll through the page so lazy images load before axe checks contrast over photos.
await page.evaluate(async () => {
   for (let y = 0; y < document.body.scrollHeight; y += 400) {
      window.scrollTo(0, y);
      await new Promise((r) => setTimeout(r, 60));
   }
   window.scrollTo(0, 0);
});
await new Promise((r) => setTimeout(r, 800));

console.log(`\n# Audit of ${url} (${mobile ? 'mobile 390x844' : 'desktop 1366x900'})`);

// 1. axe-core, WCAG 2.0/2.1/2.2 A and AA rules plus best practices.
const axe = await new AxePuppeteer(page).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice']).analyze();
console.log(`\n## axe-core ${axe.testEngine.version}: ${axe.violations.length} violated rules, ${axe.incomplete.length} need manual review, ${axe.passes.length} passed`);
for (const v of axe.violations) {
   console.log(`- [${v.impact}] ${v.id}: ${v.help} (${v.nodes.length} element(s)) tags=${v.tags.filter((t) => t.startsWith('wcag')).join(',')}`);
   for (const n of v.nodes.slice(0, 6)) console.log(`    ${n.target.join(' ')} :: ${n.failureSummary.replace(/\s+/g, ' ').slice(0, 220)}`);
}
for (const v of axe.incomplete) {
   console.log(`- (review) ${v.id}: ${v.help} (${v.nodes.length})`);
}

// 2. Reflow at 320 CSS px (WCAG 1.4.10) and target size (WCAG 2.5.8, 24x24 minimum).
const layout = await page.evaluate(async () => {
   const out = {};
   const targets = [...document.querySelectorAll('a[href], button, input, select, textarea, summary, [tabindex]:not([tabindex="-1"])')]
      .filter((el) => el.offsetParent !== null)
      .map((el) => {
         const r = el.getBoundingClientRect();
         return { el: el.outerHTML.replace(/\s+/g, ' ').slice(0, 90), w: Math.round(r.width), h: Math.round(r.height), inline: getComputedStyle(el).display === 'inline' };
      })
      .filter((t) => (t.w < 24 || t.h < 24) && t.w > 0);
   out.smallTargets = targets;
   out.hasSkipLink = !!document.querySelector('a[href^="#"]')?.textContent.toLowerCase().includes('skip');
   out.landmarks = {
      header: document.querySelectorAll('header').length,
      nav: document.querySelectorAll('nav').length,
      main: document.querySelectorAll('main').length,
      footer: document.querySelectorAll('footer').length,
   };
   out.headings = [...document.querySelectorAll('h1,h2,h3,h4,h5,h6')].map((h) => `${h.tagName} ${h.textContent.trim().replace(/\s+/g, ' ').slice(0, 50)}`);
   out.imagesWithoutSize = [...document.images].filter((i) => !i.getAttribute('width') || !i.getAttribute('height')).map((i) => i.getAttribute('src'));
   out.imagesLazy = [...document.images].filter((i) => i.loading === 'lazy').length;
   out.imagesTotal = document.images.length;
   out.hashLinks = [...document.querySelectorAll('a[href="#"]')].map((a) => a.textContent.trim() || a.querySelector('img')?.alt || '(no text)');
   return out;
});
console.log(`\n## Structure`);
console.log(`Landmarks: ${JSON.stringify(layout.landmarks)}; skip link: ${layout.hasSkipLink}`);
console.log(`Headings:\n  ${layout.headings.join('\n  ')}`);
console.log(`Images: ${layout.imagesTotal} total, ${layout.imagesLazy} lazy; missing width/height: ${layout.imagesWithoutSize.length} ${JSON.stringify(layout.imagesWithoutSize)}`);
console.log(`Links with href="#": ${layout.hashLinks.length} ${JSON.stringify(layout.hashLinks)}`);
console.log(`Targets under 24x24 px: ${layout.smallTargets.length}`);
for (const t of layout.smallTargets) console.log(`    ${t.w}x${t.h}${t.inline ? ' (inline text link, exempt)' : ''} ${t.el}`);

await page.setViewport({ width: 320, height: 640 });
await new Promise((r) => setTimeout(r, 400));
const reflow = await page.evaluate(() => ({ scrollWidth: document.documentElement.scrollWidth, clientWidth: document.documentElement.clientWidth }));
console.log(`Reflow at 320px: scrollWidth ${reflow.scrollWidth} vs viewport ${reflow.clientWidth} -> ${reflow.scrollWidth > reflow.clientWidth ? 'HORIZONTAL SCROLL (fail)' : 'ok'}`);
await page.setViewport(mobile ? { width: 390, height: 844, deviceScaleFactor: 2, isMobile: true, hasTouch: true } : { width: 1366, height: 900 });

// 3. Keyboard-only walk: press Tab and record what gets focus and whether a focus indicator is drawn.
if (doKeyboard) {
   await page.goto(url, { waitUntil: 'networkidle0' });
   await page.evaluate(() => document.activeElement?.blur());
   console.log('\n## Keyboard: Tab order (focus indicator = outline or box-shadow while focused)');
   const seen = [];
   for (let i = 0; i < 90; i++) {
      await page.keyboard.press('Tab');
      const info = await page.evaluate(() => {
         const el = document.activeElement;
         if (!el || el === document.body) return null;
         const cs = getComputedStyle(el);
         const r = el.getBoundingClientRect();
         const label = (el.getAttribute('aria-label') || el.textContent || el.getAttribute('alt') || el.value || '').trim().replace(/\s+/g, ' ').slice(0, 45);
         return {
            tag: el.tagName.toLowerCase(),
            label,
            href: el.getAttribute('href'),
            indicator: (cs.outlineStyle !== 'none' && parseFloat(cs.outlineWidth) > 0) || cs.boxShadow !== 'none',
            outline: `${cs.outlineStyle} ${cs.outlineWidth} ${cs.outlineColor}`,
            onScreen: r.bottom > 0 && r.top < window.innerHeight && r.right > 0 && r.left < window.innerWidth,
            inDialog: !!el.closest('dialog'),
            key: el.outerHTML.slice(0, 120),
         };
      });
      if (!info) { console.log(`  ${i + 1}. (focus left the page / body)`); break; }
      if (seen.includes(info.key) && seen.indexOf(info.key) === 0) { console.log(`  -> wrapped to start after ${i} stops`); break; }
      seen.push(info.key);
      console.log(`  ${String(i + 1).padStart(2)}. <${info.tag}> "${info.label}"${info.href ? ' href=' + info.href : ''} | indicator: ${info.indicator ? 'yes' : 'NO'} (${info.outline})${info.onScreen ? '' : ' | scrolled into view: no'}`);
   }

   if (dialogArg) {
      const opener = dialogArg.split('=')[1];
      console.log(`\n## Dialog test, opener: ${opener}`);
      await page.goto(url, { waitUntil: 'networkidle0' });
      await page.focus(opener);
      await page.keyboard.press('Enter');
      await new Promise((r) => setTimeout(r, 400));
      const afterOpen = await page.evaluate(() => {
         const d = document.querySelector('dialog[open]');
         return { open: !!d, focusInside: !!document.activeElement?.closest('dialog'), focused: document.activeElement?.outerHTML.slice(0, 80) };
      });
      console.log(`After Enter: dialog open=${afterOpen.open}, focus inside=${afterOpen.focusInside}, focused=${afterOpen.focused}`);
      let escaped = false;
      for (let i = 0; i < 15; i++) {
         await page.keyboard.press('Tab');
         const inside = await page.evaluate(() => !!document.activeElement?.closest('dialog'));
         if (!inside) escaped = true;
      }
      console.log(`Focus stayed inside the dialog for 15 Tabs: ${!escaped}`);
      await page.keyboard.press('Escape');
      await new Promise((r) => setTimeout(r, 300));
      const afterEsc = await page.evaluate((sel) => ({ open: !!document.querySelector('dialog[open]'), returned: document.activeElement === document.querySelector(sel), focused: document.activeElement?.outerHTML.slice(0, 80) }), opener);
      console.log(`After Escape: dialog open=${afterEsc.open}, focus returned to opener=${afterEsc.returned} (${afterEsc.focused})`);
   }
}

await browser.close();
