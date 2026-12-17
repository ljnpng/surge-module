import type { Shorts } from "../../gen/youtube/response/shorts";
import type { HandlerResult } from "../types";

/** youtubei/v1/reel/reel_watch_sequence: the Shorts swipe queue. Ads are flagged explicitly. */
export function handleShorts(shorts: Shorts): HandlerResult {
  const before = shorts.entries.length;
  shorts.entries = shorts.entries.filter((entry) => !entry.command?.reelWatchEndpoint?.adClientParams?.isAd);
  return { bodyChanged: shorts.entries.length !== before, stateChanged: false };
}
