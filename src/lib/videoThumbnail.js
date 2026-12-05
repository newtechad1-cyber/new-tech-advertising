export function resolveYouTubeThumbnail(youtubeId, thumbnail) {
  if (typeof thumbnail === 'string' && thumbnail.trim()) {
    try {
      const url = new URL(thumbnail);
      if (['https:', 'http:'].includes(url.protocol) && url.hostname && !url.username && !url.password) {
        return thumbnail.trim();
      }
    } catch { /* Fall back only to a real, explicitly supplied YouTube identity. */ }
  }
  if (!/^[A-Za-z0-9_-]{11}$/.test(String(youtubeId || ''))) {
    throw new Error('A video thumbnail needs an absolute image URL or valid YouTube ID');
  }
  return 'https://i.ytimg.com/vi/' + youtubeId + '/hqdefault.jpg';
}
