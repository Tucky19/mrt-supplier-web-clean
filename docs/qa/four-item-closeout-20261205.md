# Four-item closeout, 2026-12-05

Scope: RFQ reference context, verified stock preservation, Phase 2A attribution, final Preview QA. No feature additions, merge, production deployment, real RFQ, ad activation or permission changes.

## RFQ
Reproduced the original reference-context assertion failure at script line 41 on 80e8e958. Merge now omits the optional growth property when no growth exists. Existing reference, dedupe and bulk-entry tests pass. Added multi-reference, growth coexistence and JSON persistence controls.

## Stock and divergence
Fresh origin/main: 11876f7177ca05bc20321683a50099e23a2e5a44. Release: cce01165dfcfbc8350cff64b4ed2018a5df1f5a3. main...release is 0 behind/1 ahead, three stock files. All three files match Phase 2A head 80e8e958 and remain unchanged here. Stock verifier passes 487 unique exact catalog identities. This verifies the reviewed availability snapshot, not physical quantities today. This branch descends from release and preserves the snapshot. Do not reset/rebase main or remove release; integrating into main awaits separate approval.

## Attribution
Mock tag prefixes are accepted only with NODE_ENV=test. Deployed builds omit mock labels on URL capture and reject persisted mock records. Approved tags remain supported. Existing tests extended to cover that boundary; 18 mock groups pass, covering accept/reject/withdraw, cross-tab withdrawal, first touch, 24h expiry, late consent, duplicate/unsafe UTM, storage failure, mocked API persistence and failure. No real database, notification or analytics request.

## Validation
Production webpack build passed with an unreachable localhost database placeholder and no live credentials. TypeScript and scoped ESLint passed. RFQ reference context, stock, RFQ bulk entry, exact-result/reference autocomplete and verified direct-search regression passed. Hosted acceptance and performance results are tracked separately; local tests do not establish hosted performance.

## Production evidence
Read-only Vercel inspection now succeeds. Canonical project mrt-supplier-web-clean-lfcm, production deployment dpl_3VRQGCSyh7fEAmhGreo6ecDmzHWh is READY and aliases include www.mrtsupplier.com. Source is CLI; get_deployment with Git info returned no gitSource/SHA. Production commit remains unverified. Build log ends Deployment completed / Build Completed in 42s. Runtime error/fatal grouped query for latest 30m returned no groups; this is a bounded log observation, not proof of no errors.

## Open PR disposition proposals
No existing PR was merged, closed or retargeted.
- #198: hold Draft; review this incremental correction against its current head. Hosted UTM/consent and paired performance acceptance still required.
- #197: retain; inherited dependency of #198. Re-run RFQ regression with this correction before any release.
- #196: hold Draft; separate catalog evidence scope, not part of this closeout.
- #195 and #194: hold Draft during feature freeze; separate approved feature reviews later.
- #186: retain safety fix; hosted isolated acceptance pending; assess separately before release, no automatic merge.
- #151: hold Draft; separate campaign/card changes and overlaps need review after freeze.
- #109: propose archive/close after owner confirms which audit findings remain actionable; historical 478-product counts are stale.
- #103: propose compare with current SearchBar and close if superseded; do not merge an old focus patch blindly.
- #102: propose compare exact current P551425 mappings and close if superseded; data correctness must be established before disposition.

Local original working tree D:/Projects/mrt-supplier-web-clean was not edited. Its existing modifications were preserved. Dependency installation on C failed for lack of space; only the task copy was relocated to D:/Temp for successful build.

## Final local browser QA and remaining hosted gate
Found and fixed a streamed-header hydration mismatch: QuoteProvider could finish restoring storage before SiteHeader hydrated, rendering the quote badge on the client while the server omitted it. SiteHeader now uses the server hydration snapshot before showing browser-derived quote counts. This is a bounded fix discovered during the requested detail-page QA.

Final production build, TypeScript and header ESLint pass. Real Chromium checks passed at TH/EN x 390/1440: approved landing UTM capture after Accept, quote persistence across reload, withdrawal through the actual cookie settings UI, storage removal after reload, and product P778994 with no horizontal overflow and no page errors. Four further browser cases passed C20500 -> P778994 cross-reference metadata, reload persistence and LINE dialog inspection. Zero RFQ attempts; all non-GET and external requests blocked. Local analytics POST attempts were blocked before reaching any server; no claim of zero attempted analytics events.

Hosted Preview attempt at 33a9b60: dpl_5HL68STzyR6UCN8WEi5aTBzD3HT9, target null (Preview), canceled. Build logs explicitly show Running exit 0 and canceled because Ignored Build Step returned 0. A requested per-deployment ignore-command override was rejected by automatic approval review because it might persistently change project settings; it was not applied. No settings or permissions changed. Hosted UTM, mobile/desktop acceptance and paired hosted latency remain blocked. Owner must allow an isolated Preview build without changing persistent project settings, or separately authorize a reviewed setting change. Production SHA also remains unverified because the current CLI deployment exposes no Git SHA.

## Paired local performance
Baseline 82518d8 versus final executable changes in 205d35e. Same local machine and dependency installation, production builds, fresh Chromium contexts, TH/EN at 390/1440, six queries, two alternating Before/After and After/Before rounds in each group. 48 samples per variant. Measure Enter to first visible result card, including browser automation overhead. All first-card text identities matched. No network/CPU throttling.

- Before: p50 160.1 ms, p95 194.4 ms.
- After: p50 160.0 ms, p95 193.0 ms.

Difference is small and does not establish a speedup or hosted latency acceptance. Raw samples and screenshots are delivered separately. Hosted comparison remains blocked by the ignored build step. No original open PR was closed or merged; #199 is the new incremental correction PR.
