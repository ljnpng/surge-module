// Differential test: runs the upstream scripts and the rebuilt ones on the same scenarios and compares $done output and storage.
// Usage: npm test (expects the upstream scripts in ../Script/Youtube).
import fs from "node:fs";
import vm from "node:vm";
import { createRequire } from "node:module";
const { canonicalize } = createRequire(import.meta.url)("../dist/test/canon.cjs");
const [origDir = "../Script/Youtube", newDir = "dist"] = process.argv.slice(2);
const fixtures = JSON.parse(fs.readFileSync(new URL("../dist/test/fixtures.json", import.meta.url)));
const ARG = '{"captionLang":"zh-Hans","blockUpload":true,"blockImmersive":true,"blockShorts":true,"debug":false}';
const ARG_UNSET = '{"captionLang":"{{{字幕翻译语言}}}","blockUpload":{{{屏蔽上传按钮}}}}';
const ARG_EN = '{"captionLang":"en","blockUpload":false,"blockImmersive":false,"blockShorts":false}';
const API = "https://youtubei.googleapis.com/youtubei/v1/";
const IOS = "com.google.ios.youtube/19.0 (iPhone)";
const MUSIC = "com.google.ios.youtubemusic/7.0";
const KEYS = JSON.stringify({ youtube: { clientKey: "CQgH", encryptKey: "AAEC" } });

function run(file, s, store) {
  store = { ...store };
  let result = "NOT_DONE";
  const isResponse = file.includes("response");
  const body = s.body ? Uint8Array.from(Buffer.from(fixtures[s.body], "hex")) : undefined;
  const ctx = {
    console: { log: (...a) => process.env.DEBUG && console.error("[log]", ...a) },
    $request: { url: s.url, headers: { ...(s.headers ?? { "User-Agent": s.ua ?? IOS }) }, ...(isResponse ? {} : { body }) },
    $response: isResponse ? { headers: {}, body } : undefined,
    $argument: s.arg ?? ARG,
    $persistentStore: { read: (k) => store[k] ?? null, write: (v, k) => { store[k] = v; return true; } },
    $notification: { post: (...a) => { store.__notify = JSON.stringify(a.slice(0, 3)); } },
    $done: (v) => { result = v; },
  };
  ctx.globalThis = ctx;
  vm.createContext(ctx);
  try { vm.runInContext(fs.readFileSync(file, "utf8"), ctx); } catch (e) { result = "THROW " + e.message; }
  const norm = JSON.stringify(result, (k, v) => (v && typeof v === "object" && ArrayBuffer.isView(v) ? "hex:" + (isResponse ? canonicalize(s.url, Buffer.from(v).toString("hex")) : Buffer.from(v).toString("hex")) : v));
  return { out: norm, store };
}

const scenarios = [
  ["response", { name: "browse", url: API + "browse?x", body: "browse" }],
  ["response", { name: "browse (cached verdicts)", url: API + "browse", body: "browse", chain: true }],
  ["response", { name: "next", url: API + "next", body: "next" }],
  ["response", { name: "search", url: API + "search", body: "search" }],
  ["response", { name: "player ja/en -> zh-Hans", url: API + "player", body: "playerJaEn" }],
  ["response", { name: "player has zh-Hans", url: API + "player", body: "playerHasZh" }],
  ["response", { name: "player captionLang=en", url: API + "player", body: "playerJaEn", arg: ARG_EN }],
  ["response", { name: "player args unset", url: API + "player", body: "playerJaEn", arg: ARG_UNSET }],
  ["response", { name: "player no captions", url: API + "player", body: "playerNoCaptions" }],
  ["response", { name: "player no playabilityStatus", url: API + "player", body: "playerNoStatus" }],
  ["response", { name: "shorts", url: API + "reel/reel_watch_sequence", body: "shorts" }],
  ["response", { name: "guide all blocked", url: API + "guide", body: "guide" }],
  ["response", { name: "guide nothing blocked", url: API + "guide", body: "guide", arg: ARG_EN }],
  ["response", { name: "setting", url: API + "account/get_setting", body: "setting" }],
  ["response", { name: "watch", url: API + "get_watch", body: "watch" }],
  ["response", { name: "watch empty", url: API + "get_watch", body: "watchEmpty" }],
  ["response", { name: "config new keys", url: API + "config", body: "config" }],
  ["response", { name: "config same keys", url: API + "config", body: "config", store: { YouTubeConfig: KEYS } }],
  ["response", { name: "log_event music keys", url: API + "log_event", body: "config", ua: MUSIC }],
  ["response", { name: "config without keys", url: API + "config", body: "configNoKey" }],
  ["response", { name: "unknown endpoint", url: API + "unknown_thing", body: "config" }],
  ["response", { name: "no body", url: API + "browse" }],
  ["response", { name: "old ad cache version", url: API + "browse", body: "browse", store: { YouTubeAdvertiseInfo: '{"version":"0.9","whiteNo":[999]}' } }],
  ["request", { name: "log_event no key", url: API + "log_event?alt=proto", headers: { "User-Agent": IOS, "Content-Encoding": "gzip", "X-YouTube-Hot-Hash-Data": "h" } }],
  ["request", { name: "log_event with key", url: API + "log_event", headers: { "User-Agent": IOS, "content-encoding": "gzip", "x-youtube-hot-hash-data": "h" }, store: { YouTubeConfig: KEYS } }],
  ["request", { name: "initplayback match", url: "https://rr3.googlevideo.com/initplayback?id=1&ack=2", body: "onesieMatch", store: { YouTubeConfig: KEYS } }],
  ["request", { name: "initplayback stale key", url: "https://rr3.googlevideo.com/initplayback?ack=2", body: "onesieOther", store: { YouTubeConfig: KEYS } }],
  ["request", { name: "initplayback no key", url: "https://rr3.googlevideo.com/initplayback?ack=2", body: "onesieMatch" }],
  ["request", { name: "initplayback music (no music key)", url: "https://rr3.googlevideo.com/initplayback?ack=2", body: "onesieMatch", ua: MUSIC, store: { YouTubeConfig: KEYS } }],
  ["request", { name: "other url", url: API + "browse" }],
];

let failures = 0;
let lastStores = {};
for (const [kind, s] of scenarios) {
  const file = `youtube.${kind}.js`;
  const startStore = s.chain ? lastStores : s.store ?? {};
  const a = run(`${origDir}/${file}`, s, startStore.orig ?? startStore);
  const b = run(`${newDir}/${file}`, s, startStore.new ?? startStore);
  lastStores = { orig: a.store, new: b.store };
  const same = a.out === b.out && JSON.stringify(a.store) === JSON.stringify(b.store);
  if (!same) failures++;
  const summary = a.out.length > 90 ? a.out.slice(0, 90) + "…" : a.out;
  console.log(`${same ? "same" : "DIFF"}  ${kind.padEnd(8)} ${s.name.padEnd(34)} ${summary}`);
  if (!same) console.log("  orig:", a.out.slice(0, 400), JSON.stringify(a.store), "\n  new: ", b.out.slice(0, 400), JSON.stringify(b.store));
}
console.log(failures ? `${failures} scenario(s) differ` : "all scenarios identical");
