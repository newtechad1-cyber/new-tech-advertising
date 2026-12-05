import test from 'node:test';
import assert from 'node:assert/strict';
import { buildGrowthShowEpisodes, findGrowthShowEpisode } from '../src/lib/growthShow.js';
import { SEED_GROWTH_SHOW_EPISODES, GROWTH_SHOW_SOURCE_ARTICLES } from '../src/data/growthShowEpisodes.js';
import { GROWTH_SHOW_AUDIO } from '../src/data/growthShowAudio.js';
import { readingForVideo } from '../src/data/videoLearningConnections.js';
import { getVideoWatchById } from '../src/data/videoSeo.js';
import { createPodcastRss } from '../src/lib/growthShowPodcast.js';

const video = {
  id: 'yt-record-1',
  video_title: 'A Better Way to Grow',
  youtube_video_id: 'abc123',
  video_url: 'https://www.youtube.com/watch?v=abc123',
  source_canon_id: 'A-100',
  source_asset_slug: 'a-better-way-to-grow',
  asset_format: 'Long Form',
  publish_status: 'Published',
  visibility: 'Public',
};

const article = {
  id: 'article-1',
  canon_id: 'A-100',
  title: 'A Better Way to Grow',
  slug: 'a-better-way-to-grow',
  summary: 'The canonical lesson summary.',
  status: 'Published',
};

test('ordinary published videos do not become Growth Show episodes without explicit classification', () => {
  const episodes = buildGrowthShowEpisodes({ videos: [video], articles: [article] });
  assert.equal(episodes.length, 0);
});

test('episode records add publishing-system relationships without replacing video identity', () => {
  const [episode] = buildGrowthShowEpisodes({
    videos: [video],
    articles: [article],
    journals: [{ id: 'journal-2', slug: 'issue-two', title: 'Issue Two', status: 'Published' }],
    episodeRecords: [{
      id: 'episode-1',
      title: 'Growth Show: A Better Way to Grow',
      slug: 'growth-show-a-better-way-to-grow',
      status: 'Published',
      youtube_video_id: 'abc123',
      source_canon_id: 'A-100',
      related_journal_issue_ids: ['journal-2'],
      social_assets: [{ platform: 'LinkedIn', label: 'Episode post', url: 'https://example.com/post' }],
    }],
  });

  assert.equal(episode.slug, 'growth-show-a-better-way-to-grow');
  assert.equal(episode.youtubeVideoId, 'abc123');
  assert.equal(episode.journals[0].slug, 'issue-two');
  assert.equal(episode.socialAssets[0].label, 'Episode post');
});

test('an explicit episode can render before its YouTubeKnowledge record is migrated', () => {
  const [episode] = buildGrowthShowEpisodes({
    videos: [],
    articles: [article],
    episodeRecords: [{
      id: 'episode-1',
      episode_number: 1,
      title: 'Growth Show: A Better Way to Grow',
      slug: 'a-better-way-to-grow',
      summary: 'A connected business conversation.',
      status: 'Published',
      published_date: '2026-07-25',
      featured: true,
      youtube_video_id: 'abc123',
      source_canon_id: 'A-100',
      playlist_slug: 'nta-growth-show',
    }],
  });
  assert.equal(episode.youtubeVideoId, 'abc123');
  assert.equal(episode.youtubeUrl, 'https://www.youtube.com/watch?v=abc123');
  assert.equal(episode.video.playlist_slug, 'nta-growth-show');
  assert.equal(episode.lessons[0].canon_id, 'A-100');
});

test('a public published Growth Show video uses its editorial record without a second release flag', () => {
  const episodes = buildGrowthShowEpisodes({
    videos: [{
      ...video,
      playlist_slug: 'nta-growth-show',
      published_date: '2026-09-29',
    }],
    episodeRecords: [{
      id: 'episode-9',
      title: 'The approved title',
      slug: 'the-approved-title',
      status: 'Approved',
      youtube_video_id: 'abc123',
      related_journal_issue_ids: ['issue-nine'],
    }],
    journals: [{ id: 'issue-nine', slug: 'issue-nine', status: 'Published' }],
  });
  assert.equal(episodes.length, 1);
  assert.equal(episodes[0].slug, 'the-approved-title');
  assert.equal(episodes[0].journals[0].slug, 'issue-nine');
});

