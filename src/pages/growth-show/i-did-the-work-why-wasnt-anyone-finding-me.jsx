import GrowthShowEpisode from '../GrowthShowEpisode';
import { getVideoWatchByPath } from '@/data/videoSeo';
export default function NativeGrowthEpisode21() {
  return <GrowthShowEpisode initialSlug="i-did-the-work-why-wasnt-anyone-finding-me" initialVideo={getVideoWatchByPath('/growth-show/i-did-the-work-why-wasnt-anyone-finding-me')} />;
}
