import assert from 'node:assert/strict';
import fs from 'node:fs';
import test from 'node:test';
import { SNAPSHOT_ROUTES } from '../scripts/capture-page-snapshots.mjs';

// Key sales, proof and service pages must give crawlers their real content, not a placeholder.
const snapshots = JSON.parse(fs.readFileSync('src/data/pageSnapshots.json', 'utf8'));
const strip = html => html.replace(/<script[\s\S]*?<\/script>/g, ' ').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();

test('captured pages exist for the key sales, proof and service pages', () => {
  for (const route of ['/about', '/services', '/free-audit', '/contact', '/case-studies/monson-plumbing', '/case-studies/johnson-heating', '/work-with-nta']) {
    assert.ok(SNAPSHOT_ROUTES.includes(route) && Array.isArray(snapshots[route]) && snapshots[route].length, 'missing snapshot for ' + route);
  }
});

test('built HTML serves the captured content with one main heading', () => {
  for (const route of Object.keys(snapshots)) {
    const file = ['dist' + route + '/index.html', 'dist' + route + '.html'].find(f => fs.existsSync(f));
    assert.ok(file, 'no static HTML for ' + route);
    const main = fs.readFileSync(file, 'utf8').match(/<main[^>]*data-prerendered="true"[\s\S]*?<\/main>/)?.[0] || '';
    assert.doesNotMatch(main, /Use the page itself for the complete information/, route + ' still serves the placeholder');
    assert.ok(strip(main).split(' ').length >= 130, route + ' serves too little content');
    assert.equal((main.match(/<h1[\s>]/g) || []).length, 1, route + ' must have exactly one H1');
  }
});
