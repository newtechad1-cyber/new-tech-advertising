import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import { spawnSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { collectionsOrder } from '../src/data/masterCurriculum.js';
import { APPLIANCE_OUTLET_CASE } from '../src/data/applianceOutletCase.js';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import test from 'node:test';
import { buildCandidate, generatedSourceStatus } from '../scripts/build-candidate.mjs';

import {
  KNOWLEDGE_QUESTION_LAST_UPDATED,
  knowledgeQuestions,
  getKnowledgeQuestionPath,
} from '../src/data/knowledgeQuestions.js';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const distDir = path.join(root, 'dist');
const QUESTION_PATHS = [
  '/knowledge/questions',
  ...knowledgeQuestions.map(getKnowledgeQuestionPath),
];

function readOutputForRoute(route) {
  const relative = route.replace(/^\//, '');
  const candidates = [
    path.join(distDir, relative),
    path.join(distDir, relative + '.html'),
    path.join(distDir, relative, 'index.html'),
  ];

  const output = candidates.find(candidate => fs.existsSync(candidate) && fs.statSync(candidate).isFile());
  assert.ok(output, 'Expected a production output for ' + route);
  return fs.readFileSync(output, 'utf8');
}

function listRenderedHtml(directory = distDir) {
  const files = [];
  for (const entry of fs.readdirSync(directory, { withFileTypes: true })) {
    const entryPath = path.join(directory, entry.name);
    if (entry.isDirectory()) {
      files.push(...listRenderedHtml(entryPath));
    } else if (entry.isFile()) {
      const content = fs.readFileSync(entryPath, 'utf8');
      if (/<!doctype html/i.test(content)) files.push(content);
    }
  }
  return files;
}

test('Journal archive initial HTML links to all 18 published weekly editions with the newest first', () => {
  const html = readOutputForRoute('/journal');
  const data = JSON.parse(fs.readFileSync(path.join(root, 'public', 'ai-sitemap.json'), 'utf8'));
  const weekly = data.journalIssues.filter(issue =>
    issue.publicStatus === 'published' && !issue.canonicalUrl.endsWith('-follow-up')
  );
  assert.equal(weekly.length, 18);
  assert.match(html, /data-static-journal-archive="true"/);
  assert.match(html, /18 published issues/);
  for (const issue of weekly) {
    const route = new URL(issue.canonicalUrl).pathname;
    assert.ok(html.includes('href="' + route + '"'), route);
    assert.ok(fs.existsSync(path.join(distDir, route.slice(1), 'index.html')), route);
  }
  const links = [...html.matchAll(/href="(\/journal\/[^"]+)"/g)].map(match => match[1]);
  assert.equal(links.length, 18);
  assert.equal(new Set(links).size, 18);
  assert.equal(links[0], '/journal/issue-19-i-still-have-to-remind-myself-to-ask-first');
  assert.equal(links[1], '/journal/issue-17-the-person-behind-the-ai-matters');
  assert.equal(links[2], '/journal/issue-16-i-build-with-ai');
  assert.doesNotMatch(html, /First Issue Coming Soon|launches with Issue #1|video-follow-up/);
});

test('Issue 15 has indexable standalone HTML with its approved lesson and video', () => {
  const route = '/journal/issue-15-can-ai-understand-your-business';
  const html = readOutputForRoute(route);
  assert.match(html, /data-static-journal="true"/);
  assert.match(html, /<h1>Can AI Understand Your Business\?<\/h1>/);
  assert.match(html, /2026-11-10/);
  assert.match(html, /This Week’s Challenge/);
  assert.ok(html.includes('https://youtu.be/8PQyPhqT_LE'));
  assert.ok(html.includes('/knowledge/ai-foundations/what-is-geo-getting-your-business-ready-for-ai-search'));
  assert.ok(html.includes('<link rel="canonical" href="https://newtechadvertising.com' + route + '"'));
  assert.doesNotMatch(html, /<meta name="robots" content="noindex/);
  const sitemap = fs.readFileSync(path.join(root, 'public', 'sitemap.xml'), 'utf8');
  assert.ok(sitemap.includes('<loc>https://newtechadvertising.com' + route + '</loc>'));
});

test('Issue 17 initial HTML preserves every teaching paragraph and its lesson, video and episode links', () => {
  const route = '/journal/issue-17-the-person-behind-the-ai-matters';
  const data = JSON.parse(fs.readFileSync(path.join(root, 'public', 'ai-sitemap.json'), 'utf8'));
  const issue = data.journalIssues.find(item => item.issueNumber === 17);
  assert.ok(issue);
  assert.equal(issue.sections.length, 5);
  const decode = value => value
    .replace(/&quot;/g, '"').replace(/&#39;|&apos;/g, "'")
    .replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');
  const normalize = value => value.replace(/\s+/g, ' ').trim();
  for (const outputPath of [
    path.join(distDir, route.slice(1) + '.html'),
    path.join(distDir, route.slice(1), 'index.html'),
  ]) {
    const html = fs.readFileSync(outputPath, 'utf8');
    assert.match(html, /data-static-journal="true"/);
    assert.match(html, /<h1>The Person Behind the AI Matters<\/h1>/);
    assert.match(html, /2026-11-23/);
    assert.ok(html.includes('<link rel="canonical" href="https://newtechadvertising.com' + route + '"'));
    assert.doesNotMatch(html, /<meta name="robots" content="noindex/);
    const text = normalize(decode(html
      .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, '')
      .replace(/<\/(?:p|li|h[1-6]|section|div)>/g, ' ')
      .replace(/<[^>]*>/g, '')));
    let previous = -1;
    for (const section of issue.sections) {
      for (const paragraph of section.body.split(/\n{2,}/)) {
        const expected = normalize(paragraph
          .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
          .replace(/^\d+\.\s+/gm, ''));
        const at = text.indexOf(expected, previous + 1);
        assert.ok(at > previous, section.heading + ': ' + expected);
        previous = at;
      }
    }
    for (const url of [
      'https://www.youtube.com/watch?v=0WvTalkYedk',
      'https://newtechadvertising.com/knowledge/ai-foundations/the-person-behind-the-ai-matters',
      'https://newtechadvertising.com/growth-show/the-person-behind-the-ai-matters',
    ]) assert.ok(html.includes('href="' + url + '"'), url);
  }
  const sitemap = fs.readFileSync(path.join(root, 'public', 'sitemap.xml'), 'utf8');
  assert.equal(sitemap.split('<loc>https://newtechadvertising.com' + route + '</loc>').length - 1, 1);
});

test('question-first knowledge resources are in every intentional discovery surface', () => {
  const sitemap = fs.readFileSync(path.join(root, 'public', 'sitemap.xml'), 'utf8');
  const aiSitemap = JSON.parse(fs.readFileSync(path.join(root, 'public', 'ai-sitemap.json'), 'utf8'));
  const llms = fs.readFileSync(path.join(root, 'public', 'llms.txt'), 'utf8');

  assert.doesNotMatch(sitemap, /<loc>https:\/\/newtechadvertising\.com\/insights<\/loc>/);
  assert.doesNotMatch(sitemap, /<loc>https:\/\/newtechadvertising\.com\/(?:business-journey|restaurant-social-media)<\/loc>/);
  assert.match(sitemap, /<loc>https:\/\/newtechadvertising\.com\/restaurants<\/loc>/);
  assert.match(sitemap, /<loc>https:\/\/newtechadvertising\.com\/digital-growth-advisor<\/loc>/);
  assert.equal(
    aiSitemap.publicPages.some(page => page.canonicalUrl === 'https://newtechadvertising.com/insights'),
    false
  );
  assert.doesNotMatch(llms, /https:\/\/newtechadvertising\.com\/insights/);

  for (const route of QUESTION_PATHS) {
    assert.match(sitemap, new RegExp('<loc>https://newtechadvertising\\.com' + route + '</loc>'));
    const aiSitemapPage = aiSitemap.publicPages.find(
      page => page.canonicalUrl === 'https://newtechadvertising.com' + route
    );
    assert.ok(aiSitemapPage, 'Expected AI sitemap entry for ' + route);
    const question = knowledgeQuestions.find(item => getKnowledgeQuestionPath(item) === route);
    const editorialDate = route === '/knowledge/questions' ? '2026-12-05' : (question?.updatedDate || KNOWLEDGE_QUESTION_LAST_UPDATED);
    assert.equal(aiSitemapPage.lastModified, editorialDate, 'Expected the answer’s editorial update date for ' + route);
    if (question?.publishedDate) {
      const output = readOutputForRoute(route);
      assert.ok(output.includes('"datePublished":"' + question.publishedDate + '"'), 'Preserve the original publication date for ' + route);
      assert.ok(output.includes('"dateModified":"' + editorialDate + '"'), 'Expose the actual revision date for ' + route);
      assert.ok(output.includes('<time datetime="' + editorialDate + '">Updated ' + editorialDate + '</time>'), 'Show the same revision date to readers for ' + route);
    }
  }

  assert.match(llms, /Start with a business question/);
  assert.match(llms, /How can AI help my small business\?/);

  const homepage = readOutputForRoute('/');
  assert.match(homepage, /<h1 class="seo-kicker">Practical AI, websites and local marketing for small businesses in Mason City, North Iowa and Southern Minnesota<\/h1>/);
  assert.match(homepage, /<p class="seo-lead">Find the one thing holding your business back, and fix that first\.<\/p>/);
  assert.equal((homepage.match(/<h1[\s>]/g) || []).length, 1, 'Homepage has exactly one H1');
  assert.match(homepage, /<a href="\/growth-guide">Your Digital Growth Guide™<\/a>/);

  const answerPage = readOutputForRoute('/knowledge/questions/how-can-a-small-business-use-ai');
  assert.match(answerPage, /<title>How Can AI Help My Small Business\? \| NTA<\/title>/);
  assert.match(answerPage, /<meta name="robots" content="index, follow/);
  assert.match(answerPage, /<link rel="canonical" href="https:\/\/newtechadvertising\.com\/knowledge\/questions\/how-can-a-small-business-use-ai" \/>/);
  assert.match(answerPage, /<h1>How can AI help my small business\?<\/h1>/);
  assert.match(answerPage, /Start by giving AI one useful job that supports real work/);
  assert.match(answerPage, /What AI can and cannot help with/);
  assert.match(answerPage, /Ask Your Digital Growth Guide™/);
  assert.match(answerPage, new RegExp('<time datetime="' + KNOWLEDGE_QUESTION_LAST_UPDATED + '">Updated ' + KNOWLEDGE_QUESTION_LAST_UPDATED + '<\\/time>'));
  assert.match(answerPage, new RegExp('\\\"dateModified\\\":\\\"' + KNOWLEDGE_QUESTION_LAST_UPDATED + '\\\"'));
  assert.equal((answerPage.match(/data-seo-static-question-schema="true"/g) || []).length, 4);
  assert.match(answerPage, /\"@type\":\"Article\"/);
  assert.match(answerPage, /\"@type\":\"FAQPage\"/);
  assert.match(answerPage, /\"@type\":\"BreadcrumbList\"/);
  assert.match(answerPage, /\"@type\":\"LearningResource\"/);
});

test('historical route variants can never inherit generic indexable metadata', () => {
  for (const route of [
    '/contentqueue',
    '/insights',
    '/Insights',
    '/restaurantsocialmedia',
    '/restaurant-social-media',
    '/business-journey',
    '/blogpost',
    '/website-rebuilds',
    '/KnowledgeCaptureWorkspace',
    '/NTAAIWorkforceOrchestrator',
    '/AdminAILab',
    '/admin',
    '/nta',
    '/client',
    '/portal',
    '/ops',
    '/agency',
    '/crm',
  ]) {
    const output = readOutputForRoute(route);
    assert.match(output, /<meta name="robots" content="noindex, nofollow" \/>/, route);
  }

  for (const route of [
    '/admin/retired-page',
    '/nta/retired-page',
    '/client/retired-page',
    '/portal/retired-page',
    '/ops/retired-page',
    '/agency/retired-page',
    '/crm/retired-page',
  ]) {
    const directOutput = path.join(distDir, route.replace(/^\//, ''));
    assert.equal(fs.existsSync(directOutput), false, route + ' must not inherit a public SPA file');
  }

  for (const output of listRenderedHtml()) {
    const visibleShell = output.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, '');
    if (/<meta name="robots" content="index, follow/.test(visibleShell)) {
      assert.doesNotMatch(visibleShell, /manages\s+5\s+data\s+types/i);
      assert.doesNotMatch(visibleShell, /<h1[^>]*>\s*Data types\s*<\/h1>/i);
    }
  }
});

test('retired public URLs have canonical cleanup HTML instead of homepage metadata', () => {
  const mappings = {"/services/ai-managed-marketing":"/ai-marketing-platform","/services/ai-marketing-systems":"/ai-marketing-platform","/SocialMediaContentSystem":"/ai-social-media","/social-media":"/ai-social-media","/CommunityPartnerProgram":"/community-partner","/getStarted":"/start","/TheHiddenCostOfOutdatedMarketing":"/hidden-cost-of-outdated-marketing","/SocialMediaRochesterMN":"/ai-social-media","/book-a-call":"/book-call"};
  for (const [oldPath, target] of Object.entries(mappings)) {
    const html = readOutputForRoute(oldPath);
    assert.ok(html.includes('rel="canonical" href="https://newtechadvertising.com' + target + '"'), oldPath);
    assert.match(html, /name="robots" content="noindex, (?:no)?follow"/);
    assert.doesNotMatch(html, /<title>Page Not Found/);
  }
});
test('website rebuild intake has its own preferred URL and metadata', () => {
  const html = readOutputForRoute('/rebuild-intake');
  assert.match(html, /Website Rebuild Request/);
  assert.ok(html.includes('rel="canonical" href="https://newtechadvertising.com/rebuild-intake"'));
});


// The candidate guard is tested with process stubs; no git writes, subprocesses
// or actual SEO regeneration occur inside these unit tests.
function candidateHarness({ before = '', after = '', buildStatus = 0, gitStatus = 0 } = {}) {
  const calls = [];
  let inspections = 0;
  const spawn = (command, args, options) => {
    calls.push({ command, args, options });
    if (command === 'git') {
      const value = inspections++ === 0 ? before : after;
      return { status: gitStatus, stdout: value, stderr: '' };
    }
    assert.equal(command, process.execPath);
    assert.deepEqual(args.slice(-1), ['build']);
    assert.equal(options.env.NTA_PODCAST_BUILD_MODE, 'candidate-offline');
    return { status: buildStatus };
  };
  return { spawn, calls };
}

test('offline candidate build preserves reviewed SEO source state', () => {
  const mock = candidateHarness();
  assert.equal(buildCandidate({ spawn: mock.spawn, gitSpawn: mock.spawn, env: {} }), 0);
  assert.deepEqual(mock.calls.map(call => call.command), ['git', process.execPath, 'git']);
  assert.deepEqual(mock.calls[0].args.slice(-3), ['public/sitemap.xml', 'public/ai-sitemap.json', 'public/llms.txt']);
});

test('candidate build refuses already dirty tracked SEO source files before spawning Vite', () => {
  const mock = candidateHarness({ before: ' M public/sitemap.xml' });
  assert.throws(() => buildCandidate({ spawn: mock.spawn, gitSpawn: mock.spawn, env: {} }), /already modified before the build/);
  assert.deepEqual(mock.calls.map(call => call.command), ['git']);
});

test('candidate build fails closed when SEO generation changes a tracked source', () => {
  const mock = candidateHarness({ after: ' M public/ai-sitemap.json\\n M public/llms.txt' });
  assert.throws(() => buildCandidate({ spawn: mock.spawn, gitSpawn: mock.spawn, env: {} }), /unexpectedly changed tracked SEO source files/);
  assert.deepEqual(mock.calls.map(call => call.command), ['git', process.execPath, 'git']);
});

test('candidate build preserves the Vite failure status when tracked SEO sources are unchanged', () => {
  const mock = candidateHarness({ buildStatus: 23 });
  assert.equal(buildCandidate({ spawn: mock.spawn, gitSpawn: mock.spawn, env: {} }), 23);
});

test('candidate build never assumes SEO state is clean when git inspection fails', () => {
  const mock = candidateHarness({ gitStatus: 128 });
  assert.throws(() => generatedSourceStatus({ spawn: mock.spawn }), /Could not verify generated SEO source/);
  assert.deepEqual(mock.calls.map(call => call.command), ['git']);
});




// Run the real SEO generator in throwaway snapshots. No tracked source,
// browser session, visitor submission or provider call is used.
const SEO_DATE_SOURCES = ['public/ai-sitemap.json', 'public/sitemap.xml', 'public/llms.txt'];

function seoDateFixture(date, missingDate = '') {
  const temporary = fs.mkdtempSync(path.join(os.tmpdir(), 'nta-seo-date-test-'));
  try {
    for (const entry of ['scripts', 'src', 'package.json', 'index.html']) {
      fs.cpSync(path.join(root, entry), path.join(temporary, entry), { recursive: true });
    }
    fs.mkdirSync(path.join(temporary, 'public'));
    for (const file of SEO_DATE_SOURCES) {
      fs.copyFileSync(path.join(root, file), path.join(temporary, file));
    }
    fs.symlinkSync(path.join(root, 'node_modules'), path.join(temporary, 'node_modules'), 'dir');
    fs.mkdirSync(path.join(temporary, 'dist'));
    fs.copyFileSync(path.join(root, 'index.html'), path.join(temporary, 'dist', 'index.html'));

    const sitemapFile = path.join(temporary, 'public', 'ai-sitemap.json');
    const data = JSON.parse(fs.readFileSync(sitemapFile, 'utf8'));
    let canonicalUrl;
    if (missingDate === 'journal') {
      const issue = data.journalIssues.find(item => item.publicStatus === 'published');
      assert.ok(issue, 'The fixture needs a published Journal issue');
      canonicalUrl = issue.canonicalUrl;
      delete issue.lastModified;
    } else if (missingDate === 'lesson') {
      const collection = collectionsOrder.find(item => item.lessons?.length);
      canonicalUrl = 'https://newtechadvertising.com/knowledge/' + collection.slug + '/' + collection.lessons[0].slug;
      const lesson = data.knowledgeCollections.flatMap(item => item.lessons || [])
        .find(item => item.canonicalUrl === canonicalUrl);
      assert.ok(lesson, 'The fixture needs an indexed lesson');
      delete lesson.lastModified;
    }
    if (missingDate) fs.writeFileSync(sitemapFile, JSON.stringify(data, null, 2) + '\n');

    const fingerprints = () => Object.fromEntries(SEO_DATE_SOURCES.map(file => [
      file, createHash('sha256').update(fs.readFileSync(path.join(temporary, file))).digest('hex'),
    ]));
    const before = fingerprints();
    const bootstrap = [
      "import { collectionsOrder } from './src/data/masterCurriculum.js';",
      "const NativeDate = Date;",
      'const frozen = NativeDate.parse(' + JSON.stringify(date + 'T12:00:00Z') + ');',
      'globalThis.Date = class extends NativeDate { constructor(...args) { super(...(args.length ? args : [frozen])); } static now() { return frozen; } };',
      "globalThis.fetch = () => { throw new Error('Network disabled for the SEO date regression'); };",
      'if (' + JSON.stringify(missingDate) + " === 'lesson') {",
      '  const lesson = collectionsOrder.find(item => item.lessons?.length).lessons[0];',
      '  delete lesson.modifiedDate;',
      '  delete lesson.publishedDate;',
      '}',
      "await import('./scripts/generate-seo-pages.mjs');",
    ].join('\n');
    const bootstrapFile = path.join(temporary, 'simulate-editorial-date.mjs');
    fs.writeFileSync(bootstrapFile, bootstrap);
    const result = spawnSync(process.execPath, [
      '--experimental-loader=./scripts/resolve-extensionless-modules.mjs', bootstrapFile,
    ], {
      cwd: temporary, encoding: 'utf8', timeout: 30_000,
      env: { ...process.env, NTA_PODCAST_BUILD_MODE: 'candidate-offline' },
    });
    if (result.error) throw result.error;
    return { status: result.status, stderr: result.stderr, before, after: fingerprints(), canonicalUrl };
  } finally {
    fs.rmSync(temporary, { recursive: true, force: true });
  }
}

test('SEO generation keeps reviewed content dates unchanged across build days', () => {
  const first = seoDateFixture('2026-11-06');
  const second = seoDateFixture('2026-11-07');
  assert.equal(first.status, 0, first.stderr);
  assert.equal(second.status, 0, second.stderr);
  assert.deepEqual(first.after, first.before, 'A build must preserve reviewed SEO source');
  assert.deepEqual(second.after, second.before, 'A later build must preserve the same source');
  assert.deepEqual(first.after, second.after, 'The build clock cannot change content dates');
});

for (const missingDate of ['journal', 'lesson']) {
  test('SEO generation refuses an undated ' + missingDate + ' before rewriting source', () => {
    for (const date of ['2026-11-06', '2026-11-07']) {
      const result = seoDateFixture(date, missingDate);
      assert.notEqual(result.status, 0, 'Unknown content dates must not become the build day');
      assert.match(result.stderr, /requires a saved YYYY-MM-DD content date/);
      assert.ok(result.stderr.includes(result.canonicalUrl), 'Identify the content that needs a date');
      assert.deepEqual(result.after, result.before, 'Reject missing dates before changing source');
    }
  });
}

import vm from 'node:vm';
import { createRequire } from 'node:module';
import ts from 'typescript';
import * as schemaManager from '../src/lib/seoSchema.js';
import { getSeoMetadata } from '../src/config/seoMetadata.js';
import * as socialLinks from '../src/config/socialLinks.js';
import * as serviceArea from '../src/config/serviceArea.js';
import * as brandAssets from '../src/config/brandAssets.js';
import * as videoPublication from '../src/lib/videoPublication.js';
import { VIDEO_WATCH_PAGES } from '../src/data/videoSeo.js';
import * as bookSeo from '../src/data/bookSeo.js';

// A small head-only DOM for executing the actual SEOHead and RouteMeta effects.
// It cannot fetch, submit, invoke a provider, or read a signed-in browser.
function schemaHead(html = '') {
  class HeadElement {
    constructor(tag) { this.tagName = tag; this.attributes = new Map(); this.textContent = ''; this.parentNode = null; }
    getAttribute(name) { return this.attributes.get(name) ?? null; }
    setAttribute(name, value) { this.attributes.set(name, String(value)); }
    set type(value) { this.setAttribute('type', value); }
    set className(value) { this.setAttribute('class', value); }
    set text(value) { this.textContent = value; }
    remove() { this.parentNode?.removeChild(this); }
  }
  const children = [];
  const matches = (node, selector) => {
    const match = selector.match(/^([a-z]+)(?:\[([^=\]]+)(?:="([^"]*)")?\])?$/);
    assert.ok(match, 'Unsupported head selector: ' + selector);
    return node.tagName === match[1] && (!match[2] ||
      (match[3] === undefined ? node.getAttribute(match[2]) !== null : node.getAttribute(match[2]) === match[3]));
  };
  const head = {
    appendChild(node) { children.push(node); node.parentNode = head; return node; },
    removeChild(node) { const index = children.indexOf(node); if (index !== -1) children.splice(index, 1); node.parentNode = null; },
    querySelectorAll(selector) { return children.filter(node => matches(node, selector)); },
    querySelector(selector) { return this.querySelectorAll(selector)[0] ?? null; },
  };
  const doc = { head, title: '', createElement: tag => new HeadElement(tag) };
  for (const match of html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)) {
    if (!match[1].includes('application/ld+json')) continue;
    const node = doc.createElement('script');
    for (const attr of match[1].matchAll(/([\w-]+)="([^"]*)"/g)) node.setAttribute(attr[1], attr[2]);
    node.textContent = match[2];
    head.appendChild(node);
  }
  return doc;
}
const schemaNodes = doc => doc.head.querySelectorAll('script[type="application/ld+json"]')
  .flatMap(script => { const value = JSON.parse(script.textContent); return value['@graph'] || [value]; });
const schemasOfType = (doc, type) => schemaNodes(doc).filter(node => [node['@type']].flat().includes(type));

function headEffects(doc, pathname, componentPath = 'src/components/shared/SEOHead.jsx') {
  const effects = [];
  const exports = {};
  const context = {
    exports, URL, document: doc,
    window: { location: { pathname, origin: 'https://preview.example.test' } },
    require(id) {
      if (id === 'react') return { useEffect: effect => effects.push(effect), useLayoutEffect: effect => effects.push(effect) };
      if (id === 'react-router-dom') return { useLocation: () => ({ pathname }) };
      if (id === '@/config/seoMetadata') return { getSeoMetadata };
      if (id === '@/config/socialLinks') return socialLinks;
      if (id === '@/config/serviceArea') return serviceArea;
      if (id === '@/config/brandAssets') return brandAssets;
      if (id === '@/lib/videoPublication') return videoPublication;
      if (id === '@/lib/seoSchema') return schemaManager;
      if (id === '@/data/bookSeo.js') return bookSeo;
      if (id === '@/lib/publicTracking') return { trackPublicPageView() {}, installPublicIntentTracking() {} };
      throw new Error('Unexpected module: ' + id);
    },
  };
  const compiled = ts.transpileModule(fs.readFileSync(path.join(root, componentPath), 'utf8'), {
    compilerOptions: { target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.CommonJS, jsx: ts.JsxEmit.ReactJSX },
    reportDiagnostics: true,
  });
  assert.equal(compiled.diagnostics?.filter(d => d.category === ts.DiagnosticCategory.Error).length, 0);
  vm.runInNewContext(compiled.outputText, context);
  return props => {
    exports.default(props);
    const cleanups = effects.splice(0).map(effect => effect()).filter(fn => typeof fn === 'function');
    return () => cleanups.forEach(cleanup => cleanup());
  };
}

test('initial production schema has one site graph and no repeated entity IDs on every sitemap page', () => {
  const sitemap = fs.readFileSync(path.join(root, 'public/sitemap.xml'), 'utf8');
  for (const match of sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)) {
    const route = new URL(match[1]).pathname;
    const doc = schemaHead(readOutputForRoute(route));
    const ids = schemaNodes(doc).map(node => node['@id']).filter(Boolean);
    assert.equal(ids.length, new Set(ids).size, route + ' contains duplicate entity definitions');
    assert.equal(doc.head.querySelectorAll('script[data-seo-site-schema="true"]').length, 1, route);
    for (const script of doc.head.querySelectorAll('script[data-seo-canonical]')) {
      assert.equal(script.getAttribute('data-seo-canonical'), getSeoMetadata(route).canonical, route);
    }
  }
});

test('the actual homepage SEO effect adopts the site graph without losing the initial logo or founding date', () => {
  const doc = schemaHead(readOutputForRoute('/'));
  const before = schemasOfType(doc, 'Organization')[0];
  const cleanup = headEffects(doc, '/')({});
  for (const type of ['Organization', 'Person', 'WebSite']) assert.equal(schemasOfType(doc, type).length, 1, type);
  const after = schemasOfType(doc, 'Organization')[0];
  assert.equal(after.logo, before.logo);
  assert.equal(after.foundingDate, before.foundingDate);
  cleanup();
  for (const type of ['Organization', 'Person', 'WebSite']) assert.equal(schemasOfType(doc, type).length, 1, type);
});

test('lesson hydration adopts rich static Article and LearningResource nodes and preserves editorial dates', () => {
  const route = '/knowledge/ai-foundations/i-asked-ai-to-seo-my-website-why-wasnt-that-enough';
  const doc = schemaHead(readOutputForRoute(route));
  const before = schemasOfType(doc, 'Article')[0];
  assert.ok(before.dateModified);
  const cleanup = headEffects(doc, route)({
    articleData: { title: before.headline }, learningData: { name: before.headline },
  });
  assert.equal(schemasOfType(doc, 'Article').length, 1);
  assert.equal(schemasOfType(doc, 'LearningResource').length, 1);
  assert.equal(schemasOfType(doc, 'Article')[0].dateModified, before.dateModified);
  cleanup();
  assert.equal(schemasOfType(doc, 'Article')[0].dateModified, before.dateModified);
});

test('actual RouteMeta navigation retires all old page schemas while preserving site and unrelated schema', () => {
  const oldRoute = '/knowledge/ai-foundations/i-asked-ai-to-seo-my-website-why-wasnt-that-enough';
  const doc = schemaHead(readOutputForRoute(oldRoute));
  const unrelated = doc.createElement('script');
  unrelated.type = 'application/ld+json';
  unrelated.textContent = JSON.stringify({ '@type': 'Dataset', name: 'Unrelated owner' });
  doc.head.appendChild(unrelated);
  const cleanup = headEffects(doc, oldRoute)({ articleData: { title: 'Lesson' } });
  headEffects(doc, '/contact', 'src/components/shared/RouteMeta.jsx')();
  cleanup();
  assert.equal(doc.head.querySelectorAll('script[data-seo-canonical]').length, 0);
  assert.equal(schemasOfType(doc, 'Dataset').length, 1);
  assert.equal(schemasOfType(doc, 'Organization').length, 1);
  assert.equal(doc.head.querySelector('link[rel="canonical"]').getAttribute('href'), getSeoMetadata('/contact').canonical);
});

test('canonical breadcrumbs follow the preferred route on preview hosts and legacy aliases', () => {
  const doc = schemaHead(fs.readFileSync(path.join(root, 'index.html'), 'utf8'));
  headEffects(doc, '/SocialMediaRochesterMN')({});
  const canonical = getSeoMetadata('/SocialMediaRochesterMN').canonical;
  const breadcrumb = schemasOfType(doc, 'BreadcrumbList')[0].itemListElement;
  assert.equal(breadcrumb[0].item, 'https://newtechadvertising.com/');
  assert.equal(breadcrumb.at(-1).item, canonical);
  assert.ok(breadcrumb.every(item => !item.item.includes('preview.example.test')));
  assert.equal(schemaManager.canonicalPageUrl('https://www.newtechadvertising.com/contact/?source=test#part'), 'https://newtechadvertising.com/contact');
});

test('valid video hydration preserves the original upload date and never duplicates the video', () => {
  for (const route of [
    VIDEO_WATCH_PAGES.find(video => video.path.startsWith('/learning-center/videos/')).path,
    VIDEO_WATCH_PAGES.find(video => video.category === 'Growth Show').path,
  ]) {
  const doc = schemaHead(readOutputForRoute(route));
  const video = schemasOfType(doc, 'VideoObject')[0];
  assert.ok(video?.uploadDate);
  headEffects(doc, route)({ videoData: video });
  assert.equal(schemasOfType(doc, 'VideoObject').length, 1);
  assert.equal(schemasOfType(doc, 'VideoObject')[0].uploadDate, video.uploadDate);
  }
});

test('the actual book wrapper adopts Book schema without deleting its learning metadata', () => {
  const book = bookSeo.BOOK_PAGES[0];
  const doc = schemaHead(readOutputForRoute(book.path));
  const before = JSON.stringify(schemasOfType(doc, 'LearningResource'));
  const cleanup = headEffects(doc, book.path, 'src/components/books/BookStructuredData.jsx')({ book });
  assert.equal(schemasOfType(doc, 'Book').length, 1);
  assert.equal(JSON.stringify(schemasOfType(doc, 'LearningResource')), before);
  assert.equal(schemasOfType(doc, 'Book')[0].datePublished, undefined);
  cleanup();
  assert.equal(schemasOfType(doc, 'Book').length, 1);
});

test('native video pages and their generator delegate schema without deleting the static learning records', () => {
  const files = VIDEO_WATCH_PAGES.map(video => path.join(root, 'src/pages', video.path + '.jsx'));
  let native = 0;
  for (const file of files) {
    const source = fs.readFileSync(file, 'utf8');
    if (!source.includes('const VIDEO_SCHEMA')) continue;
    native++;
    assert.match(source, /videoData=\{VIDEO_SCHEMA\}/, file);
    assert.doesNotMatch(source, /querySelectorAll\('script\[data-seo-static-video-schema/, file);
    assert.doesNotMatch(source, /<script type="application\/ld\+json"/, file);
  }
  assert.equal(native, 13);
  const generator = fs.readFileSync(path.join(root, 'scripts/generate-native-video-pages.mjs'), 'utf8');
  assert.ok(generator.includes('videoData={VIDEO_SCHEMA}'));
  assert.equal(generator.includes('data-seo-static-video-schema'), false);
});

test('distinct videos remain separate and schema text cannot break out of its script', () => {
  const canonical = 'https://newtechadvertising.com/example';
  const makeVideo = id => ({ '@type': 'VideoObject', name: '</script><p>text', embedUrl: 'https://www.youtube-nocookie.com/embed/' + id });
  const markup = schemaManager.pageSchemaMarkup([makeVideo('one'), makeVideo('two')].map(video =>
    '<script type="application/ld+json">' + JSON.stringify(video).replace(/</g, '\\u003c') + '</script>').join(''), canonical);
  const doc = schemaHead(markup);
  const cleanup = schemaManager.addPageSchema(doc, { ...makeVideo('one'), embedUrl: 'https://www.youtube.com/embed/one?rel=0' }, canonical);
  assert.equal(schemasOfType(doc, 'VideoObject').length, 2);
  assert.doesNotMatch(markup, /<p>text/);
  cleanup();
  schemaManager.clearStalePageSchemas(doc, 'https://newtechadvertising.com/contact');
  assert.equal(schemasOfType(doc, 'VideoObject').length, 0);
});

test('production text assets do not ship the retired client proposal', () => {
  const assets = path.join(distDir, 'assets');
  const javascript = fs.readdirSync(assets).filter(file => /\.(?:js|map)$/.test(file));
  assert.ok(javascript.length > 0, 'Expected built public JavaScript');
  for (const file of javascript) {
    const body = fs.readFileSync(path.join(assets, file), 'utf8');
    assert.equal(body.includes('Introductory discussion proposal'), false, 'retired proposal prose in ' + file);
    assert.equal(body.includes('ApplianceOutletCampaignProposal'), false, 'retired source module in ' + file);
  }
});

test('the six question follow-ons deliver worked examples without changing original publication dates', () => {
  const slugs = [
    'why-does-ai-give-bad-answers',
    'what-should-i-automate-in-my-small-business',
    'how-can-ai-use-knowledge-already-inside-my-company',
    'how-can-ai-help-with-social-media-for-my-business',
    'how-can-employees-use-ai-at-work',
    'how-do-i-compare-ai-cost-with-business-value',
  ];
  for (const slug of slugs) {
    const question = knowledgeQuestions.find(item => item.slug === slug);
    assert.ok(question, 'Keep the existing question ' + slug);
    const html = readOutputForRoute(getKnowledgeQuestionPath(question));
    assert.match(html, /Illustrative|fictional/i, 'Identify the example honestly: ' + slug);
    const revisionDate = slug === 'how-can-ai-help-with-social-media-for-my-business' ? '2026-12-05' : slug === 'how-do-i-compare-ai-cost-with-business-value' ? '2026-12-07' : '2026-11-12';
    assert.ok(html.includes('"dateModified":"' + revisionDate + '"'), 'Actual revision date: ' + slug);
    const originalDate = slug === 'how-do-i-compare-ai-cost-with-business-value' ? '2026-09-29' : '2026-09-11';
    assert.ok(html.includes('"datePublished":"' + originalDate + '"'), 'Original publication date: ' + slug);
  }
  const social = readOutputForRoute('/knowledge/questions/how-can-ai-help-with-social-media-for-my-business');
  assert.ok(social.includes('href="/knowledge/ai-foundations/start-with-the-work-not-the-tool"'));
  assert.ok(social.includes('href="/knowledge/questions/where-should-i-start-with-ai"'));
  const visibility = readOutputForRoute('/knowledge/questions/how-can-my-business-show-up-in-chatgpt-and-ai-search');
  assert.ok(visibility.includes('href="/knowledge/ai-foundations/what-is-geo-getting-your-business-ready-for-ai-search"'));
});

test('the cost worksheet exposes the full comparison as a semantic table with qualified results', () => {
  const html = readOutputForRoute('/knowledge/questions/how-do-i-compare-ai-cost-with-business-value');
  assert.match(html, /<caption>Illustrative monthly cost worksheet<\/caption>/);
  assert.match(html, /<th scope="col">Usual process<\/th>/);
  assert.match(html, /<th scope="col">AI trial<\/th>/);
  assert.match(html, /<th scope="row">One-time setup<\/th>/);
  assert.ok(html.includes('$100 + $20 + $30 = $150'));
  assert.ok(html.includes('$100 + $20 = $120'));
  assert.ok(html.includes('including preparation, review, and corrections'));
  assert.ok(html.includes('Time freed is capacity you can use elsewhere'));
  assert.ok(html.includes('fictional figures'));
});


test('route-default social metadata survives navigation from SEOHead to a page without it', () => {
  const doc = schemaHead();
  headEffects(doc, '/', 'src/components/shared/RouteMeta.jsx')();
  const cleanupHome = headEffects(doc, '/')({});
  const route = '/learning-center/videos';
  headEffects(doc, route, 'src/components/shared/RouteMeta.jsx')();
  // React runs a departing page's passive cleanup after the new layout effect.
  cleanupHome();
  const metadata = getSeoMetadata(route);
  for (const [name, value] of [['og:title', metadata.title], ['og:description', metadata.description], ['og:url', metadata.canonical], ['og:image', brandAssets.NTA_SOCIAL_IMAGE_URL]]) {
    const elements = doc.head.querySelectorAll('meta[property="' + name + '"]');
    assert.equal(elements.length, 1, name);
    assert.equal(elements[0].getAttribute('content'), value, name);
  }
  assert.equal(doc.head.querySelector('meta[name="twitter:title"]').getAttribute('content'), metadata.title);
  assert.equal(doc.head.querySelector('meta[name="description"]').getAttribute('content'), metadata.description);
  headEffects(doc, '/contact', 'src/components/shared/RouteMeta.jsx')();
  assert.equal(doc.head.querySelector('meta[property="og:url"]').getAttribute('content'), getSeoMetadata('/contact').canonical);
});

test('all published book pages are in both discovery indexes and have an indexable output', () => {
  const sitemap = fs.readFileSync(path.join(root, 'public/sitemap.xml'), 'utf8');
  const ai = JSON.parse(fs.readFileSync(path.join(root, 'public/ai-sitemap.json'), 'utf8'));
  for (const book of bookSeo.BOOK_PAGES) {
    const canonical = 'https://newtechadvertising.com' + book.path;
    assert.ok(sitemap.includes('<loc>' + canonical + '</loc>'), book.path);
    assert.ok(ai.publicPages.some(page => page.canonicalUrl === canonical), book.path);
    const html = readOutputForRoute(book.path);
    assert.ok(html.includes('rel="canonical" href="' + canonical + '"'), book.path);
    assert.doesNotMatch(html, /<meta name="robots" content="noindex/);
  }
});

test('industry cards continue into real reviewed question pages and video watch IDs are unique', () => {
  const hub = fs.readFileSync(path.join(root, 'src/pages/IndustriesHub.jsx'), 'utf8');
  const links = [...hub.matchAll(/href:'(\/knowledge\/questions\/[^']+)'/g)].map(match => match[1]);
  assert.equal(links.length, 4);
  for (const route of links) {
    assert.equal(getSeoMetadata(route).noIndex, false, route);
    assert.ok(readOutputForRoute(route).includes('https://newtechadvertising.com' + route));
  }
  const lesson = fs.readFileSync(path.join(root, 'src/pages/BusinessOwnersAreTiredOfBeingSold.jsx'), 'utf8');
  assert.equal([...lesson.matchAll(/id="watch"/g)].length, 1);
});
test('important public initial HTML exposes one verified sharing image and never hides text behind a script-only cover', () => {
  for (const route of ['/', '/contact', '/knowledge', '/books', '/knowledge/questions/why-isnt-my-website-generating-leads']) {
    const html = readOutputForRoute(route);
    assert.ok(html.includes('<meta property="og:image" content="' + brandAssets.NTA_SOCIAL_IMAGE_URL + '"'));
    assert.ok(html.includes('<meta name="twitter:image" content="' + brandAssets.NTA_SOCIAL_IMAGE_URL + '"'));
    assert.equal((html.match(/property="og:image"/g) || []).length, 1, route);
    assert.equal((html.match(/name="twitter:image"/g) || []).length, 1, route);
    assert.doesNotMatch(html, /og-image\.png|nta-public-startup-cover/);
    assert.match(html, /<h1[\s>]/);
    assert.match(html, /background:\s*#020617/);
  }
});

test('founder portrait and publisher logo use the existing identity assets rather than the social fallback', () => {
  const doc = schemaHead();
  headEffects(doc, '/contact')({ articleData: { title: 'Test article' } });
  assert.equal(schemasOfType(doc, 'Person')[0].image, brandAssets.RICK_HEADSHOT_URL);
  const article = schemasOfType(doc, 'Article')[0];
  assert.equal(article.publisher.logo.url, brandAssets.NTA_LOGO_URL);
  assert.equal(article.image, brandAssets.NTA_SOCIAL_IMAGE_URL);
  assert.equal(doc.head.querySelector('meta[property="og:image"]').getAttribute('content'), brandAssets.NTA_SOCIAL_IMAGE_URL);
});

test('homepage and client case initial HTML carry the same dated public work and result limits', () => {
  for (const route of ['/', APPLIANCE_OUTLET_CASE.path]) {
    const html = readOutputForRoute(route);
    assert.match(html, /data-static-client-work="true"/);
    for (const statement of [
      APPLIANCE_OUTLET_CASE.need, APPLIANCE_OUTLET_CASE.work,
      APPLIANCE_OUTLET_CASE.observed, APPLIANCE_OUTLET_CASE.resultLimit,
      APPLIANCE_OUTLET_CASE.videoContext,
    ]) assert.ok(html.includes(statement), route + ': ' + statement);
    for (const url of [APPLIANCE_OUTLET_CASE.websiteUrl, APPLIANCE_OUTLET_CASE.videoUrl]) {
      assert.ok(html.includes('href="' + url + '"'), route + ': ' + url);
    }
    assert.doesNotMatch(html, /app\.applianceoutletsupercenter\.com|illegal-campaign-vault-sync|my-office\?view=campaigns/);
  }
  const html = readOutputForRoute(APPLIANCE_OUTLET_CASE.path);
  const schemas = [...html.matchAll(/<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)]
    .flatMap(match => { const item = JSON.parse(match[1]); return item['@graph'] || [item]; });
  const article = schemas.find(item => item.headline === APPLIANCE_OUTLET_CASE.headline);
  assert.ok(article);
  assert.equal(article.datePublished, '2026-10-20');
  assert.equal(article.dateModified, '2026-12-06');
  assert.ok(html.includes('rel="canonical" href="https://newtechadvertising.com' + APPLIANCE_OUTLET_CASE.path + '"'));
});

test('audit search copy and saved editorial dates match the email-first request and updated case', () => {
  const html = readOutputForRoute('/free-audit');
  assert.match(html, /Email is required for a reply; phone is optional/);
  assert.match(html, /starts with the business website you provide/);
  const sitemap = fs.readFileSync(path.join(root, 'public/sitemap.xml'), 'utf8');
  const blocks = sitemap.match(/<url>[\s\S]*?<\/url>/g) || [];
  for (const route of ['/free-audit', '/case-studies', APPLIANCE_OUTLET_CASE.path]) {
    const block = blocks.find(item => item.includes('<loc>https://newtechadvertising.com' + route + '</loc>'));
    assert.ok(block, route);
    assert.ok(block.includes('<lastmod>2026-12-06</lastmod>'), route);
  }
});
