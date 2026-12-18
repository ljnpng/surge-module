# Spotify research plan

Confirmed endpoint facts live in `endpoints.md`; this file holds the workflow, Spotify UI notes, and the backlog.

## Priorities

Prefer changes whose effect is visible quickly on the phone (a label, a tab, a menu row, a page). Defer work that needs long observation, such as waiting for audio ads.

## Workflow

Every backlog item, and every separable step inside one, gets a fresh agent with a narrow brief (`BRIEF.md` plus a short task section). Agents run one at a time, because only one `agent-device` session can own the phone. A stopped agent is never resumed; its follow-up gets a new agent.

For one endpoint the loop is:

1. Find it: capture the flow that shows the behavior (`npm run capture -- --dir <name> --exclude-dev`) and search for the visible text or attribute names with `npm run find`. If a value never appears, check for a `304` or `cache-control: max-age` (see `endpoints.md`) before suspecting a non-HTTP channel. To see whether the request was sent at all, run `tools/surge.sh requests <path> 20` in the background before relaunching.
2. Decode it with `npm run decode -- <capture file> [--depth <n>]`.
3. Implement the smallest rewrite in `spotify/source`: a minimal `.proto`, a route in `src/response/index.ts`, the URL in the response pattern of `dev/Spotify.Dev.sgmodule`, and a header deletion if the endpoint answers `304`. Add a synthetic scenario to `test/`. Run `npm test`, `npm run try` on the real captures, and `npm run replay` on the device samples.
4. Verify on the phone: update `Spotify Enhance (Dev)` in Surge if the module text changed, relaunch Spotify, check the screen with a screenshot and the dev server line for the endpoint.
5. Record the endpoint in `endpoints.md` and the item status below. Commit.

Tips:

- To try request variants (for example other page URIs) without the phone, copy the live request headers from `tools/surge.sh --raw dump recent` (`.requestHeader` of the matching record) into a file under a scratch directory and replay the request with `curl --http2` from the Mac. The headers hold a bearer token: keep them out of the repository and out of chat.
- When a page renders blank, serve the real body of a related page through the route first. It shows which fields the app draws before you synthesize anything.

## Spotify UI notes

- Search tab: about (175, 808). After `open Spotify --relaunch`, wait for the text `Search` before tapping it.
- Home Liked Songs shortcut: about (107, 136), but the shortcut grid reorders between launches, so check the screen first.
- Mini player: bottom, about y 755, appears a moment after the Home tab. Tap its title to open Now Playing.
- Now Playing scrolls only with `swipe` (`scroll` reports no progress). Its top bar's pause button collapses into the header after scrolling, so pause from the top of the view.

## Backlog

1. **Account attributes** (`nebula`). Done: Premium tab gone, chosen tracks play on album pages.
2. **Your plan row and page** (`pam-view-service`, `subscription-view-service`). Done: the row reads "Your Premium" with a Spotify Premium badge, and the page behind it shows a text-only Premium page instead of the error. Only the `your-premium` page request is filled.
3. **Remove dead code.** Done: the module has the response script and a request script that only marks the plan page request, both covered by scenario tests on synthetic fixtures.
4. **Ad labels and ad cards.** Done: Search ad card (`browsita`), Now Playing sponsored card (`scrollsita`). No rewrite needed: Liked Songs and playlist card (not requested with Premium attributes), Home "Limited ads" (hidden accessibility text only). Open: rejecting the pure ad endpoints (`ads/v3/ads`, `ad-logic/prefetch`, `sponsoredplaylist`) if any of them still shows something.
5. **Remaining upsell surfaces.** Shuffle-toggle upsell sheet, `premium-destination-badge`, `pendragon` in-app messages.
6. **Audio ads and skip limits.** Needs long playback; deferred.
7. **Release and E2E.** Released: `spotify/release/` is published from `main` and the root README has the install URL. Open: `agent-device` replay scripts in `spotify/e2e/`.
