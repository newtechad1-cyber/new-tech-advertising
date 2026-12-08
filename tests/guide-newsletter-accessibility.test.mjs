import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import vm from 'node:vm';
import test from 'node:test';
import ts from 'typescript';

const require = createRequire(import.meta.url);
const Dialog = require('@radix-ui/react-dialog');
let nextInstance = 0;

// Exercise the actual component handlers and dialog configuration without a
// browser, network, recording or paid provider. Radix owns Tab/Escape handling;
// real keyboard/focus checks must also be recorded from the rendered preview.
function harness(path, { width = 1024, pathname = path.endsWith('/YourDigitalGrowthGuide.jsx') ? '/services' : '/contact', storageThrows = false, reducedMotion = false, componentName = 'default', invoke = async () => { throw new Error('Unexpected provider call'); } } = {}) {
  const slots = [];
  const pendingEffects = [];
  const listeners = new Map();
  const timers = new Map();
  const storage = new Map();
  const instance = ++nextInstance;
  let cursor = 0;
  let timerId = 0;
  const focusHistory = [];
  const dragStarts = [];
  const navigations = [];
  const modules = new Map();
  const focusable = label => ({
    isConnected: true,
    focus() { focusHistory.push(label); document.activeElement = this; },
  });
  const elements = new Map();
  const document = {
    body: {}, activeElement: null,
    getElementById(id) { return elements.get(id) ?? null; },
    addEventListener(name, callback) { listeners.set(name, callback); },
    removeEventListener(name, callback) { if (listeners.get(name) === callback) listeners.delete(name); },
  };
  document.activeElement = focusable('previous');
  const state = initial => {
    const index = cursor++;
    if (!(index in slots)) slots[index] = typeof initial === 'function' ? initial() : initial;
    return [slots[index], next => { slots[index] = typeof next === 'function' ? next(slots[index]) : next; }];
  };
  const react = {
    useState: state,
    useMemo: factory => factory(),
    useCallback: callback => callback,
    useRef(initial) {
      const index = cursor++;
      if (!(index in slots)) slots[index] = { current: initial };
      return slots[index];
    },
    useId() { return ':test-' + instance + '-' + cursor++ + ':'; },
    useEffect(effect, deps) {
      const index = cursor++;
      const previous = slots[index];
      if (!previous || deps.some((dep, i) => !Object.is(dep, previous.deps[i]))) {
        slots[index] = { deps };
        pendingEffects.push(() => {
          previous?.cleanup?.();
          slots[index].cleanup = effect();
        });
      }
    },
  };
  const store = {
    getItem: key => { if (storageThrows) throw new Error('Storage denied'); return storage.get(key) ?? null; },
    setItem: (key, value) => { if (storageThrows) throw new Error('Storage denied'); return storage.set(key, value); },
    removeItem: key => { if (storageThrows) throw new Error('Storage denied'); return storage.delete(key); },
  };
  const setTimer = callback => { timers.set(++timerId, callback); return timerId; };
  const clearTimer = id => timers.delete(id);
  const window = {
    innerWidth: width,
    location: { pathname, href: 'https://example.test' + pathname, search: '', origin: 'https://example.test' },
    sessionStorage: store,
    setTimeout: setTimer,
    addEventListener: document.addEventListener,
    removeEventListener: document.removeEventListener,
  };
  const context = {
    exports: {}, document, window, localStorage: store, sessionStorage: store,
    setTimeout: setTimer, clearTimeout: clearTimer, clearInterval: clearTimer,
    cancelAnimationFrame() {}, Date, URL, URLSearchParams, console: { ...console, error() {}, warn() {}, log() {} }, crypto: { randomUUID: () => 'test-id' },
    require(name) {
      if (name === 'react') return react;
      if (name === 'react/jsx-runtime') return require(name);
      if (name === '@radix-ui/react-dialog') return Dialog;
      if (name === 'framer-motion') return {
        motion: new Proxy({}, { get: (_, key) => String(key) }),
        AnimatePresence: 'AnimatePresence', useReducedMotion: () => reducedMotion, useDragControls: () => ({ start: event => dragStarts.push(event) }),
      };
      if (name === 'react-router-dom') return { Link: 'a', useLocation: () => ({ pathname: window.location.pathname }), useNavigate: () => target => navigations.push(target) };
      if (name === '@/config/brandAssets') return loadModule('src/config/brandAssets.js');
      if (name === '@/lib/browserStorage' || name === './browserStorage') return loadModule('src/lib/browserStorage.js');
      if (name === '@/lib/journeyMemory') return loadModule('src/lib/journeyMemory.js');
      if (name === '@/lib/growth-guide/handoff') return loadModule('src/lib/growth-guide/handoff.js');
      if (name === '@/lib/publicVerification') return { invokeVerifiedPublicFunction: invoke };
      if (name === '@/lib/contentJourney') return loadModule('src/lib/contentJourney.js');
      if (name === '@/lib/utils') return { cn: (...parts) => parts.filter(part => typeof part === 'string').join(' ') };
      if (name === '@/components/ui/input') return { Input: 'input' };
      if (name === '@/components/ui/button') return { Button: 'button' };
      if (name === '@/components/ui/label') return { Label: 'label' };
      return new Proxy({ __esModule: true, default: () => null }, { get: (target, key) => target[key] ?? (() => null) });
    },
  };
  function loadModule(filename) {
    if (modules.has(filename)) return modules.get(filename);
    const exports = {};
    modules.set(filename, exports);
    const compiled = ts.transpileModule(readFileSync(filename, 'utf8'), { compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 } });
    vm.runInNewContext(compiled.outputText, { ...context, exports });
    return exports;
  }
  const componentSource = readFileSync(path, 'utf8') + (componentName === 'default' ? '' : '\nexports.' + componentName + ' = ' + componentName + ';');
  const compiled = ts.transpileModule(componentSource, {
    compilerOptions: { jsx: ts.JsxEmit.ReactJSX, module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 },
  });
  vm.runInNewContext(compiled.outputText, context);
  return {
    render(props = {}) {
      cursor = 0;
      const tree = context.exports[componentName](props);
      while (pendingEffects.length) pendingEffects.shift()();
      return tree;
    },
    document, window, listeners, timers, storage, focusHistory, focusable, dragStarts, navigations, loadModule, elements,
  };
}
function nodes(node) {
  if (!node || typeof node !== 'object') return [];
  if (Array.isArray(node)) return node.flatMap(nodes);
  return [node, ...nodes(node.props?.children)];
}
const find = (tree, predicate) => nodes(tree).find(predicate);
const text = node => typeof node === 'string' ? node
  : Array.isArray(node) ? node.map(text).join(' ')
  : node?.props ? text(node.props.children) : '';
