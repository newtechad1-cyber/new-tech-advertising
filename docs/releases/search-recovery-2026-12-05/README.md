# Search recovery repairs — 2026-12-05

This release makes useful existing question pages easier to reach, strengthens their worked examples, repairs video sitemap thumbnails, and gives missing Knowledge Library content an explicit error response.

## Changes

- Add relevant question links on Home, Knowledge Library, Practical AI, AI SEO and Streaming TV pages. React and initial HTML use the same discovery data.
- Improve five existing answers with practical examples, a tool-comparison worksheet and links to existing public case studies. Preserve original publication dates.
- Explain a streaming TV campaign's audience, media-buy checks, customer path and separate delivery/business-response review. Do not invent platform prices or promised outcomes.
- Repair empty video thumbnails using each entry's actual YouTube identity; validate future entries and retain verified original video publication timestamps.
- Show Page Not Found for unknown questions, lessons and collections. Install the platform's prerender-status-code=404 marker and noindex, then clean error metadata on navigation. Generated 404 output carries the marker too.
- Refresh editorial modification dates only for changed pages.

## Validation

- Full offline release gate on the combined source: 591 passed, zero failed.
- Production build: passed; generated initial HTML for 254 public and 1,190 cleanup/alias URLs.
- Production-output checks: 64 passed, zero failed (a subset rerun against the production build, not 64 additional distinct tests).
- Diff whitespace check: passed.
- Browser: desktop answer-card navigation and proof destination verified; mobile at 390 and 375 CSS pixels had no page-width overflow. The comparison table scrolls inside its container.
- Browser: an unknown question displays the 404 screen with noindex and the renderer status marker. Returning home restores public metadata and removes the marker.

The concurrent approved Growth Show 20 / Lesson 8 update is preserved, including its verified full audio and draft-Journal boundary. The sole merge conflict was the Knowledge Library sitemap modification date; the December 5 revision is retained.

## Publication and follow-through

Rick performs the final Base44 Publish → Publish App step. Source checks and a working preview do not establish that the production deployment, genuine Googlebot response, recrawl, canonical selection or traffic have changed.

After publication, verify the live revised pages, sitemap thumbnails and unknown-URL response; inspect/request indexing for the priority answers and check the existing sitemap submission. Recheck Google's canonical choices and search performance after fresh crawls. If arbitrary unknown paths still receive the homepage/HTTP 200 from the platform, continue the existing platform engineering follow-up.