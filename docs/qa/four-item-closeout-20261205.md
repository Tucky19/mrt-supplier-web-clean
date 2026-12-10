# Four-item closeout, 2026-12-05

## Latest follow-up — 2026-12-10 (Bangkok)

**Image delivery passes the focused Preview acceptance. Overall release remains on HOLD.** This section supersedes the image blocker below for the deployment tested here; older performance and 40-case matrix results remain historical.

Tested application SHA: `e75b9b097bb63e6f6f539d5e1a45510a9591844a`.
Immutable Preview: `dpl_AKr1TY2BmnnLXpJdHtZFP3XtVfGW`, READY, target=null.
URL: https://mrt-supplier-web-clean-lfcm-6rcirxltd-tuckys-projects.vercel.app

### Change and cost boundary

Reproduced the old Preview optimizer failure today: source P778994/P780036 photos returned 200, while product and placeholder optimization variants returned 402 OPTIMIZED_IMAGE_REQUEST_PAYMENT_REQUIRED. The patch serves existing checked-in assets directly with Next images.unoptimized and registers the two existing Donaldson filenames. Net application diff: four added lines across next.config.ts and lib/products/image.ts. No stock/catalog records, billing plan, paid service, spending limit, protection or roles changed. No fee-bearing upgrade was requested or made.

The image policy applies to the application configuration, including any future release if separately approved; only Preview was deployed now. This avoids the failing optimizer path; it does not restore the account's optimizer quota. The original photos are 17,831 and 163,077 bytes. Larger originals may increase transfer and affect page-load performance. Actual billing/quota could not be independently audited (billing API costs_not_found; dashboard not signed in), so this is not a guarantee of zero metered traffic cost. No further paid action is authorized.

### Newly executed evidence

- Vercel build completed successfully in 48s; Preview READY.
- TypeScript without incremental state and scoped ESLint passed. Local webpack compiled, then its worker spawn was denied (EPERM); local full build completion is not claimed.
- Verified-stock verifier passed 487 exact identities; the three stock files remain identical to the fetched stock release. This preserves the reviewed snapshot, not physical inventory today.
- RFQ reference-context regression and campaign-attribution 18 mock groups passed, without real RFQ, database, notification or analytics requests.
- HTTP GET audit: eight TH/EN product/search pages returned 200; every rendered image source avoided /_next/image; five distinct discovered image assets returned 200 with image content types.
- Actual Chrome visual checks: TH/EN at 390 and 1440 pixels, P778994 main and P780036 paired photo loaded (natural widths 447 and 700); no horizontal overflow. Mobile TH and EN and desktop EN screenshots were observed. Captured browser error/warning log query returned an empty list.
- Preview error/fatal runtime log query, latest 30m, returned no groups. This bounded result does not establish zero requests/errors outside the window.

No RFQ was submitted. Optional cookies were rejected in the manual session; the manual browser session did not provide the earlier harness's interception guarantees. The headless Chromium runner was blocked by spawn EPERM, so the 40-case hosted matrix and 48-sample search benchmark were not rerun on this SHA. Old timings do not prove performance of the new direct-image policy.

### Current state and remaining gates

Freshly fetched main: 11876f7177ca05bc20321683a50099e23a2e5a44; stock release: cce01165dfcfbc8350cff64b4ed2018a5df1f5a3. Branch updates used an expected-SHA guard and no force. The dirty original checkout was not edited.

PRs #198 and #199 remain Draft/open/unmerged. #199 continues to target #198; retain both for review. Other PR disposition suggestions below are historical recommendations, not executed closures or freshly reassessed code reviews.

Latest Production remains dpl_3VRQGCSyh7fEAmhGreo6ecDmzHWh, READY, with no Git SHA exposed in the inspected metadata. Production SHA remains unverified. No Production deployment, merge, real RFQ or ad activation was performed. Full current-SHA hosted matrix/performance and independent Production SHA evidence remain open gates.

Evidence bundle: outputs/dec10-image-qa; raw HTTP probes and manually observed responsive image records. Secrets and temporary share tokens are omitted.




## Latest Hosted QA — 2026-12-06 (Bangkok)

**Decision: HOLD final visual/release acceptance.** Functional UI checks passed, but Vercel Image Optimization returns HTTP 402 `OPTIMIZED_IMAGE_REQUEST_PAYMENT_REQUIRED` for some browser variants. No billing, image policy, merge or Production deployment was changed to mask this failure.