const preventedEvent = () => ({ defaultPrevented: false, preventDefault() { this.defaultPrevented = true; } });
const guidePath = 'src/components/nta-guide/YourDigitalGrowthGuide.jsx';
const newsletterPath = 'src/components/newsletter/NewsletterPopup.jsx';
function openGuide(h) {
  const tree = h.render();
  const launcher = find(tree, n => n.props?.['aria-label'] === 'Open Your Digital Growth Guide');
  assert.ok(launcher);
  launcher.props.onClick({});
  return h.render();
}
function openNewsletter(h) {
  assert.equal(h.render(), null);
  h.listeners.get('mouseleave')({ clientY: 0 });
  return h.render();
}

test('Guide has one container, a named nonmodal dialog and named message controls', () => {
  const h = harness(guidePath);
  const closed = h.render();
  assert.equal(nodes(closed).filter(n => n.props?.id === 'nta-guide-container').length, 1);
  const tree = openGuide(h);
  const root = find(tree, n => n.type === Dialog.Root);
  assert.ok(root, 'Guide must use the installed accessible dialog');
  assert.equal(root.props.modal, false);
  assert.ok(find(tree, n => n.type === Dialog.Title && /Your Digital Growth Guide/.test(text(n))));
  assert.equal(find(tree, n => n.type === Dialog.Content).props.id, 'nta-growth-guide-dialog');
  assert.ok(find(tree, n => n.type === 'input' && n.props['aria-label']));
  assert.ok(find(tree, n => n.type === 'button' && n.props['aria-label'] === 'Send your message'));
});

