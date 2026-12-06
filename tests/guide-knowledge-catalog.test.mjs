import assert from 'node:assert/strict';
import test from 'node:test';
import { buildGuideCatalog } from '../scripts/generate-guide-knowledge.mjs';
import { collectionsOrder } from '../src/data/masterCurriculum.js';

const catalog = buildGuideCatalog();
test('published Guide catalog contains every approved curriculum lesson exactly once', () => {
  assert.equal(catalog.lessons.length, collectionsOrder.reduce((sum, collection) => sum + collection.lessons.length, 0));
  assert.equal(new Set(catalog.lessons.map(lesson => lesson.id)).size, catalog.lessons.length);
  assert.match(catalog.revision, /^[a-f0-9]{64}$/);
});
test('each exported lesson preserves exact approved text and canonical identity', () => {
  for (const collection of collectionsOrder) for (const lesson of collection.lessons) {
    const entry = catalog.lessons.find(item => item.id === `${collection.slug}/${lesson.slug}`);
    assert.equal(entry.contentMarkdown, lesson.content);
    assert.equal(entry.canonicalUrl, `https://newtechadvertising.com/knowledge/${collection.slug}/${lesson.slug}`);
    assert.ok(entry.title); assert.ok(entry.contentMarkdown.trim());
    assert.equal(entry.relatedResources.some(resource => /\/(admin|client|backoffice|working-brain)(\/|$)/i.test(resource.url)), false);
  }
});
test('related media comes from explicit published connections', () => {
  const lesson = catalog.lessons.find(item => item.id === 'what-a-lifetime-in-business-taught-me/a-good-conversation-is-only-the-beginning');
  assert.ok(lesson.relatedResources.some(resource => resource.url === 'https://newtechadvertising.com/growth-show/a-good-conversation-is-only-the-beginning'));
});
