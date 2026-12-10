import assert from 'node:assert/strict';
import fs from 'node:fs';
import test from 'node:test';

// Search engines and AI answer systems must receive each lesson's real teaching in the
// initial HTML, not a one-line summary. Checks the built output (run after the build).
const strip = html => html.replace(/<script[\s\S]*?<\/script>/g, ' ').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
const sitemap = fs.readFileSync('dist/sitemap.xml', 'utf8');
const lessons = [...sitemap.matchAll(/<loc>https:\/\/newtechadvertising\.com(\/knowledge\/(?!questions\/)[^/<]+\/[^/<]+)<\/loc>/g)].map(m => m[1]);

test('every lesson in the sitemap serves its full teaching to crawlers', () => {
  assert.ok(lessons.length >= 70, 'expected the full lesson catalog in the sitemap');
  for (const path of lessons) {
    const file = ['dist' + path + '/index.html', 'dist' + path + '.html'].find(f => fs.existsSync(f));
    assert.ok(file, 'no static HTML for ' + path);
    const html = fs.readFileSync(file, 'utf8');
    const main = html.match(/<main[^>]*data-prerendered="true"[\s\S]*?<\/main>/)?.[0] || '';
    assert.ok(strip(main).split(' ').length >= 500, path + ' serves too little lesson text');
    assert.doesNotMatch(main, /The full page keeps the deeper teaching/, path + ' still serves the placeholder');
    assert.equal((main.match(/<h1[\s>]/g) || []).length, 1, path + ' must have one H1');
    assert.match(html, /"@type":"BreadcrumbList"/, path + ' needs breadcrumb markup');
  }
});
