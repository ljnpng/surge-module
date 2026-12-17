import type { Watch } from "../../gen/youtube/response/watch";
import type { HandlerContext, HandlerResult } from "../types";
import { removeFeedAds } from "./feed";
import { patchPlayer } from "./player";

/** youtubei/v1/get_watch: player + "up next" bundled in one response. */
export function handleWatch(watch: Watch, { params, state }: HandlerContext): HandlerResult {
  for (const content of watch.contents) {
    if (content.player) patchPlayer(content.player, params.captionLang);
    if (content.next) removeFeedAds(content.next, state.adCache);
  }
  return { bodyChanged: watch.contents.length > 0, stateChanged: state.adCache.dirty };
}
