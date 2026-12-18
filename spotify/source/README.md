# Spotify Enhance: readable source

A Surge module that makes the current Spotify iOS app behave like a Premium account where the client decides it locally. It started as a TypeScript rewrite of [app2smile/rules](https://github.com/app2smile/rules)' Spotify module, whose scripts are kept in `../upstream` for reference. That module hooked endpoints the current app no longer calls, so only its account attribute schema (`proto/spotify/nebula.proto`) and Premium attribute set remain. Only Surge is supported.

## How the module works

```
App ── spclient …/nebula/v1/configuration/attributes (GET) ──► spotify.response.js  (Premium account attributes)
App ── spclient …/pam-view-service/… (plan row and badge) ────► spotify.response.js  (Spotify Premium plan name)
App ── spclient …/subscription-view-service/v1/getpage ──────► spotify.response.js  (Premium "Your plan" page)
App ── spclient …/browsita/v1/browse (Search tab page) ──────► spotify.response.js  (ad section removed)
App ── spclient …/scrollsita/v1/scroll/<track> (Now Playing) ─► spotify.response.js  (sponsored card removed)
```

The client decides most Premium behavior locally from its account attributes. It loads them with `GET nebula/v1/configuration/attributes` on every cold start; the body is an `AccountAttributesResponse`, the attribute map on its own. `src/response/index.ts` routes each response by path and method, and `src/response/premium-attributes.ts` overwrites the map with Premium values: no ads, on-demand playback, no forced shuffle, no upsell tab, and a subscription end date one month from now. Attributes the Premium set does not name keep their server values, and fields the schema does not declare survive re-encoding. A response without attributes passes through unchanged. Audio quality cannot be set to Very High, because the streaming servers check the real subscription.

With Premium attributes the side menu shows a "Your plan" row, whose label comes from `pam-view-service` (`v1/GetPremiumPlanRow`, plain protobuf, and `GetYourPremiumBadge`, labelled `application/grpc` but sent without a gRPC frame). `src/response/premium-plan.ts` renames the plan to Spotify Premium with the Premium color and keeps the other fields. Tapping the row requests `POST subscription-view-service/v1/getpage` for `spotify:account-management:your-premium`, which the server answers with an empty body for a free account, and the app shows an error page. `src/response/premium-plan-page.ts` replaces only an empty answer with a page titled "Your plan" whose one section carries a Spotify Premium text. Surge omits `$response.body` when the server sends none, so the router hands such responses to the route as an empty body. The layout comes from the `available-plans` page (`proto/spotify/subscription.proto`); app 9.2.0 draws only the section's HTML footer (field `2.4`), not the plan cards, so the page is text only.

The module's header rewrite removes `If-None-Match` from nebula requests. The client caches this response by ETag, so without the rewrite the server answers `304 Not Modified` with no body, and the script only sees a body on the first load after login.

The Search tab's ad card comes inside the browse page (`GET browsita/v1/browse`), which the server builds from the real subscription. `src/response/browse-ads.ts` drops every section that carries an ad (field 6) and passes a page without one through unchanged. The Now Playing view's sponsored card comes the same way inside `GET scrollsita/v1/scroll/<track uri>`, and `src/response/scroll-ads.ts` drops every section with field 30. An ad card can arrive inline in a page response even when the client sends no `ads/v3/ads` request for its slot, so check the page that renders the view, not only the ad endpoints.

## Layout

```
proto/              Recovered protobuf schema (field numbers are what matter on the wire)
src/shared/         Surge API wrapper and UTF-8 polyfill
src/response/       spotify.response.js entry and the Premium attribute set
dev/                Real-device dev server and the Surge loader it serves
test/               Scenario tests with synthetic fixtures, and device sample replay
```

## Build and test

```sh
npm install
npm run build   # generates src/gen from proto/, bundles dist/spotify.response.js
npm test        # builds, then runs the scenario tests on dist/
npm run release # writes the minified script and the installable module to ../release
```

`test/run.mjs` runs the built script in a Node `vm` sandbox (`test/sandbox.mjs`) with stubbed Surge globals and a frozen `Date`, one scenario per business rule. Bodies are synthetic: `test/fixtures.ts` builds them with the generated protobuf types, and `test/inspect.ts` decodes patched bodies so a scenario can check named fields. Never commit captured bodies as fixtures. `node test/run.mjs ../release` runs the same scenarios on the minified build.

Before writing a route, check in every capture of the endpoint whether it has the field you plan to act on. `npm run find` prints how often a marker such as an ad format string occurs in each body, and `npm run decode -- <file> --depth <n>` shows the outline of a body with deeper blocks collapsed into line counts. Then run the new build on the real bodies with `npm run try -- [--dir <name>] [--build <script dir>] [--all] <capture>...` and compare section or field counts before and after with `npm run decode`; this catches schema mistakes that synthetic fixtures cannot. A capture is a file path, a glob, or a substring of a file name under `../research/captures/<dir>/`. Try runs the response script in the test sandbox (`test/sandbox.mjs`) at the time of each capture and prints one line per capture: endpoint path, status, and `passthrough`, `modified <in> KB -> <out> KB` or `no response`, followed by any error, log or notification line. It skips captures whose URL the response pattern does not match and reports how many; `--all` runs them anyway. The default build is `dist/`, rebuilt first when it is missing or older than `src/` or `proto/`. `--build ../release` checks the minified build against the pattern in `../release/Spotify.Enhance.sgmodule`. Try prints no header values or bodies. To cover a new route, add a body builder to the `out` map in `test/fixtures.ts`, a decoder to `test/inspect.ts` if the route has a new message type, and a scenario to `test/run.mjs` that lists the fields the patch must set or keep. Append a field the schema does not declare (`withUnknownField`) to check that it survives; the expected unknown-byte count includes the tag, so a field number above 15 adds one byte.

`src/gen/` and `dist/` are generated and git-ignored. After deleting or renaming a `.proto` file or a build entry, delete `src/gen/` and the stale `dist/` files, because the build only adds and overwrites.

`release.mjs` derives `../release/Spotify.Enhance.sgmodule` from `dev/Spotify.Dev.sgmodule`, so route patterns and header rewrites are edited only in the dev template. `../release` is committed, because the published module loads its scripts from this repository's raw GitHub URLs. Run `npm run release` and commit the result whenever the source changes. `npm run replay -- ../release` checks the minified build against the device samples.

## Real-device testing

`npm run dev` starts a dev server on port 8788 (override with `PORT`; the LAN address is detected, override with `DEV_HOST`). It works like the YouTube dev server: it rebuilds `dist/` on every source change and serves a dev copy of the module whose script path points to a loader. The loader fetches the latest bundle, runs it, and posts the input, the `$done` result and the start time to the dev server before returning the result to Surge. The dev server prints one line per script run.

1. Run `npm run dev` on the Mac. The phone must be on the same network.
2. In Surge on the iPhone, disable any other Spotify module and install `http://<mac-ip>:8788/Spotify.Dev.sgmodule` (template: `dev/Spotify.Dev.sgmodule`).
3. Log in to Spotify, then force-quit and reopen it so `nebula` runs through the module.

The dev server reads `dev/Spotify.Dev.sgmodule` on every request, so a pattern edit only needs a module update in Surge.

If the dev server is unreachable, the loader lets traffic pass through unchanged. Every report is saved to `samples/`, and `npm run replay` runs the current build against all of them at the time each ran on the device, and checks that the bytes match. Samples contain real responses from your account, so `samples/` is git-ignored.

## Research capture

`npm run capture` starts a capture server on port 8789 (same `PORT` and `DEV_HOST` overrides as the dev server). It serves `http://<mac-ip>:8789/Spotify.Capture.sgmodule` (template: `dev/Spotify.Capture.sgmodule`), which decrypts every `*.spotify.com` host except login (`login5`, `accounts`), the dealer WebSocket and the access point, and runs a pass-through request script and response script on all of them. Each script posts the URL, method, headers, status and body to the Mac and then returns `$done({})`, so traffic is unchanged. If the Mac does not answer within one second, the script gives up and the traffic passes through.

1. Run `npm run capture` on the Mac.
2. In Surge, disable `Spotify Enhance (Dev)` and the upstream Spotify module, install the capture module, and press 完成 until the config is applied.
3. Force-quit and reopen Spotify, then use the flows you want to record.
4. Run `npm run inventory` to summarize what was captured.

To keep flows apart, pass `--dir <name>` to both commands: `npm run capture -- --dir cold-start` saves into `../research/captures/cold-start/`, and `npm run inventory -- --dir cold-start` summarizes only that directory. Restart the capture server with a new `--dir` between flows.

Surge runs only one response script per request, and the capture script wins over `Spotify Enhance (Dev)`. To capture a flow with both modules on, leave the rewritten paths out of the capture module: `--exclude <prefix,...>` takes path prefixes below the host root (`npm run capture -- --exclude nebula/,pam-view-service/`), and `--exclude-dev` takes every path in the response pattern of `dev/Spotify.Dev.sgmodule`. The two flags combine. The server adds them as a negative lookahead to both script patterns when it serves the module and leaves the template unchanged. It reads the template and the dev module on every request, so pattern edits apply without a restart, while new flags need one. Update the capture module in Surge after either change.

Every request and response pair is saved as one JSON file in `../research/captures/`, with bodies as `{ "$bytes": base64 }`. Surge gives a request and its response no shared id, so the server pairs a response with the oldest unanswered request with the same method and URL. Identical requests in flight at the same time can swap responses. A request whose response script never ran is saved with `"response": null`.

To look inside the bodies, `npm run find -- [--dir <name>] <text>...` lists the captures whose request or response body contains any of the strings, with the number of matches per side, such as `response(3)`. `npm run decode -- <capture file> [request|response] [--depth <n>]` prints one capture with its status and its bodies decoded: protobuf through `protoc --decode_raw`, JSON pretty-printed. `--depth <n>` collapses every block indented more than n levels into a marker such as `30 { … 150 lines }`, so a nested message is never shown as empty. For each side, decode prints only these headers: `cache-control`, `etag`, `age`, `expires`, `last-modified`, `if-none-match`, `if-modified-since`, `content-type`, `content-encoding`, `grpc-status` and `grpc-message`. Find prints no header or body content, and neither tool prints any other header, so `authorization`, `client-token` and cookies stay out of the output.

The inventory groups captures by host and path template, with ids, Spotify URIs, hex ids, numbers and the username replaced by placeholders. For each endpoint it prints the count, methods, status codes, query keys, median body sizes, content types and a body format guess. It prints no header values and no query values. The capture files themselves contain bearer tokens and account data; `../research/captures/` is git-ignored.
