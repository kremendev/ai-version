# AI work log: Highland Wheelhouse (J691 47, Outcome 3)

Times are local (UK, GMT) and come from the system clock when each entry was written.
Tool: Claude Code (model Claude Opus 5.5) in the Claude desktop app (Code tab), using Git Bash on Windows 11.

| Time | Phase | Event | Summary |
| --- | --- | --- | --- |
| 2026-12-17 11:02 | Setup | Start | Checked Node 24.22, npm 11.19, git 2.55, gh 2.102 (logged in as kremendev), Chrome installed; cloned kremendev/highland-wheelhouse. |
| 2026-12-17 11:02 | Phase 1: Check and report | Start | Audit the live site and the code (Lighthouse, axe + HTML_CodeSniffer via pa11y, keyboard-only script, code reading) and write docs/evaluation-report.md. |
| 2026-12-17 11:11 | Phase 1: Check and report | End | Lighthouse (3 mobile, 1 desktop, 1 applied-throttling run), pa11y (31 + 10 issues), axe + keyboard script, W3C check, nested-404 test; wrote docs/evaluation-report.md (12 areas) with evidence in docs/audits/before. |
| 2026-12-17 11:11 | Phase 2: Streamline the old code | Start | Branch ai-streamline in kremendev/highland-wheelhouse: tidy and order HTML/CSS, comments in HTML/CSS/JS, fix the known issues. |
| 2026-12-17 11:24 | Phase 2: Streamline the old code | End | Pushed branch ai-streamline (commit 06d599a, not merged): CSS in checklist order, duplicates merged, consistent names, comments everywhere; offers fixed to the client list, 10 # links removed, standalone newsletter form, privacy.html, 404 meta description. W3C: 0 HTML errors, CSS valid; axe 0 violations. |
| 2026-12-17 11:24 | Phase 3: Build the alternative version | Start | Next.js (App Router, TypeScript, static export) in a new public repo kremendev/ai-version, deployed to GitHub Pages with Actions. |
| 2026-12-17 11:54 | Phase 3: Build the alternative version | End | Built 8 pages (Next.js 16.5.3, React 19, TypeScript 6.0), typed data, Formspree/Mailchimp forms, Leaflet map, bike catalogue with filters, trail gallery; created public repo kremendev/ai-version (commit ee88100), Pages deploy workflow passed; 25 of 26 functional checks pass on the live site (the 1 "failure" is the expected 404 status of the test's missing page). |
| 2026-12-17 11:54 | Phase 4: Check and package | Start | Build, lint, type-check, Lighthouse (mobile ×3, desktop), axe + pa11y + keyboard script on every page of the built site; fix what fails; add results to the report; zip. |
| 2026-12-17 12:54 | Phase 4: Check and package | End | Build, lint, type-check and npm audit clean. Lighthouse on all 7 scorable pages, mobile and desktop: performance 99-100, accessibility, best practice and SEO 100; home LCP with applied throttling 7.4 s -> 4.6 s, phone page weight 1,254 -> 610 KiB. pa11y, axe (0 violations), keyboard, focus-ring, target-size, W3C (0 errors) and 26 functional checks on all 8 pages. Fixed 12 problems in 4 commits (5a5c83e, 158f00e, 73200b9, a6ed04d); results added to docs/evaluation-report.md; zipped as ai-version.zip. |
