// Local search identity: NTA is a home-based service-area business in Mason City,
// Iowa. These checks keep the business described one way everywhere, keep the
// owner's home address unpublished, and keep the local pages discoverable.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import test from 'node:test';

import {
  NTA_BUSINESS_NAME,
  NTA_GOOGLE_BUSINESS_PROFILE_URL,
  NTA_LOCAL_SERVICE_AREA,
  NTA_REGIONAL_SERVICE_AREA,
  baseAddressSchema,
  serviceAreaSchema,
} from '../src/config/serviceArea.js';
import { NTA_SOCIAL_LINKS } from '../src/config/socialLinks.js';
import { LOCAL_SERVICE_PAGES } from '../src/data/localServicePages.js';
import { getSeoMetadata } from '../src/config/seoMetadata.js';
import { classifyRoute } from '../src/config/routeGovernance.js';
import { knowledgeQuestions, getKnowledgeQuestionBySlug, getKnowledgeQuestionPath } from '../src/data/knowledgeQuestions.js';
import { localBusinessQuestions } from '../src/data/localBusinessQuestions.js';
import { getQuestionExperience } from '../src/data/questionExperience.js';
import { SERVICE_QUESTION_LINKS } from '../src/data/serviceQuestionLinks.js';

const read = (file) => fs.readFileSync(new URL('../' + file, import.meta.url), 'utf8');

function walk(dir, out = []) {
  for (const entry of fs.readdirSync(new URL('../' + dir, import.meta.url), { withFileTypes: true })) {
    const child = dir + '/' + entry.name;
    if (entry.isDirectory()) walk(child, out);
    else if (/\.(jsx?|mjs|ts|tsx|html|json|txt|xml)$/.test(entry.name)) out.push(child);
  }
  return out;
}

function staticOrganization() {
  const html = read('index.html');
  const json = html.match(/<script type="application\/ld\+json" data-seo-site-schema="true">([\s\S]*?)<\/script>/)?.[1];
  assert.ok(json, 'index.html must keep its static site graph');
  const organization = JSON.parse(json)['@graph'].find((node) => node['@id'] === 'https://newtechadvertising.com/#organization');
  assert.ok(organization, 'index.html must define the organization');
  return organization;
}

test('static and runtime organization schema describe the same service-area business', () => {
  const organization = staticOrganization();
  assert.equal(organization.name, NTA_BUSINESS_NAME);
  assert.deepEqual(organization['@type'], ['Organization', 'ProfessionalService']);
  assert.deepEqual(organization.address, baseAddressSchema());
  assert.deepEqual(organization.areaServed, serviceAreaSchema());
  assert.equal(organization.hasMap, NTA_GOOGLE_BUSINESS_PROFILE_URL);

  const seoHead = read('src/components/shared/SEOHead.jsx');
  assert.match(seoHead, /"@type": \["Organization", "ProfessionalService"\]/);
  assert.match(seoHead, /"name": SITE_NAME,/);
  assert.match(seoHead, /"address": baseAddressSchema\(\)/);
  assert.match(seoHead, /"areaServed": serviceAreaSchema\(\)/);
  assert.doesNotMatch(seoHead, /New Tech Advertising \(NTA\)/);
});

test('the business publishes a city and service area, never a street address', () => {
  assert.equal(baseAddressSchema().streetAddress, undefined);
  assert.equal(staticOrganization().address.streetAddress, undefined);
  const files = [...walk('src'), ...walk('public'), 'index.html']
    // Fictional demo restaurants carry their own invented addresses.
    .filter((file) => !file.includes('restaurant-demo') && !file.endsWith('RestaurantDemoMexican.jsx'));
  for (const file of files) {
    const text = read(file);
    assert.doesNotMatch(text, /26th St(reet)? SW/i, file + ' must not publish the home address');
    assert.doesNotMatch(text, /15 E State St/i, file + ' must not publish an outdated address');
  }
});

test('town pages exist only where NTA has named, confirmed clients', () => {
  const towns = {
    '/clear-lake-iowa': "Papa Everett's Pizza",
    '/fort-dodge-iowa': 'Club Fitness, Fort Dodge',
  };
  for (const [route, client] of Object.entries(towns)) {
    const page = LOCAL_SERVICE_PAGES[route];
    assert.ok(page, route + ' must exist');
    assert.equal(page.work[0].name, client, route + ' leads with its own client');
    assert.ok(read('src/components/marketing/SiteFooter.jsx').includes(`<Link to="${route}"`), route + ' is linked from the footer');
    assert.ok(LOCAL_SERVICE_PAGES['/north-iowa-southern-minnesota'].townLinks.some((town) => town.href === route), route + ' is linked from the regional page');
  }
  const clearLakeWork = LOCAL_SERVICE_PAGES['/clear-lake-iowa'].work;
  assert.ok(clearLakeWork.some((item) => item.name.startsWith('Monson Plumbing') && /Clear Lake/.test(item.text)), 'Clear Lake page names Monson as a Clear Lake client');
  assert.equal(new Set(clearLakeWork.map((item) => item.name)).size, clearLakeWork.length, 'no client listed twice');
  const names = NTA_REGIONAL_SERVICE_AREA.map(({ name }) => name);
  assert.ok(names.includes('Fort Dodge') && names.includes('Webster City'));
  const generator = read('scripts/generate-seo-pages.mjs');
  assert.match(generator, /item\.href \?/, 'static HTML renders work items without a page as text');
});

