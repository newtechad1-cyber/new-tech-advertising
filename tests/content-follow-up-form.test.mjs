import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { webcrypto } from 'node:crypto';
import vm from 'node:vm';
import test from 'node:test';
import ts from 'typescript';
import * as journey from '../src/lib/contentJourney.js';

const require = createRequire(import.meta.url);
const code = ts.transpileModule(readFileSync('src/pages/Contact.jsx', 'utf8'), {
  compilerOptions: { jsx: ts.JsxEmit.ReactJSX, module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 },
}).outputText;

function harness(invoke, draftQuestion = '', options = {}) {
  const events = [];
  const dispatched = [];
  const effects = [];
  const storageCalls = [];
  const storage = {
    getItem(key) { storageCalls.push(['read', key]); return null; },
    setItem(key, value) { storageCalls.push(['write', key, value]); },
  };
  const slots = [];
  let cursor = 0;
  const state = initial => {
    const index = cursor++;
    if (!(index in slots)) slots[index] = typeof initial === 'function' ? initial() : initial;
    return [slots[index], next => { slots[index] = typeof next === 'function' ? next(slots[index]) : next; }];
  };
  const react = {
    useState: state,
    useEffect(effect) { effects.push(effect); },
    useRef(initial) {
      const index = cursor++;
      if (!(index in slots)) slots[index] = { current: initial };
      return slots[index];
    },
  };
  const search = options.search ?? '?from=%2Fcanon%2Fworking-with-ai&topic=Working+with+AI';
  const hash = options.hash || '';
  const context = {
    exports: {},
    URLSearchParams, Date,
    crypto: Object.hasOwn(options, 'crypto') ? options.crypto : webcrypto,
    localStorage: storage, sessionStorage: storage,
    CustomEvent: class { constructor(type, init) { this.type = type; this.detail = init.detail; } },
    window: { location: { pathname: '/contact', search, href: 'https://newtechadvertising.com/contact' + search }, dispatchEvent(event) { dispatched.push(event); } },
    document: { referrer: '' },
    console: { error() {} },
    require(name) {
      if (name === 'react') return react;
      if (name === 'react/jsx-runtime') return require(name);
      if (name === 'react-router-dom') return { Link: 'a', useLocation: () => ({ search, hash, key: 'contact-1', pathname: '/contact', state: { nta_follow_up_question: draftQuestion } }) };
      if (name === '@/lib/contentJourney') return journey;
      if (name === '@/lib/journeyAnalytics') return { trackJourneyEvent(name, details) { events.push({ name, details }); } };
      if (name === '@/lib/publicVerification') return { invokeVerifiedPublicFunction: invoke };
      return new Proxy({}, { get: (_, key) => String(key) });
    },
  };
  vm.runInNewContext(code, context);
  const render = () => { cursor = 0; return context.exports.default(); };
  return { render, events, effects, storageCalls, dispatched };
}

function nodes(node) {
  if (!node || typeof node !== 'object') return [];
  if (Array.isArray(node)) return node.flatMap(nodes);
  return [node, ...nodes(node.props?.children)];
}
const find = (tree, predicate) => nodes(tree).find(predicate);
const text = node => {
  if (typeof node === 'string' || typeof node === 'number') return String(node);
  if (Array.isArray(node)) return node.map(text).join(' ');
  return node?.props ? text(node.props.children) : '';
};
const submit = tree => find(tree, node => node.type === 'form').props.onSubmit({ preventDefault() {} });

test('Contact provides an in-flow, non-submitting Guide button that preserves the inquiry draft', () => {
  const h = harness(() => { throw new Error('No submission expected'); });
  let tree = h.render();
  const form = find(tree, n => n.type === 'form');
  const launcher = find(tree, n => n.props?.id === 'contact-growth-guide-launcher');
  assert.ok(launcher);
  assert.equal(launcher.type, 'button');
  assert.equal(launcher.props.type, 'button');
  assert.equal(launcher.props['aria-haspopup'], 'dialog');
  assert.match(launcher.props.className, /min-h-11/);
  assert.equal(find(form, n => n.props?.id === 'contact-growth-guide-launcher'), undefined);
  assert.ok(!launcher.props.className.includes('fixed'));
  find(tree, n => n.props?.id === 'contact-message').props.onChange({ target: { value: 'Keep my inquiry' } });
  tree = h.render();
  find(tree, n => n.props?.id === 'contact-growth-guide-launcher').props.onClick();
  assert.equal(h.dispatched.length, 1);
  assert.equal(h.dispatched[0].type, 'nta:open-growth-guide');
  assert.equal(h.dispatched[0].detail.source, 'contact_page');
  assert.equal(find(h.render(), n => n.props?.id === 'contact-message').props.value, 'Keep my inquiry');
});

