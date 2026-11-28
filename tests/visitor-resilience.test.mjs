import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import vm from 'node:vm';
import test from 'node:test';
import ts from 'typescript';

const require = createRequire(import.meta.url);
const source = ts.transpileModule(readFileSync('src/components/nav/MarketingNav.jsx', 'utf8'), {
  compilerOptions: { jsx: ts.JsxEmit.ReactJSX, module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 },
}).outputText;
const nodes = node => !node || typeof node !== 'object' ? [] : Array.isArray(node)
  ? node.flatMap(nodes) : [node, ...nodes(node.props?.children)];
const text = node => typeof node === 'string' ? node : Array.isArray(node)
  ? node.map(text).join(' ') : node?.props ? text(node.props.children) : '';
const find = (tree, predicate) => nodes(tree).find(predicate);

// Execute the real navigation handlers with synthetic hooks, focus targets and
// media-query changes. No browser, storage, provider or network is available.
function navigation({ width = 375, initialOverflow = 'auto' } = {}) {
  const slots = [], pending = [], focusHistory = [], mountedRefs = new Set();
  const events = new Map(), mediaListeners = new Set(), classes = new Set();
  const elements = new WeakMap();
  let cursor = 0;
  const document = {
    activeElement: null,
    body: { style: { overflow: initialOverflow }, classList: { add: value => classes.add(value), remove: value => classes.delete(value) } },
    addEventListener(name, handler) { if (!events.has(name)) events.set(name, new Set()); events.get(name).add(handler); },
    removeEventListener(name, handler) { events.get(name)?.delete(handler); },
  };
  const media = {
    matches: width >= 1280,
    addEventListener(name, handler) { assert.equal(name, 'change'); mediaListeners.add(handler); },
    removeEventListener(name, handler) { assert.equal(name, 'change'); mediaListeners.delete(handler); },
  };
  const react = {
    useState(initial) {
      const index = cursor++;
      if (!(index in slots)) slots[index] = typeof initial === 'function' ? initial() : initial;
      return [slots[index], next => { slots[index] = typeof next === 'function' ? next(slots[index]) : next; }];
    },
    useRef(initial) { const index = cursor++; if (!(index in slots)) slots[index] = { current: initial }; return slots[index]; },
    useEffect(effect, deps) {
      const index = cursor++, previous = slots[index];
      if (!previous || deps.some((value, i) => !Object.is(value, previous.deps[i]))) {
        slots[index] = { deps };
        pending.push(() => { previous?.cleanup?.(); slots[index].cleanup = effect(); });
      }
    },
  };
  const context = {
    exports: {}, document,
    window: { matchMedia(query) { assert.equal(query, '(min-width: 1280px)'); return media; }, dispatchEvent() {} },
    CustomEvent: class {},
    require(name) {
      if (name === 'react') return react;
      if (name === 'react/jsx-runtime') return require(name);
      if (name === 'react-router-dom') return { Link: 'a' };
      if (name === 'lucide-react') return { Menu: 'Menu', X: 'X', ChevronDown: 'ChevronDown' };
      throw new Error('Unexpected module ' + name);
    },
  };
  vm.runInNewContext(source, context);
  function render() {
    cursor = 0;
    const tree = context.exports.default();
    const menu = find(tree, n => n.props?.id === 'mobile-main-menu');
    const inMenu = new Set(nodes(menu));
    const nextRefs = new Set();
    for (const node of nodes(tree)) {
      const label = node.props?.['aria-label'] || text(node).trim();
      const element = node.ref?.current || {
        isConnected: true,
        focus() { document.activeElement = this; focusHistory.push(label); },
        contains(target) { return target?.insideMenu === true; },
      };
      element.insideMenu = inMenu.has(node);
      elements.set(node, element);
      if (node.ref) { node.ref.current = element; nextRefs.add(node.ref); }
    }
    for (const ref of mountedRefs) if (!nextRefs.has(ref)) { ref.current.isConnected = false; ref.current = null; }
    mountedRefs.clear(); nextRefs.forEach(ref => mountedRefs.add(ref));
    while (pending.length) pending.shift()();
    return tree;
  }
  return {
    render, document, focusHistory, classes, elements,
    resize(nextWidth) { media.matches = nextWidth >= 1280; [...mediaListeners].forEach(handler => handler(media)); return render(); },
    key(key) { [...(events.get('keydown') || [])].forEach(handler => handler({ key })); },
    unmount() { for (const slot of slots) slot?.cleanup?.(); },
    listenerCount() { return mediaListeners.size + [...events.values()].reduce((sum, handlers) => sum + handlers.size, 0); },
  };
}
function open(h) {
  const tree = h.render();
  find(tree, n => n.props?.['aria-label'] === 'Open website menu').props.onClick();
  return h.render();
}