test('HVAC page covers contractors with proof that matches the case studies', async () => {
  const { CONTRACTOR_MARKETING_PAGE: page } = await import('../src/data/contractorMarketingPage.js');
  const metadata = getSeoMetadata(page.path);
  assert.equal(metadata.noIndex, false);
  assert.equal(metadata.title, page.title);
  assert.ok(page.title.length <= 60 && page.description.length <= 160);
  assert.match(page.heading, /contractors/i);
  const johnson = read('src/pages/CaseStudyJohnsonHeating.jsx');
  for (const fact of ['309 calls', '58%', '+33%']) assert.ok(johnson.includes(fact), 'case study states ' + fact);
  assert.match(page.proof[0].text, /309 calls, up 58%/);
  assert.match(page.proof[0].text, /cannot isolate a single cause/);
  assert.deepEqual(page.proof.map((item) => item.href), ['/case-studies/johnson-heating', '/case-studies/monson-plumbing']);
  for (const link of [...page.proof, ...page.services]) assert.equal(getSeoMetadata(link.href).noIndex, false, link.href);
  assert.match(read('src/pages/HVACMarketingNorthIowa.jsx'), /CONTRACTOR_MARKETING_PAGE/);
  assert.equal(getSeoMetadata('/contractor-marketing-north-iowa').canonical, 'https://newtechadvertising.com/hvac-marketing-north-iowa');
});

test('the Google Business Profile link carries no map coordinates', () => {
  const url = NTA_SOCIAL_LINKS.googleBusiness.url;
  assert.equal(url, NTA_GOOGLE_BUSINESS_PROFILE_URL);
  assert.match(url, /[?&]cid=\d+$/);
  assert.doesNotMatch(url, /@-?\d+\.\d+,-?\d+\.\d+/);
});

test('local and regional service areas are distinct and Mason City comes first', () => {
  assert.equal(NTA_LOCAL_SERVICE_AREA[0].name, 'Mason City');
  const local = new Set(NTA_LOCAL_SERVICE_AREA.map((area) => area.name));
  for (const area of NTA_REGIONAL_SERVICE_AREA) assert.ok(!local.has(area.name), area.name);
  assert.ok(NTA_REGIONAL_SERVICE_AREA.some((area) => area.region === 'MN'));
});

test('local service pages are routed, public, indexable and in every discovery index', () => {
  const registry = read('src/pages.config.js');
  const sitemap = read('public/sitemap.xml');
  const aiSitemap = JSON.parse(read('public/ai-sitemap.json'));
  const llms = read('public/llms.txt');
  for (const [route, page] of Object.entries(LOCAL_SERVICE_PAGES)) {
    const canonical = 'https://newtechadvertising.com' + route;
    assert.ok(registry.includes(`'${route.slice(1)}':`), route + ' must be registered');
    assert.equal(classifyRoute(route), 'public', route);
    const metadata = getSeoMetadata(route);
    assert.equal(metadata.noIndex, false, route);
    assert.equal(metadata.canonical, canonical, route);
    assert.equal(metadata.title, page.title, route);
    assert.ok(page.title.length <= 60, route + ' title fits a search result');
    assert.ok(page.description.length <= 160, route + ' description fits a search result');
    assert.ok(sitemap.includes('<loc>' + canonical + '</loc>'), route);
    assert.ok(aiSitemap.publicPages.some((item) => item.canonicalUrl === canonical), route);
    assert.ok(llms.includes('(' + canonical + ')'), route);
    assert.ok(page.faqs.length > 0 && page.services.length > 0 && page.work.length > 0, route);
    for (const link of [...page.services, ...page.work.filter((item) => item.href), page.areaLink, ...(page.townLinks || [])]) {
      assert.equal(getSeoMetadata(link.href).noIndex, false, route + ' links to an indexable page: ' + link.href);
    }
  }
});

test('local client case studies are indexable and listed', () => {
  const sitemap = read('public/sitemap.xml');
  for (const route of ['/case-studies/monson-plumbing', '/case-studies/johnson-heating']) {
    assert.equal(getSeoMetadata(route).noIndex, false, route);
    assert.ok(sitemap.includes('<loc>https://newtechadvertising.com' + route + '</loc>'), route);
  }
});

