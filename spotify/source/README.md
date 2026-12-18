# Spotify Enhance: readable source

A TypeScript rewrite of [app2smile/rules](https://github.com/app2smile/rules)' Spotify module (`module/spotify.module`, `js/spotify-json.js`, `js/spotify-proto.js`). The upstream copies are kept in `../upstream` for comparison. The protobuf schema embedded in `spotify-proto.js` as protobufjs JSON is recovered as `proto/spotify/ucs.proto`. A differential test checks the rebuilt scripts against the upstream ones.

Differences from upstream:

- Only Surge is supported. The upstream Quantumult X branch is not included.
- Fields the schema does not declare are kept. Upstream decodes with protobufjs, which drops them when it re-encodes the bootstrap and customize responses.
- A response without account attributes (an error result, or a bootstrap without a UCS payload) passes through unchanged. Upstream throws a TypeError on it.
- The mismatch notification uses the module's own title.

## How the module works

```
App ── spclient …/artistview/v1/artist/*, album-entity-view/v2/album/* ──► spotify.request.js   (platform=iphone → ipad)
App ── spclient …/nebula/v1/configuration/attributes (GET) ──────────────► spotify.response.js  (Premium account attributes)
App ── spclient …/bootstrap/v1/bootstrap, user-customization-service/… ──► spotify.response.js  (same, older clients)
```

The client decides most Premium behavior locally from its account attributes. Current clients load them with `GET nebula/v1/configuration/attributes` on every cold start; the body is an `AccountAttributesResponse`, the attribute map on its own. Older clients got the same map inside the user-customization service (UCS) response, both in the `bootstrap` response at app start and from `user-customization-service/v1/customize`. `src/response/index.ts` finds the attribute map in each of these messages, and `src/response/premium-attributes.ts` overwrites it with Premium values: no ads, on-demand playback, no forced shuffle, no upsell tab, and a subscription end date one month from now. Attributes the Premium set does not name keep their server values. Audio quality cannot be set to Very High, because the streaming servers check the real subscription.

With Premium attributes the side menu shows a "Your plan" row, whose label comes from `pam-view-service` (`v1/GetPremiumPlanRow`, plain protobuf, and `GetYourPremiumBadge`, labelled `application/grpc` but sent without a gRPC frame). `src/response/premium-plan.ts` renames the plan to Spotify Premium with the Premium color and keeps the other fields. Tapping the row still shows an error page, because `subscription-view-service/v1/getpage` answers an empty body for a free account and the Premium page layout is unknown.

The module's header rewrite removes `If-None-Match` from nebula and customize requests. The client caches these responses by ETag, so without the rewrite the server answers `304 Not Modified` with no body, and the script only sees a body on the first load after login.

For free accounts on iPhone, artist and album pages only offer shuffle play. `src/request/index.ts` asks for the iPad layout instead, which lists every track.

## Layout

```
proto/              Recovered protobuf schema (field numbers are what matter on the wire)
src/shared/         Surge API wrapper and UTF-8 polyfill
src/request/        spotify.request.js entry
src/response/       spotify.response.js entry and the Premium attribute set
dev/                Real-device dev server and the Surge loader it serves
test/               Differential test against the upstream scripts, and device sample replay
```

## Build and test

```sh
npm install
npm run build   # generates src/gen from proto/, bundles dist/spotify.{request,response}.js
npm test        # builds, then compares with ../upstream on 13 scenarios and checks 3 nebula scenarios
npm run release # writes minified scripts and the installable module to ../release
```

The test sandbox freezes `Date`, so both scripts compute the same subscription end date. Response bodies are compared after re-encoding without unknown fields; one scenario checks that this version keeps them. For bodies without unknown fields, the output is byte-identical to upstream.

`../release` is committed, because the published module loads its scripts from this repository's raw GitHub URLs. Run `npm run release` and commit the result whenever the source changes. `npm run replay -- ../release` checks the minified build against the device samples.

## Real-device testing

`npm run dev` starts a dev server on port 8788 (override with `PORT`; the LAN address is detected, override with `DEV_HOST`). It works like the YouTube dev server: it rebuilds `dist/` on every source change and serves a dev copy of the module whose script paths point to loaders. Each loader fetches the latest bundle, runs it, and posts the input, the `$done` result and the start time to the dev server before returning the result to Surge. The dev server prints one line per script run and replays it through the upstream script at the same start time to check the result is the same.

1. Run `npm run dev` on the Mac. The phone must be on the same network.
2. In Surge on the iPhone, disable the upstream Spotify module and install `http://<mac-ip>:8788/Spotify.Dev.sgmodule` (template: `dev/Spotify.Dev.sgmodule`).
3. Log in to Spotify, then force-quit and reopen it so `bootstrap` runs through the module.

If the dev server is unreachable, the loader lets traffic pass through unchanged. Every report is saved to `samples/`, and `npm run replay` runs the current build against all of them. Samples contain real responses from your account, so `samples/` is git-ignored.

## Research capture

`npm run capture` starts a capture server on port 8789 (same `PORT` and `DEV_HOST` overrides as the dev server). It serves `http://<mac-ip>:8789/Spotify.Capture.sgmodule` (template: `dev/Spotify.Capture.sgmodule`), which decrypts every `*.spotify.com` host except login (`login5`, `accounts`), the dealer WebSocket and the access point, and runs a pass-through request script and response script on all of them. Each script posts the URL, method, headers, status and body to the Mac and then returns `$done({})`, so traffic is unchanged. If the Mac does not answer within one second, the script gives up and the traffic passes through.

1. Run `npm run capture` on the Mac.
2. In Surge, disable `Spotify Enhance (Dev)` and the upstream Spotify module, install the capture module, and press 完成 until the config is applied.
3. Force-quit and reopen Spotify, then use the flows you want to record.
4. Run `npm run inventory` to summarize what was captured.

To keep flows apart, pass `--dir <name>` to both commands: `npm run capture -- --dir cold-start` saves into `../research/captures/cold-start/`, and `npm run inventory -- --dir cold-start` summarizes only that directory. Restart the capture server with a new `--dir` between flows.

Every request and response pair is saved as one JSON file in `../research/captures/`, with bodies as `{ "$bytes": base64 }`. Surge gives a request and its response no shared id, so the server pairs a response with the oldest unanswered request with the same method and URL. Identical requests in flight at the same time can swap responses. A request whose response script never ran is saved with `"response": null`.

To look inside the bodies, `npm run find -- [--dir <name>] <text>...` lists the captures whose request or response body contains any of the strings, and `npm run decode -- <capture file> [request|response]` prints one capture with its bodies decoded: protobuf through `protoc --decode_raw`, JSON pretty-printed. Neither prints header values.

The inventory groups captures by host and path template, with ids, Spotify URIs, hex ids, numbers and the username replaced by placeholders. For each endpoint it prints the count, methods, status codes, query keys, median body sizes, content types and a body format guess. It prints no header values and no query values. The capture files themselves contain bearer tokens and account data; `../research/captures/` is git-ignored.
