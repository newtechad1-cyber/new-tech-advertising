import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import vm from 'node:vm';
import test from 'node:test';
import ts from 'typescript';
import { createRequire } from 'node:module';
const nodeRequire = createRequire(import.meta.url);

const read = name => readFileSync(name, 'utf8');
const endpoints = ['growthGuideChat', 'publicationSignup', 'ntaUnifiedIntake', 'startDiscoverySession', 'submitPublicTrialSignup', 'submitRecruitingApplication'];

test('every public write entry uses the same reviewed visitor verification implementation', () => {
  function implementation(name) {
    const file = ts.createSourceFile('entry.ts', read(`base44/functions/${name}/entry.ts`), ts.ScriptTarget.Latest, true);
    return file.statements.filter(node => ts.isFunctionDeclaration(node) && ['verificationSettings', 'publicVerificationConfig', 'verifyPublicRequest'].includes(node.name?.text)).map(node => node.getText(file).replace(/\s+/g, ' ').trim());
  }
  const expected = implementation(endpoints[0]);
  assert.equal(expected.length, 3);
  for (const name of endpoints) assert.deepEqual(implementation(name), expected, name);
});

test('important visitor links resolve to an explicit public route', () => {
  const routeSources = read('src/config/publicRoutes.js') + read('src/App.jsx');
  const aliases = new Set([...routeSources.matchAll(/(?:alias\(|path=)["'](\/[^"']*)/g)].map(m => m[1]));
  aliases.add('/');
  for (const file of ['src/pages/Free-Audit.jsx', 'src/pages/NTAGrowthConversation.jsx', 'src/pages/Contact.jsx', 'src/components/start/StartSuccess.jsx', 'src/components/book-call/BCBookingSection.jsx']) {
    for (const match of read(file).matchAll(/(?:to|href)=["'](\/[^"']*)["']/g)) {
      const target = match[1].split(/[?#]/)[0];
      assert.ok(aliases.has(target), `${file}: ${target} must have a public route`);
    }
  }
});

test('visitor measurement cannot reach a privileged function or interrupt a journey', () => {
  const source = read('src/lib/visitorAttribution.js') + '\n' + read('src/lib/journeyAnalytics.js').replace(/^import[^\n]*\n/gm, '');
  for (const throws of [false, true]) {
    const events = [];
    const context = { exports: {}, URL, URLSearchParams, console: { warn() {} }, sessionStorage: { getItem() { return 'test-session'; } }, location: { hostname: 'newtechadvertising.com', href: 'https://newtechadvertising.com/free-audit', pathname: '/free-audit' },
      base44: { analytics: { track(event) { if (throws) throw new Error('unavailable'); events.push(event); } }, functions: { invoke() { assert.fail('No custom backend write for page measurement'); } } },
      gtag(...args) { events.push(args); },
    };
    vm.runInNewContext(ts.transpileModule(source, { compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 } }).outputText, context);
    context.exports.setPublicMeasurementEligibility(true);
    assert.doesNotThrow(() => context.exports.trackJourneyEvent('page_view'));
    assert.equal(events.filter(Array.isArray).length, 0, 'Journey records must not duplicate RouteMeta GA4 page views');
    assert.doesNotThrow(() => context.exports.trackJourneyEvent('question_path_opened', { source: 'homepage' }));
    assert.equal(events.filter(Array.isArray).length, 1, 'Google custom events survive a Base44 analytics failure');
  }
});

test('growth conversation is one verified submission with visible failure and accurate confirmation', () => {
  const form = read('src/components/start/StartForm.jsx');
  assert.equal([...form.matchAll(/invokeVerifiedPublicFunction\(/g)].length, 1);
  assert.match(form, /invokeVerifiedPublicFunction\('ntaUnifiedIntake'/);
  assert.match(form, /submission_type: 'growth_conversation_request'/);
  assert.match(form, /role="alert"/);
  const success = read('src/components/start/StartSuccess.jsx');
  assert.match(success, /conversation request is in/);
  assert.doesNotMatch(success, /to="\/Login"|tools, and campaign builder are ready|email your login details shortly/);
});

test('all main visitor destinations have a production page', () => {
  for (const route of ['free-audit', 'growth-guide', 'growth-conversation', 'book-call', 'contact', 'better-business-book', 'practical-ai', 'journal', 'work-with-nta', 'start']) {
    assert.ok([`dist/${route}`, `dist/${route}.html`, `dist/${route}/index.html`].some(existsSync), route);
  }
});

test('the public opportunity entrance cannot lead to the Core sign-in page', () => {
  assert.match(read('src/components/nav/MarketingNav.jsx'), /const OPPORTUNITY_HREF = '\/digital-growth-advisor'/);
});

// Execute the real audit form with an in-memory request boundary. No provider,
// verification, email or production entity call is allowed in these cases.
function auditFormHarness(invoke) {
  const slots = [];
  let cursor = 0;
  const calls = [];
  const output = ts.transpileModule(read('src/pages/Free-Audit.jsx'), {
    compilerOptions: { jsx: ts.JsxEmit.ReactJSX, module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 },
  }).outputText;
  const context = { exports: {}, console: { error() {} }, require(name) {
    if (name === 'react') return { useState(initial) {
      const index = cursor++;
      if (!(index in slots)) slots[index] = initial;
      return [slots[index], next => { slots[index] = typeof next === 'function' ? next(slots[index]) : next; }];
    } };
    if (name === 'react/jsx-runtime') return nodeRequire(name);
    if (name === 'react-router-dom') return { Link: 'a' };
    if (name === '@/lib/publicVerification') return { invokeVerifiedPublicFunction: async (...args) => { calls.push(args); return invoke(...args); } };
    if (name === 'sonner') return { toast: { error() {} } };
    if (name === '@/components/ui/input') return { Input: 'input' };
    if (name === '@/components/ui/label') return { Label: 'label' };
    if (name === '@/components/ui/button') return { Button: 'button' };
    return new Proxy({}, { get: (_, key) => String(key) });
  } };
  vm.runInNewContext(output, context);
  const render = () => { cursor = 0; return context.exports.default(); };
  return { render, calls };
}
function auditNodes(node) {
  if (!node || typeof node !== 'object') return [];
  if (Array.isArray(node)) return node.flatMap(auditNodes);
  return [node, ...auditNodes(node.props?.children)];
}
function auditText(node) {
  if (typeof node === 'string' || typeof node === 'number') return String(node);
  if (Array.isArray(node)) return node.map(auditText).join(' ');
  return node?.props ? auditText(node.props.children) : '';
}
const auditField = (tree, id) => auditNodes(tree).find(node => node.props?.id === id);
function filledAudit(h) {
  for (const [id, value] of Object.entries({
    'audit-name': 'Synthetic Visitor', 'audit-business_name': 'Synthetic Service',
    'audit-email': 'audit-form@example.invalid', 'audit-website': 'https://service.example.invalid',
  })) auditField(h.render(), id).props.onChange({ target: { value } });
  return h.render();
}

test('free audit needs one reply method and labels the optional phone and illustrative finding', () => {
  const h = auditFormHarness(() => assert.fail('Rendering must not submit'));
  const tree = h.render();
  assert.equal(auditField(tree, 'audit-email').props.required, true);
  assert.ok(!auditField(tree, 'audit-phone').props.required);
  assert.equal(auditField(tree, 'audit-phone').props['aria-describedby'], 'audit-phone-help');
  assert.match(auditText(tree), /Phone \(optional\)/);
  assert.match(auditText(tree), /Illustrative example: a local service website/);
  assert.equal(h.calls.length, 0);
});

test('free audit submits the unchanged business purpose and website with email and no phone', async () => {
  const h = auditFormHarness(async () => ({ data: { success: true, audit_delivery_status: 'accepted' } }));
  const tree = filledAudit(h);
  await auditNodes(tree).find(node => node.type === 'form').props.onSubmit({ preventDefault() {} });
  assert.equal(h.calls.length, 1);
  const [name, payload] = h.calls[0];
  assert.equal(name, 'ntaUnifiedIntake');
  assert.equal(payload.submission_type, 'free_audit_request');
  assert.equal(payload.source_page, '/free-audit');
  assert.equal(payload.email, 'audit-form@example.invalid');
  assert.equal(payload.phone, '');
  assert.equal(payload.website, 'https://service.example.invalid');
  assert.match(auditText(h.render()), /We Received Your Audit Request/);
  assert.doesNotMatch(auditText(h.render()), /in your inbox|email was delivered/i);
  assert.equal(auditNodes(h.render()).filter(node => node.type === 'form').length, 0);
});

test('a failed audit request retains entered email and the optional phone', async () => {
  const h = auditFormHarness(async () => { throw new Error('Synthetic request unavailable.'); });
  filledAudit(h);
  auditField(h.render(), 'audit-phone').props.onChange({ target: { value: '5550100101' } });
  const tree = h.render();
  await auditNodes(tree).find(node => node.type === 'form').props.onSubmit({ preventDefault() {} });
  const after = h.render();
  assert.equal(h.calls[0][1].phone, '5550100101');
  assert.equal(auditField(after, 'audit-email').props.value, 'audit-form@example.invalid');
  assert.equal(auditField(after, 'audit-phone').props.value, '5550100101');
  assert.ok(auditNodes(after).some(node => node.props?.role === 'alert'));
});

