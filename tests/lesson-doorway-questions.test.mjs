// Questions written to open lessons that no question reached. Each must point to
// real lessons and real related questions, and every lesson shows the questions
// that lead to it.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import test from 'node:test';

import { lessonDoorwayQuestions as lessonOnly } from '../src/data/lessonDoorwayQuestions.js';
import { trendingDoorwayQuestions } from '../src/data/trendingDoorwayQuestions.js';

// Trending doorways follow the same rules as lesson doorways.
const lessonDoorwayQuestions = [...lessonOnly, ...trendingDoorwayQuestions];
import { knowledgeQuestions, getKnowledgeQuestionBySlug } from '../src/data/knowledgeQuestions.js';
import { getQuestionsLeadingToLesson, lessonDoorways } from '../src/data/lessonDoorways.js';

const exists = (file) => fs.existsSync(new URL('../' + file, import.meta.url));
const read = (file) => fs.readFileSync(new URL('../' + file, import.meta.url), 'utf8');

test('new questions are unique, complete and registered as pages', () => {
  const allSlugs = knowledgeQuestions.map((question) => question.slug);
  assert.equal(new Set(allSlugs).size, allSlugs.length, 'question slugs must be unique');
  const registry = read('src/pages.config.js');
  for (const question of lessonDoorwayQuestions) {
    for (const field of ['group', 'question', 'answer', 'context', 'nextStep']) {
      assert.ok(question[field], question.slug + ' needs ' + field);
    }
    assert.ok(['practical-ai', 'marketing-decisions', 'trust-and-visibility'].includes(question.group), question.slug);
    assert.ok(exists('src/pages/knowledge/questions/' + question.slug + '.jsx'), question.slug + ' page file');
    assert.ok(registry.includes(`'knowledge/questions/${question.slug}':`), question.slug + ' registered');
  }
});

test('every resource is an existing lesson page and every related question exists', () => {
  const routes = read('src/config/publicRoutes.js');
  const isLessonPage = (path) => exists('src/pages' + path + '.jsx') || routes.includes(`alias('${path}',`);
  for (const question of lessonDoorwayQuestions) {
    assert.ok(question.resources.length >= 1, question.slug);
    for (const resource of question.resources) {
      assert.match(resource.path, /^\/knowledge\/[a-z0-9-]+\/[a-z0-9-]+$/, question.slug);
      assert.ok(isLessonPage(resource.path), question.slug + ' links a missing lesson: ' + resource.path);
    }
    for (const slug of question.relatedQuestionSlugs) {
      assert.ok(getKnowledgeQuestionBySlug(slug), question.slug + ' relates a missing question: ' + slug);
    }
  }
});

test('lessons list the questions that lead to them, except curated doorways', () => {
  const lesson = '/knowledge/truth-about-business-growth/why-growth-is-a-system';
  assert.ok(getQuestionsLeadingToLesson(lesson).some((question) => question.slug === 'what-is-a-growth-system'));
  assert.ok(getQuestionsLeadingToLesson(lesson + '/').length > 0, 'trailing slash');
  assert.deepEqual(getQuestionsLeadingToLesson('/knowledge/questions/is-ai-overhyped'), []);
  assert.deepEqual(getQuestionsLeadingToLesson('/services'), []);
  for (const doorway of lessonDoorways) {
    assert.deepEqual(getQuestionsLeadingToLesson(doorway.lessonPath), [], doorway.lessonPath + ' keeps its curated block');
  }
  assert.match(read('src/components/knowledge/LessonArticle.jsx'), /<LessonQuestionLinks \/>/);
});
