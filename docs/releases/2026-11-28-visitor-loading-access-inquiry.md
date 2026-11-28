# Visitor loading, access, sharing and inquiry diagnostics — November 28, 2026

## Scope and release state

This is the bounded second website pass requested after PR149. The earlier 55-page review and repair remain the baseline; this pass does not repeat that manual review or change approved offers, teaching, prices or consent. Rick retains the Base44 Publish action. No new campaign, Facebook post, subscriber delivery, lesson, Journal or podcast was created.

Baseline: `8402ee8857647c816b97d95b64466fa7f2e4efdf`, tree `8e28686ea6ec6338209e9a441805adaab74a3fc1`. GitHub and native Main matched before edits. Platform deployment metadata reported November 28, 2026, 10:30:39 a.m. Central; current public JavaScript contained the distinct PR149 Guide and navigation markers. This establishes that those earlier product changes were represented in live bytes, not an exact published Git SHA.

Final tested product candidate: `d7fd51480d2b8514d7974a856893150377aa85fa`, tree `1f2d546b459fef570be07a7ab6a34ba8a6c4219d`.
Native branch checkpoint: `6b0b0bc3cdc4073dbd1dfef1`, “Visitor improvements: responsive preview verified and 568 release checks passed.”
Native commit `96f76275df59614bad31966b927e67c0c35e06ed` has the same complete Git tree. Subsequent release-document additions and the CI test-list fixture update do not change tested product code.

## Confirmed problems addressed

| Finding and visitor impact | Focused change |
| --- | --- |
| The idle Guide used the full 14,091,916-byte welcome movie in tiny autoplaying launchers. | Existing 32,684-byte still artwork is used for launchers and header. The unchanged movie has no initial src and loads through the deliberate welcome action. Header motion respects reduced-motion preference. |
| An opaque startup layer permanently covered available initial HTML when JavaScript could not run. | Removed that layer and its script; retained the dark canvas and useful generated HTML. |
| The mobile modal had no internal Close action and could leave scrolling locked after widening. CSS also cleared focused controls before the resize callback. | Added a visible 44px-minimum internal Close action, retained Escape/Tab behavior, restored prior body overflow, and recovered focus to Home on desktop transition without taking focus from another dialog. |
| Newsletter and homepage reassurance text had weak contrast. | Changed only color/target/focus classes; existing wording, consent, timing and request handling remain. Subscribe is now white on emerald-700, 5.484:1; homepage reassurance is 7.868:1. |
| Public social metadata requested /og-image.png, which returned homepage HTML. | Shared metadata and generated HTML now use the existing verified 1200×630 NTA PNG. Founder portrait and publisher logo use their separate established assets. Route-owned image tags survive departing-page cleanup. |
| Contact had no general stage diagnostics, and success lacked a deliberate keyboard destination. | Fixed start, validation, unconfirmed-submit and confirmed-save diagnostics; focused saved confirmation and return-to-form headings; preserved form contents and cautious wording when save cannot be confirmed. |

The still asset is 99.77% smaller than the full movie. That is a file-size comparison, not a measured page-speed or conversion gain. Browser caching, partial video requests and connection conditions vary.

## Measurement contract

| Stage | Evidence and meaning |
| --- | --- |
| Being found | Search-console impressions/clicks and sanitized acquisition/referral context remain separate from website outcomes. No fresh search-account report was queried here. |
| Useful visits | Existing public page views, resource actions and Guide/journey activity show specific activity; they do not prove that a visitor found it useful. |
| Contact started or interrupted | contact_form_started, contact_form_validation_failed and contact_form_submit_unconfirmed emit fixed categories at most once per displayed request. They contain no form values or exception text. |
| Contact saved | contact_form_saved is emitted by the same authoritative confirmed-save wrapper and same receipt deduplication as inquiry_saved, only for Contact. It is a diagnostic subset. |
| Overall inquiry conversion | inquiry_saved remains the single overall saved-inquiry signal. Do not add it to contact_form_saved or register both as separate conversions. |
| Actual conversation | Requires private evidence of a real reply, call or meeting. Contact clicks, booking clicks and saved requests are earlier stages. |

Compare Contact starts with Contact saves in matched reporting windows. The difference is an incomplete-attempt signal, not an exact abandonment count or a count of people. Reloads, blockers, opt-outs, delayed saves and legitimate multiple requests affect it.

The existing public-host, eligible-route, preview, internal-test and opt-out boundaries remain. RouteMeta remains the page-view owner; no analytics property or key-event configuration was changed. New event receipt by the live analytics property is not established until after publication and an eligible observation.