test('visitor can choose a text reply without being forced to supply email', () => {
  const h = harness(() => { throw new Error('No submission expected'); });
  let tree = h.render();
  find(tree, node => node.props?.name === 'preferred_contact' && node.props.value === 'text').props.onChange();
  tree = h.render();
  assert.equal(find(tree, node => node.props?.id === 'contact-phone').props.required, true);
  assert.equal(find(tree, node => node.props?.id === 'contact-email').props.required, false);
  assert.match(text(tree), /Working with AI/);
});

test('one confirmed submission carries the article and reply preference into Core', async () => {
  let finish;
  const calls = [];
  const h = harness((name, payload) => {
    calls.push({ name, payload });
    return new Promise(resolve => { finish = resolve; });
  });
  let tree = h.render();
  find(tree, node => node.props?.name === 'preferred_contact' && node.props.value === 'text').props.onChange();
  tree = h.render();
  find(tree, node => node.props?.id === 'contact-message').props.onChange({ target: { value: 'Help us improve our follow-up.' } });
  tree = h.render();
  const pending = submit(tree);
  await submit(tree);
  assert.equal(calls.length, 1);
  assert.equal(calls[0].name, 'ntaUnifiedIntake');
  assert.equal(calls[0].payload.raw_payload.preferred_contact, 'text');
  assert.equal(calls[0].payload.raw_payload.content_context.path, '/canon/working-with-ai');
  assert.match(calls[0].payload.notes, /Help us improve our follow-up/);
  finish({ data: { success: true, submission_id: 'mock-submission' } });
  await pending;
  tree = h.render();
  assert.match(text(tree), /Your request is saved/);
  assert.ok(find(tree, node => node.props?.to === '/canon/working-with-ai'));
});

test('an unconfirmed response or failed request preserves the message and displays a useful error', async () => {
  for (const invoke of [
    async () => ({ data: { success: true, accepted: false } }),
    async () => { throw new Error('Connection unavailable. Please call Rick.'); },
  ]) {
    const h = harness(invoke);
    let tree = h.render();
    find(tree, node => node.props?.id === 'contact-message').props.onChange({ target: { value: 'Keep my question.' } });
    await submit(h.render());
    tree = h.render();
    assert.ok(find(tree, node => node.props?.role === 'alert'));
    assert.equal(find(tree, node => node.props?.id === 'contact-message').props.value, 'Keep my question.');
    assert.doesNotMatch(text(tree), /Your request is saved/);
  }
});

test('Contact keeps one request identity through verification cancellation, uncertainty, and edits without automatic retry', async () => {
  const requestId = 'b34567ab-1234-4abc-8def-123456789abc';
  let generated = 0;
  const calls = [];
  const failures = ['Verification cancelled.', 'Response lost.', 'NTA_INTAKE_REQUEST_CONFLICT'];
  const h = harness(async (name, payload) => {
    calls.push({ name, payload });
    throw new Error(failures[calls.length - 1]);
  }, '', { crypto: { randomUUID() { generated++; return requestId; } } });
  let tree = h.render();
  find(tree, node => node.props?.id === 'contact-message').props.onChange({ target: { value: 'Original question.' } });
  tree = h.render();
  assert.equal(generated, 0, 'Rendering and editing do not allocate an inquiry identity');
  await submit(tree);
  assert.equal(calls.length, 1, 'Verification cancellation does not trigger an automatic retry');
  await submit(h.render());
  assert.equal(calls.length, 2, 'An uncertain response does not trigger an automatic retry');
  tree = h.render();
  find(tree, node => node.props?.id === 'contact-message').props.onChange({ target: { value: 'Revised question.' } });
  tree = h.render();
  find(tree, node => node.props?.name === 'preferred_contact' && node.props.value === 'text').props.onChange();
  await submit(h.render());
  assert.equal(generated, 1);
  assert.equal(calls.length, 3);
  assert.ok(calls.every(call => call.payload.intake_request_id === requestId));
  assert.match(calls[2].payload.notes, /Revised question/);
  assert.equal(calls[2].payload.raw_payload.preferred_contact, 'text');
  assert.equal(calls[2].payload.raw_payload.consent_scope, 'Reply to this request; newsletter subscription is separate.');
  tree = h.render();
  assert.equal(find(tree, node => node.props?.id === 'contact-message').props.value, 'Revised question.');
  assert.match(text(find(tree, node => node.props?.role === 'alert')), /could not confirm.*before trying again/);
  assert.doesNotMatch(text(tree), /Your request is saved/);
  assert.deepEqual(h.storageCalls, [], 'Identity and draft stay out of browser storage');
  assert.ok(!JSON.stringify(h.events).includes(requestId), 'Request identity stays out of diagnostics');
});

