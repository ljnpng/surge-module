// youtube.response.js: decodes InnerTube (youtubei/v1/*) protobuf responses, patches them, re-encodes.
// See ROUTES for which endpoint does what.
import "../shared/text-encoding";
import type { IMessageType } from "@protobuf-ts/runtime";
import { Browse } from "../gen/youtube/response/browse";
import { Guide } from "../gen/youtube/response/guide";
import { Next } from "../gen/youtube/response/next";
import { Player } from "../gen/youtube/response/player";
import { Search } from "../gen/youtube/response/search";
import { Setting } from "../gen/youtube/response/setting";
import { Shorts } from "../gen/youtube/response/shorts";
import { Watch } from "../gen/youtube/response/watch";
import { env } from "../shared/env";
import { getParams } from "../shared/config";
import { loadAdCache, saveAdCache } from "../shared/storage";
import { handleFeed } from "./handlers/feed";
import { handleGuide } from "./handlers/guide";
import { handlePlayer } from "./handlers/player";
import { handleSetting } from "./handlers/setting";
import { handleShorts } from "./handlers/shorts";
import { handleWatch } from "./handlers/watch";
import type { HandlerContext, HandlerResult } from "./types";

interface Route {
  /** Matched with url.includes(); the first match wins, so order matters. */
  path: string;
  messageType: IMessageType<any>;
  handler: (message: any, context: HandlerContext) => HandlerResult;
}

const ROUTES: Route[] = [
  { path: "browse", messageType: Browse, handler: handleFeed },
  { path: "next", messageType: Next, handler: handleFeed },
  { path: "player", messageType: Player, handler: handlePlayer },
  { path: "search", messageType: Search, handler: handleFeed },
  { path: "reel_watch_sequence", messageType: Shorts, handler: handleShorts },
  { path: "guide", messageType: Guide, handler: handleGuide },
  { path: "get_setting", messageType: Setting, handler: handleSetting },
  { path: "get_watch", messageType: Watch, handler: handleWatch },
];

function main(): void {
  const url = env.request.url;
  const body = env.response?.body;
  const route = ROUTES.find((candidate) => url.includes(candidate.path));

  // The sgmodule's URL pattern only matches known endpoints, so a miss means the module
  // was updated but this script is an older cached copy.
  if (!route) {
    env.notify("YouTube Enhance", "脚本需要更新", "外部资源 -> 全部更新");
    return env.exit();
  }
  if (body == null) return env.exit();

  const state = { adCache: loadAdCache() };
  const message = route.messageType.fromBinary(body);
  const { bodyChanged, stateChanged } = route.handler(message, {
    params: getParams(),
    state,
  });

  if (stateChanged) saveAdCache(state.adCache);

  if (!bodyChanged) return env.exit();
  env.done({ bodyBytes: route.messageType.toBinary(message) });
}

try {
  main();
} catch (error) {
  console.log(String(error));
  env.exit();
}