test('mobile menu offers an internal keyboard Close action and restores the previous scroll state', () => {
  const h = navigation();
  h.render();
  assert.equal(h.document.body.style.overflow, 'auto', 'Closed navigation must not overwrite another scroll state');
  let tree = open(h);
  const menu = find(tree, n => n.props?.role === 'dialog');
  const close = find(menu, n => n.type === 'button' && /Close menu/.test(text(n)));
  assert.ok(close);
  assert.equal(menu.props['aria-modal'], 'true');
  assert.equal(h.document.activeElement, h.elements.get(close));
  assert.equal(h.document.body.style.overflow, 'hidden');
  assert.ok(h.classes.has('mobile-nav-open'));
  close.props.onClick();
  tree = h.render();
  assert.equal(find(tree, n => n.props?.role === 'dialog'), undefined);
  assert.equal(h.document.body.style.overflow, 'auto');
  assert.equal(h.classes.has('mobile-nav-open'), false);
  assert.equal(h.document.activeElement, h.elements.get(find(tree, n => n.props?.['aria-label'] === 'Open website menu')));
});

test('crossing the desktop breakpoint closes the hidden drawer, unlocks scrolling and keeps focus visible', () => {
  const h = navigation({ width: 375, initialOverflow: 'scroll' });
  open(h);
  let tree = h.resize(1280);
  assert.equal(find(tree, n => n.props?.role === 'dialog'), undefined);
  assert.equal(h.document.body.style.overflow, 'scroll');
  assert.equal(h.classes.has('mobile-nav-open'), false);
  const home = find(tree, n => n.props?.['aria-label'] === 'New Tech Advertising home');
  assert.equal(h.document.activeElement, h.elements.get(home));
  tree = h.resize(375);
  assert.equal(find(tree, n => n.props?.role === 'dialog'), undefined, 'Returning to phone width does not reopen a stale menu');
});

test('desktop transition recovers focus after CSS hides the drawer without taking focus from another dialog', () => {
  const h = navigation();
  open(h);
  h.document.activeElement = h.document.body;
  let tree = h.resize(1280);
  assert.equal(h.document.activeElement, h.elements.get(find(tree, n => n.props?.['aria-label'] === 'New Tech Advertising home')));
  assert.equal(h.document.body.style.overflow, 'auto');

  const other = navigation();
  open(other);
  const otherDialogControl = { insideMenu: false };
  other.document.activeElement = otherDialogControl;
  tree = other.resize(1280);
  assert.equal(other.document.activeElement, otherDialogControl, 'A separate open dialog keeps its focus');
  assert.equal(find(tree, n => n.props?.role === 'dialog'), undefined);
});

test('mobile focus wraps through its internal controls and Escape returns to the menu toggle', () => {
  const h = navigation();
  let tree = open(h);
  const menu = find(tree, n => n.props?.role === 'dialog');
  const controls = nodes(menu).filter(n => n.type === 'a' || n.type === 'button').map(n => h.elements.get(n));
  const first = controls[0], last = controls.at(-1);
  const event = shiftKey => ({ key: 'Tab', shiftKey, currentTarget: { querySelectorAll: () => controls }, prevented: false, preventDefault() { this.prevented = true; } });
  last.focus();
  const forward = event(false); menu.props.onKeyDown(forward);
  assert.equal(forward.prevented, true); assert.equal(h.document.activeElement, first);
  const backward = event(true); menu.props.onKeyDown(backward);
  assert.equal(backward.prevented, true); assert.equal(h.document.activeElement, last);
  h.key('Escape'); tree = h.render();
  assert.equal(find(tree, n => n.props?.role === 'dialog'), undefined);
  assert.equal(h.document.body.style.overflow, 'auto');
  assert.equal(h.document.activeElement, h.elements.get(find(tree, n => n.props?.['aria-label'] === 'Open website menu')));
});

test('unmounting an open menu restores the earlier overflow and removes listeners', () => {
  const h = navigation({ initialOverflow: 'clip' });
  open(h);
  assert.ok(h.listenerCount() > 0);
  h.unmount();
  assert.equal(h.document.body.style.overflow, 'clip');
  assert.equal(h.classes.has('mobile-nav-open'), false);
  assert.equal(h.listenerCount(), 0);
});
