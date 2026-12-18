# Agent brief: fixed part

Every Spotify research agent gets this file plus a short task section from the orchestrator. The task section names the goal, what is already known, and the time box.

## Read first

- `AGENTS.md` at the repository root: `agent-device` rules, the physical iPhone `Nexus`, and Surge control with `tools/surge.sh`.
- `spotify/research/PLAN.md`: workflow, environment tips, backlog.
- `spotify/research/endpoints.md`: confirmed endpoint facts.
- `spotify/source/README.md`: module layout, dev loop, capture tools, how to add a route and a scenario test.

## Environment

- The dev server (`npm run dev` in `spotify/source`, port 8788) runs in the orchestrator's `spotify-dev` Rex tab. Do not start or stop it. It rebuilds on source and proto changes and re-reads the module template per request. Script changes reach the phone without a module update; a module text change (a new URL pattern or header rewrite) needs the `Spotify Enhance (Dev)` row's 更多 update in Surge.
- Expected Surge state: `Spotify Enhance (Dev)` on, `Spotify Capture (Research)` off, upstream `Spotify(>=iOS15)` off. Check with `tools/surge.sh module list`.
- Capture a flow with `npm run capture -- --dir <name> --exclude-dev` so rewritten endpoints keep going through the Enhance module. Stop the capture server and disable the capture module afterwards.
- Inspect captures with `npm run find` (match counts per side) and `npm run decode` (safe headers such as `cache-control` and `etag`; `--depth <n>` to collapse nesting).

## Rules

- The Spotify account is a free test account and is logged in. Do not log out unless the task needs it. Never buy anything, start a trial or change account settings.
- One `agent-device` call per shell command. Never upgrade or reinstall `agent-device`. Close the session at the end.
- Take a screenshot before claiming an element is visible or gone; snapshots include hidden views.
- Never commit captured bodies, tokens, or the Surge password. Synthetic fixtures only in `test/`.
- Limit changes to the task. Run `npm test` and `npm run replay` after code changes, then `npm run release` so `spotify/release/` matches.
- Commit only your own paths (`git commit <paths> -m ...`) with a clear English message. Do not push.
- Leave the phone as you found it: playback paused, Enhance on and current, Capture off, no capture server running.

## Lessons

Record confirmed facts in `endpoints.md` and the item status in `PLAN.md`. Add short, reusable lessons where a later agent would look: dev and test lessons in `spotify/source/README.md`, workflow and phone or UI lessons in `PLAN.md`. Keep only the current state, with no history and no workarounds your change made obsolete.

## Report

What you found, the change and why it was the cheapest, test results, on-phone verification with screenshot paths, lessons recorded and where, and the commit hash. If unsolved, what you ruled out.