test('Contact allocates a different identity only after the visitor explicitly starts another saved message', async () => {
  const ids = ['b34567ab-1234-4abc-8def-123456789abc', 'b34567ab-1234-4abc-8def-123456789abd'];
  let generated = 0;
  const calls = [];
  const h = harness(async (name, payload) => {
    calls.push(payload);
    return { data: { success: true, submission_id: 'mock-saved-' + calls.length } };
  }, '', { crypto: { randomUUID() { return ids[generated++]; } } });
  await submit(h.render());
  let tree = h.render();
  assert.match(text(tree), /Your request is saved/);
  assert.equal(generated, 1);
  find(tree, node => /Send Another Message/.test(text(node)) && typeof node.props?.onClick === 'function').props.onClick();
  tree = h.render();
  assert.equal(generated, 1, 'A new identity is generated on submit, not while opening the form');
  await submit(tree);
  assert.deepEqual(calls.map(payload => payload.intake_request_id), ids);
  assert.equal(generated, 2);
  assert.deepEqual(h.storageCalls, []);
});

test('Contact can create a canonical UUID v4 with secure random bytes when randomUUID is unavailable', async () => {
  let entropyCalls = 0;
  const calls = [];
  const h = harness(async (name, payload) => {
    calls.push(payload);
    return { data: { success: true, submission_id: 'mock-fallback' } };
  }, '', { crypto: { getRandomValues(bytes) {
    entropyCalls++;
    assert.equal(bytes.byteLength, 16);
    for (let index = 0; index < bytes.length; index++) bytes[index] = index;
    return bytes;
  } } });
  await submit(h.render());
  assert.equal(entropyCalls, 1);
  assert.equal(calls[0].intake_request_id, '00010203-0405-4607-8809-0a0b0c0d0e0f');
});

test('Contact never submits without secure request identity generation', async () => {
  for (const crypto of [undefined, {}, { getRandomValues() { throw new Error('Entropy unavailable.'); } }]) {
    let calls = 0;
    const h = harness(async () => { calls++; }, 'Keep this draft.', { crypto });
    await submit(h.render());
    const tree = h.render();
    assert.equal(calls, 0);
    assert.equal(find(tree, node => node.props?.id === 'contact-message').props.value, 'Keep this draft.');
    assert.match(text(find(tree, node => node.props?.role === 'alert')), /could not confirm.*before trying again/);
    assert.deepEqual(h.storageCalls, []);
  }
});

test('a question from the Guide is an editable draft, never an automatic submission', () => {
  let submissions = 0;
  const h = harness(() => { submissions++; }, 'How would this work for my office?');
  let tree = h.render();
  assert.equal(submissions, 0);
  assert.equal(find(tree, node => node.props?.id === 'contact-message').props.value, 'How would this work for my office?');
  find(tree, node => node.props?.id === 'contact-message').props.onChange({ target: { value: 'Here is my revised question.' } });
  tree = h.render();
  assert.equal(find(tree, node => node.props?.id === 'contact-message').props.value, 'Here is my revised question.');
  assert.equal(submissions, 0);
});


test('question follow-up targets the form heading and starts measurement only after a visitor changes the form', () => {
  const path = '/knowledge/questions/why-isnt-my-website-generating-leads';
  const link = new URL(journey.followUpPath({ path, title: 'Why isn’t my website generating leads?' }), 'https://newtechadvertising.com');
  const h = harness(() => { throw new Error('No submission expected'); }, '', { search: link.search, hash: link.hash });
  const tree = h.render();
  const heading = find(tree, node => node.props?.id === 'follow-up-request');
  assert.equal(link.hash, '#follow-up-request');
  assert.equal(heading.props.tabIndex, -1);
  const focused = [];
  heading.ref.current = { focus(options) { focused.push(['focus', options]); }, scrollIntoView(options) { focused.push(['scroll', options]); } };
  h.effects.forEach(effect => effect());
  assert.equal(focused.length, 2);
  assert.equal(h.events.length, 0, 'Loading/focusing the form is not a form start');
  const form = find(tree, node => node.type === 'form');
  form.props.onChangeCapture();
  form.props.onChangeCapture();
  assert.deepEqual(JSON.parse(JSON.stringify(h.events)), [
    { name: 'contact_form_started', details: { route: '/contact', source: 'contact_form' } },
    { name: 'website_leads_follow_up_started', details: { route: path, source: 'contact_form' } },
  ]);
});

