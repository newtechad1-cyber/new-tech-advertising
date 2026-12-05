import fs from 'node:fs';
import { createHash } from 'node:crypto';

// A CDN enclosure can retain its verified source bytes in the release tree.
// An explicit artifact is a release requirement, never an optional fallback.
export function preparedLocalAudioMatches(audio, io = fs) {
  const explicit = audio.audio_local_path != null;
  const path = explicit ? audio.audio_local_path : new URL(audio.audio_url).pathname;
  if (explicit && !/^\/audio\/growth-show\/[A-Za-z0-9_-]+\.mp3$/.test(path)) {
    throw new Error('Invalid local podcast artifact path');
  }
  const file = 'public' + path;
  if (!io.existsSync(file)) {
    if (explicit) throw new Error('Required podcast artifact is missing: ' + file);
    return false;
  }
  const bytes = io.readFileSync(file);
  const matches = bytes.length === audio.audio_byte_length &&
    createHash('sha256').update(bytes).digest('hex') === audio.audio_sha256;
  if (explicit && !matches) throw new Error('Podcast artifact size or SHA-256 does not match: ' + file);
  return matches;
}
