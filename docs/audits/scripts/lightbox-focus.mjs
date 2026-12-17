// Opens the trails gallery (Lightbox) and reports the focus ring on each Tab stop inside it.
import puppeteer from 'puppeteer-core';
const b = await puppeteer.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: true, args: ['--headless=new'] });
const p = await b.newPage();
await p.setViewport({ width: 1366, height: 900 });
await p.goto(process.argv[2] + 'index.html', { waitUntil: 'networkidle0' });
await p.focus('.bento-trails');
await p.keyboard.press('Enter');
await new Promise((r) => setTimeout(r, 1200));
for (let i = 0; i < 6; i++) {
   await p.keyboard.press('Tab');
   await new Promise((r) => setTimeout(r, 150));
   console.log(await p.evaluate(() => { const el = document.activeElement; const cs = getComputedStyle(el); let bg = 'transparent', a = el; while (a && (bg === 'transparent' || bg === 'rgba(0, 0, 0, 0)')) { bg = getComputedStyle(a).backgroundColor; a = a.parentElement; } return `${el.tagName}.${el.className} "${(el.getAttribute('aria-label') || el.textContent).trim().slice(0, 30)}" outline: ${cs.outlineStyle} ${cs.outlineWidth} ${cs.outlineColor} | behind: ${bg}`; }));
}

await b.close();
