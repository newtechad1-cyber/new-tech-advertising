# Contact candidate re-review — November 28, 2026

**Result: no blocking finding in the reviewed Contact/measurement change.**

## Exact source

- Repository: `newtechad1-cyber/new-tech-advertising`.
- Candidate: `c6f71970c68d7c897c8dbac68060f13d84e6f72c`.
- Tree: `a662f62dfe256751f92ee4b613c97f8c32d6cbce`.
- Comparison baseline: `8402ee8857647c816b97d95b64466fa7f2e4efdf`.
- Local HEAD/tree matched the assignment and the working directory was clean.
- Reviewer: inquiry_measurement_review subagent. This is the follow-up review by the original inquiry/measurement reviewer.
- Native Base44 tree parity and deployment were outside this subtask.

## Files inspected

The candidate changes and their surrounding implementation in:

- `src/pages/Contact.jsx`
- `src/lib/publicVerification.js`
- `tests/content-follow-up-form.test.mjs`
- `tests/public-verification-client.test.mjs`

Existing attribution and journey tracking boundaries were reviewed in the preceding baseline report and are unchanged by this candidate.

## Verified conclusions

The general Contact start, validation-failed and submit-unconfirmed events use fixed names, route `/contact`, and source `contact_form`. They do not include field contents, topic text, exception strings or receipt IDs. A honeypot-only change does not create a visitor start. Ref guards prevent repeated events of the same stage in one form cycle; explicit **Send Another Message** resets the guards.

The Contact-only saved diagnostic is emitted exclusively inside the shared confirmed-save function after its existing eligibility, accepted-result, nonempty-string receipt and same-ID dedup checks. The form component does not emit it again. `inquiry_saved` retains its original ownership, and other form types do not acquire Contact-specific diagnostics. The extra stage event is diagnostic; this code does not register it as a GA key event.

The success condition still requires a confirmed saved response. The confirmation heading is focusable, references the explanatory paragraph, and receives focus after success. Choosing another message moves focus back to the form and clears the previous local error.

Request payload, reply choices, article/Guide context and separate newsletter consent remain intact. The in-flight submission lock remains, and no automatic mutation retry was introduced. Values are preserved when the outcome is unconfirmed. Removing the raw error console log reduces the chance of exposing provider/request details in the browser console.

## Nonblocking note

All caught verification errors now use the cautious “could not confirm…call or text before trying again” wording. That is appropriate for uncertain write outcomes and the separately reproduced Core partial-processing failure. It is less specific for a deliberate verification cancellation or token failure that prevented the write entirely.

A later refinement could attach fixed, typed pre-write error codes to those verified no-write cases and show “not submitted; try again when ready,” while retaining the cautious message for an uncertain save. Do not forward arbitrary provider/error text or automatically retry. This note does not block the reviewed improvement.

## Verification

I read the actual new and updated test assertions. They cover privacy/dedup, other-form exclusion, missing or rejected saved responses, optional analytics failure, old article attribution, no automatic retry, confirmation focus and reset behavior. I did not infer this from test names alone.

I independently executed four isolated checks against the candidate's actual extracted functions:

1. Repeated saved receipt: one `inquiry_saved` plus one Contact saved diagnostic, no synthetic identity or receipt in analytics.
2. Uncertain/rejected/ineligible results: no saved events; non-Contact inquiry stays separate.
3. Start/problem guards: fixed fields, honeypot exclusion, dedup, deliberate new-message reset.
4. Confirmation effect: saved heading focus, then one form-focus restoration.

**4 passed; 0 failed, skipped or cancelled.** These are function-level synthetic checks, not browser rendering or the coordinator's native 81-test run. The native 81 count was not independently rerun here and should not be combined with this count as if it were one suite.

Check script: `/workspace/scratch/b4cfa415e305/contact-candidate-rereview.mjs`.

## Limits and handoff

No live form, message, provider request, production data, credentials or settings were accessed. No app files were edited in this review. Actual assistive-technology behavior, receipt of the new events by GA, and native tree parity require the coordinator's evidence.

The separate Core post-save failure/idempotency defect remains unresolved and must stay visible in the handoff. This candidate does not establish fresh end-to-end delivery or actual conversations. It is suitable to proceed through the public-site release process within its bounded scope, with Rick retaining Publish.

