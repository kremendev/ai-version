// Full-page screenshots at desktop and phone widths. Usage: node shots.mjs <url> <outPrefix>
import puppeteer from 'puppeteer-core';
const [url, out] = process.argv.slice(2);
const b = await puppeteer.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: true, args: ['--headless=new'] });
const p = await b.newPage();
for (const [name, vp] of [['desktop', { width: 1366, height: 900 }], ['phone', { width: 390, height: 844, deviceScaleFactor: 1, isMobile: true, hasTouch: true }]]) {
  await p.setViewport(vp);
  await p.goto(url, { waitUntil: 'networkidle0' });
  await p.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 500) { scrollTo(0, y); await new Promise(r => setTimeout(r, 50)); } scrollTo(0, 0); });
  await new Promise(r => setTimeout(r, 700));
  await p.screenshot({ path: `${out}-${name}-top.png` });
  await p.screenshot({ path: `${out}-${name}-full.png`, fullPage: true });
}
await b.close();
