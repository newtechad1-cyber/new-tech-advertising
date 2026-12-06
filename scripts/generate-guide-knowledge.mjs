import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createHash } from 'node:crypto';
import { collectionsOrder, getConnectedLessonResources } from '../src/data/masterCurriculum.js';
import { videosForReading, VIDEO_READING_CONNECTIONS } from '../src/data/videoLearningConnections.js';

const origin = 'https://newtechadvertising.com';
const allowedResource = /^\/(?:knowledge|growth-show|journal|books|podcasts|learning-center\/videos|learning-center\/books)(?:\/|$)/;
const safeResource = item => {
  if (!item || typeof item.path !== 'string' || !allowedResource.test(item.path) || item.path.includes('..') || item.path.includes('?') || item.path.includes('#')) return null;
  const url = new URL(item.path, origin);
  if (url.origin !== origin) return null;
  return { title: String(item.title || '').slice(0, 240), kind: item.kind || item.type || 'related lesson', url: url.href };
};

// Only the approved curriculum already rendered by the public lesson pages.
// No entity queries, client records, draft captures or internal documents.
export function buildGuideCatalog() {
  const lessons = collectionsOrder.flatMap(collection => collection.lessons.flatMap(lesson => {
    if (lesson.isPublished === false || (lesson.status && lesson.status.toLowerCase() !== 'published')) return [];
    const id = `${collection.slug}/${lesson.slug}`;
    if (!/^[a-z0-9-]+\/[a-z0-9-]+$/.test(id)) throw new Error('Invalid public lesson identifier');
    if (typeof lesson.content !== 'string' || !lesson.content.trim()) throw new Error('Missing public lesson text: ' + id);
    const lessonPath = '/knowledge/' + id;
    const journals = VIDEO_READING_CONNECTIONS.filter(item => item.href === lessonPath && item.journalHref)
      .map(item => ({ path: item.journalHref, title: item.journalTitle || 'Related Journal edition', kind: 'journal' }));
    const candidates = [...getConnectedLessonResources(collection.slug, lesson.slug), ...videosForReading(lessonPath), ...journals];
    const resources = candidates.map(safeResource).filter(Boolean);
    return [{
      id, title: lesson.title, collection: collection.title,
      summary: lesson.description || '', takeaway: lesson.takeaway || '',
      contentMarkdown: lesson.content, canonicalUrl: origin + lessonPath,
      sourceModifiedAt: lesson.modifiedDate || lesson.publishedDate || null,
      relatedResources: [...new Map(resources.map(item => [item.url, item])).values()].slice(0, 10),
    }];
  }));
  if (new Set(lessons.map(item => item.id)).size !== lessons.length) throw new Error('Duplicate public lesson identifiers');
  const revision = createHash('sha256').update(JSON.stringify(lessons)).digest('hex');
  return { schemaVersion: 1, publisher: 'New Tech Advertising', source: origin + '/knowledge', revision, lessons };
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
  const catalog = buildGuideCatalog();
  fs.mkdirSync(path.join(root, 'dist'), { recursive: true });
  fs.writeFileSync(path.join(root, 'dist/guide-knowledge.json'), JSON.stringify(catalog) + '\n');
  console.log(`Guide knowledge: ${catalog.lessons.length} public lessons; revision ${catalog.revision.slice(0, 12)}`);
}
