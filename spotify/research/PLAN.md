# Spotify research plan

The app2smile Spotify module targets endpoints the current Spotify iOS app no longer calls. This plan rebuilds the module from the endpoints the app actually uses. Confirmed facts live in `endpoints.md`; this file holds the workflow and the backlog.

## Priorities

Prefer changes whose effect is visible quickly on the phone (a label, a tab, a menu row, a page). Defer work that needs long observation, such as waiting for audio ads.

## Workflow

Every backlog item, and every separable step inside one, gets a fresh agent with a narrow brief, so each context stays small. The brief is `BRIEF.md` plus a short task section. Agents run one at a time, because there is one test iPhone and only one `agent-device` session can own it. A stopped agent is never resumed; its follow-up gets a new agent.

For one endpoint the loop is:

1. Find it. If the behavior shows on screen, capture the flow that shows it (`npm run capture -- --dir <name>`), then search the bodies for the visible text or attribute names with `npm run find`. A cold start does not refresh ETag-cached endpoints. If a value never appears, check for a `304` on a cold start before suspecting a non-HTTP channel.
2. Decode it with `npm run decode -- <capture file>` (protobuf through `protoc --decode_raw`, JSON pretty-printed).
3. Implement the smallest rewrite in `spotify/source`: a minimal `.proto`, a route in `src/response/index.ts`, the URL in the response pattern of `dev/Spotify.Dev.sgmodule`, and a header deletion if the endpoint answers `304`. Add a scenario with a synthetic fixture to `test/`. Never commit captured bodies. Run `npm test`, then `npm run replay`, which replays the device samples in `source/samples/` through the new build without a phone and catches regressions on real bodies.
4. Verify on the phone (take a screenshot before claiming an element is visible or gone; snapshots include hidden views): `npm run dev`, update `Spotify Enhance (Dev)` in Surge if the module text changed, kill and reopen Spotify, check the screen and the dev server line for the endpoint.
5. Record the endpoint in `endpoints.md` and the item status below. Commit.

## Environment

- Phone: `Nexus`, driven with `agent-device`. Surge procedures are in the repository `AGENTS.md`: toggle modules and record requests with `tools/surge.sh`; only a module text update needs the row's 更多 button in the UI. In Spotify, the Search tab is at about (175, 808); after `open Spotify --relaunch`, wait for the text `Search` before tapping it. On the Home tab the Liked Songs shortcut is at about (107, 136), but the shortcut grid reorders between launches, so check the screen first. The mini player at the bottom (about y 755) appears a moment after the Home tab; tap its title to open Now Playing. Now Playing scrolls only with `swipe` (`scroll` reports no progress there), and its top bar's pause button collapses into the header after scrolling, so pause it from the top of the view. `agent-device screenshot` returns device pixels (3 per point, times `scale`), while `press` takes points, so divide screenshot coordinates by `3 × scale`.
- Spotify keeps some hidden views in its accessibility tree (for example the Home "Limited ads" label with Premium attributes). Confirm that a snapshot text is on screen with a screenshot before treating it as a visible bug.
- Spotify account: free tier, logged in with an emailed one-time code that arrives in the mailbox on the same phone. Agents may log out and back in; the address is in the agent brief. Never buy anything, start a trial or change account settings.
- Surge modules on the phone: `Spotify Enhance (Dev)` (rewrites, served by `npm run dev` on port 8788) and `Spotify Capture (Research)` (pass-through capture, served by `npm run capture` on port 8789). Both can be enabled at once, but Surge runs only one response script per request, and the capture script wins: with both on, `nebula` was captured but not rewritten. To observe a rewritten flow, exclude its paths from the capture pattern for that run (next bullet). While a module is enabled and its server is down, each matching request waits for the timeout and passes through. The `Spotify Enhance (Dev)` header deletions still apply, so Spotify then loads free attributes until the dev server runs again. The upstream `Spotify(>=iOS15)` module stays disabled.
- To capture a flow that depends on rewritten responses, start the capture server with `--exclude-dev` (every path the Enhance module rewrites) or `--exclude <prefix,...>` (for example `nebula/,pam-view-service/`), then reinstall or update the capture module in Surge. The server adds a negative lookahead to the served patterns; Surge accepts it.
- Many Spotify pages are cached by the app with `cache-control: max-age`, and a cold start does not refetch them. If an endpoint never reaches the dev server, check `cache-control` in an older capture and relaunch again after it expires. To see whether the request was sent at all, run `tools/surge.sh requests <path> 20` in the background before relaunching.
- To try request variants (for example other page URIs) without the phone, copy the live request headers from `tools/surge.sh --raw dump recent` (`.requestHeader` of the matching record) into a file under a scratch directory, and replay the request with `curl --http2` from the Mac. The headers hold a bearer token: keep them out of the repository and out of chat.
- When a page renders blank, serve the real body of a related page through the route first. It shows which fields the app draws before you synthesize anything.
- Captures contain bearer tokens and account data. They stay in the git-ignored `captures/`.

## Backlog

1. **Account attributes** (`nebula`). Done: Premium tab gone, chosen tracks play on album pages.
2. **Your plan row and page** (`pam-view-service`, `subscription-view-service`). Done: the row shows Spotify Premium, and the page behind it shows a text-only Premium page instead of the error.
3. **Remove dead code.** Done: the module has only the response script, with the nebula and `pam-view-service` routes, covered by scenario tests on synthetic fixtures.
4. **Ad labels and ad cards.** Search card done: the module drops the ad section from `browsita/v1/browse`. The Liked Songs and playlist ad card needs no rewrite: with Premium attributes the client never requests `ads/v3/ads?slots=embedded-playlist`. The Now Playing sponsored card is done: it comes inline in `scrollsita/v1/scroll` (field 30), and the module drops that section. The Home "Limited ads" labels need no rewrite: with Premium attributes they are not drawn and remain only as hidden accessibility text. Still open: rejecting the pure ad endpoints (`ads/v3/ads`, `ad-logic/prefetch`, `sponsoredplaylist`) if any of them still shows something.
5. **Remaining upsell surfaces.** Shuffle-toggle upsell sheet, `premium-destination-badge`, `pendragon` in-app messages.
6. **Audio ads and skip limits.** Needs long playback; deferred.
7. **Release and E2E.** `npm run release`, an install URL in the root README, and `agent-device` replay scripts in `spotify/e2e/`.
