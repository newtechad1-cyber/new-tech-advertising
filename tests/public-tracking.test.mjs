import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';
import test from 'node:test';
import ts from 'typescript';

function fixture(options = {}) {
  const google = [];
  const commands = [];
  const scripts = [];
  const base = [];
  const values = new Map();
  const listeners = new Map();
  const url = new URL(options.href || 'https://newtechadvertising.com/?utm_source=facebook&utm_medium=social&utm_campaign=november_2026');
  const context = vm.createContext({
    exports: {}, URL, URLSearchParams, Date, console: { warn() {} },
    location: { hostname: url.hostname, href: url.href, pathname: url.pathname },
    document: {
      referrer: options.referrer ?? 'https://www.facebook.com/?private=hidden',
      head: { appendChild(element) { scripts.push(element); } },
      createElement(tag) { return { tag, setAttribute(name, value) { this[name] = value; } }; },
      addEventListener(name, handler) { listeners.set(name, handler); },
      removeEventListener(name, handler) { if (listeners.get(name) === handler) listeners.delete(name); },
    },
    sessionStorage: {
      getItem(key) { if (options.storageBlocked) throw new Error('Storage disabled'); return values.get(key) || null; },
      setItem(key, value) { if (options.storageBlocked) throw new Error('Storage disabled'); values.set(key, value); },
      removeItem(key) { if (options.storageBlocked) throw new Error('Storage disabled'); values.delete(key); },
    },
    base44: { analytics: { track(value) { base.push(value); if (options.baseThrows) throw new Error('Unavailable'); } } },
    dataLayer: options.dataLayer || [],
    ['ga-disable-G-147H1M41PT']: options.preExistingOptOut === true,
    gtag(...args) { commands.push(args); if (args[0] === 'event') google.push(args); if (options.googleThrows) throw new Error('Unavailable'); },
  });
  function load(path) {
    context.exports = {};
    const source = readFileSync(path, 'utf8').replace(/^import[^\n]*\n/gm, '');
    vm.runInContext(ts.transpileModule(source, { compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 } }).outputText, context);
    return context.exports;
  }
  const attribution = load('src/lib/visitorAttribution.js');
  context.PUBLIC_GA_MEASUREMENT_ID = attribution.PUBLIC_GA_MEASUREMENT_ID;
  if (options.initializeEligibility !== false) attribution.setPublicMeasurementEligibility(true);
  const tracking = load('src/lib/publicTracking.js');
  const journey = load('src/lib/journeyAnalytics.js');
  return {
    attribution, tracking, journey, google, commands, scripts, base, values, listeners, context,
    go(href) { const next = new URL(href); context.location.href = next.href; context.location.pathname = next.pathname; context.location.hostname = next.hostname; },
  };
}

test('manual pageviews count once per navigation while internal journey records are preserved', () => {
  const f = fixture();
  const home = { navigationKey: 'home-1', pathname: '/', title: 'NTA' };
  assert.equal(f.tracking.trackPublicPageView(home), true);
  assert.equal(f.tracking.trackPublicPageView(home), false);
  f.journey.trackJourneyEvent('page_view', { route: '/', step: 'homepage' });
  assert.equal(f.google.length, 1);
  assert.equal(f.base.length, 1);
  f.go('https://newtechadvertising.com/regional-account-manager');
  f.tracking.trackPublicPageView({ navigationKey: 'regional-1', pathname: '/regional-account-manager', title: 'Opportunity' });
  f.journey.trackJourneyEvent('page_view', { route: '/regional-account-manager' });
  assert.equal(f.google.length, 2);
  assert.equal(f.base.length, 2);
  f.go('https://newtechadvertising.com/');
  f.tracking.trackPublicPageView({ ...home, navigationKey: 'home-2' });
  assert.equal(f.google.length, 3, 'A genuine return to the homepage is a new page view');
});

