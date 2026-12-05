import assert from 'node:assert/strict';
import fs from 'node:fs';
import test from 'node:test';
import { ANSWER_TOPICS, ANSWER_SEARCH_ALIASES, ANSWER_SEARCH_RESOURCES, findBusinessAnswers } from '../src/lib/businessAnswerSearch.js';
import { knowledgeQuestions, getKnowledgeQuestionPath } from '../src/data/knowledgeQuestions.js';
import { masterCurriculumMap } from '../src/data/masterCurriculum.js';
import { getSeoMetadata } from '../src/config/seoMetadata.js';
import { classifyRoute } from '../src/config/routeGovernance.js';

const answer = slug => '/knowledge/questions/' + slug;
const lesson = (collection, slug) => '/knowledge/' + collection + '/' + slug;

test('owner wording reaches the existing relevant answer or lesson first', () => {
  const cases = [
    ['Why is nobody calling from my website?', answer('why-isnt-my-website-generating-leads')],
    ['People visit my website but nobody calls', answer('why-isnt-my-website-generating-leads')],
    ['Website traffic but no phone calls', answer('why-isnt-my-website-generating-leads')],
    ['No enquiries from my website', answer('why-isnt-my-website-generating-leads')],
    ['What should I post?', lesson('turning-what-a-business-knows-into-an-asset', 'customer-questions-reveal-what-the-business-should-teach')],
    ['What should I post on Facebook?', lesson('turning-what-a-business-knows-into-an-asset', 'customer-questions-reveal-what-the-business-should-teach')],
    ['Is my marketing doing anything?', answer('how-do-i-know-whether-my-marketing-is-working')],
    ['How do I stay in touch without always selling?', lesson('how-businesses-turn-trust-into-lasting-relationships', 'staying-connected-without-always-selling')],
    ['Customer history', lesson('how-businesses-turn-trust-into-lasting-relationships', 'a-business-should-remember-its-customers')],
    ['My work is scattered', answer('how-can-ai-help-me-keep-track-of-several-projects')],
    ['How do I capture what I know?', answer('how-can-ai-use-knowledge-already-inside-my-company')],
    ['AI makes things up', answer('why-does-ai-give-bad-answers')],
  ];
  for (const [query, expected] of cases) assert.equal(findBusinessAnswers(query)[0]?.path, expected, query);
});

test('case, apostrophes and follow-up spelling do not hide the intended resource', () => {
  const expected = findBusinessAnswers('customer follow-up')[0]?.path;
  assert.ok(expected);
  for (const text of ['CUSTOMER FOLLOW UP', 'customer followup', 'Customer follow-up']) {
    assert.equal(findBusinessAnswers(text)[0]?.path, expected, text);
  }
  const path = answer('why-isnt-my-website-generating-leads');
  for (const text of ["Why isn't my website generating leads?", 'Why isn’t my website generating leads?', 'WHY ISNT MY WEBSITE GENERATING LEADS']) {
    assert.equal(findBusinessAnswers(text)[0]?.path, path, text);
  }
});

test('every mapped problem and phrase points to existing public teaching', () => {
  const paths = new Set(ANSWER_SEARCH_RESOURCES.map(item => item.path));
  assert.equal(paths.size, ANSWER_SEARCH_RESOURCES.length);
  assert.equal(ANSWER_SEARCH_RESOURCES.length, knowledgeQuestions.length + masterCurriculumMap.length);
  for (const path of paths) assert.equal(getSeoMetadata(path).noIndex, false, path);
  for (const topic of ANSWER_TOPICS) {
    assert.ok(topic.primaryPaths.length > 0);
    for (const path of topic.primaryPaths) assert.ok(paths.has(path), path);
    for (const slug of topic.questionSlugs) assert.ok(knowledgeQuestions.some(q => q.slug === slug), slug);
    assert.equal(findBusinessAnswers('', topic.id)[0]?.path, topic.primaryPaths[0], topic.id);
  }
  for (const [path, phrases] of Object.entries(ANSWER_SEARCH_ALIASES)) {
    assert.ok(paths.has(path), path);
    for (const phrase of phrases) assert.equal(findBusinessAnswers(phrase)[0]?.path, path, phrase);
  }
});

