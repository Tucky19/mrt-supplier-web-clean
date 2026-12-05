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
