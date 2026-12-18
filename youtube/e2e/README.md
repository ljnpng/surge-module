# YouTube E2E

Replay scripts for `Nexus`, run with `agent-device`. Prerequisites: `cd youtube/source && npm run dev` running, `Youtube Enhance (Dev)` enabled with the upstream YouTube modules disabled, and the iPhone unlocked.

## Scripts

Run each script on its own; the daemon cancels a replay after about 60 seconds. Close any interactive `agent-device` session first, because the replay daemon cannot take a device another session owns.

- `youtube-music-playback.ad` relaunches YouTube Music, resumes from the mini player, backgrounds the app for 20 seconds, and checks it is still playing. This covers the Onesie fallback (`initplayback` answered empty, then `get_watch`) and background play.
- `youtube-music-controls.ad` searches for "Coldplay Yellow", plays the song, and checks next, previous (two taps: restart, then back), shuffle on and off, the three repeat modes, the lyrics sheet, and pause and resume from the mini player.

```sh
agent-device replay youtube/e2e/youtube-music-playback.ad --device Nexus
agent-device replay youtube/e2e/youtube-music-controls.ad --device Nexus
```

The scripts check only the UI. In the dev server output every line should read `upstream=same`, and `get_watch` should be `modified`. In a saved sample, the `pagead` and `doubleclick` markers in `result.body` should drop to zero compared with the input `body`, except a `pagead/1p-user-list` remarketing URL that upstream keeps as well.

## Selector notes

- The full player and the hidden mini player both expose `id.playercontrols.play.button` with the same label, so pause and resume run after collapsing the player.
- The `id.player` label lags behind track changes. Assert the current track with the title button, for example `label="Yellow，查看相关页面"` (full-width comma).
- Toggle buttons need about a second between taps or the second tap is dropped.
- The queue button label changes from `你的队列` to `<song>合辑` once a radio queue exists, so the scripts do not drive it.

## Manually verified

These were checked by hand and are not scripted because they need coordinates or long waits: seeking with the progress slider, auto-advance at the end of a track, repeat-one replaying the same track, picking a song from the queue, adding to the queue, playing a library playlist, and playing a music video from search without a pre-roll ad.

## Account limits

The test account has no YouTube Premium. The song/video switch shows a subscription prompt, and the more-actions menu has no download entry.