test('SPA pageviews report the previous public page and remove arbitrary query text', () => {
  const f = fixture({ href: 'https://newtechadvertising.com/?utm_source=facebook&email=private@example.invalid', referrer: 'https://search.example/results?q=private' });
  f.tracking.trackPublicPageView({ navigationKey: 'a', pathname: '/', title: 'NTA' });
  assert.equal(f.google[0][2].page_referrer, 'https://search.example');
  assert.equal(f.google[0][2].page_location, 'https://newtechadvertising.com/?utm_source=facebook');
  f.go('https://newtechadvertising.com/contact?message=private');
  f.tracking.trackPublicPageView({ navigationKey: 'b', pathname: '/contact', title: 'Contact' });
  assert.equal(f.google[1][2].page_referrer, 'https://newtechadvertising.com/?utm_source=facebook');
  assert.equal(f.google[1][2].page_location, 'https://newtechadvertising.com/contact');
});

test('preview and noindex routes do not produce public pageviews', () => {
  const preview = fixture({ href: 'https://preview-sandbox.example/contact' });
  assert.equal(preview.tracking.trackPublicPageView({ navigationKey: 'a', pathname: '/contact', title: 'Preview' }), false);
  const internal = fixture({ href: 'https://newtechadvertising.com/admin' });
  assert.equal(internal.tracking.trackPublicPageView({ navigationKey: 'a', pathname: '/admin', title: 'Admin', noIndex: true }), false);
  assert.equal(preview.google.length + internal.google.length, 0);
});

test('campaign and referrer survive untagged navigation into an inquiry without mutating the form', () => {
  const f = fixture();
  f.attribution.captureVisitorAttribution();
  f.go('https://newtechadvertising.com/contact');
  const payload = { submission_type: 'contact', notes: 'Private inquiry', raw_payload: { utm_source: '', content_topic: 'Practical AI' } };
  const prepared = f.attribution.withVisitorAttribution(payload);
  assert.equal(prepared.source_campaign, 'november_2026');
  assert.equal(prepared.raw_payload.utm_source, 'facebook');
  assert.equal(prepared.raw_payload.utm_medium, 'social');
  assert.equal(prepared.raw_payload.landing_page, 'https://newtechadvertising.com/');
  assert.equal(prepared.raw_payload.referrer, 'https://www.facebook.com');
  assert.equal(prepared.raw_payload.content_topic, 'Practical AI');
  assert.equal(prepared.notes, payload.notes);
  assert.equal(payload.raw_payload.utm_source, '');
  assert.equal('source_campaign' in payload, false);
});

test('new tagged visits replace the campaign as a unit and idle expiry removes the old campaign', () => {
  const f = fixture({ href: 'https://newtechadvertising.com/?utm_source=facebook&utm_campaign=november&utm_content=video_1' });
  const now = Date.now();
  f.attribution.captureVisitorAttribution(now);
  f.go('https://newtechadvertising.com/knowledge?utm_source=google&utm_medium=cpc');
  const next = f.attribution.captureVisitorAttribution(now + 100);
  assert.equal(next.utm_source, 'google');
  assert.equal(next.utm_campaign, undefined);
  assert.equal(next.utm_content, undefined);
  f.go('https://newtechadvertising.com/contact');
  const expired = f.attribution.captureVisitorAttribution(now + 31 * 60 * 1000);
  assert.equal(expired.utm_source, undefined);
  assert.equal(expired.landing_page, 'https://newtechadvertising.com/contact');
});

test('unsafe campaign labels and arbitrary URL fields are excluded', () => {
  const f = fixture({ href: 'https://newtechadvertising.com/contact?utm_source=private%40example.invalid&utm_medium=https%3A%2F%2Fexample.com&utm_campaign=641-420-8816&utm_content=video_2&email=private%40example.invalid' });
  const record = f.attribution.captureVisitorAttribution();
  assert.equal(record.utm_source, undefined);
  assert.equal(record.utm_medium, undefined);
  assert.equal(record.utm_campaign, undefined);
  assert.equal(record.utm_content, 'video_2');
  assert.equal(f.attribution.safePublicPageUrl(), 'https://newtechadvertising.com/contact?utm_content=video_2');
  assert.equal(f.attribution.safeReferrerOrigin('javascript:alert(1)'), '');
});

test('blocked or malformed session storage does not block forms', () => {
  for (const storageBlocked of [false, true]) {
    const f = fixture({ storageBlocked });
    f.values.set('nta_public_attribution_v1', '{broken JSON');
    assert.doesNotThrow(() => f.attribution.captureVisitorAttribution());
    f.go('https://newtechadvertising.com/contact');
    assert.equal(f.attribution.withVisitorAttribution({}).raw_payload.utm_source, 'facebook');
  }
});

