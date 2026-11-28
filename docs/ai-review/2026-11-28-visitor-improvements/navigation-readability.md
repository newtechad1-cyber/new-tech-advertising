# Focused source re-review — mobile navigation and readability

Reviewer: `/root/visitor_browser_review` subagent, OpenAI ChatGPT (no separate provider/model assumption).
Date: November 28, 2026.
Repository: `newtechad1-cyber/new-tech-advertising`.
Baseline: `8402ee8857647c816b97d95b64466fa7f2e4efdf`.
Requested and actually verified candidate: `c6f71970c68d7c897c8dbac68060f13d84e6f72c`.
Verified tree: `a662f62dfe256751f92ee4b613c97f8c32d6cbce`.
Local checkout was clean.
Mode: source/diff review, color arithmetic and class-only preservation check.
Scope: MarketingNav, NewsletterPopup, Home Hero reassurance, and `tests/visitor-resilience.test.mjs`.
Independence: this is the original focused reviewer's follow-up. I did not read another reviewer's report. I received the coordinator's candidate identity and reported 81-test pass but evaluated the source directly.
Credentials, private customer data and live production endpoints: NOT ACCESSED in this re-review.
Changes made by reviewer: only this scratch review file; no app/native edits.

## Result

**No blocking finding in the reviewed scope.** The specific navigation state and contrast problems identified earlier are corrected in this candidate's source. Rendered visual and assistive-technology verification remains unavailable; this review does not turn the focused tests into a browser pass.

## Navigation correction assessment

### Desktop breakpoint

At `src/components/nav/MarketingNav.jsx:124–139`, the media query is `(min-width: 1280px)`, matching the unchanged Tailwind xl breakpoint used by the mobile toggle and drawer.

On crossing to desktop, the callback:
- records whether focus is inside the drawer;
- closes `mobileOpen`;
- clears `mobileExpanded`;
- moves focus to the always-rendered Home link only when focus was inside the disappearing drawer.

When crossing to mobile, it closes the desktop dropdown. The listener is registered once and removed on cleanup. Returning to mobile does not reopen a stale drawer.

### Scroll-state ownership

At lines 113–122, a closed menu no longer writes body overflow. Opening saves the existing value before setting `hidden`; closing or unmounting restores that exact saved value and removes the navigation marker. This corrects the earlier behavior that overwrote other existing overflow states with an empty string.

### In-dialog Close, entry focus, Tab and Escape

The visible `Close menu` button is now inside the `role="dialog"` content at lines 275–285. Its X icon is decorative; the button has a readable text name and minimum 44px height.

The opening effect focuses this internal Close control at line 143. Close uses the existing close handler (168–172), and Escape uses the same state reset and focus-return behavior (145–150). Both return focus to the mobile toggle while in the narrow layout.

The focus-wrap handler still selects enabled buttons and links inside the dialog (174–186). The newly added Close button participates in that order. A harmless empty-list guard prevents focus calls if controls are absent.

No navigation destination, offer, route or Guide action was changed by this patch.

## Color and wording assessment

Candidate `NewsletterPopup.jsx` and `HeroSection.jsx` are **byte-for-byte equivalent to baseline after removal of className string values**. This was checked programmatically against the exact two Git commits. Consent state, validation, payload, signup behavior, copy, prices and timing therefore remain unchanged in these two files.

All intended active-text color combinations clear 4.5:1 using the exact Tailwind/default hex values:

| Candidate element | Foreground/background | Ratio |
| --- | --- | ---: |
| Newsletter Subscribe label | white / emerald-700 (#047857) | 5.484:1 |
| Subscribe hover label | white / emerald-800 (#065F46) | 7.684:1 |
| Newsletter success message | emerald-800 / emerald-50 (#ECFDF5) | 7.294:1 |
| Newsletter consent/footer/close | slate-600 (#475569) / white | 7.578:1 |
| Newsletter placeholders | slate-500 (#64748B) / white | 4.759:1 |
| Newsletter error | red-700 (#B91C1C) / white | 6.470:1 |
| Home reassurance | slate-400 (#94A3B8) / slate-950 (#020617) | 7.868:1 |

Input borders are also strengthened to slate-500 on white. The newsletter Close target is enlarged to 44×44px without changing its action or accessible label. Its actual position and layout have not been visually inspected in a browser.

These numbers describe the specific normal states in the reviewed patch. They do not establish complete sitewide color conformance, screenshot-computed colors or correctness of every opacity/hover/disabled state. The unchanged blue CTA hover concern and automatic newsletter-timing concern from the initial report remain outside this bounded repair.

## Regression-test review

`tests/visitor-resilience.test.mjs` transpiles the real MarketingNav component, then executes it using synthetic hooks, elements, focus state, document events and matchMedia callbacks. Its module loading is bounded; no network, provider, storage or submission is exposed by the harness.

Its four tests cover meaningful behavior:

1. Internal Close exists within the dialog, receives opening focus, and closes without navigation while restoring the previous overflow value.
2. A desktop breakpoint change closes the drawer, restores the prior `scroll` value, removes the nav marker and directs in-menu focus to Home; returning to mobile does not reopen the menu.
3. Forward/reverse Tab boundaries wrap through internal controls; Escape closes and returns focus to the toggle.
4. Unmount restores a nonempty prior overflow value and removes registered listeners.

The test is integrated into `check:ci` in package.json. It supplements the existing suite rather than replacing its assertions. I inspected the tests but did **not rerun** them. The 81-test native result was supplied by the coordinator and is not independently claimed by this report.

Harness limits: it simulates React hook scheduling, refs, DOM containment, querySelectorAll results and media-query events. It checks the real event-handler logic, but it is not a full React browser mount, real CSS breakpoint rendering, browser-native tab-order observation or assistive-technology test.

## Checks actually completed

- Exact Git candidate/tree and clean working-state read.
- Baseline-to-candidate diffs for all requested product files.
- Full candidate navigation code and focused newsletter markup.
- Full new resilience-test source.
- Existing review template and targeted package script inspection.
- Class-only equivalence checks for NewsletterPopup and HeroSection.
- Independent candidate color-ratio calculations.

## Known limits

- No browser initialization retry, browser launch, viewport change or live interaction occurred.
- No rendered preview, screen-reader, mobile-device or cross-browser result is claimed.
- No test or build was executed by this reviewer; original native logs were not read.
- Other changes in the candidate, including media, intake confirmation, SEO and measurement, are outside this focused re-review.
- No published deployment, new lead, completed conversation or business outcome is established.

## Recommendation and recovery

The reviewed navigation and readability changes are suitable to continue through the coordinator's remaining release verification and Rick's established Publish handoff. Do not label this source review as a visual accessibility pass.

If recovery is needed, prepare a scoped reviewed revert against then-current source, preserving unrelated later work. No merge, sync, checkpoint or publication was performed by this reviewer. Authorization and publication status remain with the coordinator's record.

