import assert from 'node:assert/strict';
import fs from 'node:fs';
import test from 'node:test';
import { SEED_GROWTH_SHOW_EPISODES } from '../src/data/growthShowEpisodes.js';
import { getSeoMetadata } from '../src/config/seoMetadata.js';
import { GROWTH_SHOW_AUDIO } from '../src/data/growthShowAudio.js';
import { isPodcastAudioReady } from '../src/lib/growthShowPodcast.js';
import { installNotFoundMetadata } from '../src/lib/notFoundMetadata.js';
import { QUESTION_DISCOVERY_PAGES, SEARCH_RECOVERY_CONTENT_DATE, SEARCH_RECOVERY_CHANGED_PAGES } from '../src/data/questionDiscovery.js';
import { getKnowledgeQuestionBySlug, getKnowledgeQuestionPath } from '../src/data/knowledgeQuestions.js';

function output(route) {
  for (const file of ['dist' + route, 'dist' + route + '.html', 'dist' + route + '/index.html']) {
    if (fs.existsSync(file) && fs.statSync(file).isFile()) return fs.readFileSync(file, 'utf8');
  }
  assert.fail('Missing output for ' + route);
}

test('every published Growth Show episode has its own initial content and native route', () => {
  const registry = fs.readFileSync('src/pages.config.js', 'utf8');
  const sitemap = fs.readFileSync('public/sitemap.xml', 'utf8');
  for (const episode of SEED_GROWTH_SHOW_EPISODES.filter(e => e.status === 'Published')) {
    const route = '/growth-show/' + episode.slug;
    const html = output(route);
    assert.ok(html.includes('<h1>' + episode.title.replaceAll('&', '&amp;').replaceAll("\'", '&#39;') + '</h1>'), route);
    assert.ok(html.includes('youtube-nocookie.com/embed/' + episode.youtube_video_id), route);
    assert.ok(registry.includes("'" + route.slice(1) + "':"), route);
    assert.ok(sitemap.includes('<loc>https://newtechadvertising.com' + route + '</loc>'), route);
    assert.ok(getSeoMetadata(route).title.includes(episode.title));
    assert.doesNotMatch(html, /<h1>Advertise Better/);
    assert.doesNotMatch(html, /nta-journal-issue-5-fallback/);
  }
});

test('podcast initial content and error output are distinct from the homepage', () => {
  const podcasts = output('/podcasts');
  assert.match(podcasts, /<h1>Prefer to listen\? Start here\.<\/h1>/);
  assert.equal((podcasts.match(/<audio /g) || []).length, SEED_GROWTH_SHOW_EPISODES.filter(e => e.status === 'Published' && isPodcastAudioReady(GROWTH_SHOW_AUDIO[e.youtube_video_id])).length);
  assert.doesNotMatch(podcasts, /nta-journal-issue-5-fallback/);
  assert.match(output('/404.html'), /name="robots" content="noindex, nofollow"/);
  assert.equal(getSeoMetadata('/definitely-not-a-real-page').noIndex, true);
  assert.equal(getSeoMetadata('/knowledge/business-foundations/nonexistent-lesson').noIndex, true);
});

test('Contact initial HTML identifies the inquiry page and offers usable call and text links without JavaScript', () => {
  const metadata = getSeoMetadata('/contact');
  const html = fs.readFileSync('dist/contact.html', 'utf8');
  const dir = fs.readFileSync('dist/contact/index.html', 'utf8');
  assert.equal(html, dir);
  assert.ok(html.includes('<title>' + metadata.title + '</title>'));
  assert.ok(html.includes('<link rel="canonical" href="' + metadata.canonical + '"'));
  assert.match(html, /<h1>Talk with Rick: call, text, email, or book 30 minutes\.<\/h1>/);
  assert.match(html, /<h2>Ask Rick to follow up<\/h2>/);
  assert.match(html, /href="tel:6414208816"/);
  assert.match(html, /href="sms:16414208816"/);
  assert.match(html, /require JavaScript/);
  assert.doesNotMatch(html, /<form\b|name="robots" content="[^"]*noindex/);
});