test('matching retains source text rather than composing a new answer', () => {
  for (const question of knowledgeQuestions) {
    const item = ANSWER_SEARCH_RESOURCES.find(row => row.path === getKnowledgeQuestionPath(question));
    assert.equal(item.title, question.question);
    assert.equal(item.summary, question.answer);
  }
  for (const lesson of masterCurriculumMap) {
    const item = ANSWER_SEARCH_RESOURCES.find(row => row.path === lesson.canonicalUrl);
    assert.equal(item.title, lesson.lessonTitle);
    assert.equal(item.summary, lesson.takeaway || lesson.lessonTitle);
  }
});

test('unmatched searches and invalid topics have an honest empty result', () => {
  for (const query of ['pineapple spaceship payroll tax', 'zzzzzz', '???', 'help me']) {
    assert.deepEqual(findBusinessAnswers(query), [], query);
  }
  assert.deepEqual(findBusinessAnswers('???', 'website'), []);
  assert.deepEqual(findBusinessAnswers('website', 'private-admin'), []);
  assert.deepEqual(findBusinessAnswers('', 'all'), []);
  assert.deepEqual(findBusinessAnswers('Why is nobody calling from my website?', 'content'), []);
});

test('topic filters never broaden into another topic and exact lessons remain reachable', () => {
  for (const topic of ANSWER_TOPICS) {
    for (const item of findBusinessAnswers('', topic.id)) assert.ok(item.topics.includes(topic.id), item.path);
  }
  const exact = masterCurriculumMap.find(item => item.lessonTitle === 'A Business Should Remember Its Customers');
  assert.equal(findBusinessAnswers(exact.lessonTitle)[0]?.path, exact.canonicalUrl);
});

test('initial question HTML retains every direct answer and the six useful entry links', () => {
  const html = fs.readFileSync('dist/knowledge/questions.html', 'utf8');
  assert.match(html, /<h1>Find an answer for your business<\/h1>/);
  for (const question of knowledgeQuestions) assert.ok(html.includes('href="' + getKnowledgeQuestionPath(question) + '"'), question.slug);
  for (const topic of ANSWER_TOPICS) assert.ok(html.includes('href="' + topic.primaryPaths[0] + '"'), topic.id);
  assert.doesNotMatch(html, /name="robots" content="[^"]*noindex/);
});

test('home and library entry pages make the answer finder reachable in initial HTML', () => {
  for (const file of ['dist/index.html', 'dist/knowledge.html', 'dist/knowledge/all.html']) {
    const html = fs.readFileSync(file, 'utf8');
    assert.ok(html.includes('href="/knowledge/questions">Find an answer to your business question</a>'), file);
    assert.ok(html.indexOf('Find an answer to your business question</a>') < html.indexOf('<h2>'), file);
  }
});

test('the existing full catalog has a real public route, valid metadata and complete initial content', () => {
  assert.equal(classifyRoute('/knowledge/all'), 'public');
  assert.equal(classifyRoute('/knowledge/all/pretend'), 'noindex');
  assert.equal(getSeoMetadata('/knowledge/all').noIndex, false);
  assert.equal(getSeoMetadata('/knowledge/all/pretend').noIndex, true);
  const html = fs.readFileSync('dist/knowledge/all.html', 'utf8');
  assert.ok(html.includes('<h1>Browse all ' + masterCurriculumMap.length + ' lessons</h1>'));
  assert.ok(html.includes('href="https://newtechadvertising.com/knowledge/all"'));
  for (const item of masterCurriculumMap) assert.ok(html.includes('href="' + item.canonicalUrl + '"'), item.canonicalUrl);
});
