// Differential test: runs the upstream scripts and the rebuilt ones on the same scenarios and compares $done output and storage.
// Usage: npm test (expects the upstream scripts in ../Script/Youtube).
import fs from "node:fs";
import { describeResult, runScript, withoutOnesieKeys } from "./sandbox.mjs";
const [origDir = "../Script/Youtube", newDir = "dist"] = process.argv.slice(2);
const fixtures = JSON.parse(fs.readFileSync(new URL("../dist/test/fixtures.json", import.meta.url)));
const ARG = '{"captionLang":"zh-Hans","blockUpload":true,"blockImmersive":true,"blockShorts":true,"debug":false}';
const ARG_UNSET = '{"captionLang":"{{{字幕翻译语言}}}","blockUpload":{{{屏蔽上传按钮}}}}';
const EMPTY_PLAYBACK = '{"response":{"status":200,"headers":{"Content-Type":"text/plain"},"body":"hex:"}}';
const ARG_EN = '{"captionLang":"en","blockUpload":false,"blockImmersive":false,"blockShorts":false}';
const API = "https://youtubei.googleapis.com/youtubei/v1/";
const IOS = "com.google.ios.youtube/19.0 (iPhone)";
const KEYS = JSON.stringify({ youtube: { clientKey: "CQgH", encryptKey: "AAEC" } });

function run(file, s, store) {
  const kind = file.includes("response") ? "response" : "request";
  const body = s.body ? Uint8Array.from(Buffer.from(fixtures[s.body], "hex")) : undefined;
  const headers = s.headers ?? { "User-Agent": s.ua ?? IOS };
  const outcome = runScript(file, { kind, url: s.url, headers, body, argument: s.arg ?? ARG, store });
  if (process.env.DEBUG) outcome.logs.forEach((line) => console.error("[log]", line));
  return { out: describeResult(kind, s.url, outcome.result), store: withoutOnesieKeys(outcome.store) };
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
  ["response", { name: "unknown endpoint", url: API + "unknown_thing", body: "browse" }],
  ["response", { name: "no body", url: API + "browse" }],
  ["response", { name: "old ad cache version", url: API + "browse", body: "browse", store: { YouTubeAdvertiseInfo: '{"version":"0.9","whiteNo":[999]}' } }],
  ["request", { name: "initplayback without cached key", url: "https://rr3.googlevideo.com/initplayback?ack=2" }],
  // Intentional difference: upstream redirects to its Worker when it has a cached key; this version never does.
  ["request", { name: "initplayback with cached key", url: "https://rr3.googlevideo.com/initplayback?id=1&ack=2", store: { YouTubeConfig: KEYS }, expected: EMPTY_PLAYBACK }],
  ["request", { name: "log_event passes through", url: API + "log_event", headers: { "User-Agent": IOS, "Content-Encoding": "gzip" }, expected: "{}" }],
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
  const same = s.expected ? b.out === s.expected : a.out === b.out && JSON.stringify(a.store) === JSON.stringify(b.store);
  if (!same) failures++;
  const shown = s.expected ? b.out : a.out;
  const summary = shown.length > 90 ? shown.slice(0, 90) + "…" : shown;
  console.log(`${same ? "same" : "DIFF"}  ${kind.padEnd(8)} ${s.name.padEnd(34)} ${summary}`);
  if (!same) console.log("  orig:", a.out.slice(0, 400), JSON.stringify(a.store), "\n  new: ", b.out.slice(0, 400), JSON.stringify(b.store));
}
console.log(failures ? `${failures} scenario(s) differ` : "all scenarios identical");
