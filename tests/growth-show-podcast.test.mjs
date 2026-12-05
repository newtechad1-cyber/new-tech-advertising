import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { createHash } from 'node:crypto';
import { preparedLocalAudioMatches } from '../scripts/lib/podcast-local-audio.mjs';
import { XMLParser, XMLValidator } from 'fast-xml-parser';
import { GROWTH_SHOW_AUDIO } from '../src/data/growthShowAudio.js';
import { isPodcastAudioReady, createPodcastRss, podcastGuid } from '../src/lib/growthShowPodcast.js';
import { buildGrowthShowEpisodes } from '../src/lib/growthShow.js';
const ready = { ...Object.values(GROWTH_SHOW_AUDIO)[0], title: 'A & B <teaching>', summary: 'Learn & grow', slug:'verified-show', status:'Published', published_date:'2026-09-08', youtube_video_id:'verified-id' };
test('incomplete media cannot expose a Listen player or enter RSS', () => {
  for (const patch of [{audio_status:'Review'}, {audio_byte_length:0}, {audio_complete:false},
    {audio_sound_checked:false}, {audio_seek_checked:false}, {audio_url:'https://youtu.be/abc'},
    {audio_url:'https://example.com/audio.mp3?Expires=42'}, {audio_verified_at:''}]) {
    const record = {...ready,...patch};
    assert.equal(isPodcastAudioReady(record),false);
    assert.equal(createPodcastRss([record]).includes('<item>'),false);
    const [episode] = buildGrowthShowEpisodes({episodeRecords:[record]});
    assert.equal(episode.audioReady,false);
    assert.equal(episode.audioUrl,'');
  }
});
test('RSS is XML, escapes teaching text, and retains stable identities', () => {
  const rss=createPodcastRss([ready,{...ready,id:'different-record'}, {...ready,youtube_video_id:'private',status:'Draft'}]);
  assert.equal(XMLValidator.validate(rss),true);
  const parsed=new XMLParser({ignoreAttributes:false}).parse(rss);
  assert.equal(parsed.rss.channel.item.title,ready.title);
  assert.equal(parsed.rss.channel.item.guid['#text'],podcastGuid(ready));
  assert.equal(parsed.rss.channel.item.enclosure['@_type'],'audio/mpeg');
  assert.equal((rss.match(/<item>/g)||[]).length,1);
});
test('every current enclosure has actual complete MP3 bytes; no sample or duplicate entries', () => {
  const xml=fs.readFileSync('public/growth-show.xml','utf8');
  assert.equal(XMLValidator.validate(xml),true);
  const parsed=new XMLParser({ignoreAttributes:false}).parse(xml);
  const items=[parsed.rss.channel.item].flat();
  assert.equal(items.length,Object.values(GROWTH_SHOW_AUDIO).filter(isPodcastAudioReady).length);
  const ids=new Set();
  const audioByGuid = new Map(Object.entries(GROWTH_SHOW_AUDIO).map(([id, audio]) => ['nta-growth-show:' + id, audio]));
  for(const item of items) {
    const enclosure=item.enclosure;
    const audio=audioByGuid.get(item.guid['#text']);
    assert.ok(audio, 'Known verified audio identity');
    assert.equal(enclosure['@_url'], audio.audio_url);
    const file='public'+(audio.audio_local_path || new URL(enclosure['@_url']).pathname);
    const bytes=fs.readFileSync(file);
    assert.equal(bytes.length,Number(enclosure['@_length']));
    assert.equal(createHash('sha256').update(bytes).digest('hex'),audio.audio_sha256);
    assert.equal(enclosure['@_type'],'audio/mpeg');
    assert.ok(!ids.has(item.guid['#text']));ids.add(item.guid['#text']);
  }
});


test('external podcast delivery retains exact local artifact verification and fails closed', () => {
  const bytes=Buffer.from('complete approved program bytes');
  const audio={...ready, audio_url:'https://media.example.com/released/full-show.mp3',
    audio_local_path:'/audio/growth-show/verified-id.mp3', audio_byte_length:bytes.length,
    audio_sha256:createHash('sha256').update(bytes).digest('hex')};
  const paths=[];
  const io={existsSync(path){paths.push(path);return true;},readFileSync(){return bytes;}};
  assert.equal(preparedLocalAudioMatches(audio,io),true);
  assert.deepEqual(paths,['public/audio/growth-show/verified-id.mp3']);
  assert.ok(createPodcastRss([audio]).includes('enclosure url="'+audio.audio_url+'"'));
  assert.throws(()=>preparedLocalAudioMatches({...audio,audio_sha256:'0'.repeat(64)},io),/does not match/);
  assert.throws(()=>preparedLocalAudioMatches(audio,{...io,existsSync(){return false;}}),/missing/);
  assert.throws(()=>preparedLocalAudioMatches({...audio,audio_local_path:'/audio/../private.mp3'},io),/Invalid/);
});