test('contact and booking links count intent without recipient, message or destination details', () => {
  const f = fixture();
  const cleanup = f.tracking.installPublicIntentTracking();
  const links = [
    ['tel:+16414208816', 'contact_click', 'phone'],
    ['sms:+16414208816?body=Private%20question', 'contact_click', 'sms'],
    ['mailto:info@newtechadvertising.com?subject=Private', 'contact_click', 'email'],
    ['https://calendar.app.google/p6ieYanvwhixXxZ67', 'booking_click', undefined],
  ];
  for (const [href, eventName, method] of links) {
    const anchor = { getAttribute() { return href; } };
    f.listeners.get('click')({ target: { closest() { return anchor; } }, button: 0, isTrusted: true });
    const event = f.google.at(-1);
    assert.equal(event[1], eventName);
    assert.equal(event[2].interaction, 'intent');
    assert.equal(event[2].contact_method, method);
  }
  assert.equal(f.base.length, 4);
  assert.equal(f.google.length, 4);
  assert.doesNotMatch(JSON.stringify(f.google), /16414208816|Private|info@|p6ieYan/);
  cleanup();
  assert.equal(f.listeners.size, 0);
});

test('cancelled, synthetic and unrelated link clicks are ignored', () => {
  const f = fixture();
  f.tracking.installPublicIntentTracking();
  for (const extra of [{ defaultPrevented: true }, { isTrusted: false }, { button: 2 }]) {
    f.listeners.get('click')({ target: { closest() { return { getAttribute() { return 'tel:+15555555555'; } }; } }, ...extra });
  }
  assert.equal(f.tracking.contactIntentFromHref('https://calendar.app.google/not-the-booking-link'), null);
  assert.equal(f.tracking.contactIntentFromHref('/knowledge'), null);
  assert.equal(f.google.length, 0);
});

test('analytics failures never prevent navigation or another destination from recording', () => {
  for (const options of [{ baseThrows: true }, { googleThrows: true }]) {
    const f = fixture(options);
    f.tracking.installPublicIntentTracking();
    assert.doesNotThrow(() => f.listeners.get('click')({ target: { closest() { return { getAttribute() { return 'mailto:info@newtechadvertising.com'; } }; } }, button: 0 }));
    assert.equal(f.base.length, 1);
    assert.equal(f.google.length, 1);
    assert.doesNotThrow(() => f.journey.trackJourneyEvent('question_path_opened', { source: 'homepage' }));
  }
});

test('an excluded route keeps this document opted out; a fresh eligible document resumes measurement', () => {
  const f = fixture();
  const home = { navigationKey: 'home-1', pathname: '/', title: 'NTA' };
  f.tracking.trackPublicPageView(home);
  f.go('https://newtechadvertising.com/missing-page');
  f.tracking.trackPublicPageView({ navigationKey: 'missing-1', pathname: '/missing-page', title: 'Not found', noIndex: true });
  assert.equal(f.google.length, 1);
  f.go('https://newtechadvertising.com/');
  assert.equal(f.tracking.trackPublicPageView(home), false);
  assert.equal(f.google.length, 1);
  const fresh = fixture();
  assert.equal(fresh.tracking.trackPublicPageView(home), true);
  assert.equal(fresh.google.length, 1);
});

test('all custom GA event paths receive sanitized location and referrer context', () => {
  const f = fixture({ href: 'https://newtechadvertising.com/contact?email=private@example.invalid&utm_source=facebook', referrer: 'https://search.example/?q=private_message' });
  f.tracking.trackPublicPageView({ navigationKey: 'a', pathname: '/contact', title: 'Contact' });
  f.journey.trackJourneyEvent('question_path_opened', { source: 'homepage' });
  f.tracking.installPublicIntentTracking();
  f.listeners.get('click')({ target: { closest() { return { getAttribute() { return 'mailto:info@newtechadvertising.com?subject=private_message'; } }; } } });
  for (const event of f.google) {
    assert.equal(event[2].page_location, 'https://newtechadvertising.com/contact?utm_source=facebook');
    assert.equal(event[2].page_referrer, 'https://search.example');
  }
  assert.doesNotMatch(JSON.stringify(f.google), /private|email=/);
});

