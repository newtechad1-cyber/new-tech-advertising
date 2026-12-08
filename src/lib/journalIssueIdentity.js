// Journal issue pages share a topic and often a title with the lesson they
// summarize. Search titles carry the issue number so the lesson stays the page
// that answers the question and the Journal page reads as the weekly edition.
export function journalSearchTitle(issueNumber, title) {
  const clean = String(title || '').replace(/^NTA Journal\s*#\d+\s*[:—–-]\s*/i, '').trim();
  if (/^Issue\s+\d+/i.test(clean)) return 'NTA Journal ' + clean;
  return Number.isInteger(issueNumber) ? 'NTA Journal #' + issueNumber + ': ' + clean : clean;
}

export function isJournalFollowUp(issue) {
  return issue?.series === 'NTA Journal Follow-up';
}

export function journalIssueKey(issue) {
  return isJournalFollowUp(issue) ? `follow-up:${issue.slug}` : `issue:${issue.issue_number}`;
}

// Saved records are the editing authority; fallbacks never replace them.
// A follow-up shares its weekly number but retains its own delivery identity.
export function mergeJournalEditions(seeds, records) {
  const byKey = new Map(seeds.map(issue => [journalIssueKey(issue), issue]));
  const saved = new Map();
  for (const issue of records || []) {
    if (issue.status === 'Archived' || issue.series === 'Duplicate - Archived') continue;
    const key = journalIssueKey(issue);
    const existing = saved.get(key);
    if (!existing || (issue.status === 'Published' && existing.status !== 'Published')) {
      saved.set(key, issue);
    }
  }
  for (const [key, issue] of saved) byKey.set(key, issue);
  return Array.from(byKey.values()).sort((a, b) =>
    (b.issue_number || 0) - (a.issue_number || 0) || Number(isJournalFollowUp(a)) - Number(isJournalFollowUp(b))
  );
}

// Public readers do not receive editorial fields such as the email subject.
// Identify complete weekly editions using their published, reader-facing content.
export function getPublicJournalArchive(journals = []) {
  const canonical = (journals || [])
    .filter(issue =>
      issue.status === 'Published' &&
      !isJournalFollowUp(issue) &&
      Number.isInteger(issue.issue_number) &&
      issue.issue_number >= 1 &&
      issue.date >= '2026-07-28' &&
      Boolean(issue.from_ricks_desk?.trim())
    )
    .sort((a, b) => {
      const numberOrder = b.issue_number - a.issue_number;
      if (numberOrder) return numberOrder;
      const aCanonical = a.slug?.startsWith(`issue-${a.issue_number}-`) ? 1 : 0;
      const bCanonical = b.slug?.startsWith(`issue-${b.issue_number}-`) ? 1 : 0;
      return bCanonical - aCanonical || (b.date || '').localeCompare(a.date || '');
    });

  return canonical.filter((issue, index, all) =>
    all.findIndex(candidate => candidate.issue_number === issue.issue_number) === index
  );
}

export function getJournalLessonPath(issue) {
  if (!issue?.cta_url) return null;
  try {
    const url = new URL(issue.cta_url, 'https://newtechadvertising.com');
    if (url.origin !== 'https://newtechadvertising.com' ||
        !/^\/(?:canon|knowledge)\//.test(url.pathname)) return null;
    return url.pathname + url.search + url.hash;
  } catch {
    return null;
  }
}

export function mergePublicJournalIssues(entities, seeds) {
  const byIssue = new Map(seeds.map(issue => [journalIssueKey(issue), issue]));
  for (const issue of entities || []) {
    if (!(issue?.from_ricks_desk || issue?.what_we_built || issue?.what_we_learned || issue?.what_it_means_for_your_business || issue?.this_weeks_challenge)) continue;
    const key = journalIssueKey(issue);
    const existing = byIssue.get(key);
    const issueTime = Date.parse(issue.date || issue.created_date || '1970-01-01');
    const existingTime = Date.parse(existing?.date || existing?.created_date || '1970-01-01');
    if (!existing || (issue.status === 'Published' && issueTime >= existingTime)) {
      byIssue.set(key, issue);
    }
  }
  return Array.from(byIssue.values());
}

// An exact unpublished slug must not borrow a legacy issue with the same number.
// Legacy numeric aliases still resolve when no exact editorial identity is known.
export function resolvePublishedJournalIssue(published, slug, knownIssues = []) {
  const exact = published.find(item => item.slug === slug && item.status === 'Published');
  if (exact) return exact;
  if (knownIssues.some(item => item.slug === slug && item.status !== 'Published')) return null;
  if (slug?.endsWith('-follow-up')) return null;
  const match = slug?.match(/^issue-(\d+)/);
  if (!match) return null;
  const issueNumber = Number.parseInt(match[1], 10);
  return published.find(item => item.status === 'Published' && item.issue_number === issueNumber && !isJournalFollowUp(item)) || null;
}
