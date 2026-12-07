import assert from 'node:assert/strict';
import fs from 'node:fs';
import test from 'node:test';
import { isVideoPublicationTimestamp, requireVideoPublicationTimestamp } from '../src/lib/videoPublication.js';
import { getVideoPublicationTimestamp, VIDEO_WATCH_PAGES, videoSchemaFor } from '../src/data/videoSeo.js';
import { SEED_GROWTH_SHOW_EPISODES } from '../src/data/growthShowEpisodes.js';
import { resolveYouTubeThumbnail } from '../src/lib/videoThumbnail.js';

test('video thumbnails are absolute and missing thumbnails fall back to the actual video', () => {
  for (const id of ['bRuUdNZZzwQ', 'rbqIiynd1zo', 'Wz9Gqshyk3o']) {
    for (const value of [null, '', '  ', '/relative.jpg', 'javascript:bad', 'https://user:pass@example.com/image.jpg']) {
      assert.equal(resolveYouTubeThumbnail(id, value), 'https://i.ytimg.com/vi/' + id + '/hqdefault.jpg');
    }
  }
  assert.equal(resolveYouTubeThumbnail('bRuUdNZZzwQ', 'https://example.com/real.jpg'), 'https://example.com/real.jpg');
  assert.throws(() => resolveYouTubeThumbnail('unknown', ''), /valid YouTube ID/);
  const sitemap = fs.readFileSync('dist/sitemap.xml', 'utf8');
  let videoCount = 0;
  for (const match of sitemap.matchAll(/<video:video>[\s\S]*?<\/video:video>/g)) {
    videoCount += 1;
    const thumbnail = match[0].match(/<video:thumbnail_loc>([^<]+)<\/video:thumbnail_loc>/)?.[1];
    assert.ok(thumbnail?.trim(), match[0]);
    const url = new URL(thumbnail.replaceAll('&amp;', '&'));
    assert.ok(['http:', 'https:'].includes(url.protocol));
    const id = match[0].match(/\/embed\/([A-Za-z0-9_-]+)/)?.[1];
    if (url.hostname === 'i.ytimg.com') assert.ok(url.pathname.includes('/' + id + '/'), id);
  }
  assert.ok(videoCount > 0);
});

const evidence = JSON.parse(fs.readFileSync('docs/releases/search-delivery-2026-10-28/video-publication-evidence.json'));
test('publication times retain verified YouTube originals', () => {
  for (const item of evidence) assert.equal(getVideoPublicationTimestamp(item.youtubeId), item.publishedAt);
  for (const episode of SEED_GROWTH_SHOW_EPISODES.filter(e => e.status === 'Published')) {
    assert.ok(isVideoPublicationTimestamp(getVideoPublicationTimestamp(episode.youtube_video_id)), episode.slug);
  }
  for (const video of VIDEO_WATCH_PAGES) assert.equal(videoSchemaFor(video).uploadDate, getVideoPublicationTimestamp(video.id));
});
test('date-only and timezone-free values cannot become video schema dates', () => {
  for (const value of ['2026-08-10', '2026-08-10T14:00:57', 'not-a-date', null]) {
    assert.equal(isVideoPublicationTimestamp(value), false);
    assert.throws(() => requireVideoPublicationTimestamp(value), /timezone/);
    assert.throws(() => videoSchemaFor({id:'test', publishedAt:value || 'bad'}), /timezone/);
  }
  assert.equal(getVideoPublicationTimestamp('unverified-new-video', false), null);
  assert.throws(() => getVideoPublicationTimestamp('unverified-new-video'), /timezone/);
});
test('generated video schema and sitemap use the same original timestamps', () => {
  const sitemap = fs.readFileSync('dist/sitemap.xml','utf8');
  for (const block of sitemap.matchAll(/<video:video>[\s\S]*?<\/video:video>/g)) {
    const id = block[0].match(/\/embed\/([A-Za-z0-9_-]+)/)[1];
    const timestamp = block[0].match(/<video:publication_date>([^<]+)/)[1];
    assert.equal(timestamp, getVideoPublicationTimestamp(id));
  }
  const routes = [...VIDEO_WATCH_PAGES.map(v=>v.path), ...SEED_GROWTH_SHOW_EPISODES.filter(e=>e.status==='Published').map(e=>'/growth-show/'+e.slug)];
  for (const route of new Set(routes)) {
    const html = fs.readFileSync('dist'+route+'.html','utf8');
    const objects = [...html.matchAll(/<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)].map(m=>JSON.parse(m[1]));
    const videos = objects.filter(o=>o['@type']==='VideoObject');
    assert.equal(videos.length,1,route);
    assert.ok(isVideoPublicationTimestamp(videos[0].uploadDate),route);
    const id=videos[0].embedUrl.match(/\/embed\/([A-Za-z0-9_-]+)/)[1];
    assert.equal(videos[0].uploadDate,getVideoPublicationTimestamp(id),route);
  }
});

test('all 37 initially flagged pages have their own initial HTML and canonical', () => {
  const urls=JSON.parse(fs.readFileSync('docs/releases/search-delivery-2026-10-28/initially-flagged-urls.json'));
  // Two of the original 37 were later merged into one AI cost guide (Dec 7, 2026).
  // The October record stays unchanged; those addresses must now redirect there.
  const mergedInto={
    'https://newtechadvertising.com/knowledge/questions/am-i-paying-for-too-many-ai-tools': '/knowledge/questions/how-do-i-compare-ai-cost-with-business-value',
    'https://newtechadvertising.com/knowledge/questions/do-i-need-the-newest-ai-model-for-my-business': '/knowledge/questions/how-do-i-compare-ai-cost-with-business-value',
  };
  const app=fs.readFileSync('src/App.jsx','utf8');
  for (const url of urls) {
    if (mergedInto[url]) {
      assert.ok(app.includes("'"+new URL(url).pathname+"': '"+mergedInto[url]+"'"), url+' redirects to the merged guide');
      assert.ok(fs.existsSync('dist'+mergedInto[url]+'.html'), url+' merged guide has initial HTML');
      continue;
    }
    const html=fs.readFileSync('dist'+new URL(url).pathname+'.html','utf8');
    assert.ok(html.includes('<link rel="canonical" href="'+url+'"'),url);
    assert.match(html, /<h1[ >]/,url);
    assert.doesNotMatch(html, /<h1>Advertise Better|<title>Advertise Better/,url);
    assert.doesNotMatch(html, /name="robots" content="[^"]*noindex/,url);
  }
});