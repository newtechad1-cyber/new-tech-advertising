import GrowthShowEpisode from '../GrowthShowEpisode';
import { getVideoWatchByPath } from '@/data/videoSeo';
export default function NativeGrowthEpisode20() {
  return <GrowthShowEpisode initialSlug="a-good-conversation-is-only-the-beginning" initialVideo={getVideoWatchByPath('/growth-show/a-good-conversation-is-only-the-beginning')} />;
}
