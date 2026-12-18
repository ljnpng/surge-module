# Spotify Enhance: readable source

A Surge-only module that makes the current Spotify iOS app behave like a Premium account where the client decides it locally. It started as a TypeScript rewrite of [app2smile/rules](https://github.com/app2smile/rules)' Spotify module (kept in `../upstream`), whose endpoints the current app no longer calls; only its attribute schema (`proto/spotify/nebula.proto`) and Premium attribute set remain.

## How the module works

```
App ── spclient …/nebula/v1/configuration/attributes (GET) ──► spotify.response.js  (Premium account attributes)
App ── spclient …/pam-view-service/… (plan row and badge) ────► spotify.response.js  (Spotify Premium plan name)
App ── spclient …/subscription-view-service/v1/getpage ──────► spotify.request.js   (marks the your-premium page request)
                                                              ► spotify.response.js  (Premium "Your plan" page)
App ── spclient …/browsita/v1/browse (Search tab page) ──────► spotify.response.js  (ad section removed)
App ── spclient …/scrollsita/v1/scroll/<track> (Now Playing) ─► spotify.response.js  (sponsored card removed)
```

`src/response/index.ts` routes each response by path and method; `src/request/index.ts` does the same for requests. Endpoint schemas, field numbers and observed app behavior are in `../research/endpoints.md`.

- `premium-attributes.ts` overwrites the `nebula` attribute map with Premium values: no ads, on-demand playback, no forced shuffle, no upsell tab, and a subscription end date one month from now. The module's header rewrite removes `If-None-Match` from these requests so the script sees a body on every cold start.
- `premium-plan.ts` renames the plan in `GetPremiumPlanRow` and `GetYourPremiumBadge` to Spotify Premium with the Premium color and plan kind 2, and keeps the other fields.
- `request/your-premium-page.ts` decodes the `getpage` request body and, only for `spotify:account-management:your-premium`, adds the header `x-enhance-page: your-premium` (`src/shared/your-premium-page.ts`). The response script cannot read the request body, but it sees the headers the request script set in `$request.headers`. The server answers 503 to an extra query parameter, so the marker cannot go in the URL.
- `premium-plan-page.ts` replaces an empty `getpage` answer that carries the marker with a page titled "Your plan" whose one section footer (field `2.4`) carries a Spotify Premium text (`proto/spotify/subscription.proto`). Every other `getpage` answer passes through. Surge omits `$response.body` when the server sends none, so the router hands such responses to the route as an empty body.
- `browse-ads.ts` drops every `browsita` section with an ad card (field 6); `scroll-ads.ts` drops every `scrollsita` section with field 30.

Unlisted attributes keep their server values, fields the schema does not declare survive re-encoding, and responses without target data pass through unchanged. Audio quality cannot be set to Very High, because the streaming servers check the real subscription. An ad card can arrive inline in a page response even when the client sends no `ads/v3/ads` request for its slot, so check the page that renders the view, not only the ad endpoints.

## Layout

```
proto/              Recovered protobuf schema (field numbers are what matter on the wire)
src/shared/         Surge API wrapper, UTF-8 polyfill and the request marker both scripts share
src/request/        spotify.request.js entry, router and per-endpoint routes
src/response/       spotify.response.js entry, router and per-endpoint routes
dev/                Real-device dev server and the Surge loader it serves
test/               Scenario tests with synthetic fixtures, and device sample replay
```

## Build and test

```sh
npm install
npm run build     # generates src/gen from proto/, bundles dist/spotify.{request,response}.js
npm run typecheck # tsc --noEmit
npm test          # builds, then runs the scenario tests on dist/
npm run replay    # runs the current build against the device samples in samples/
npm run release   # writes the minified scripts and the installable module to ../release
```

- `test/run.mjs` runs the built scripts in a Node `vm` sandbox (`test/sandbox.mjs`) with stubbed Surge globals and a frozen `Date`, one scenario per business rule. `node test/run.mjs ../release` and `npm run replay -- ../release` check the minified build.
- To cover a new route, add a synthetic body builder to the `out` map in `test/fixtures.ts`, a decoder to `test/inspect.ts` if the route has a new message type, and a scenario to `test/run.mjs` that lists the fields the patch must set or keep. Never commit captured bodies as fixtures. Append an undeclared field (`withUnknownField`) to check that it survives; the expected unknown-byte count includes the tag, so a field number above 15 adds one byte.
- Before writing a route, check every capture of the endpoint for the field you plan to act on (`npm run find`), then run the new build on the real bodies with `npm run try` and compare section or field counts with `npm run decode`. This catches schema mistakes that synthetic fixtures cannot.
- When a response route needs a fact only the request carries, let the request script add a header: the response script sees the headers a request script set in `$request.headers`. Do not add query parameters, which `getpage` answers with 503.
- `src/gen/` and `dist/` are generated and git-ignored. After deleting or renaming a `.proto` file or a build entry, delete `src/gen/` and the stale `dist/` files, because the build only adds and overwrites.
- `release.mjs` derives `../release/Spotify.Enhance.sgmodule` from `dev/Spotify.Dev.sgmodule`, so edit route patterns and header rewrites only in the dev template. Commit `../release` whenever the source changes, because the published module loads its scripts from raw GitHub URLs.

## Real-device testing

`npm run dev` starts a dev server on port 8788 (override `PORT`; the LAN address is detected, override `DEV_HOST`). It rebuilds `dist/` on every source change and serves `http://<mac-ip>:8788/Spotify.Dev.sgmodule` from `dev/Spotify.Dev.sgmodule`, re-read per request. The loader is also re-read per request; only a new script name in `build.mjs` needs a server restart. Each script path points to a loader that fetches the latest bundle, runs it, and posts the input, the `$done` result and the start time to the dev server, which prints one line per run and saves the report to git-ignored `samples/` (real account data). `npm run replay` runs the current build against every sample at the time it ran and checks that the bytes match. The loader sees `$request.body` as null although the request script itself reads the body, so request samples have no body and replay skips them; the scenario tests and `npm run try` cover the request script.

Install the dev module with any other Spotify module disabled, then relaunch Spotify so `nebula` runs through it. While the dev server is down, its header deletion still applies, so Spotify loads free attributes until the server runs again.

## Research capture and tools

`npm run capture` starts a capture server on port 8789 (same `PORT` and `DEV_HOST` overrides). It serves `http://<mac-ip>:8789/Spotify.Capture.sgmodule` (template `dev/Spotify.Capture.sgmodule`), which decrypts every `*.spotify.com` host except those listed in `../research/endpoints.md` and runs pass-through request and response scripts. Each posts the URL, method, headers, status and body to the Mac and returns `$done({})`, giving up after one second.

- Each request and response pair is saved as one JSON file in git-ignored `../research/captures/`, with bodies as `{ "$bytes": base64 }`. Surge gives the two no shared id, so the server pairs a response with the oldest unanswered request with the same method and URL; identical concurrent requests can swap responses. A request whose response script never ran is saved with `"response": null`.
- `--dir <name>` saves into `../research/captures/<name>/`. Restart the server with a new `--dir` between flows.
- Surge runs only one response script per request, and the capture script wins over `Spotify Enhance (Dev)`. To capture a rewritten flow, leave its paths out: `--exclude <prefix,...>` takes path prefixes below the host root (`--exclude nebula/,pam-view-service/`), and `--exclude-dev` takes every path in the response pattern of `dev/Spotify.Dev.sgmodule`. The flags combine and become a negative lookahead in both served script patterns. Pattern edits in the template or dev module apply without a restart; new flags need one. Update the capture module in Surge after either change.

Inspection tools. None prints `authorization`, `client-token`, cookies or query values.

- `npm run inventory -- [--dir <name>]` groups captures by host and path template (ids, Spotify URIs, hex ids, numbers and the username become placeholders) and prints count, methods, statuses, query keys, median body sizes, content types and a format guess.
- `npm run find -- [--dir <name>] <text>...` lists captures whose request or response body contains any of the strings, with match counts per side such as `response(3)`.
- `npm run decode -- <capture file> [request|response] [--depth <n>]` prints status and bodies decoded (protobuf through `protoc --decode_raw`, JSON pretty-printed). `--depth <n>` collapses deeper blocks into a marker such as `30 { … 150 lines }`. Headers shown: `cache-control`, `etag`, `age`, `expires`, `last-modified`, `if-none-match`, `if-modified-since`, `content-type`, `content-encoding`, `grpc-status`, `grpc-message`.
- `npm run try -- [--dir <name>] [--build <script dir>] [--all] <capture>...` runs the response script in the test sandbox at each capture's time. A capture the request pattern matches goes through the request script first, and the response script sees the headers it returns. A capture is a path, a glob, or a file-name substring under `../research/captures/<dir>/`. It prints per capture the endpoint path, status, and `passthrough`, `modified <in> KB -> <out> KB` or `no response`, plus any error, log or notification line. It skips captures the response pattern does not match and reports how many; `--all` runs them anyway. The default build is `dist/`, rebuilt first when missing or older than `src/` or `proto/`; `--build ../release` checks the minified build against the pattern in `../release/Spotify.Enhance.sgmodule`.
