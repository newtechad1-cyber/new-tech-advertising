import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import vm from 'node:vm';
import test from 'node:test';
import ts from 'typescript';
import * as serviceAreaConfig from '../src/config/serviceArea.js';

const read = path => readFile(new URL(`../${path}`, import.meta.url), 'utf8');

// Keep this historical filename so the original coverage inventory is traceable.
// Most cases inspect source; one executes the actual scroll effect in a stub DOM.
// None proves real browser focus, microphone, consent, delivery or retry behavior.
test('homepage source preserves both visitor-chosen Guide entrances and their context', async () => {
  const hero = await read('src/components/home-conversion/HeroSection.jsx');
  const home = await read('src/pages/Home.jsx');
  const guide = await read('src/components/nta-guide/YourDigitalGrowthGuide.jsx');
  assert.match(home, /<HeroSection\s*\/>/);
  assert.match(hero, /to="\/growth-guide" id="homepage-growth-guide-launcher"/);
  assert.match(hero, /Not ready to talk\? Ask Your Digital Growth Guide™/);
  assert.match(hero, /href=\{BOOKING_EXTERNAL_URL\}[^>]*id="homepage-book-conversation"/);
  assert.match(hero, /to="\/free-audit" id="homepage-free-audit"/);
  assert.match(hero, /no call required and no obligation/);
  assert.match(hero, /to="\/contact"/);
  assert.match(hero, /openGrowthGuide\('homepage_question_paths', 'I do not know what to fix first\.'\)/);
  assert.match(hero, /dispatchEvent\(new CustomEvent\('nta:open-growth-guide'/);
  assert.match(hero, /detail: \{ source, \.\.\.\(question \? \{ question \} : \{\}\) \}/);
  assert.match(hero, /trackJourneyEvent\('question_growth_guide_opened'/);
  assert.match(guide, /addEventListener\('nta:open-growth-guide', openGuide\)/);
});

test('Guide source stays visitor-opened and preserves reachable named close and minimize controls', async () => {
  const guide = await read('src/components/nta-guide/YourDigitalGrowthGuide.jsx');
  assert.doesNotMatch(guide, /nta_rick_welcome_seen/);
  assert.doesNotMatch(guide, /WELCOME_SEEN_KEY/);
  assert.match(guide, /\[isOpen, setIsOpen\] = useState\(false\)/);
  assert.match(guide, /\[showHomeWelcome, setShowHomeWelcome\] = useState\(false\)/);
  assert.match(guide, /setShowHomeWelcome\(false\)/);
  assert.match(guide, /sm:w-\[min\(680px,calc\(100vw-2\.5rem\)\)\]/);
  assert.match(guide, /const closeGuide = \(minimize = false\) => \{\s*stopGuideVoice\(\);\s*cancelVoiceInput\(\);\s*if \(minimize\) setIsAvatarMinimized\(true\);\s*setIsOpen\(false\);/);
  assert.match(guide, /onClick=\{\(\) => closeGuide\(\)\}[\s\S]*?aria-label="Close Your Digital Growth Guide"/);
  assert.match(guide, /onClick=\{\(\) => closeGuide\(true\)\}[\s\S]*?aria-label="Minimize Your Digital Growth Guide"/);
});

test('mobile menu source retains keyboard exits and its actual scroll effect releases the lock', async () => {
  const nav = await read('src/components/nav/MarketingNav.jsx');
  assert.match(nav, /id="mobile-main-menu" role="dialog" aria-label="Website menu" aria-modal="true" onKeyDown=\{keepFocusInMobileMenu\}/);
  assert.match(nav, /if \(event\.key === 'Escape'\) \{\s*setMobileOpen\(false\);\s*setMobileExpanded\(null\);\s*mobileToggleRef\.current\?\.focus\(\)/);
  assert.match(nav, /const closeMobile = \(\) => \{\s*setMobileOpen\(false\);\s*setMobileExpanded\(null\);\s*mobileToggleRef\.current\?\.focus\(\)/);
  assert.match(nav, /onClick=\{closeMobile\}/);
  assert.match(nav, /event\.shiftKey && document\.activeElement === first/);
  assert.match(nav, /!event\.shiftKey && document\.activeElement === last/);
  assert.match(nav, /event\.preventDefault\(\);\s*last\.focus\(\)/);
  assert.match(nav, /event\.preventDefault\(\);\s*first\.focus\(\)/);
  const body = nav.match(/useEffect\(\(\) => \{\n(    if \(!mobileOpen\) return;\n    const previousOverflow = document\.body\.style\.overflow;[\s\S]*?)\n  \}, \[mobileOpen\]\);/)?.[1];
  assert.ok(body, 'The actual mobile scroll effect must be located');
  const effect = vm.runInNewContext('(mobileOpen, document) => {\n' + body + '\n}', {}, { timeout: 1000 });
  for (const previousOverflow of ['', 'auto', 'clip']) {
    const classes = new Set();
    const document = { body: { style: { overflow: previousOverflow }, classList: { add: value => classes.add(value), remove: value => classes.delete(value) } } };
    assert.equal(effect(false, document), undefined);
    assert.equal(document.body.style.overflow, previousOverflow, 'A closed menu must not alter another scroll state');
    assert.ok(!classes.has('mobile-nav-open'));
    const cleanup = effect(true, document);
    assert.equal(document.body.style.overflow, 'hidden');
    assert.ok(classes.has('mobile-nav-open'));
    assert.equal(typeof cleanup, 'function');
    cleanup();
    assert.equal(document.body.style.overflow, previousOverflow, 'Cleanup must restore the exact previous scroll state');
    assert.ok(!classes.has('mobile-nav-open'));
  }
});

test('Guide source retains verified response, visible fallback and retry affordances without a silent connect gate', async () => {
  const guide = await read('src/components/nta-guide/YourDigitalGrowthGuide.jsx');
  assert.match(guide, /await invokeVerifiedPublicFunction\('growthGuideChat',/);
  assert.match(guide, /content: buildPublicKnowledgeFallback\(text\)/);
  assert.match(guide, /Retry AI response/);
  assert.match(guide, /const retryAIResponse = async/);
  assert.doesNotMatch(guide, /setAuthStep\('connect'\)/);
  // Presence is not retry correctness. The previously reported repeated-failure
  // concern remains open and needs a separate runtime test and repair decision.
});

test('public guide records and transcribes voice without silently sending it', async () => {
  const guide = await read('src/components/nta-guide/YourDigitalGrowthGuide.jsx');
  const transcriber = await read('base44/functions/transcribeGrowthGuideVoice/entry.ts');
  assert.match(guide, /new MediaRecorder/);
  assert.match(guide, /siteFunctionUrl[\s\S]*transcribeGrowthGuideVoice/);
  assert.match(guide, /directFunctionUrl[\s\S]*transcribeGrowthGuideVoice/);
  assert.match(guide, /method: 'POST'/);
  assert.match(guide, /audio_base64/);
  assert.match(guide, /setInput\(nextInput\)/);
  assert.match(guide, /Ask about growth, websites, AI, trust, or your next step/);
  assert.doesNotMatch(guide, /onstop[\s\S]{0,2000}sendToAgent/);
  assert.match(transcriber, /api\.openai\.com/);
  assert.match(transcriber, /whisper-1/);
  assert.match(transcriber, /MAX_BASE64_LENGTH/);
});

test('public guide makes recording and fresh-session state visible', async () => {
  const guide = await read('src/components/nta-guide/YourDigitalGrowthGuide.jsx');
  assert.match(guide, /Start fresh/);
  assert.match(guide, /Recording ·/);
  assert.match(guide, /audioLevel/);
  assert.match(guide, /Transcript ready below/);
  assert.match(guide, /I’m not detecting sound/);
  assert.doesNotMatch(guide, /scrollQuickActions/);
});

test('the approved confirmation reminder appears beside the primary Guide entrance and preserves human authority', async () => {
  const hero = await read('src/components/home-conversion/HeroSection.jsx');
  const home = await read('src/pages/Home.jsx');
  const faq = await read('src/components/home-conversion/FAQSection.jsx');
  const reminder = 'We’ll confirm what we heard before recommending a next step. You stay in control of important decisions.';
  const position = hero.indexOf(reminder);
  assert.ok(position > hero.indexOf('id="homepage-growth-guide-launcher"'));
  assert.ok(position >= 0 && position < hero.indexOf('Or start with what’s slowing you down.'));
  assert.equal(hero.split(reminder).length - 1, 1);
  assert.match(home, /Owners and responsible people still approve important decisions and promises/);
  assert.match(faq, /We confirm what we heard before recommending a next step/);
});


// Exercise the actual voice handler in a network-free VM. Admin identity here is
// simulated so these checks never use a live Turnstile token or provider account.
function voiceFixture({ providerStatus = 200, providerBody = { text: 'A clear recorded thought.' }, configured = true } = {}) {
  const file = 'base44/functions/transcribeGrowthGuideVoice/entry.ts';
  const script = ts.transpileModule(voiceSource.replace(/^import[^\n]*\n/gm, ''), {
    fileName: file,
    compilerOptions: { target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.CommonJS },
  }).outputText;
  let handler;
  let providerCalls = 0;
  class VoiceTestFile extends Blob {
    constructor(parts, name, options) { super(parts, options); this.name = name; }
  }
  const context = {
    exports: {}, Request, Response, Headers, URL, AbortSignal, Blob, File: VoiceTestFile,
    FormData, Uint8Array, TextDecoder, ReadableStream, atob,
    console: { error() {}, log() {} },
    createClientFromRequest() { return { auth: { async me() { return { role: 'admin' }; } } }; },
    Deno: {
      serve(fn) { handler = fn; },
      env: { get(name) { return name === 'OPENAI_API_KEY' && configured ? 'unit-test-provider-key-not-real' : undefined; } },
    },
    async fetch(url) {
      assert.equal(url, 'https://api.openai.com/v1/audio/transcriptions');
      providerCalls += 1;
      return Response.json(providerBody, { status: providerStatus });
    },
  };
  vm.runInNewContext(script, context);
  assert.equal(typeof handler, 'function');
  const audio = Buffer.alloc(1300, 7).toString('base64');
  const request = (payload = { audio_base64: audio, mime_type: 'audio/webm' }, headers = {}) =>
    new Request('https://newtechadvertising.com/api/voice', {
      method: 'POST',
      headers: { Origin: 'https://newtechadvertising.com', 'Content-Type': 'application/json', ...headers },
      body: JSON.stringify(payload),
    });
  return { handler, request, providerCalls: () => providerCalls };
}
const voiceSource = await read('base44/functions/transcribeGrowthGuideVoice/entry.ts');

test('voice handler rejects oversized declared request before reading or provider use', async () => {
  const fixture = voiceFixture();
  const response = await fixture.handler(fixture.request({}, { 'Content-Length': '9000000' }));
  const payload = await response.json();
  assert.equal(payload.diagnostic_code, 'AUDIO_TOO_LARGE');
  assert.equal(fixture.providerCalls(), 0);
  assert.ok(!('provider_message' in payload));
});

test('voice handler rejects a headerless streamed over-limit body before JSON parsing', async () => {
  const fixture = voiceFixture();
  const stream = new ReadableStream({
    start(controller) { controller.enqueue(new Uint8Array(8_016_385)); controller.close(); },
  });
  const request = new Request('https://newtechadvertising.com/api/voice', {
    method: 'POST',
    headers: { Origin: 'https://newtechadvertising.com', 'Content-Type': 'application/json' },
    body: stream, duplex: 'half',
  });
  const response = await fixture.handler(request);
  assert.equal((await response.json()).diagnostic_code, 'AUDIO_TOO_LARGE');
  assert.equal(fixture.providerCalls(), 0);
});

test('voice handler never reveals provider errors, account state or internal messages', async () => {
  const sensitive = 'Internal provider debug sk-unit-test-only SECRET TRACE; Bearer not-for-public';
  for (const [status, expectedCode] of [[400, 'OPENAI_AUDIO_REJECTED'], [401, 'OPENAI_AUTH_FAILED'], [429, 'OPENAI_RATE_LIMITED'], [500, 'OPENAI_HTTP_500']]) {
    const fixture = voiceFixture({ providerStatus: status, providerBody: { error: { message: sensitive }, trace: sensitive } });
    const response = await fixture.handler(fixture.request());
    assert.equal(response.status, 200, 'existing voice envelope should remain stable');
    const body = await response.json();
    assert.equal(body.diagnostic_code, expectedCode);
    assert.equal(typeof body.error, 'string');
    assert.ok(!('provider_message' in body));
    assert.doesNotMatch(JSON.stringify(body), /Internal provider debug|TRACE|Bearer|SECRET|Base44 secret|sk-unit/);
    assert.equal(fixture.providerCalls(), 1);
  }
});

test('voice handler keeps transcript success and public-safe unconfigured response', async () => {
  const normal = voiceFixture();
  const response = await normal.handler(normal.request());
  assert.equal(response.status, 200);
  const body = await response.json();
  assert.equal(body.transcript, 'A clear recorded thought.');
  assert.equal(normal.providerCalls(), 1);

  const missing = voiceFixture({ configured: false });
  const missingResponse = await missing.handler(missing.request());
  const unavailable = await missingResponse.json();
  assert.equal(unavailable.diagnostic_code, 'OPENAI_KEY_MISSING');
  assert.doesNotMatch(JSON.stringify(unavailable), /OPENAI_API_KEY|Add the|Base44 secret/);
  assert.equal(missing.providerCalls(), 0);
});

test('voice handler responds safely to invalid JSON and unsupported audio', async () => {
  const fixture = voiceFixture();
  const raw = new Request('https://newtechadvertising.com/api/voice', {
    method: 'POST',
    headers: { Origin: 'https://newtechadvertising.com' },
    body: 'not-json',
  });
  const invalid = await fixture.handler(raw);
  assert.equal((await invalid.json()).diagnostic_code, 'REQUEST_DECODING_FAILED');
  const unsupported = await fixture.handler(fixture.request({ audio_base64: '1234', mime_type: 'application/octet-stream' }));
  assert.equal((await unsupported.json()).diagnostic_code, 'AUDIO_FORMAT_UNSUPPORTED');
  assert.equal(fixture.providerCalls(), 0);
});
 
// Execute the visitor entrances with real JSX and isolated React hooks.
// Network and backend clients are intentionally unavailable in this fixture.
function customerEntrance(path) {
  const events = [], slots = [];
  let cursor = 0;
  const jsx = { jsx: (type, props) => ({ type, props }), jsxs: (type, props) => ({ type, props }) };
  const context = {
    exports: {},
    window: { dispatchEvent(event) { events.push(event); } },
    CustomEvent: class { constructor(type, options) { this.type = type; this.detail = options.detail; } },
    require(name) {
      if (name === 'react/jsx-runtime') return jsx;
      if (name === 'react') return { useState(initial) { const index = cursor++; if (!(index in slots)) slots[index] = initial; return [slots[index], value => { slots[index] = value; }]; } };
      if (name === 'react-router-dom') return { Link: 'a' };
      if (name === '@/lib/journeyAnalytics') return { trackJourneyEvent() {} };
      if (name === '@/components/config/bookingConfig') {
        const exports = {};
        vm.runInNewContext(ts.transpileModule(bookingSource, { compilerOptions: { module: ts.ModuleKind.CommonJS } }).outputText, { exports });
        return exports;
      }
      if (name === '@/config/serviceArea') return serviceAreaConfig;
      if (name === 'lucide-react') return new Proxy({}, { get: (_, name) => name });
      if (name.startsWith('@/components/')) return { default: () => null };
      throw new Error('Unexpected dependency: ' + name);
    },
  };
  vm.runInNewContext(ts.transpileModule(path, { compilerOptions: { jsx: ts.JsxEmit.ReactJSX, module: ts.ModuleKind.CommonJS } }).outputText, context);
  return { render(props = {}) { cursor = 0; return context.exports.default(props); }, events };
}
const bookingSource = await read('src/components/config/bookingConfig.jsx');
const entranceNodes = node => !node || typeof node !== 'object' ? [] : Array.isArray(node) ? node.flatMap(entranceNodes) : [node, ...entranceNodes(node.props?.children)];
const entranceFind = (tree, predicate) => entranceNodes(tree).find(predicate);

test('homepage question control opens the Guide immediately and human contact bypasses intake', async () => {
  const h = customerEntrance(await read('src/components/home-conversion/HeroSection.jsx'));
  const tree = h.render();
  const primary = entranceFind(tree, n => n.props?.id === 'homepage-growth-guide-launcher');
  assert.equal(primary.props.to, '/growth-guide', 'A usable public fallback remains');
  let prevented = false;
  primary.props.onClick({ preventDefault() { prevented = true; } });
  assert.equal(prevented, true);
  assert.equal(h.events.length, 1);
  assert.equal(h.events[0].type, 'nta:open-growth-guide');
  assert.equal(h.events[0].detail.source, 'homepage_hero');
  assert.equal(h.events[0].detail.question, undefined, 'Do not invent the visitor question');
  assert.ok(entranceFind(tree, n => n.type === 'a' && n.props.to === '/contact'));
  const booking = entranceFind(tree, n => n.props?.id === 'homepage-book-conversation');
  assert.equal(booking.props.href, 'https://calendar.app.google/p6ieYanvwhixXxZ67');
  assert.equal(booking.props.rel, 'noopener noreferrer');
});

test('question page accepts the actual draft without identity fields or an automatic request', async () => {
  const h = customerEntrance(await read('src/pages/GrowthGuide.jsx'));
  let tree = h.render();
  assert.equal(entranceNodes(tree).filter(n => n.type === 'input').length, 0);
  assert.equal(h.events.length, 0);
  let form = entranceFind(tree, n => n.type === 'form');
  form.props.onSubmit({ preventDefault() {} });
  assert.equal(h.events.length, 0, 'Empty drafts do nothing');
  const field = entranceFind(tree, n => n.type === 'textarea');
  assert.equal(field.props.id, 'guide-starting-question');
  assert.equal(field.props.maxLength, 500);
  assert.ok(entranceFind(tree, n => n.type === 'label' && n.props.htmlFor === field.props.id));
  field.props.onChange({ target: { value: '  Why are my estimates not getting replies?  ' } });
  tree = h.render();
  form = entranceFind(tree, n => n.type === 'form');
  form.props.onSubmit({ preventDefault() {} });
  assert.equal(h.events.length, 1);
  assert.equal(h.events[0].detail.question, 'Why are my estimates not getting replies?');
  assert.equal(h.events[0].detail.path, '/growth-guide');
  assert.equal(h.events[0].detail.source, 'growth_guide_page');
  assert.ok(entranceFind(tree, n => n.type === 'a' && n.props.to === '/contact'));
});

test('first engagement uses the approved calendar and can omit a redundant contact-page link', async () => {
  const h = customerEntrance(await read('src/components/marketing/FirstConversation.jsx'));
  let tree = h.render();
  const calendar = entranceFind(tree, n => n.type === 'a' && n.props.href);
  assert.equal(calendar.props.href, 'https://calendar.app.google/p6ieYanvwhixXxZ67');
  assert.equal(calendar.props.target, '_blank');
  assert.equal(calendar.props.rel, 'noopener noreferrer');
  assert.ok(entranceFind(tree, n => n.type === 'a' && n.props.to === '/contact'));
  tree = h.render({ showContactLink: false });
  assert.equal(entranceFind(tree, n => n.type === 'a' && n.props.to === '/contact'), undefined);
});

test('About offers contact and scheduling without private trial or fabricated live job claims', async () => {
  const about = await read('src/pages/About.jsx');
  assert.match(about, /href=\{BOOKING_EXTERNAL_URL\}/);
  assert.match(about, /to="\/contact"/);
  assert.match(about, /Example video workflow/);
  assert.match(about, /Owner review and approval/);
  assert.doesNotMatch(about, /calendly\.com\/bulldog-tv-sales|start-trial|AI Video Engine — Live|Video ready in ~4 minutes|without manual intervention|I can show you who saw it|cheap client/);
});


test('homepage shows the checked Google review count, linked to the profile, without review schema', async () => {
  const hero = await read('src/components/home-conversion/HeroSection.jsx');
  assert.match(hero, /href=\{NTA_GOOGLE_BUSINESS_PROFILE_URL\}[^>]*id="homepage-google-reviews"/);
  assert.match(hero, /\{NTA_GOOGLE_REVIEWS\.rating\} from \{NTA_GOOGLE_REVIEWS\.count\} Google reviews/);
  assert.ok(Number.isInteger(serviceAreaConfig.NTA_GOOGLE_REVIEWS.count) && serviceAreaConfig.NTA_GOOGLE_REVIEWS.count > 0);
  assert.match(serviceAreaConfig.NTA_GOOGLE_REVIEWS.checkedOn, /^\d{4}-\d{2}-\d{2}$/);
  assert.doesNotMatch(await read('src/components/shared/SEOHead.jsx'), /AggregateRating/);
});