## Verification performed

- Required offline `npm run check:release`: **568 passed, 0 failed, 0 skipped, 0 cancelled**, exit 0. Includes the production candidate build and generated checks for **246 canonical public URLs and 1,181 aliases/cleanup URLs**.
- Security preflight: **0 critical, 0 high, 0 medium findings**. No security, dependency or backend settings were changed.
- Focused actual-component/source-handler tests cover menu entry/Close/Tab/Escape, breakpoint and CSS focus loss, separate-dialog focus preservation, reduced motion, no idle video, intentional welcome loading/Stop, request failure/draft preservation, success focus, duplicate-click/save handling, event privacy, analytics failure and metadata cleanup.
- The first full run exposed an older scroll-effect matcher and expectation. That test now executes the current effect and verifies exact restoration for empty, auto and clip overflow. Assertions were strengthened; no test was skipped or disabled. GitHub's additional exact-command guard was updated to include the reviewed resilience suite while retaining every earlier command and its order; its 23 offline checks passed.
- Three independent scoped source re-reviews found no blocking issue. The navigation reviewer separately reviewed the test correction and browser-discovered focus delta. Reports are in the companion review directory.
- Connected Edge preview at 375×812: menu rendered with internal Close; reverse Tab wrapped to Support; forward Tab returned to Close; Escape closed and focused the toggle. At 1280×900, the final correction closed the menu, restored scrolling, and focused Home, including a settled-state recheck.
- The same preview showed no idle video elements and a loaded approved still image. Opening the Guide showed a source-less, non-autoplay welcome player with the existing poster. The welcome action/Stop were tested in isolation; audible playback was not triggered in the browser.
- Newsletter rendered with actual white/emerald-700 button colors and a 44px Close target. Closing it restored focus to the open menu. Its existing automatic timing was observed and remains unchanged.
- Contact was inspected at 320×812; document width was 305 CSS pixels and there was no horizontal page overflow. No form values were entered and no request was submitted.
- Complete native/Git candidate tree equality and clean diff checks were verified. No backend, schema, permission, connector, campaign, production record or email change is part of this release.

## Public delivery evidence and limits

Anonymous current-production GETs covered /, /contact, /knowledge, /books and the website-leads question with ordinary, Googlebot and Facebook headers; the question also received OAI-SearchBot, ChatGPT-User, Twitterbot and LinkedInBot checks. Sampled crawler/social responses carried correct page-specific titles, headings, canonical addresses, index/follow directives and meaningful text. The missing image was the confirmed metadata defect.

The old image URL returned HTTP 200 text/html. Its existing approved replacement returned HTTP 206 image/png, a valid PNG signature and 1200×630 dimensions. Generated-output tests now enforce that replacement and preserve route metadata.

Ordinary deep URLs still receive the platform's homepage bootstrap before runtime routing. Removing the cover exposes available HTML; it does not establish full no-JavaScript deep navigation or form use. No actual indexing, ranking, sharing-cache refresh or recommendation result is claimed.

The observed live JavaScript was 5,718,503 decoded bytes / 1,507,341 Brotli bytes; CSS was 332,569 decoded / 43,273 transferred bytes. The page registry has 255 static imports. Deliberate route splitting remains a separate performance opportunity. Request timings from the execution environment are not visitor speed measurements. No field LCP/INP/CLS or mobile-throttled performance trace was obtained.

No fresh live inquiry, provider delivery, inbox receipt, Rick reply or actual conversation was tested. A separately isolated backend receipt/recovery concern remains in the private Working Brain handoff; this public-site patch does not claim to repair or certify the full external intake pipeline.

This is a focused preview/source verification, not a sitewide accessibility or cross-browser certification.

## Publish and recovery

After the reviewed PR is merged, use the supported GitHub-to-Base44 pull and verify Main's complete tree and clean state. Create the final named Main checkpoint. Rick opens Main in the Base44 editor and uses **Publish → Publish App**. Saving, merging and synchronization alone are not website publication.

After Rick confirms publication, make a small representative check of live deployment markers, social-agent metadata and image delivery, Guide idle state, menu/Contact behavior, and eligible diagnostics. Avoid duplicate live submissions or campaign activity.

For recovery before publication, preserve the reviewed branch/checkpoint. For an issue after publication, prepare a scoped revert on then-current Main, merge and synchronize it, then have Rick publish. Do not reset Main over later unrelated content or use a force push.
