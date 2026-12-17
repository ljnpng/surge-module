# YouTube E2E

Replay scripts for the physical iPhone (`Nexus`), run with `agent-device`. Surge only runs on a real device, so these do not work in the iOS Simulator.

## Prerequisites

1. The dev server is running: `cd youtube/source && npm run dev`.
2. In Surge on the iPhone, the `Youtube Enhance (Dev)` module is enabled and the upstream YouTube modules are disabled.
3. The iPhone is unlocked.

## Scripts

Run each script on its own; a replay must finish in about 60 seconds or the daemon cancels it. Close any interactive `agent-device` session first, because the replay runs in its own daemon and cannot take a device another session owns.

`youtube-music-playback.ad` relaunches YouTube Music, resumes playback from the mini player, sends the app to the background for 20 seconds, and checks that it is still playing when reopened. This covers the Onesie fallback (`initplayback` answered empty, then `get_watch`) and background play.

`youtube-music-controls.ad` searches for "Coldplay Yellow", plays the song result, and checks next track, previous track (two taps: restart, then back), shuffle on and off, the three repeat modes, the lyrics sheet, and pause and resume from the mini player.

```sh
agent-device replay youtube/e2e/youtube-music-playback.ad --device Nexus
agent-device replay youtube/e2e/youtube-music-controls.ad --device Nexus
```

The scripts check only what is visible in the UI. Check the dev server output while they run: every line should read `upstream=same`, and `get_watch` should be `modified`. To confirm ad removal in a saved sample, compare the `pagead` and `doubleclick` markers in its input `body` with those in `result.body`. They should drop to zero, except a `pagead/1p-user-list` remarketing URL that upstream keeps as well.

## Selector notes

- The full player and the hidden mini player both expose `id.playercontrols.play.button` with the same label, so pause and resume run after collapsing the player.
- The `id.player` label lags behind track changes. Assert the current track with the title button, for example `label="Yellow，查看相关页面"` (full-width comma).
- Toggle buttons need about a second between taps or the second tap is dropped.
- The queue button label changes from `你的队列` to `<song>合辑` once a radio queue exists, so the scripts do not drive it.

## Manually verified

These were checked by hand and are not scripted because they need coordinates or long waits: seeking with the progress slider, auto-advance at the end of a track, repeat-one replaying the same track, picking a song from the queue, adding to the queue, playing a library playlist, and playing a music video from search without a pre-roll ad.

## Account limits

The test account does not have YouTube Premium. Background play and ad-free playback work because of the module. Switching between song and video, and downloads, are server-side Premium features the module does not unlock: the switch shows a subscription prompt and the more-actions menu has no download entry.
