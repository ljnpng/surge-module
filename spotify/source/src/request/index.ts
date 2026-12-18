// spotify.request.js: runs on artistview/v1/artist and album-entity-view/v2/album requests.
//
// For a free account on iPhone these endpoints return a shuffle-only artist or album page.
// The iPad layout lists every track and allows playing them in order, so the request asks for it.
import { env } from "../shared/env";

function asIpadRequest(url: string): string {
  // Surge sometimes reports the default port in the URL; drop it so the rewritten URL stays canonical.
  return url.replace(/com:443/, "com").replace(/platform=iphone/, "platform=ipad");
}

env.doneWithUrl(asIpadRequest(env.request.url));