test('Guide videos stay outside keyboard navigation while playback buttons remain reachable', () => {
  const h = harness(guidePath);
  const closed = h.render();
  const tree = openGuide(h);
  for (const node of [...nodes(closed), ...nodes(tree)].filter(n => n.type === 'video')) {
    assert.equal(node.props.tabIndex, -1);
  }
  const avatar = harness('src/components/nta-guide/RickGrowthGuideAvatar.jsx').render({ decorative: true });
  assert.equal(find(avatar, n => n.type === 'video'), undefined);
  assert.equal(find(avatar, n => n.type === 'img').props.alt, '');
  assert.ok(find(tree, n => n.type === 'button' && /Hear Rick/.test(text(n))));
});

test('Guide opening focuses Close and closing returns focus to the original opener', () => {
  const h = harness(guidePath);
  const tree = openGuide(h);
  const content = find(tree, n => n.type === Dialog.Content);
  assert.ok(content);
  find(tree, n => n.props?.['aria-label'] === 'Close Your Digital Growth Guide').ref.current = h.focusable('close');
  const openEvent = preventedEvent();
  content.props.onOpenAutoFocus(openEvent);
  assert.equal(openEvent.defaultPrevented, true);
  find(tree, n => n.type === Dialog.Root).props.onOpenChange(false);
  assert.equal(find(h.render(), n => n.type === Dialog.Content), undefined);
  content.props.onCloseAutoFocus(preventedEvent());
  assert.deepEqual(h.focusHistory, ['close', 'previous']);
});

test('Guide minimizes to its launcher when the original opener has unmounted, retaining the draft', () => {
  const h = harness(guidePath);
  let tree = openGuide(h);
  const content = find(tree, n => n.type === Dialog.Content);
  assert.ok(content);
  find(tree, n => n.type === 'input' && n.props['aria-label']).props.onChange({ target: { value: 'Keep this question' } });
  tree = h.render();
  find(tree, n => n.props?.['aria-label'] === 'Minimize Your Digital Growth Guide').props.onClick();
  tree = h.render();
  const launcher = find(tree, n => n.props?.['aria-label'] === 'Open Your Digital Growth Guide');
  launcher.ref.current = h.focusable('launcher');
  h.document.activeElement.isConnected = false;
  content.props.onCloseAutoFocus(preventedEvent());
  assert.deepEqual(h.focusHistory, ['launcher']);
  launcher.props.onClick({});
  assert.equal(find(h.render(), n => n.type === 'input' && n.props['aria-label']).props.value, 'Keep this question');
});

test('Contact, Guide entry and Free Audit keep forms clear of floating avatars and retain their draft', () => {
  for (const pathname of ['/contact', '/growth-guide', '/free-audit', '/Free-Audit/']) {
  const launcherId = pathname === '/contact' ? 'contact-growth-guide-launcher' : pathname === '/growth-guide' ? 'growth-guide-question-launcher' : 'audit-form';
  for (const width of [320, 375, 1440]) {
    const h = harness(guidePath, { width });
    let tree = h.render();
    const restore = find(tree, n => n.props?.['aria-label'] === 'Restore the larger Digital Growth Guide');
    if (restore) restore.props.onClick();
    h.window.location.pathname = pathname;
    tree = h.render();
    assert.equal(find(tree, n => n.props?.['aria-label'] === 'Open Your Digital Growth Guide'), undefined);
    assert.equal(find(tree, n => n.props?.drag === true), undefined);
    assert.equal(find(tree, n => n.type === Dialog.Content), undefined);
    h.listeners.get('nta:open-growth-guide')({ detail: { source: 'contact_page' } });
    tree = h.render();
    const content = find(tree, n => n.type === Dialog.Content);
    assert.ok(content, pathname + ' still opens the existing Guide on request');
    find(tree, n => n.type === 'input' && n.props['aria-label']).props.onChange({ target: { value: 'Keep this question' } });
    tree = h.render();
    find(tree, n => n.props?.['aria-label'] === 'Minimize Your Digital Growth Guide').props.onClick();
    tree = h.render();
    assert.equal(find(tree, n => n.props?.['aria-label'] === 'Open Your Digital Growth Guide'), undefined);
    h.document.activeElement.isConnected = false;
    h.elements.set(launcherId, h.focusable('in-flow-launcher'));
    content.props.onCloseAutoFocus(preventedEvent());
    assert.deepEqual(h.focusHistory, ['in-flow-launcher']);
    h.listeners.get('nta:open-growth-guide')({ detail: { source: 'contact_page' } });
    assert.equal(find(h.render(), n => n.type === 'input' && n.props['aria-label']).props.value, 'Keep this question');
    find(h.render(), n => n.type === Dialog.Root).props.onOpenChange(false);
    h.window.location.pathname = '/services';
    assert.ok(find(h.render(), n => n.props?.['aria-label'] === 'Open Your Digital Growth Guide'));
  }
  }
});