Tested immutable deployment: `dpl_GHa4ZJybVUCD7BSqW2vYP4M7heVY`, Preview (`target=null`), SHA `bfa124d3272ae3e12a6c4ab74d96230ad40438d4`.
URL: https://mrt-supplier-web-clean-lfcm-l135o1auj-tuckys-projects.vercel.app

The owner separately approved the branch-only build condition and then a 23-hour shareable link for this deployment. The saved condition allows builds only for VERCEL_ENV=preview plus codex/mrt-four-item-closeout; five shell cases and the saved settings UI were verified. Temporary access expires 2026-12-06 17:54:15 Bangkok (10:54:15 UTC). The secret is omitted from repository files, screenshots and delivered artifacts. Broad Development env retrieval was not used; Deployment Protection remains enabled.

### Hosted consent, attribution and RFQ reference context

40 passed cases: TH/EN x 390/1440 x acceptance, rejection, withdrawal, delayed consent after leaving landing, 24h minus 1ms, exactly 24h, mock tags, duplicate UTM, first paid touch, and cross-tab withdrawal. Before 24h attribution is included; exactly at 24h it is omitted. Positive cases include the marketing-consent header; negative cases omit it. Every mocked payload retains C20500 -> P778994 reference metadata after quote reload.

RFQ POSTs were intercepted and fulfilled inside Chromium before reaching the server. External requests and all other non-GET requests were blocked; no real RFQ, database write, notification, LINE message or analytics event was sent. This validates the hosted client and payload, not the deployed RFQ handler or live database retention. The earlier 18-group isolated API/mock regression remains the server-code evidence.

Four additional persisted-header regressions passed: search -> add -> product detail -> reload -> quote, TH/EN x mobile/desktop. Quote badge remains 1 and references persist. No JS page errors or horizontal overflow in these final checks. LINE dialog inspection passed in the matrix without opening an external handoff.

### Image blocker: reproduced on the Hosted Preview

Raw /images/products/donaldson/p778994.jpg and p780036.jpg return 200. Browser image variants through /_next/image return 402; the placeholder variant at w=96 also returns 402 and body code OPTIMIZED_IMAGE_REQUEST_PAYMENT_REQUIRED. The main product image can fall back to a placeholder and the related image can remain broken. Some cached/non-browser variants return 200, so a single successful image GET does not close this finding.

Evidence: image-probe.json, response status/body code and screenshots in the delivered Hosted QA bundle. This is consistent with the platform's image usage/billing limitation, but the account's actual quota/billing state was not changed or independently audited. Owner must restore successful image delivery and rerun visual acceptance; no new fallback feature was introduced.
Official reference: https://vercel.com/docs/image-optimization/limits-and-pricing

### Hosted performance — current deployment only

48 samples: six queries x two rounds x TH/EN x 390/1440. Measure Enter to first visible result card, normal network/CPU, fresh home navigation per query, all POST and external requests blocked. Repeated-query first-card text matched in every pair.

| Scope | n | p50 | p95 |
| --- | ---: | ---: | ---: |
| All | 48 | 754.2 ms | 832.2 ms |
| Mobile 390 | 24 | 743.3 ms | 832.2 ms |
| Desktop 1440 | 24 | 762.7 ms | 826.1 ms |

No hosted before baseline or explicit performance acceptance budget was available. These values do not establish a before/after improvement or prove no regression. They measure search interaction, not full-page load/LCP; the image 402 finding remains a separate blocker.

### Evidence integrity and remaining gates

The matrix resumed after a test-selector ambiguity (two responsive h1 nodes); the selector was corrected to the visible heading without changing app code. Passed TH390 results were retained, and remaining cases completed. Network counters are per final browser context; network-th-390 is the later visual-only context and excludes the earlier ten mocked submissions. An early GET timeout and a later GET retry are disclosed, not treated as app acceptance failures silently.

Latest production deployment observed after QA remains dpl_3VRQGCSyh7fEAmhGreo6ecDmzHWh. Its CLI deployment does not expose a Git SHA, so Production SHA is still unverified. Bounded Preview runtime error/fatal logs returned no groups; this does not negate independently observed HTTP image failures. Verified-stock files remain unchanged from release; the validated 487-identity snapshot is preserved.

This follow-up changes QA documentation only. Application code under test stays at bfa124d. PR #199 remains Draft; no existing PR was merged, closed or retargeted. The earlier PR disposition proposals remain recommendations, not executed decisions.

## Earlier local QA history (hosted status below is superseded by the section above)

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
