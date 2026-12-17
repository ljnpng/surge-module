// youtube.request.js: runs on *.googlevideo.com/initplayback (Onesie).
//
// The app can send its player request encrypted inside initplayback and get the player response
// back inside an encrypted UMP stream, so ads in it cannot be removed by a plain response script.
// Answering initplayback with an empty body makes the app fall back to youtubei/v1/get_watch or
// youtubei/v1/player, which youtube.response.js can patch.
import { env } from "../shared/env";

const EMPTY_PLAYBACK_RESPONSE = {
  response: { status: 200, headers: { "Content-Type": "text/plain" }, body: new Uint8Array() },
};

function main(): void {
  if (env.request.url.includes("initplayback")) return env.rawDone(EMPTY_PLAYBACK_RESPONSE);
  env.exit();
}

main();