test('direct first visits keep an empty referrer and path normalization never changes the public origin', () => {
  const f = fixture({ href: 'https://newtechadvertising.com/contact', referrer: '' });
  f.tracking.trackPublicPageView({ navigationKey: 'direct', pathname: '/contact', title: 'Contact' });
  assert.equal(f.google[0][2].page_referrer, '');
  assert.equal(f.attribution.safePublicPageUrl(''), '');
  assert.equal(f.attribution.safePublicPageUrl('https://newtechadvertising.com//example.com/path'), 'https://newtechadvertising.com//example.com/path');
});


test('GA bootstrap is absent from HTML and begins once only for an eligible public route', () => {
  const html = readFileSync('index.html', 'utf8');
  assert.doesNotMatch(html, /googletagmanager\.com\/gtag\/js|gtag\('config'/);
  for (const options of [
    { href: 'https://newtechadvertising.com/AdminAccess', noIndex: true },
    { href: 'https://newtechadvertising.com/admin/ai-workforce', noIndex: true },
    { href: 'https://preview.base44.app/knowledge/questions/why-isnt-my-website-generating-leads' },
    { href: 'https://newtechadvertising.com/contact?nta_internal_test=1' },
  ]) {
    const f = fixture({ ...options, initializeEligibility: false });
    f.tracking.trackPublicPageView({ navigationKey: 'excluded', pathname: new URL(options.href).pathname, title: 'Excluded', noIndex: options.noIndex });
    f.journey.trackJourneyEvent('question_path_opened');
    assert.equal(f.scripts.length, 0);
    assert.equal(f.commands.length, 0);
    assert.equal(f.base.length, 0);
  }
  const f = fixture({ initializeEligibility: false });
  f.journey.trackJourneyEvent('question_path_opened');
  assert.equal(f.commands.length, 0, 'No custom events before route eligibility');
  const page = { navigationKey: 'public', pathname: '/', title: 'NTA' };
  f.tracking.trackPublicPageView(page);
  f.tracking.trackPublicPageView(page);
  assert.equal(f.scripts.length, 1);
  assert.equal(f.commands.filter(command => command[0] === 'config').length, 1);
  assert.equal(f.commands.find(command => command[0] === 'config')[2].send_page_view, false);
  assert.equal(f.google.filter(event => event[1] === 'page_view').length, 1);
});

test('route suppression never clears an opt-out and preserves the existing consent queue', () => {
  const queue = [['consent', 'default', { analytics_storage: 'denied' }]];
  const optedOut = fixture({ preExistingOptOut: true, dataLayer: queue });
  optedOut.tracking.trackPublicPageView({ navigationKey: 'a', pathname: '/', title: 'NTA' });
  optedOut.go('https://newtechadvertising.com/AdminAccess');
  optedOut.tracking.trackPublicPageView({ navigationKey: 'b', pathname: '/AdminAccess', title: 'Excluded', noIndex: true });
  optedOut.go('https://newtechadvertising.com/contact');
  optedOut.tracking.trackPublicPageView({ navigationKey: 'c', pathname: '/contact', title: 'Contact' });
  assert.equal(optedOut.context['ga-disable-G-147H1M41PT'], true);
  assert.equal(optedOut.scripts.length, 0);
  assert.equal(optedOut.context.dataLayer, queue);
  assert.deepEqual(queue, [['consent', 'default', { analytics_storage: 'denied' }]]);

  const f = fixture({ dataLayer: queue });
  f.tracking.trackPublicPageView({ navigationKey: 'a', pathname: '/', title: 'NTA' });
  f.go('https://newtechadvertising.com/AdminAccess');
  f.journey.trackJourneyEvent('question_path_opened');
  assert.equal(f.google.length, 1, 'A changed route cannot reuse the previous route eligibility');
  f.tracking.trackPublicPageView({ navigationKey: 'b', pathname: '/AdminAccess', title: 'Excluded', noIndex: true });
  assert.equal(f.context['ga-disable-G-147H1M41PT'], true);
  f.go('https://newtechadvertising.com/contact');
  f.tracking.trackPublicPageView({ navigationKey: 'c', pathname: '/contact', title: 'Contact' });
  assert.equal(f.context['ga-disable-G-147H1M41PT'], true);
  assert.equal(f.scripts.length, 1);
  assert.equal(f.google.length, 1);
  assert.equal(f.context.dataLayer, queue);
  assert.equal(f.commands.some(command => command[0] === 'consent'), false, 'No consent grant or replacement');
});

test('internal QA exclusion survives navigation and explicit clearing takes effect on a fresh document', () => {
  for (const storageBlocked of [false, true]) {
    const f = fixture({ href: 'https://newtechadvertising.com/knowledge?nta_internal_test=1', storageBlocked });
    f.tracking.trackPublicPageView({ navigationKey: 'a', pathname: '/knowledge', title: 'Library' });
    f.go('https://newtechadvertising.com/contact');
    f.tracking.trackPublicPageView({ navigationKey: 'b', pathname: '/contact', title: 'Contact' });
    f.journey.trackJourneyEvent('website_leads_follow_up_started');
    assert.equal(f.commands.length, 0);
    assert.equal(f.base.length, 0);
    f.go('https://newtechadvertising.com/contact?nta_internal_test=0');
    f.tracking.trackPublicPageView({ navigationKey: 'c', pathname: '/contact', title: 'Contact' });
    assert.equal(f.google.length, 0, 'Clearing the session flag never overrides a document opt-out');
    const fresh = fixture({ href: 'https://newtechadvertising.com/contact?nta_internal_test=0', storageBlocked });
    fresh.tracking.trackPublicPageView({ navigationKey: 'fresh', pathname: '/contact', title: 'Contact' });
    assert.equal(fresh.google.length, 1);
    assert.equal(fresh.google[0][2].page_location, 'https://newtechadvertising.com/contact');
  }
});


function legacyLandingTracker(f) {
  f.context.window = f.context;
  const source = readFileSync('src/components/analytics/trackingUtils.jsx', 'utf8').replace(/^import[^\n]*\n/gm, '');
  const compiled = ts.transpileModule(source, { compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 } }).outputText;
  return vm.runInContext('(() => { const exports = {};\n' + compiled + '\nreturn exports; })()', f.context);
}

