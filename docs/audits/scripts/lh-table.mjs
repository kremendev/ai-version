// One line per Lighthouse JSON report: scores, metrics, weight, and any scored audit below 1 in
// the accessibility, best-practices and SEO categories. Usage: node lh-table.mjs <dir>
import { readdirSync, readFileSync } from 'node:fs';
const dir = process.argv[2];
for (const f of readdirSync(dir).filter((x) => x.endsWith('.json')).sort()) {
   const r = JSON.parse(readFileSync(`${dir}/${f}`, 'utf8'));
   const name = f.replace('.report.json', '');
   if (r.runtimeError) { console.log(`${name} | not scored: ${r.runtimeError.code}`); continue; }
   const a = r.audits, c = r.categories;
   const s = (k) => Math.round(c[k].score * 100);
   console.log([name, s('performance'), s('accessibility'), s('best-practices'), s('seo'), a['first-contentful-paint'].displayValue, a['largest-contentful-paint'].displayValue, a['total-blocking-time'].displayValue, a['cumulative-layout-shift'].displayValue, `${Math.round(a['total-byte-weight'].numericValue / 1024)} KiB`, `${a['network-requests'].details?.items?.length ?? '?'} req`].join(' | '));
   const failing = [];
   for (const k of ['accessibility', 'best-practices', 'seo']) for (const ref of c[k].auditRefs) { const x = a[ref.id]; if (ref.weight > 0 && x.score !== null && x.score < 1) failing.push(`${k}:${ref.id}`); }
   if (failing.length) console.log(`   failing: ${failing.join(', ')}`);
}
