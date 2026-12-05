# Business answer finder — December 5, 2026

## Result and release state

Visitors can search the existing 49 question answers and 79 lessons in everyday language at `/knowledge/questions`, or choose one of six familiar business problems. Results retain the existing titles, short answers, takeaways and canonical destinations. The normal question browse returns when the search is cleared.

Rick authorized this implementation in conversation. Source and preview verification are complete; Rick's Base44 **Publish → Publish App** step and live verification are still pending. A merged source change is not proof of a live release, indexing or additional traffic.

## Scope reviewed

- Added the local search index, curated wording variants, six problem choices, ranked results, topic filtering, clear controls and honest empty results.
- Made Find an Answer the first Learn menu item and added visible entrances on the homepage, Knowledge Library and lesson catalog.
- Brought the search into the first mobile screen and retained the deeper question/lesson browse.
- Fixed the existing catalog's missing public route, metadata and sitemap entry. `/knowledge/all` now has its own indexable canonical page and all 79 lesson links in initial HTML. Unknown nested paths remain noindex.
- Added the six problem entrances and Find an Answer links to initial HTML; retained all 49 direct question links. Generated output contains 255 public canonical pages.
- Fixed the Guide handoff discovered during browser testing: the finder now opens the actual typed question as an editable draft. It does not send it automatically. Other article handoffs retain their existing draft behavior.
- Search itself uses existing public content locally. No generated answer service or paid model call was added. Search analytics use fixed event names and resource/topic IDs, without the raw typed query.

No lesson body was rewritten. Original answer publication dates, video timestamps, public/private boundaries and existing primary homepage paths were preserved.

## Executed checks

Reviewed implementation against Main baseline `fd16238c3ae217f56b797f54ccda341c3214fcba`.

- `npm run check:release`: **600 passed, 0 failed**.
- Separate release-check and IndexNow offline guards: **50 passed, 0 failed**. GitHub initially caught an outdated exact gate expectation after the new suite was added. The expectation now includes the nine answer-finder regressions while retaining every prior gate entry and its order.
- `npm run test:public-seo`: production build plus **73 passed, 0 failed**. This overlaps the release suite; it is not 73 additional unique tests.
- Targeted ESLint on the new search module, finder component and Questions page: passed.
- `git diff --check`: passed.
- Nine added regressions cover ordinary wording, every curated destination, source-text preservation, honest no matches, topic boundaries, initial HTML entry links, full catalog content and unknown-path indexing boundaries.
- Connected Edge preview tested at 375 × 812 and the default desktop viewport. No horizontal overflow observed. The mobile search input appears within the first screen; the temporary viewport override was reset.
- Browser checks: website/calls, posting and marketing-result phrases; Enter-to-search result focus; selected topic; Search all topics retaining the query; Show all 55 AI-topic matches; clear restoring browse and input focus; unmatched query; canonical answer navigation; catalog loading/filtering; homepage/library/menu entrances.
- The repaired Guide opened the exact question as an editable draft. The draft was edited and closed without sending a message.

The question hub's editorial update date was legitimately changed to December 5. Its regression expectation was updated; individual answer dates remain checked against their own records.

## Owner trial after publication

This trial is prepared, **not performed**. No owners have been contacted and no usability or traffic outcome is claimed.

Invite a few small-business owners to start at the homepage, with no coaching about the navigation or exact words to type. Give each person a situation that fits their business:

1. People visit your website but do not contact you. Find something that helps you decide what to check.
2. You need something useful to post but nothing new is happening. Find a practical starting point.
3. You are spending effort on marketing and want to understand whether it is helping. Find an answer and a useful next step.

Let them use their own wording. Record where they start, what they type, whether the first result is useful, whether they can open the full explanation, where they hesitate and how they describe the next step. Ask for one real question of their own afterward. Improve wording or mappings from observed difficulty; do not assume an automated match proves usefulness.

## Publication and follow-up

Publish the synchronized Main version in Base44, then verify the answer finder, its entrances, catalog canonical/robots and editable Guide draft on the public domain. Confirm the public sitemap includes the catalog and that the unknown-path exclusion still works. Search-engine submission, if appropriate, is a separate deliberate post-publication action.

Search crawling/indexing, rankings, owner usefulness and traffic remain unverified for this feature. The existing platform-level true-404 follow-up from the prior search-recovery release is separate and remains open.

## Recovery

If this change causes a problem, revert its PR, sync the reviewed revert to Base44 and have Rick publish it. The previous approved Main baseline is `fd16238c3ae217f56b797f54ccda341c3214fcba`; retain the builder checkpoint as a second recovery route. Avoid reverting unrelated later work.