test('clean public routes have matching directory indexes for exact-path hosting', () => {
  const sitemap = fs.readFileSync('public/sitemap.xml', 'utf8');
  const urls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(match => new URL(match[1]).pathname);
  for (const route of urls.filter(route => route !== '/')) {
    const directoryHtml = fs.readFileSync('dist' + route + '/index.html', 'utf8');
    assert.equal(directoryHtml, output(route), route);
    assert.match(directoryHtml, /<link rel="canonical"/, route);
  }
});

test('lesson metadata uses approved lesson information', () => {
  const metadata = getSeoMetadata('/knowledge/truth-about-business-growth/business-owners-are-tired-of-being-sold');
  assert.match(metadata.title, /Business Owners Are Tired of Being Sold/);
  assert.notEqual(metadata.description, 'A practical lesson for small-business owners about AI, growth, customer trust, and useful business systems.');
});

test('every sitemap page stays indexable in route metadata and generated HTML', () => {
  const sitemap = fs.readFileSync('public/sitemap.xml', 'utf8');
  for (const match of sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)) {
    const route = new URL(match[1]).pathname;
    assert.equal(getSeoMetadata(route).noIndex, false, route);
    const html = route === '/' ? fs.readFileSync('dist/index.html', 'utf8') : output(route);
    assert.doesNotMatch(html, /name="robots" content="[^"]*noindex/, route);
  }
});

test('unknown content paths cannot inherit public indexing permission', () => {
  for (const route of ['/knowledge/nonexistent/fake', '/services/nonexistent', '/growth-show/nonexistent', '/journal/fake', '/agency/AgencyClientCMS']) {
    assert.equal(getSeoMetadata(route).noIndex, true, route);
  }
  assert.equal(getSeoMetadata('/journal/seo-vs-ai-search').noIndex, false);
  assert.equal(getSeoMetadata('/journal/a-new-published-issue', { publishedJournal: true }).noIndex, false);
  assert.equal(getSeoMetadata('/agency/AgencyClientCMS', { publishedJournal: true }).noIndex, true);
});

test('newest published Journal retains its approved content and public route', () => {
  const route = '/journal/issue-10-a-better-way-to-buy-advertising';
  const html = output(route);
  assert.match(html, /<h1>A Better Way to Buy Advertising<\/h1>/);
  assert.match(html, /We've spent decades teaching people how to sell advertising|We&#39;ve spent decades teaching people how to sell advertising/);
  assert.match(html, /814-k8Tl-LE/);
  assert.match(html, /business-owners-are-tired-of-being-sold/);
  assert.equal(getSeoMetadata(route).noIndex, false);
  assert.ok(fs.existsSync('src/pages' + route + '.jsx'));
});

test('priority questions are linked from their relevant public entry pages in initial HTML', () => {
  for (const group of QUESTION_DISCOVERY_PAGES) {
    const html = group.page === '/' ? fs.readFileSync('dist/index.html', 'utf8') : output(group.page);
    assert.ok(html.includes('id="discovery-questions-heading"'), group.page);
    for (const slug of group.slugs) {
      const question = getKnowledgeQuestionBySlug(slug);
      assert.ok(question, slug);
      const route = getKnowledgeQuestionPath(question);
      assert.ok(html.includes('href="' + route + '"'), group.page + ' -> ' + route);
      assert.equal(getSeoMetadata(route).noIndex, false, route);
    }
  }
});

test('revised answers and streaming guide retain practical content and real proof destinations', () => {
  assert.match(output('/knowledge/questions/what-ai-tools-does-a-small-business-really-need'), /A practical test for comparing AI tools/);
  assert.match(output('/knowledge/questions/what-ai-tools-does-a-small-business-really-need'), /Working with documents/);
  assert.match(output('/knowledge/questions/where-should-i-start-with-ai'), /href="\/case-studies\/how-nta-became-a-digital-growth-office"/);
  assert.match(output('/knowledge/questions/how-can-ai-help-with-social-media-for-my-business'), /href="\/case-studies\/appliance-outlet"/);
  const streaming = output('/streaming-tv-advertising');
  assert.match(streaming, /How does a streaming TV campaign work\?/);
  assert.match(streaming, /Review delivery and business response separately/);
});

test('missing-page renderer status stays isolated from every valid public page', () => {
  assert.match(output('/404.html'), /name="prerender-status-code" content="404"/);
  assert.match(output('/404.html'), /<h1>Page not found<\/h1>/);
  const sitemap = fs.readFileSync('dist/sitemap.xml', 'utf8');
  for (const match of sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)) {
    const route = new URL(match[1]).pathname;
    const html = route === '/' ? fs.readFileSync('dist/index.html', 'utf8') : output(route);
    assert.doesNotMatch(html, /name="prerender-status-code"/, route);
  }
  const currentContentDates = new Map([
    ...SEARCH_RECOVERY_CHANGED_PAGES.map(route => [route, SEARCH_RECOVERY_CONTENT_DATE]),
    ...['/about', '/contact', '/growth-guide', '/work-with-nta'].map(route => [route, '2026-12-06']),
    ['/', '2026-12-07'],
    ['/ai-seo', '2026-12-07'],
    ['/hvac-marketing-north-iowa', '2026-12-07'],
  ]);
  for (const [route, contentDate] of currentContentDates) {
    const canonical = 'https://newtechadvertising.com' + (route === '/' ? '' : route);
    const block = [...sitemap.matchAll(/<url>[\s\S]*?<\/url>/g)].find(match => match[0].includes('<loc>' + canonical + '</loc>') || (route === '/' && match[0].includes('<loc>' + canonical + '/</loc>')))?.[0];
    assert.ok(block, route);
    assert.ok(block.includes('<lastmod>' + contentDate + '</lastmod>'), route);
  }
});

