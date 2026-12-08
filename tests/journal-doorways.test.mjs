// The weekly topic system: a lesson is the page that answers the question,
// the Journal issue and the Growth Show video point to it with their own
// titles, and every reader who arrives on a lesson, question or Journal page
// can subscribe to the Journal (Journal permission, synced to Brevo).
import assert from 'node:assert/strict';
import fs from 'node:fs';
import test from 'node:test';
import { getSeoMetadata, growthShowSearchTitle } from '../src/config/seoMetadata.js';
import { journalSearchTitle } from '../src/lib/journalIssueIdentity.js';

const read = (file) => fs.readFileSync(new URL('../' + file, import.meta.url), 'utf8');
const LESSON = '/knowledge/what-a-lifetime-in-business-taught-me/a-good-conversation-is-only-the-beginning';

test("today's lesson searches as a question while its approved title stays on the page", async () => {
  const { lifetimeBusinessLesson8: lesson } = await import('../src/data/lifetimeBusinessLesson8.js');
  assert.equal(lesson.title, 'A Good Conversation Is Only the Beginning');
  assert.equal(lesson.searchTitle, 'How to Get Useful Client Feedback');
  const metadata = getSeoMetadata(LESSON);
  assert.equal(metadata.title, 'How to Get Useful Client Feedback | NTA Knowledge Library');
  assert.ok(metadata.title.length <= 60);
  assert.equal(metadata.noIndex, false);
});

test('Journal and Growth Show pages do not share the lesson title', () => {
  assert.equal(journalSearchTitle(19, 'I Still Have to Remind Myself to Ask First'), 'NTA Journal #19: I Still Have to Remind Myself to Ask First');
  assert.equal(journalSearchTitle(9, 'NTA Journal #9: Start With the Work, Then Choose the AI'), 'NTA Journal #9: Start With the Work, Then Choose the AI');
  assert.equal(journalSearchTitle(14, 'Issue 14 Follow-up: The Growth Show Is Ready'), 'NTA Journal Issue 14 Follow-up: The Growth Show Is Ready');
  assert.equal(growthShowSearchTitle('The Person Behind the AI Matters | NTA Growth Show 17'), 'Video: The Person Behind the AI Matters | NTA Growth Show');
  const video = getSeoMetadata('/growth-show/a-good-conversation-is-only-the-beginning');
  assert.equal(video.title, 'Video: A Good Conversation Is Only the Beginning | NTA Growth Show');
  assert.equal(video.noIndex, false, 'the video page stays in search; it is the video version of the lesson');
  assert.notEqual(video.title.split(' | ')[0], getSeoMetadata(LESSON).title.split(' | ')[0]);
  assert.match(read('src/pages/JournalIssueView.jsx'), /title=\{journalSearchTitle\(issue\.issue_number, issue\.title\)\}/);
  assert.match(read('scripts/generate-seo-pages.mjs'), /title: journalSearchTitle\(issue\.issueNumber, issue\.title\)/);
});

test('every lesson, question and Journal page ends with a Journal signup that records Journal permission', () => {
  const nextSteps = read('src/components/knowledge/ContentNextSteps.jsx');
  assert.match(nextSteps, /<JournalSignupForm/);
  assert.match(nextSteps, /source="knowledge_page_journal_signup"/);
  const form = read('src/components/newsletter/JournalSignupForm.jsx');
  assert.match(form, /publication_tag: 'nta-journal'/, 'Journal tag gives Journal consent and the Brevo sync');
  assert.match(form, /type="checkbox"\s+required/, 'explicit consent checkbox');
  assert.match(form, /honeypot/);
  assert.match(read('src/components/newsletter/NewsletterFooterSection.jsx'), /JournalSignupForm/);
  assert.doesNotMatch(read('src/components/newsletter/NewsletterFooterSection.jsx'), /Stay Ahead of the Curve/);
  const backend = read('base44/functions/publicationSignup/entry.ts');
  assert.match(backend, /journal_consent_status: isJournalSignup \? 'confirmed'/);
  assert.match(backend, /syncJournalSubscriber/);
});