test('Guide header controls do not start a pointer drag', () => {
  const h = harness(guidePath);
  const tree = openGuide(h);
  const header = find(tree, n => n.props?.className?.includes('cursor-move'));
  header.props.onPointerDown({ target: { closest: () => ({ tagName: 'BUTTON' }) } });
  assert.equal(h.dragStarts.length, 0);
  header.props.onPointerDown({ target: { closest: () => null } });
  assert.equal(h.dragStarts.length, 1);
});

test('Newsletter uses a named modal with visible, associated labels and a hidden honeypot', () => {
  const h = harness(newsletterPath);
  const tree = openNewsletter(h);
  assert.ok(find(tree, n => n.type === Dialog.Root));
  assert.ok(find(tree, n => n.type === Dialog.Title));
  assert.ok(find(tree, n => n.type === Dialog.Description));
  assert.equal(find(tree, n => n.type === Dialog.Content).props['aria-modal'], 'true');
  for (const type of ['text', 'email']) {
    const input = find(tree, n => n.type === 'input' && n.props.type === type && n.props.tabIndex !== -1);
    assert.ok(input.props.id, 'input needs a stable label target');
    assert.match(input.props.className, /bg-white/, 'popup fields need an explicit light background');
    const label = find(tree, n => n.type === 'label' && n.props.htmlFor === input.props.id);
    assert.ok(label && text(label).trim());
  }
  const honeypot = find(tree, n => n.props?.name === 'company_url');
  assert.equal(honeypot.props.tabIndex, -1);
  const other = openNewsletter(harness(newsletterPath));
  assert.notEqual(find(tree, n => n.props?.name === 'company_url').props.id, find(other, n => n.props?.name === 'company_url').props.id);
});

test('Newsletter dialog dismissal records the existing cooldown and restores prior focus', () => {
  const h = harness(newsletterPath);
  const tree = openNewsletter(h);
  const root = find(tree, n => n.type === Dialog.Root);
  assert.ok(root);
  root.props.onOpenChange(false);
  assert.ok(h.storage.get('nta_newsletter_dismissed'));
  assert.equal(h.render(), null);
  find(tree, n => n.type === Dialog.Content).props.onCloseAutoFocus(preventedEvent());
  assert.deepEqual(h.focusHistory, ['previous']);
  const mobile = harness(newsletterPath, { width: 390 });
  assert.equal(mobile.render(), null);
  for (const callback of mobile.timers.values()) callback();
  assert.ok(find(mobile.render(), n => n.type === Dialog.Root), 'phone timer still opens the signup');
});

test('Newsletter errors and successful signup are announced; consent payload stays intact', async () => {
  const calls = [];
  const h = harness(newsletterPath, { invoke: async (...args) => { calls.push(args); return { data: { success: true } }; } });
  let tree = openNewsletter(h);
  await find(tree, n => n.type === 'form').props.onSubmit({ preventDefault() {} });
  tree = h.render();
  assert.ok(find(tree, n => n.props?.role === 'alert'));
  assert.equal(calls.length, 0);
  find(tree, n => n.type === 'input' && n.props.type === 'email').props.onChange({ target: { value: 'test@example.test' } });
  find(tree, n => n.type === 'input' && n.props.type === 'checkbox').props.onChange({ target: { checked: true } });
  tree = h.render();
  await find(tree, n => n.type === 'form').props.onSubmit({ preventDefault() {} });
  tree = h.render();
  assert.equal(calls.length, 1);
  assert.equal(calls[0][0], 'publicationSignup');
  assert.equal(calls[0][1].consent, true);
  assert.equal(calls[0][1].source, 'website_newsletter_popup');
  assert.equal(calls[0][1].create_delivery_request, false);
  assert.ok(find(tree, n => n.props?.role === 'status'));
});

