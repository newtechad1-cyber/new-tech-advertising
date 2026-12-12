import assert from 'node:assert/strict';
import test from 'node:test';
import { readFile } from 'node:fs/promises';

// Money Maker plan, move 3 (approved by Rick 2026-12-12): keep the free audit
// form short. Four required fields plus optional phone; the hidden spam trap stays.
test('free audit form asks only what the audit needs and accepts a bare domain', async () => {
  const src = await readFile('src/pages/Free-Audit.jsx', 'utf8');
  const visibleInputs = [...src.matchAll(/<Input\b[^>]*\bid="audit-([a-z_]+)"/g)].map(m => m[1]);
  assert.deepEqual(visibleInputs, ['name', 'business_name', 'email', 'phone', 'website']);
  assert.match(src, /id="company_url" name="company_url"/, 'hidden spam trap must remain');
  assert.match(src, /id="audit-website"[^>]*type="text"|type="text" inputMode="url" id="audit-website"/);
  assert.match(src, /website: normalizeWebsite\(form\.website\)/);
  const fn = src.match(/const normalizeWebsite = \(value\) => \{([\s\S]*?)\n  \};/)[1];
  const normalizeWebsite = new Function('value', fn);
  assert.equal(normalizeWebsite('smithplumbing.com'), 'https://smithplumbing.com');
  assert.equal(normalizeWebsite(' http://a.com '), 'http://a.com');
  assert.equal(normalizeWebsite(''), '');
});