test('private or unclassified videos are excluded, and the newest show is first', () => {
  const episodes = buildGrowthShowEpisodes({
    videos: [
      { ...video, youtube_video_id: 'new123', video_url: 'https://youtu.be/new123',
        playlist_slug: 'nta-growth-show', published_date: '2026-09-29' },
      { ...video, youtube_video_id: 'private123', video_url: 'https://youtu.be/private123',
        playlist_slug: 'nta-growth-show', visibility: 'Private' },
      { ...video, youtube_video_id: 'ordinary123', video_url: 'https://youtu.be/ordinary123' },
    ],
    episodeRecords: [{
      id: 'older', slug: 'older', status: 'Published', featured: true,
      youtube_video_id: 'older123', published_date: '2026-09-15',
    }],
  });
  assert.deepEqual(episodes.map(episode => episode.youtubeVideoId), ['new123', 'older123']);
});

test('episode lookup accepts canonical slug and YouTube ID', () => {
  const episodes = buildGrowthShowEpisodes({
    videos: [video],
    articles: [article],
    episodeRecords: [{
      status: 'Published',
      slug: 'a-better-way-to-grow',
      youtube_video_id: 'abc123',
      source_canon_id: 'A-100',
    }],
  });
  assert.equal(findGrowthShowEpisode(episodes, 'a-better-way-to-grow')?.youtubeVideoId, 'abc123');
  assert.equal(findGrowthShowEpisode(episodes, 'abc123')?.slug, 'a-better-way-to-grow');
});

test('only published journals appear through editorial and video relationships', () => {
  const episodeRecords = [{
    status: 'Published',
    youtube_video_id: video.youtube_video_id,
    related_journal_issue_ids: ['draft-direct', 'published-direct'],
  }];
  const journals = [
    { id: 'draft-direct', status: 'Draft' },
    { id: 'draft-video', status: 'Draft', related_video_ids: [video.youtube_video_id] },
    { id: 'published-direct', status: 'Published' },
    { id: 'published-video', status: 'Published', related_video_ids: [video.id] },
  ];
  const [episode] = buildGrowthShowEpisodes({ videos: [video], episodeRecords, journals });

  assert.deepEqual(episode.journals.map(issue => issue.id), ['published-direct', 'published-video']);
  assert.deepEqual(episodeRecords[0].related_journal_issue_ids, ['draft-direct', 'published-direct']);
});


test('released Show 20 connects one verified podcast and video to its lesson without exposing the draft Journal', () => {
  const record=SEED_GROWTH_SHOW_EPISODES.find(episode=>episode.episode_number===20);
  assert.equal(record.youtube_video_id,'whO2mGd4pss');
  assert.equal(record.status,'Published');
  const audio=GROWTH_SHOW_AUDIO[record.youtube_video_id];
  const complete={...record,...audio};
  const [episode]=buildGrowthShowEpisodes({episodeRecords:[complete],articles:GROWTH_SHOW_SOURCE_ARTICLES,
    journals:[{id:record.related_journal_issue_ids[0],status:'Draft',slug:'issue-20-a-good-conversation-is-only-the-beginning'}]});
  assert.equal(episode.audioReady,true);
  assert.equal(episode.audioUrl,audio.audio_url);
  assert.equal(episode.article.canonical_url,record.cta_url);
  assert.deepEqual(episode.journals,[]);
  const reading=readingForVideo(record.youtube_video_id);
  assert.equal('https://newtechadvertising.com'+reading.href,record.cta_url);
  assert.equal(reading.journalHref,undefined);
  assert.equal(reading.audioReady,undefined);
  assert.equal(getVideoWatchById(record.youtube_video_id).path,'/growth-show/'+record.slug);
  const rss=createPodcastRss([complete,{...complete,id:'duplicate'}]);
  assert.equal((rss.match(/<item>/g)||[]).length,1);
  assert.ok(rss.includes('enclosure url="'+audio.audio_url+'"'));
});