// The same handler harness covers failure boundaries exposed by the full-site
// audit. Every provider response below is mocked; no request leaves this test.
function fillVisibleInputs(h, props = {}) {
  let tree = h.render(props);
  const inputs = nodes(tree).filter(n => n.type === 'input' && n.props.onChange && n.props.tabIndex !== -1 && !['hidden', 'checkbox'].includes(n.props.type));
  for (let index = 0; index < inputs.length; index++) {
    const current = nodes(tree).filter(n => n.type === 'input' && n.props.onChange && n.props.tabIndex !== -1 && !['hidden', 'checkbox'].includes(n.props.type))[index];
    const value = current.props.type === 'email' ? 'test@example.test' : current.props.type === 'tel' ? '5555550100' : current.props.type === 'url' ? 'https://example.test' : 'Test business';
    current.props.onChange({ target: { value } });
    tree = h.render(props);
  }
  return tree;
}

test('optional storage retains current-tab state and removal even when persistence is denied', () => {
  const h = harness(newsletterPath, { storageThrows: true });
  const cache = h.loadModule('src/lib/browserStorage.js');
  assert.equal(cache.readBrowserStorage('sessionStorage', 'credential'), null);
  assert.equal(cache.writeBrowserStorage('sessionStorage', 'credential', 'current-tab-token'), false);
  assert.equal(cache.readBrowserStorage('sessionStorage', 'credential'), 'current-tab-token');
  assert.equal(cache.removeBrowserStorage('sessionStorage', 'credential'), false);
  assert.equal(cache.readBrowserStorage('sessionStorage', 'credential'), null);
  assert.equal(cache.hasBrowserStorageFailure('sessionStorage'), true);
  const guide = harness(guidePath, { storageThrows: true });
  assert.doesNotThrow(() => openGuide(guide), 'blocked browser storage must not crash the global Guide');
});

test('blocked storage cannot overturn confirmed popup or footer newsletter subscriptions', async () => {
  // The footer and the end of every lesson share JournalSignupForm.
  for (const path of [newsletterPath, 'src/components/newsletter/JournalSignupForm.jsx']) {
    const calls = [];
    const h = harness(path, { storageThrows: true, invoke: async (...args) => { calls.push(args); return { data: { success: true } }; } });
    let tree = path === newsletterPath ? openNewsletter(h) : h.render();
    find(tree, n => n.type === 'input' && n.props.type === 'email').props.onChange({ target: { value: 'test@example.test' } });
    tree = h.render();
    find(tree, n => n.type === 'input' && n.props.type === 'checkbox').props.onChange({ target: { checked: true } });
    tree = h.render();
    await find(tree, n => n.type === 'form').props.onSubmit(preventedEvent());
    tree = h.render();
    assert.equal(calls.length, 1, path);
    assert.equal(calls[0][1].consent, true);
    assert.ok(find(tree, n => n.props?.role === 'status'), path);
    assert.equal(find(tree, n => n.props?.role === 'alert'), undefined, path);
  }
});

for (const spec of [
  { path: 'src/pages/Rebuild-Intake.jsx' },
  { path: 'src/pages/CaseStudyDetail.jsx', componentName: 'LeadForm', props: { city: 'Test city', service: 'website-rebuild' } },
  { path: 'src/components/service-pages/ServicePageLayout.jsx', componentName: 'LeadForm', props: { source: 'test-service' } },
  { path: 'src/components/restaurant-demo/RestaurantNTASection.jsx', props: { config: { name: 'Test restaurant', city: 'Test city' } } },
  { path: 'src/components/landing/SignupModal.jsx', props: { isOpen: true, onClose() {} } },
]) {
  test('rejected inquiry stays visible and keeps the entered values: ' + spec.path, async () => {
    let attempts = 0;
    const h = harness(spec.path, { componentName: spec.componentName, invoke: async () => { attempts++; throw new Error('Mock service unavailable'); } });
    const props = spec.props || {};
    let tree = fillVisibleInputs(h, props);
    const entered = nodes(tree).filter(n => n.type === 'input' && n.props.value).map(n => n.props.value);
    await find(tree, n => n.type === 'form').props.onSubmit(preventedEvent());
    tree = h.render(props);
    assert.equal(attempts, 1, 'the rejection must come from the mocked endpoint');
    assert.ok(find(tree, n => n.props?.role === 'alert' && /try again/i.test(text(n))));
    assert.deepEqual(nodes(tree).filter(n => n.type === 'input' && n.props.value).map(n => n.props.value), entered);
    assert.equal(find(tree, n => n.type === 'button' && n.props.type === 'submit').props.disabled, false);
  });
}