test('llms.txt does not point AI crawlers at pages hidden from search', () => {
  const llms = read('public/llms.txt');
  for (const match of llms.matchAll(/\]\((https:\/\/newtechadvertising\.com[^)]*)\)/g)) {
    const pathname = new URL(match[1]).pathname.replace(/\/$/, '') || '/';
    // Static .html views are listed deliberately for non-JavaScript crawlers.
    if (pathname.endsWith('.html')) continue;
    assert.equal(getSeoMetadata(pathname).noIndex, false, pathname);
  }
});

test('Rochester is an honest expansion page in the same TV market', () => {
  const page = LOCAL_SERVICE_PAGES['/rochester-minnesota'];
  assert.ok(page);
  const faq = page.faqs.find((item) => /already have Rochester clients/.test(item.question));
  assert.ok(faq && /^Not yet\./.test(faq.answer), 'the page must say plainly that there is no Rochester client yet');
  assert.ok(!page.work.some((item) => /Rochester/.test(item.name + item.text)), 'no work item may claim Rochester');
  assert.match(page.intro[0], /Rochester–Mason City–Austin/);
  for (const county of ['Olmsted', 'Freeborn', 'Mower', 'Cerro Gordo']) assert.ok(page.areaText.includes(county), county);
  assert.ok(read('src/components/marketing/SiteFooter.jsx').includes('<Link to="/rochester-minnesota"'));
  assert.equal(getSeoMetadata('/website-rebuilds/rochester-mn').canonical, 'https://newtechadvertising.com/rochester-minnesota');
});

test('homepage H1 names the services and area while keeping the question-first opening', () => {
  const hero = read('src/components/home-conversion/HeroSection.jsx');
  const h1 = hero.match(/<h1[^>]*>([^<]+)<\/h1>/)?.[1];
  assert.ok(h1);
  for (const phrase of ['websites', 'Mason City', 'North Iowa']) assert.ok(h1.includes(phrase), phrase);
  assert.equal((hero.match(/<h1[\s>]/g) || []).length, 1);
  assert.match(hero, />Find the one thing holding your business back, and fix that first\.</);
});

test('homepage FAQ answers stay in the HTML while collapsed', () => {
  const faq = read('src/components/home-conversion/FAQSection.jsx');
  const accordion = read('src/components/ui/accordion.jsx');
  assert.match(faq, /<AccordionContent forceMount/);
  assert.match(accordion, /props\.forceMount && "data-\[state=closed\]:hidden"/);
  assert.match(read('scripts/generate-seo-pages.mjs'), /readHomepageFaqs\(\)\.map/);
});

test('former local landing pages continue to the current service-area pages', () => {
  const app = read('src/App.jsx');
  const moved = {
    '/contractor-marketing-north-iowa': '/hvac-marketing-north-iowa',
    '/small-business-marketing-north-iowa': '/north-iowa-southern-minnesota',
    '/ContractorMarketingNorthIowa': '/hvac-marketing-north-iowa',
    '/website-rebuilds/mason-city-ia': '/mason-city-iowa',
    '/website-rebuilds/rochester-mn': '/rochester-minnesota',
    '/website-rebuilds/austin-mn': '/north-iowa-southern-minnesota',
    '/website-rebuilds/albert-lea-mn': '/north-iowa-southern-minnesota',
    '/social-media/mason-city-ia': '/mason-city-iowa',
    '/social-media/rochester-mn': '/rochester-minnesota',
  };
  for (const [from, to] of Object.entries(moved)) {
    assert.ok(app.includes(`'${from}': '${to}'`), from + ' must redirect to ' + to);
    const metadata = getSeoMetadata(from);
    assert.equal(metadata.noIndex, true, from + ' stays out of the index itself');
    assert.equal(metadata.canonical, 'https://newtechadvertising.com' + to, from + ' points search engines to ' + to);
  }
});

test('local business questions are full guides, routed, public and listed', () => {
  const registry = read('src/pages.config.js');
  const sitemap = read('public/sitemap.xml');
  for (const question of localBusinessQuestions) {
    const route = getKnowledgeQuestionPath(question);
    assert.ok(registry.includes(`'${route.slice(1)}':`), route + ' must be registered');
    assert.equal(classifyRoute(route), 'public', route);
    assert.equal(getSeoMetadata(route).noIndex, false, route);
    assert.ok(sitemap.includes('<loc>https://newtechadvertising.com' + route + '</loc>'), route);
    assert.ok(question.seoTitle.length <= 60, route + ' title fits a search result');
    const experience = getQuestionExperience(question.slug);
    assert.ok(experience?.guide?.sections?.length >= 4, route + ' has a full guide');
    assert.ok(experience.service?.path, route + ' links to its service');
    for (const slug of question.relatedQuestionSlugs) assert.ok(getKnowledgeQuestionBySlug(slug), route + ' related: ' + slug);
  }
});

