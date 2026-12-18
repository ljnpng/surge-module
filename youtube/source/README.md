# YouTube Enhance: readable source

A study reconstruction of `Script/Youtube/youtube.request.js` and `youtube.response.js` from [Maasea/sgmodule](https://github.com/Maasea/sgmodule), which are only published as minified esbuild bundles. The logic is rewritten as small TypeScript modules with names that describe the business behavior. The protobuf schemas are recovered as `.proto` files. A differential test checks the rebuilt scripts against the upstream ones.

Differences from upstream:

- Only Surge is supported. The upstream Loon and Quantumult X adapters are not included.
- The TextEncoder/TextDecoder polyfill is a small local implementation.
- There is no Onesie Worker. Upstream captures the Onesie keys from `config`/`log_event` and redirects `initplayback` to its author's Cloudflare Worker (`init-stream.maasea.workers.dev`). This version always answers `initplayback` with an empty response, does not hook `config` or `log_event`, and stores no keys. The Worker path stalled playback on the app version tested in December 2026, and it sends the Onesie client key and video URL to a third party.

## How the module works

The module hooks two kinds of traffic.

```
App ── youtubei.googleapis.com/youtubei/v1/* ──► youtube.response.js  (rewrite protobuf responses)
App ── *.googlevideo.com/initplayback        ──► youtube.request.js   (Onesie: force fallback to get_watch/player)
```

### Response rewriting (`src/response`)

`src/response/index.ts` maps each InnerTube endpoint to a protobuf message type and a handler:

| Endpoint | Handler | What it does |
| --- | --- | --- |
| `browse`, `next`, `search` | `handlers/feed.ts` | Removes ad cards and Shorts shelves from feeds |
| `player` | `handlers/player.ts` | Clears ad schedules, unlocks background play and PiP, adds an auto-translated caption track |
| `reel_watch_sequence` | `handlers/shorts.ts` | Drops Shorts entries flagged `isAd` |
| `guide` | `handlers/guide.ts` | Hides the Premium promo tab and the Upload, Samples and Shorts tabs, depending on the module arguments |
| `account/get_setting` | `handlers/setting.ts` | Adds the Premium "background play and downloads" settings |
| `get_watch` | `handlers/watch.ts` | Applies the player and feed handlers to the bundled response |

Feed ad detection (`handlers/feed.ts`) is the least obvious part. Ad cards use renderer types that the schema does not declare, so they decode as unknown protobuf fields. The script scans an unknown renderer's raw bytes for `pagead` once. It then caches the verdict per field number, or per element layout name for known renderers, in persistent storage (`YouTubeAdvertiseInfo`).

### Onesie (`src/request`)

Onesie is YouTube's one-request playback start: the app sends an encrypted player request inside `googlevideo.com/initplayback`, and the UMP stream it gets back carries the encrypted player response and the first media segments, which the response script cannot patch. The request script answers every `initplayback` with an empty 200, so the app falls back to `youtubei/v1/get_watch` or `youtubei/v1/player`.

## Layout

```
proto/              Recovered protobuf schemas (field numbers are what matter on the wire)
src/shared/         Proxy-app API wrapper, module arguments, persistent storage, object search, UTF-8 polyfill
src/request/        youtube.request.js entry
src/response/       youtube.response.js entry and per-endpoint handlers
dev/                Real-device dev server and the Surge loader it serves
test/               Differential test against the upstream scripts, and device sample replay
```

## Build and test

```sh
npm install
npm run build   # generates src/gen from proto/, bundles dist/youtube.{request,response}.js
npm test        # builds, then compares with ../Script/Youtube on 30 scenarios
npm run release # writes minified scripts and the installable module to ../release
```

`../release` is committed, because the published module loads its scripts from this repository's raw GitHub URLs. Run `npm run release` and commit the result whenever the source changes. `npm run replay -- ../release` checks the minified build against the device samples.

## Real-device testing

`npm run dev` starts a dev server on port 8787 (override `PORT`; the LAN address is detected, override `DEV_HOST`). It rebuilds `dist/` on every source change and serves `http://<mac-ip>:8787/YouTube.Dev.sgmodule` (template `dev/YouTube.Dev.sgmodule`), which also works in Surge for Mac when the Mac is the phone's gateway. Install it with the upstream YouTube module disabled; update it in Surge when the Mac's address or the template changes. Each run adds a round trip to the Mac, so use the dev module only while testing.

Its loaders fetch the latest bundle on each run and post the input body, the `$done` result and the storage before and after to the dev server. The server prints one line per run (endpoint, execution time, action, and `upstream=same` or `upstream=DIFF` for the upstream script on the same input and storage), followed by script logs, notifications and errors, and saves each report to git-ignored `samples/`. `npm run replay` runs the current build against all samples and compares each result with what the device produced; `npm run replay -- ../Script/Youtube` checks the upstream script instead.