test('an accepted advertising inquiry offers a real conversation destination', async () => {
  const h = harness('src/components/landing/SignupModal.jsx', { invoke: async () => ({ data: { success: true, submission_id: 'mock-submission' } }) });
  const props = { isOpen: true, onClose() {} };
  const tree = fillVisibleInputs(h, props);
  await find(tree, n => n.type === 'form').props.onSubmit(preventedEvent());
  const done = h.render(props);
  assert.match(text(done), /Your request is saved/);
  find(done, n => n.type === 'button' && /Choose a Time with Rick/.test(text(n))).props.onClick();
  assert.equal(h.window.location.href, '/book-call?source=advertising-inquiry');
  assert.doesNotMatch(text(done), /onboarding dashboard/i);
});

test('a confirmed Growth Conversation advances even when both browser stores reject writes', async () => {
  const h = harness('src/pages/NTAGrowthConversation.jsx', { storageThrows: true, invoke: async () => ({ data: { success: true, submission_id: 'mock-submission' } }) });
  let tree = h.render();
  for (const answer of ['Getting Found Online', 'Good, but we want to grow further', 'Consistent, predictable lead flow']) {
    const choice = find(tree, n => n.type === 'button' && text(n).includes(answer));
    assert.ok(choice, answer);
    choice.props.onClick();
    tree = h.render();
  }
  tree = fillVisibleInputs(h);
  await find(tree, n => n.type === 'form').props.onSubmit(preventedEvent());
  assert.deepEqual(h.navigations, ['/book-call?source=growth-conversation']);
  assert.equal(find(h.render(), n => n.props?.role === 'alert'), undefined);
  const handoff = JSON.parse(h.loadModule('src/lib/browserStorage.js').readBrowserStorage('sessionStorage', 'nta_growth_conversation_handoff'));
  assert.equal(handoff.submission_id, 'mock-submission');
});

test('a saved discovery choice survives a failed display refresh and reports resume limits honestly', async () => {
  const calls = [];
  const props = {
    snapshot: {},
    invoke: async (name) => { calls.push(name); return { session_updates: {} }; },
    refresh: async () => { throw new Error('Mock refresh unavailable'); },
    onSaved: () => false,
    onSchedule() {},
  };
  const h = harness('src/components/nta-guide/DiscoveryHandoff.jsx', { storageThrows: true });
  let tree = h.render(props);
  find(tree, n => n.type === 'button' && /Save and return later/.test(text(n))).props.onClick();
  tree = h.render(props);
  await find(tree, n => n.type === 'form').props.onSubmit(preventedEvent());
  tree = h.render(props);
  assert.equal(calls.filter(name => name === 'requestDiscoveryHandoff').length, 1);
  assert.match(text(tree), /Your next step is saved/);
  assert.match(text(tree), /keep this tab open/);
  assert.doesNotMatch(text(tree), /not saved|Please try again/);
  find(tree, n => n.type === 'button' && text(n) === 'Yes, please').props.onClick();
  tree = h.render(props);
  find(tree, n => n.type === 'input' && n.props.type === 'email').props.onChange({ target: { value: 'test@example.test' } });
  tree = h.render(props);
  await find(tree, n => n.type === 'form').props.onSubmit(preventedEvent());
  assert.match(text(h.render(props)), /subscribed to the NTA Journal/);
});

