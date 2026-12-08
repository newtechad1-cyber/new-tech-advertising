// Industry, town, case-study and hub pages lead with the questions owners ask
// and link them to existing Knowledge Library answers.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import test from 'node:test';

import { PAGE_QUESTION_LINKS } from '../src/data/pageQuestionLinks.js';
import { SERVICE_QUESTION_LINKS } from '../src/data/serviceQuestionLinks.js';
import { getKnowledgeQuestionBySlug } from '../src/data/knowledgeQuestions.js';
import { getSeoMetadata } from '../src/config/seoMetadata.js';

const read = (file) => fs.readFileSync(new URL('../' + file, import.meta.url), 'utf8');

test('every connected page is indexable and lists only existing questions', () => {
  for (const [path, page] of Object.entries(PAGE_QUESTION_LINKS)) {
    assert.equal(getSeoMetadata(path).noIndex, false, path + ' must be an indexable page');
    assert.ok(page.heading && page.eyebrow, path + ' needs a heading');
    assert.ok(page.questionSlugs.length >= 3, path + ' needs at least three questions');
    assert.equal(new Set(page.questionSlugs).size, page.questionSlugs.length, path + ' repeats a question');
    for (const slug of page.questionSlugs) {
      assert.ok(getKnowledgeQuestionBySlug(slug), path + ' lists a missing question: ' + slug);
    }
  }
});

test('each connected page renders its question section', () => {
  const pages = {
    HVACMarketingNorthIowa: '/hvac-marketing-north-iowa',
    RestaurantSolutions: '/restaurants',
    SmallBusinessesNationwide: '/small-businesses-nationwide',
    Services: '/services',
    CaseStudies: '/case-studies',
    CaseStudyJohnsonHeating: '/case-studies/johnson-heating',
    CaseStudyMonsonPlumbing: '/case-studies/monson-plumbing',
    CaseStudyDigitalGrowthOffice: '/case-studies/how-nta-became-a-digital-growth-office',
  };
  for (const [file, path] of Object.entries(pages)) {
    assert.ok(read('src/pages/' + file + '.jsx').includes(`<PageQuestionLinks pagePath="${path}" />`), file);
  }
  assert.ok(read('src/components/local/LocalServiceAreaPage.jsx').includes('<PageQuestionLinks pagePath={path} />'), 'town pages');
});

test('every service in the question map renders its question section', () => {
  const pages = {
    '/local-lead-systems': 'LocalLeadSystems',
    '/ai-marketing-platform': 'AiMarketingPlatform',
    '/ai-advertising': 'AiAdvertising',
    '/video-advertising-management': 'VideoAdvertisingManagement',
  };
  for (const [path, file] of Object.entries(pages)) {
    assert.ok(SERVICE_QUESTION_LINKS[path], path + ' is mapped');
    assert.ok(read('src/pages/' + file + '.jsx').includes(`<ServiceQuestionLinks servicePath="${path}" />`), file);
  }
});

test('the topic map points only to pages in the public sitemap', async () => {
  const { TOPIC_CLUSTERS } = await import('../src/data/topicClusters.js');
  const sitemap = read('public/sitemap.xml');
  assert.equal(new Set(TOPIC_CLUSTERS.map((cluster) => cluster.id)).size, TOPIC_CLUSTERS.length);
  for (const cluster of TOPIC_CLUSTERS) {
    for (const page of [cluster.pillar, ...cluster.supporting]) {
      assert.ok(sitemap.includes(`<loc>https://newtechadvertising.com${page.url}</loc>`), cluster.id + ' links a page outside the sitemap: ' + page.url);
    }
  }
});
