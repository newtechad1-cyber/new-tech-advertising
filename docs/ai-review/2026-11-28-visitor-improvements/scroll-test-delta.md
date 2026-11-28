# Test-only follow-up review — scroll lifecycle harness

## Findings first

**No blocking finding. No requirement was weakened.** The revised existing test executes the actual current mobile-menu scroll effect and checks the corrected ownership/lifecycle behavior. The prior matcher depended on the old `if (mobileOpen) {` shape; that source pattern no longer matched after the reviewed product repair.

## Exact review

- Repository: `newtechad1-cyber/new-tech-advertising`.
- Prior reviewed commit: `c6f71970c68d7c897c8dbac68060f13d84e6f72c`.
- Current local candidate independently verified: `7c862fb5a7c8c87d353d5d15cea544f0a56e072c`.
- Current tree: `13cb7249b2dbd09a9eada7407de9dca3d0a5a21e`.
- Checkout clean.
- Scope: complete delta, specifically `tests/talk-to-my-office-homepage.test.mjs` and the real MarketingNav scroll effect.
- Review mode: read-only source comparison. No app edits, native calls, broad tests or browser work.

## Why the correction is appropriate

The replacement regex requires the actual current effect's early return and saved `previousOverflow` line, then extracts that effect body for VM execution. It does not substitute a rewritten implementation or suppress a failure. `assert.ok(body)` still fails if extraction is unsuccessful.

All existing dialog, keyboard exit, focus return, and Tab-wrap assertions before the effect extraction are unchanged.

For each original overflow value `''`, `auto`, and `clip`, the new assertions verify:

1. A closed menu returns no cleanup and leaves the other owner's overflow unchanged.
2. Opening locks scrolling and adds the navigation marker.
3. Opening produces a cleanup function.
4. Cleanup restores the exact prior overflow value and removes the marker.

The removed old assertion artificially set overflow to `hidden`, invoked a closed effect, and required it to forcibly clear that state and marker. That contradicts the reviewed ownership fix: a closed component must not overwrite another scroll state. In React's actual lifecycle, the prior open effect's cleanup runs when `mobileOpen` changes. That cleanup is directly exercised by the revised test, and the separate resilience component harness covers the transition and unmount behavior.

No test was skipped, deleted, marked todo, or replaced by a blanket success. The test name and remainder of the file are preserved.

## Delta verification

Fourteen files differ between the two reviewed commits. I compared their bytes from Git. **All thirteen files other than `tests/talk-to-my-office-homepage.test.mjs` differ only by trailing LF characters**, including every product file, package.json and the other test files. No product semantic change occurred since the prior focused re-review.

## Evidence and limits

Completed: exact commit/tree read, clean-state read, full target-test source review, focused diff review and programmatic trailing-LF equivalence check.

Not executed: any tests or builds. The coordinator's release-gate result is not independently claimed here. No browser, actual DOM, assistive-technology or published behavior is established by this follow-up.

The matcher remains formatting-dependent, as it was before; this is a maintainability limitation rather than a release blocker. Current extraction targets the exact verified effect, and behavioral assertions remain substantive.

## Recommendation

Proceed with the coordinator's focused rerun of the previously failing final test group and existing release handoff. A broad repeat solely for this test-only correction is unnecessary unless a required release gate independently demands it.

