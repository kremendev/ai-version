// Summarise Lighthouse JSON reports: scores, core metrics, LCP element, failing audits.
// Usage: node lh-summary.mjs report1.json [report2.json ...]
import { readFileSync } from 'node:fs';

for (const file of process.argv.slice(2)) {
   const r = JSON.parse(readFileSync(file, 'utf8'));
   const cat = r.categories;
   const a = r.audits;
   const score = (k) => (cat[k] ? Math.round(cat[k].score * 100) : '-');
   console.log(`\n=== ${file.split(/[\\/]/).pop()}  (${r.configSettings.formFactor}, LH ${r.lighthouseVersion}, ${r.fetchTime})`);
   console.log(`Perf ${score('performance')} | A11y ${score('accessibility')} | BP ${score('best-practices')} | SEO ${score('seo')}`);
   for (const m of ['first-contentful-paint', 'largest-contentful-paint', 'total-blocking-time', 'cumulative-layout-shift', 'speed-index']) {
      if (a[m]) console.log(`  ${m}: ${a[m].displayValue} (score ${a[m].score})`);
   }
   const lcpEl = a['largest-contentful-paint-element'];
   if (lcpEl?.details?.items?.length) {
      const items = lcpEl.details.items;
      const node = items[0]?.items?.[0]?.node || items[0]?.node;
      if (node) console.log(`  LCP element: ${node.snippet}  [${node.selector}]`);
      const phases = items[1]?.items;
      if (phases) console.log('  LCP phases: ' + phases.map((p) => `${p.phase} ${Math.round(p.timing)}ms`).join(', '));
   }
   const failing = Object.values(a)
      .filter((x) => x.score !== null && x.score < 0.9 && x.scoreDisplayMode !== 'informative' && x.scoreDisplayMode !== 'notApplicable' && x.scoreDisplayMode !== 'manual')
      .map((x) => `${x.id}${x.displayValue ? ' — ' + x.displayValue : ''} (score ${x.score})`);
   console.log('  Below 0.9: ' + (failing.length ? '\n    ' + failing.join('\n    ') : 'none'));
   const insights = Object.values(a)
      .filter((x) => x.id.endsWith('-insight') && x.score !== null && x.score < 1)
      .map((x) => `${x.id}${x.displayValue ? ' — ' + x.displayValue : ''}`);
   if (insights.length) console.log('  Insights flagged: \n    ' + insights.join('\n    '));
}
