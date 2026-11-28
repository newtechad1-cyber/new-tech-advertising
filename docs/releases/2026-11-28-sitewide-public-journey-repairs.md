# Public-site journey repairs — 28 November 2026

## Scope and release state

Rick authorized a step-by-step review and repair of the public site: “work thru my entire site and make improvements step by step.” This pass addresses verified visitor, form, navigation, accessibility and discovery defects. It preserves the existing positioning, prices, approved teaching, consent choices and Core intake chain.

Baseline: `09a52c46a2ead273460348a4594b4379d1541785`. The separately prepared lesson in PR 146 is excluded. No private Core source or business records were changed.

The code candidate passed the required release gate at commit `837e9ca46e9134f59748c4878b46477624966fad`, tree `fd47a2c6db0f175909fbd208c42650487cb7fcc6`. Subsequent coverage-document changes do not alter tested product code. This report describes prepared source; merging and Base44 synchronization do not publish the website.

## Verified defects repaired

| Area | Result |
| --- | --- |
| Shared navigation | Supported explicit opacity restores the intended dark background and readable text on light pages; the Books description no longer implies only two books. |
| Floating Guide | The original artwork and name remain; invitation text has a readable dark backing and phones start with a compact, expandable launcher. |
| Free Audit | A real main landmark and focused form entry stay below the fixed navigation. Grid/card minimum widths, responsive padding and a wrapping submit label prevent the observed narrow-phone clipping. Contact and Audit use useful autofill attributes. |
| Public form failures | Rebuild, case-study, shared service, restaurant and advertising inquiry forms show persistent local alerts after rejected requests. Sonner notifications now have their existing renderer mounted. |
| Optional persistence | Blocked or full browser storage no longer crashes the global popup/Guide or converts a confirmed signup or intake into a failure. Current-tab state is retained. Save-and-return and Growth Guide progress explain when later resumption cannot be persisted. |
| Discovery confirmation | A failed optional display refresh cannot report that an already saved handoff was lost or prompt another submission. |
| Advertising inquiry | The confirmed inquiry continues to the real booking route, with an accurate conversation invitation. The unrouted onboarding promise and email console log are removed. |
| Measurement | Legacy landing events and publication click measurement honor the existing public/preview/internal-test/opt-out boundary. Analytics receives fixed categories and sanitized page/campaign context; names, business names, email, notes and arbitrary query fields are excluded. Authoritative form saves and downloads remain available. |
| Landmarks and keyboard use | The 15 observed core-route main-landmark gaps, the additional Start route and the shared service template have meaningful main boundaries. Growth Guide steps have a primary heading; role/challenge choices are buttons, destination cards and brand links are links, and the mobile reset control is named. |
| Links and filters | Four industry cards and their former addresses continue to relevant reviewed question pages. The lesson video has a unique watch target. The lesson filter distinguishes “Any level” from the actual “All levels” content level. |
| Discovery and sharing | AI Curious is included in the governed sitemap, AI index and text discovery index. Shared route metadata supplies current social title, description and URL even without a page SEO component; departing-page cleanup preserves those updated defaults. |

## Finite coverage

The companion [route coverage inventory](2026-11-28-public-route-coverage.json) enumerates every canonical public URL and states how it was checked.

| Canonical family | URLs |
| --- | ---: |
| Core pages, books and service destinations | 56 |
| Knowledge Library, collections, lessons and questions | 139 |
| Journal | 19 |
| Growth Show | 15 |
| Learning Center | 11 |
| Business Planning Guide | 6 |
| **Total** | **246** |

All 55 pre-existing core destinations rendered real page content in connected Edge: 50 structured checks covered canonical URLs and already-loaded images, and five earlier interactive checks covered the remaining routes. The newly indexed AI Curious page already existed and was verified separately through its live book links, resource delivery and crawler metadata. Representative browser checks exercised Library search/topic/sort, video search, the question-to-Contact path, navigation, mobile menu, Guide controls and form-entry anchors.

The required generated-output checks cover all 246 canonical destinations and 1,181 cleanup/alias outputs. An independent static scan classified 646 internal links across 373 public import-closure files, distinguishing routes, redirects, resources and data-backed hash targets. The route registry also contains aliases and 14 dynamic patterns; every alias was not manually opened. Twenty form or handoff components were reviewed at the source/contract boundary.

Three PDFs, three cover images and sixteen MP3 resources returned valid media signatures. The podcast feed parsed with twelve ready audio enclosures. These delivery checks do not establish caption accuracy or PDF accessibility.

## Validation

- `npm run check:release`: **556 tests passed, zero failed**, including the production candidate build and the existing release checks.
- Security preflight: **0 critical, 0 high, 0 medium findings**.
- Nineteen actual-component handler checks passed, including rejected APIs, storage denial, confirmed-save continuation, preserved form values, discovery refresh failure and keyboard-operable Guide choices.
- Privacy checks execute the actual legacy tracker with unsafe URL fields, identity fields, blocked storage and excluded environments.
- Metadata checks execute real RouteMeta/SEOHead lifecycle code, including navigation cleanup, and verify all three published books in both discovery indexes.
- The existing rebuild privacy fixture was updated to initialize by form shape and inspect rendered alerts; its request, validation and no-personal-data-in-console assertions remain in force.
- No dependency, backend, workflow or release-command change was needed.

## Limits and release handling

No live form, newsletter, email, booking or paid-provider transaction was submitted. Existing server-contract and delivery tests used mocks. A historical owner request verified in the preceding release remains historical evidence, not a fresh test of every form.

The history-based page-change setting was verified off in the preceding release; live receipt of every new follow-up event remains unverified. The previously approved conservative opt-out behavior stays intact: once a document is excluded, a fresh eligible document is required to resume collection. No consent grant, analytics property setting or key-event registration was added.

This is not a comprehensive WCAG, legal, security or all-browser certification. Browser image checks cover already-loaded images, and the media review does not cover every lazy external asset or transcript. Demo social placeholders remain explicitly demo placeholders; no invented social URLs were added.

For rollback, revert the repair merge through a reviewed change based on current main. The clean baseline above identifies the prior source state; do not overwrite newer unrelated work or force-reset main. A source rollback must be synchronized and separately published to change the live website. Before publication, use the isolated checkpoint to restore the candidate if needed.

Final independent review found no blocking product issue. The rendered candidate passed all 15 repaired core main-landmark checks plus Start, narrow-phone Audit card/CTA fit and focused form entry, Growth Guide keyboard choices and destination links with saved-state return, four industry question destinations, and route-specific social metadata after navigation from a book to the video library. No live form was submitted.

Facebook publication is a separate provider workflow and is not evidence that this website repair has been deployed.

Rick performs the website Publish action after the reviewed merge and Base44 main synchronization.
