// Prints axe "needs review" nodes with axe's own reason. Usage: node axe-review.mjs <url>
import puppeteer from 'puppeteer-core';
import { AxePuppeteer } from '@axe-core/puppeteer';
const b = await puppeteer.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: true, args: ['--headless=new'] });
const p = await b.newPage();
await p.setViewport({ width: 1366, height: 900 });
await p.goto(process.argv[2], { waitUntil: 'networkidle0' });
await p.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 400) { scrollTo(0, y); await new Promise((r) => setTimeout(r, 120)); } });
await new Promise((r) => setTimeout(r, 2500));
const r = await new AxePuppeteer(p).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice']).analyze();
for (const rule of r.incomplete) for (const n of rule.nodes) console.log(rule.id, '|', n.target.join(' '), '|', (n.any[0] || n.all[0] || n.none[0])?.message, '|', n.html.slice(0, 90));
await b.close();
