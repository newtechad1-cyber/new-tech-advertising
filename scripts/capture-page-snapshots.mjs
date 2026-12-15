// Captures what a visitor actually sees on key pages, so search engines and AI
// answer systems get the same content in the initial HTML (see generate-seo-pages.mjs).
//
// When to run: after changing the wording of any page listed in SNAPSHOT_ROUTES.
//   1. npm run build
//   2. node scripts/capture-page-snapshots.mjs   (needs Playwright + Chromium:
//      PLAYWRIGHT_MODULE=/tmp/pw/node_modules/playwright CHROMIUM_PATH=/usr/bin/chromium)
//   3. npm run build again, then review and commit src/data/pageSnapshots.json.
// The capture never contacts outside services; it serves the local build only.
import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';

export const SNAPSHOT_ROUTES = [
  '/about', '/services', '/growth-system', '/industries', '/ai-marketing-platform', '/restaurants', '/ada-website-compliance', '/google-business-profile', '/get-found-workshop',
  '/contact', '/pricing', '/ai-visibility-basics', '/ai-social-media', '/ai-websites', '/ai-advertising', '/operating-system',
  '/work-with-nta', '/free-audit', '/book-call', '/why-nta', '/our-story', '/our-work', '/community-partner', '/account-manager',
  '/digital-growth-advisor', '/local-lead-systems', '/ai-video-marketing', '/back-office-solutions', '/accessibility',
  '/web-accessibility-trust', '/digital-risks', '/reputation-is-now-a-growth-engine', '/growth-systems-vs-campaigns',
  '/small-businesses-nationwide', '/case-studies', '/case-studies/appliance-outlet', '/case-studies/monson-plumbing',
  '/case-studies/johnson-heating', '/case-studies/how-nta-became-a-digital-growth-office', '/privacy-policy', '/terms-of-service',
  '/hidden-cost-of-outdated-marketing', '/growth-conversation', '/i-build-with-ai', '/ai-curious', '/books', '/better-business-book',
  '/canon', '/business-planning-guide',
  '/business-planning-guide/questions/is-my-business-idea-worth-pursuing',
  '/business-planning-guide/questions/start-a-business-while-working-full-time',
  '/business-planning-guide/questions/how-much-money-to-start-small-business',
  '/business-planning-guide/questions/borrow-money-or-start-small',
  '/business-planning-guide/questions/start-business-without-running-one-before',
];
const MIN_WORDS = 140;

const EXTRACT = () => {
  const main = [...document.querySelectorAll('main')].find(m => !m.hasAttribute('data-prerendered')) || document.querySelector('#root');
  if (!main) return [];
  const out = []; const seen = new Set();
  const skip = el => el.closest('nav,footer,form,[role=dialog],[aria-hidden=true],script,style,button,select,label,[data-prerendered]');
  for (const el of main.querySelectorAll('h1,h2,h3,h4,p,li,blockquote,dt,dd,figcaption')) {
    if (skip(el)) continue;
    if (el.tagName === 'LI' && el.querySelector('p,h2,h3,h4')) continue;
    if (el.tagName === 'P' && el.closest('li,blockquote')) continue;
    const text = el.innerText.replace(/\s+/g, ' ').trim();
    if (!text || seen.has(el.tagName + text) || /^(loading|please wait)/i.test(text)) continue;
    seen.add(el.tagName + text);
    const links = [...el.querySelectorAll('a[href]')].map(a => [a.getAttribute('href'), a.innerText.trim()])
      .filter(([href, label]) => label && (href.startsWith('/') || href.startsWith('https://')));
    out.push([el.tagName.toLowerCase(), text, links]);
  }
  return out;
};

async function main() {
  const { chromium } = await import(process.env.PLAYWRIGHT_MODULE || 'playwright');
  const dist = path.resolve('dist');
  const server = http.createServer((req, res) => {
    const url = new URL(req.url, 'http://localhost');
    const candidates = [path.join(dist, url.pathname), path.join(dist, url.pathname, 'index.html'), path.join(dist, 'index.html')];
    const file = candidates.find(f => f.startsWith(dist) && fs.existsSync(f) && fs.statSync(f).isFile());
    const type = { '.js': 'text/javascript', '.css': 'text/css', '.html': 'text/html', '.json': 'application/json', '.svg': 'image/svg+xml' }[path.extname(file)] || 'application/octet-stream';
    res.writeHead(200, { 'content-type': type }); fs.createReadStream(file).pipe(res);
  });
  await new Promise(resolve => server.listen(4319, resolve));
  const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH || undefined, args: ['--no-sandbox'] });
  const context = await browser.newContext();
  // Only the local build is loaded: no analytics, no Base44 API, no outside requests.
  await context.route('**/*', route => route.request().url().startsWith('http://localhost:4319') ? route.continue() : route.abort());
  const snapshots = {};
  for (const route of SNAPSHOT_ROUTES) {
    const page = await context.newPage();
    try { await page.goto('http://localhost:4319' + route, { waitUntil: 'networkidle', timeout: 30000 }); } catch { /* render what loaded */ }
    await page.waitForTimeout(1500);
    const blocks = await page.evaluate(EXTRACT);
    const words = blocks.reduce((n, [, text]) => n + text.split(' ').length, 0);
    if (words >= MIN_WORDS) snapshots[route] = blocks;
    console.log(route + ': ' + words + ' words' + (words >= MIN_WORDS ? '' : ' (skipped)'));
    await page.close();
  }
  await browser.close(); server.close();
  fs.writeFileSync('src/data/pageSnapshots.json', JSON.stringify(snapshots));
  console.log('Saved ' + Object.keys(snapshots).length + ' page snapshots to src/data/pageSnapshots.json');
}

if (import.meta.url === 'file://' + process.argv[1]) main().catch(error => { console.error(error); process.exit(1); });