test('question page stays usable without storage and has a named keyboard form instead of identity gates', () => {
  const h = harness('src/pages/GrowthGuide.jsx', { storageThrows: true });
  const tree = h.render();
  assert.equal(nodes(tree).filter(n => n.type === 'main').length, 1);
  assert.equal(nodes(tree).filter(n => n.type === 'h1').length, 1);
  const field = find(tree, n => n.type === 'textarea');
  assert.ok(field);
  assert.ok(find(tree, n => n.type === 'label' && n.props.htmlFor === field.props.id));
  assert.equal(field.props['aria-describedby'], 'guide-question-help');
  assert.ok(find(tree, n => n.type === 'form' && typeof n.props.onSubmit === 'function'));
  assert.ok(find(tree, n => n.type === 'button' && n.props.type === 'submit'));
  assert.equal(nodes(tree).filter(n => n.type === 'input').length, 0);
  assert.match(text(tree), /editable draft/);
  assert.ok(find(tree, n => n.type === 'a' && n.props.to === '/contact'));
});

test('explicit question handoffs keep the visitor words as a bounded editable draft without provider use', () => {
  for (const [source, path, limit] of [
    ['growth_guide_page', '/growth-guide', 500],
    ['question_finder', '/knowledge/questions', 240],
    ['homepage_question_paths', '/', 240],
  ]) {
    let providerCalls = 0;
    const h = harness(guidePath, { pathname: path, invoke: async () => { providerCalls++; throw new Error('Unexpected send'); } });
    h.render();
    const question = 'My customer follow-up question. '.repeat(30);
    h.listeners.get('nta:open-growth-guide')({ detail: { source, path, title: 'Your business question', question } });
    const tree = h.render();
    const field = find(tree, n => n.props?.['aria-label'] === 'Your question for Your Digital Growth Guide');
    assert.equal(field.props.value, question.trim().slice(0, limit), source);
    assert.equal(providerCalls, 0, 'Opening must not send the draft');
  }
});

test('closed Guide and header render the existing lightweight artwork without an autoplay movie', () => {
  for (const width of [375, 1440]) {
    const h = harness(guidePath, { width });
    const closed = h.render();
    assert.equal(nodes(closed).filter(n => n.type === 'video').length, 0);
    assert.ok(find(closed, n => n.type === 'img' && n.props.src === '/brand/rick-animated-digital-growth-guide.webp'));
    const avatar = harness('src/components/nta-guide/RickGrowthGuideAvatar.jsx').render();
    assert.equal(nodes(avatar).filter(n => n.type === 'video').length, 0);
    assert.ok(find(avatar, n => n.type === 'img' && n.props.src === '/brand/rick-animated-digital-growth-guide.webp'));
  }
  const reduced = harness('src/components/nta-guide/RickGrowthGuideAvatar.jsx', { reducedMotion: true }).render();
  assert.equal(find(reduced, n => n.type === 'img').props.animate, undefined);
});

test('Guide requests the welcome movie only after the explicit welcome action and never loops it', async () => {
  const h = harness(guidePath);
  let tree = openGuide(h);
  const player = find(tree, n => n.type === 'video');
  assert.ok(player);
  assert.equal(player.props.src, undefined, 'Opening the Guide does not request the movie');
  assert.equal(player.props.preload, 'none');
  assert.equal(player.props.autoPlay, false);
  assert.equal(player.props.loop, false);
  assert.equal(player.props.poster, '/brand/rick-animated-digital-growth-guide.webp');
  let plays = 0;
  const video = { src: '', currentTime: 0, muted: true, loop: true, pause() {},
    getAttribute(name) { return name === 'src' ? this.src : null; },
    removeAttribute() {}, async play() { plays++; },
  };
  player.ref.current = video;
  assert.equal(plays, 0);
  await find(tree, n => n.type === 'button' && /Hear Rick/.test(text(n))).props.onClick();
  assert.equal(video.src, '/brand/rick-digital-growth-guide-welcome.webm');
  assert.equal(plays, 1);
  assert.equal(video.loop, false);
  assert.equal(video.autoplay, false);
  tree = h.render();
  await find(tree, n => n.type === 'button' && /Stop welcome/.test(text(n))).props.onClick();
  assert.equal(plays, 1, 'Stop cannot start or duplicate a playback');
  assert.equal(video.muted, true);
});
