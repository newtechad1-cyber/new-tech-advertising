import GrowthShowEpisode from '../GrowthShowEpisode';
import { getVideoWatchByPath } from '@/data/videoSeo';
export default function NativeGrowthEpisode23() {
  return <GrowthShowEpisode initialSlug="google-had-my-business-in-the-wrong-city" initialVideo={getVideoWatchByPath('/growth-show/google-had-my-business-in-the-wrong-city')} />;
}