test('every service page links to real questions and those questions link back', () => {
  const slugs = new Set(knowledgeQuestions.map((question) => question.slug));
  for (const [path, service] of Object.entries(SERVICE_QUESTION_LINKS)) {
    assert.ok(service.questionSlugs.length >= 3, path);
    for (const slug of service.questionSlugs) {
      assert.ok(slugs.has(slug), path + ' lists a missing question: ' + slug);
      assert.ok(getQuestionExperience(slug)?.service?.path, slug + ' links back to a service');
    }
  }
  for (const page of ['AiWebsites', 'AiSeo', 'AiSocialMedia', 'AIVideoMarketing', 'PracticalAI', 'BackOfficeSolutions']) {
    assert.match(read('src/pages/' + page + '.jsx'), /<ServiceQuestionLinks servicePath="\/[a-z-]+" \/>/, page);
  }
});

test('merged AI cost questions redirect to the single guide and leave the indexes', () => {
  const hub = '/knowledge/questions/how-do-i-compare-ai-cost-with-business-value';
  const app = read('src/App.jsx');
  const sitemap = read('public/sitemap.xml');
  const registry = read('src/pages.config.js');
  for (const slug of ['do-i-need-the-newest-ai-model-for-my-business', 'when-is-a-cheaper-ai-model-good-enough', 'when-should-i-pay-for-a-stronger-ai-model', 'am-i-paying-for-too-many-ai-tools', 'how-do-i-test-an-ai-model-on-real-work']) {
    const route = '/knowledge/questions/' + slug;
    assert.equal(getKnowledgeQuestionBySlug(slug), null, slug + ' is no longer a separate question');
    assert.ok(app.includes(`'${route}': '${hub}'`), slug + ' redirects to the guide');
    assert.equal(getSeoMetadata(route).canonical, 'https://newtechadvertising.com' + hub, slug);
    assert.ok(!sitemap.includes(route + '<'), slug + ' left the sitemap');
    assert.ok(!registry.includes(`'${route.slice(1)}':`), slug + ' page removed');
  }
  assert.ok(getQuestionExperience('how-do-i-compare-ai-cost-with-business-value').guide.sections.length >= 5);
});

test('the strongest existing questions carry full guides and link only to live pages', () => {
  for (const slug of ['how-do-i-market-a-local-service-business', 'why-isnt-my-website-generating-leads', 'how-much-should-a-small-business-spend-on-marketing', 'is-social-media-enough-for-a-small-business', 'how-can-my-business-show-up-in-chatgpt-and-ai-search']) {
    assert.ok(getQuestionExperience(slug)?.guide?.sections?.length >= 4, slug + ' has a full guide');
  }
  for (const question of knowledgeQuestions) {
    for (const resource of question.resources || []) {
      assert.ok(!['/services/website-rebuilds', '/services/social-media-management', '/local-business-marketing'].includes(resource.path), question.slug + ' links to a retired address: ' + resource.path);
    }
  }
});

test('the sitewide footer links to the local pages and not to hidden service addresses', () => {
  const footer = read('src/components/marketing/SiteFooter.jsx');
  assert.match(footer, /<Link to="\/mason-city-iowa"/);
  assert.match(footer, /<Link to="\/north-iowa-southern-minnesota"/);
  for (const retired of ['/services/website-rebuilds', '/services/social-media-management', '/local-visibility']) {
    assert.ok(!footer.includes(`to="${retired}"`), 'footer still links to ' + retired);
  }
});

test('the AI Search Visibility page leads with the Get Found setup offer', async () => {
  const { GET_FOUND_OFFER } = await import('../src/data/getFoundOffer.js');
  const page = read('src/pages/AiSeo.jsx');
  assert.match(page, /<GetFoundOffer \/>/);
  assert.match(page, /href="#get-found-setup"/);
  assert.equal(GET_FOUND_OFFER.id, 'get-found-setup');
  assert.match(GET_FOUND_OFFER.price, /\$750/);
  assert.ok(GET_FOUND_OFFER.scope.length >= 4);
  const metadata = getSeoMetadata('/ai-seo');
  assert.equal(metadata.noIndex, false);
  assert.ok(metadata.title.length <= 60 && metadata.description.length <= 160);
  assert.match(page, new RegExp('title="' + metadata.title.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '"'), 'page and route metadata agree');
  assert.match(read('scripts/generate-seo-pages.mjs'), /getFoundOfferStaticMarkup\(\)/);
});
