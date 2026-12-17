# YouTube Enhance: readable source

A study reconstruction of `Script/Youtube/youtube.request.js` and `youtube.response.js` from [Maasea/sgmodule](https://github.com/Maasea/sgmodule), which are only published as minified esbuild bundles. The logic is rewritten as small TypeScript modules with names that describe the business behavior. The protobuf schemas are recovered as `.proto` files. A differential test checks the rebuilt scripts against the upstream ones.

Differences from upstream:

- Only Surge is supported. The upstream Loon and Quantumult X adapters are not included.
- The TextEncoder/TextDecoder polyfill is a small local implementation.
- `PlayabilityStatus` fields are written in field-number order. Upstream writes them in declaration order. Protobuf decoders accept either.

## How the module works

The sgmodule hooks two kinds of traffic. Both scripts decode the protobuf bodies, edit them, and re-encode them.

```
App ── youtubei.googleapis.com/youtubei/v1/* ──► youtube.response.js  (rewrite protobuf responses)
App ── youtubei/v1/log_event (request)       ──► youtube.request.js   (strip headers)
App ── *.googlevideo.com/initplayback        ──► youtube.request.js   (Onesie: redirect to Worker, or force fallback)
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
| `config`, `log_event` | `handlers/config.ts` | Captures the Onesie key pair for the request script; the body is unchanged |

Feed ad detection (`handlers/feed.ts`) is the least obvious part. Ad cards use renderer types that the schema does not declare, so they decode as unknown protobuf fields. The script scans an unknown renderer's raw bytes for `pagead` once. It then caches the verdict per field number, or per element layout name for known renderers, in persistent storage (`YouTubeAdvertiseInfo`).

### Onesie (`src/request`)

Onesie is YouTube's one-request playback start. The app encrypts its player request and sends it inside `googlevideo.com/initplayback`. The response is a UMP stream that carries both the encrypted player response and the first media segments. The response script never sees a plain player response on this path, so it cannot remove ads from it.

The request script handles this in two ways:

1. If the request was encrypted with the key pair captured from `config`, the script redirects it to the author's Cloudflare Worker (`init-stream.maasea.workers.dev`). The redirect passes the client key and the original URL, and the Worker returns a cleaned stream. The Worker's code is not public. Taking this path sends the key and the video URL to a third party.
2. Otherwise the script answers with an empty 200. The app then falls back to the plain `youtubei/v1/player` request, which `handlers/player.ts` patches.

For `log_event` requests, the script strips `Content-Encoding`. While no key is cached, it also strips `x-youtube-hot-hash-data`, so the server sends a full hot config that includes the Onesie keys.

## Layout

```
proto/              Recovered protobuf schemas (field numbers are what matter on the wire)
src/shared/         Proxy-app API wrapper, module arguments, persistent storage, object search, UTF-8 polyfill
src/request/        youtube.request.js entry
src/response/       youtube.response.js entry and per-endpoint handlers
test/               Differential test against the upstream scripts
```

## Build and test

```sh
npm install
npm run build   # generates src/gen from proto/, bundles dist/youtube.{request,response}.js
npm test        # builds, then compares with ../Script/Youtube on 30 scenarios
```
