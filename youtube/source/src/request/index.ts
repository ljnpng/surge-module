// youtube.request.js: runs on two request types (see [Script] in the sgmodule).
//
// 1. youtubei/v1/log_event
//    Strips headers so the config payload in the response can be decoded, see stripLogEventHeaders.
//
// 2. *.googlevideo.com/initplayback (Onesie)
//    The app sends its player request encrypted inside initplayback and gets the player response
//    back inside an encrypted UMP stream, so ads in it cannot be removed by a plain response script.
//    - If the request uses the key captured earlier, redirect it to the author's Cloudflare Worker,
//      which can decrypt, clean and re-encrypt the stream.
//    - Otherwise answer with an empty body. The app then falls back to the plain
//      youtubei/v1/player request, which youtube.response.js can patch.
import "../shared/text-encoding";
import { base64decode } from "@protobuf-ts/runtime";
import { OnesieRequest } from "../gen/youtube/request/init";
import { env } from "../shared/env";
import { getParams, getPlatformKey, type ModuleParams } from "../shared/config";
import { loadKeyConfig, saveKeyConfig, type KeyConfig } from "../shared/storage";

const WORKER_URL = "https://init-stream.maasea.workers.dev/";
const HOT_HASH_HEADER = "x-youtube-hot-hash-data";
const CONTENT_ENCODING_HEADER = "content-encoding";

/**
 * Drop Content-Encoding so the response arrives uncompressed and decodable.
 * Drop the hot-hash header while no key is cached: without it the server cannot tell which
 * hot config the app already has and sends a full one, including the Onesie keys.
 */
function stripLogEventHeaders(headers: Record<string, string>, hasCachedKey: boolean): Record<string, string> {
  const result = { ...headers };
  for (const name of Object.keys(result)) {
    const lowerName = name.toLowerCase();
    if (lowerName === CONTENT_ENCODING_HEADER || (!hasCachedKey && lowerName === HOT_HASH_HEADER)) {
      delete result[name];
    }
  }
  return result;
}

/** True when the app encrypted this Onesie request with the key pair we captured. */
function usesCachedKey(body: Uint8Array, encryptKey: string): boolean {
  const sentKey = OnesieRequest.fromBinary(body).encryptedInnertubeRequest?.encryptedClientKey;
  return sentKey != null && bytesEqual(sentKey, base64decode(encryptKey));
}

function bytesEqual(left: Uint8Array, right: Uint8Array): boolean {
  if (left.length !== right.length) return false;
  return left.every((byte, index) => byte === right[index]);
}

/** The Worker gets the client key (to decrypt), the original URL, and the module params (what to patch). */
function buildWorkerUrl(clientKey: string, targetUrl: string, params: ModuleParams): string {
  const query = [`ck=${encodeURIComponent(clientKey)}`, `target=${encodeURIComponent(targetUrl)}`];
  for (const [key, value] of Object.entries(params)) {
    query.push(`${key}=${encodeURIComponent(String(value))}`);
  }
  return `${WORKER_URL}?${query.join("&")}`;
}

/** An empty 200 makes the app give up on Onesie and request youtubei/v1/player instead. */
const EMPTY_PLAYBACK_RESPONSE = {
  response: { status: 200, headers: { "Content-Type": "text/plain" }, body: new Uint8Array() },
};

function handleLogEvent(keyConfig: KeyConfig): void {
  const hasCachedKey = !!keyConfig[getPlatformKey()]?.clientKey;
  env.done({ headers: stripLogEventHeaders(env.request.headers, hasCachedKey) });
}

function handleInitPlayback(keyConfig: KeyConfig): void {
  const platformKey = getPlatformKey();
  const keys = keyConfig[platformKey];
  const body = env.request.body;

  if (keys?.clientKey && keys.encryptKey && body != null && usesCachedKey(body, keys.encryptKey)) {
    env.rawDone({ url: buildWorkerUrl(keys.clientKey, env.request.url, getParams()) });
    return;
  }

  // The cached key is stale (or missing): forget it and fall back to v1/player.
  if (keyConfig[platformKey]) {
    delete keyConfig[platformKey];
    saveKeyConfig(keyConfig);
  }
  env.rawDone(EMPTY_PLAYBACK_RESPONSE);
}

function main(): void {
  const url = env.request.url;
  const keyConfig = loadKeyConfig();

  if (url.includes("log_event")) return handleLogEvent(keyConfig);
  if (url.includes("initplayback")) return handleInitPlayback(keyConfig);
  env.exit();
}

main();