test('legacy landing measurement excludes inquiry identity and arbitrary URL fields', async () => {
  const f = fixture({ href: 'https://newtechadvertising.com/ai-advertising?utm_source=facebook&email=private%40example.invalid&utm_term=private%40example.invalid', storageBlocked: true, baseThrows: true });
  const legacy = legacyLandingTracker(f);
  await legacy.trackEvent('lead_submit', { selected_service: 'complete-marketing', business_name: 'Private Company', email: 'private@example.invalid', notes: 'Private message' });
  assert.equal(f.base.length, 1);
  assert.equal(f.google.length, 1, 'a failed optional Base44 event cannot prevent GA from recording');
  assert.equal(f.google[0][2].selected_service, 'complete-marketing');
  assert.equal(f.google[0][2].page_location, 'https://newtechadvertising.com/ai-advertising?utm_source=facebook');
  assert.equal(f.google[0][2].utm_source, 'facebook');
  assert.doesNotMatch(JSON.stringify([f.base, f.google]), /private|business_name|email=|notes|utm_term/i);
});

test('legacy landing events honor preview, noindex, explicit test, and existing opt-out exclusions', async () => {
  for (const options of [
    { href: 'https://preview.example.test/ai-advertising' },
    { href: 'https://newtechadvertising.com/ai-advertising?nta_internal_test=1' },
    { preExistingOptOut: true },
    { initializeEligibility: false },
  ]) {
    const f = fixture(options);
    await legacyLandingTracker(f).trackLeadSubmit({ business_name: 'Private Company', selectedService: 'complete-marketing' });
    assert.equal(f.google.length + f.base.length, 0);
  }
  const f = fixture();
  const legacy = legacyLandingTracker(f);
  await legacy.trackEvent('arbitrary_custom_event', { private: 'value' });
  assert.equal(f.google.length + f.base.length, 0);
  f.attribution.setPublicMeasurementEligibility(false);
  await legacy.trackCTAClick('Header - Start Free Trial');
  assert.equal(f.google.length + f.base.length, 0);
});