test('other content paths record a Contact start without manufacturing the website-leads funnel', () => {
  const h = harness(() => { throw new Error('No submission expected'); });
  const tree = h.render();
  find(tree, node => node.type === 'form').props.onChangeCapture();
  assert.deepEqual(h.events.map(e => e.name), ['contact_form_started']);
});


test('the actual question CTA keeps its context, targets the form, and emits only the fixed opened stage', () => {
  const source = ts.transpileModule(readFileSync('src/components/knowledge/ContentNextSteps.jsx', 'utf8'), {
    compilerOptions: { jsx: ts.JsxEmit.ReactJSX, module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 },
  }).outputText;
  const events = [];
  const context = {
    exports: {},
    require(name) {
      if (name === 'react/jsx-runtime') return require(name);
      if (name === 'react-router-dom') return { Link: 'a' };
      if (name === '@/lib/contentJourney') return journey;
      if (name === '@/lib/journeyAnalytics') return { trackJourneyEvent(name, details) { events.push({ name, details }); } };
      return new Proxy({}, { get: (_, key) => String(key) });
    },
  };
  vm.runInNewContext(source, context);
  const path = '/knowledge/questions/why-isnt-my-website-generating-leads';
  const tree = context.exports.ContentNextSteps({ title: 'Why isn’t my website generating leads?', path });
  const link = find(tree, node => typeof node.props?.to === 'string' && node.props.to.startsWith('/contact?'));
  assert.ok(link.props.to.endsWith('#follow-up-request'));
  assert.equal(events.length, 0, 'Rendering the question does not manufacture an opened stage');
  link.props.onClick();
  assert.deepEqual(events.map(event => event.name), ['content_follow_up_opened', 'website_leads_follow_up_opened']);
  assert.equal(events[1].details.route, path);
  assert.doesNotMatch(JSON.stringify(events), /Why isn|topic=/);
});
test('direct Contact diagnostics are fixed, exclude form values, and do not repeat within one request', async () => {
  const h = harness(async () => { throw new Error('Private provider detail'); }, '', { search: '?email=private@example.invalid' });
  let tree = h.render();
  const form = find(tree, n => n.type === 'form');
  form.props.onChangeCapture({ target: { name: 'company_fax' } });
  assert.equal(h.events.length, 0, 'Honeypot changes are not visitor starts');
  form.props.onChangeCapture();
  form.props.onChangeCapture();
  form.props.onInvalidCapture();
  form.props.onInvalidCapture();
  find(tree, n => n.props?.id === 'contact-message').props.onChange({ target: { value: 'Keep private question' } });
  await submit(h.render());
  await submit(h.render());
  tree = h.render();
  assert.deepEqual(h.events.map(e => e.name), ['contact_form_started', 'contact_form_validation_failed', 'contact_form_submit_unconfirmed']);
  assert.ok(h.events.every(e => e.details.route === '/contact' && e.details.source === 'contact_form'));
  assert.doesNotMatch(JSON.stringify(h.events), /Private|private@|Keep private|topic=|email=/);
  assert.equal(find(tree, n => n.props?.id === 'contact-message').props.value, 'Keep private question');
  assert.match(text(find(tree, n => n.props?.role === 'alert')), /could not confirm.*before trying again/);
  assert.doesNotMatch(text(tree), /Your request is saved|Private provider/);
});

test('saved Contact confirmation receives focus and a new message restores form focus and diagnostic guards', async () => {
  const h = harness(async () => ({ data: { success: true, submission_id: 'mock-saved' } }), '', { search: '' });
  let tree = h.render();
  assert.equal(h.events.length, 0);
  await submit(tree);
  tree = h.render();
  const heading = find(tree, n => n.type === 'h2' && text(n) === 'Your request is saved');
  assert.equal(heading.props.tabIndex, -1);
  assert.equal(heading.props['aria-describedby'], 'contact-confirmation-details');
  const focus = [];
  heading.ref.current = { focus() { focus.push('saved'); }, scrollIntoView() {} };
  h.effects.splice(0).forEach(effect => effect());
  assert.deepEqual(focus, ['saved']);
  find(tree, n => /Send Another Message/.test(text(n)) && typeof n.props?.onClick === 'function').props.onClick();
  tree = h.render();
  find(tree, n => n.props?.id === 'follow-up-request').ref.current = { focus() { focus.push('form'); }, scrollIntoView() {} };
  h.effects.splice(0).forEach(effect => effect());
  assert.deepEqual(focus, ['saved', 'form']);
  find(tree, n => n.type === 'form').props.onChangeCapture();
  assert.deepEqual(h.events.map(e => e.name), ['contact_form_started', 'contact_form_started']);
  assert.ok(!h.events.some(e => e.name === 'contact_form_saved'), 'Confirmed-save measurement belongs only to the shared wrapper');
});
