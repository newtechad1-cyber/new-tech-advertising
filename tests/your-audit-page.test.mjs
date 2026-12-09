// The personal audit page linked from Rick's Business Gap Audit emails.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import test from 'node:test';

import { getSeoMetadata } from '../src/config/seoMetadata.js';
import { classifyRoute } from '../src/config/routeGovernance.js';
import { followUpPath } from '../src/lib/contentJourney.js';

const read = (file) => fs.readFileSync(new URL('../' + file, import.meta.url), 'utf8');

test('the audit page is routed, private to search and out of the sitemap', () => {
  assert.match(read('src/config/publicRoutes.js'), /alias\('\/your-audit', YourAudit\)/);
  assert.equal(getSeoMetadata('/your-audit').noIndex, true);
  assert.equal(classifyRoute('/your-audit'), 'noindex');
  assert.doesNotMatch(read('public/sitemap.xml'), /your-audit/);
  assert.match(read('src/pages/YourAudit.jsx'), /<SEOHead[\s\S]*?noIndex/);
});

test('asking a question carries the audit context to the contact form', () => {
  const page = read('src/pages/YourAudit.jsx');
  assert.match(page, /followUpPath\(AUDIT_PAGE_CONTEXT\)/);
  assert.equal(followUpPath({ path: '/your-audit', title: 'Your Business Gap Audit' }),
    '/contact?from=%2Fyour-audit&topic=Your+Business+Gap+Audit#follow-up-request');
  assert.match(page, /to="\/book-call"/);
});

test('the page asks for nothing personal and offers a clear way to stop', () => {
  const page = read('src/pages/YourAudit.jsx');
  assert.doesNotMatch(page, /<form|<input|useSearchParams|location\.search/, 'no form or URL reading on this page');
  assert.match(page, /Reply “stop”/);
  for (const path of page.match(/\/knowledge\/questions\/[a-z0-9-]+/g)) {
    assert.ok(fs.existsSync(new URL('../src/pages' + path + '.jsx', import.meta.url)), path);
  }
});

test('outreach campaign ids survive the site campaign-tag filter', async () => {
  const { safeCampaignValue } = await import('../src/lib/visitorAttribution.js');
  assert.equal(safeCampaignValue('6b181e403166c2a5c240b68a'), '6b181e403166c2a5c240b68a');
  assert.equal(safeCampaignValue('nta_outreach'), 'nta_outreach');
  assert.equal(safeCampaignValue('pat@shop.example'), '', 'an email address is never kept as a tag');
});