function metadataDocument(values = {}) {
  const nodes = new Map();
  function createElement() {
    const attributes = new Map();
    return {
      setAttribute(key, value) { attributes.set(key, value); },
      getAttribute(key) { return attributes.has(key) ? attributes.get(key) : null; },
      removeAttribute(key) { attributes.delete(key); },
      remove() { nodes.delete(attributes.get('name')); },
    };
  }
  const doc = {
    title: 'Original page',
    createElement,
    head: { appendChild(node) { nodes.set(node.getAttribute('name'), node); } },
    querySelector(selector) { return nodes.get(selector.match(/name="([^"]+)"/)[1]) || null; },
  };
  for (const [name, content] of Object.entries(values)) {
    const node = createElement();
    node.setAttribute('name', name);
    node.setAttribute('content', content);
    doc.head.appendChild(node);
  }
  return doc;
}

test('client missing-page directives are installed and cleaned when navigation leaves the error', () => {
  const doc = metadataDocument({ robots: 'index, follow' });
  const clean = installNotFoundMetadata(doc);
  assert.equal(doc.querySelector('meta[name="robots"]').getAttribute('content'), 'noindex, nofollow');
  assert.equal(doc.querySelector('meta[name="prerender-status-code"]').getAttribute('content'), '404');
  assert.equal(doc.title, 'Page Not Found | New Tech Advertising');
  clean();
  assert.equal(doc.querySelector('meta[name="robots"]').getAttribute('content'), 'index, follow');
  assert.equal(doc.querySelector('meta[name="prerender-status-code"]'), null);
  assert.equal(doc.title, 'Original page');
});

test('error cleanup neither resurrects a server 404 marker nor overwrites newer public metadata', () => {
  const doc = metadataDocument({ robots: 'noindex, nofollow', 'prerender-status-code': '404' });
  const clean = installNotFoundMetadata(doc);
  doc.title = 'A valid public answer';
  doc.querySelector('meta[name="robots"]').setAttribute('content', 'index, follow');
  clean();
  assert.equal(doc.querySelector('meta[name="prerender-status-code"]'), null);
  assert.equal(doc.querySelector('meta[name="robots"]').getAttribute('content'), 'index, follow');
  assert.equal(doc.title, 'A valid public answer');
});