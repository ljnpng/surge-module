# Spotify endpoints

Confirmed HTTP endpoints of the current Spotify iOS app (December 2026, free account). Raw captures are in `captures/` (git-ignored).

## Traffic

- Almost all API traffic goes to `gue1-spclient.spotify.com:443` (the region prefix can differ); `spclient.wg.spotify.com` serves `identity/v3/user/username/*`, `manifests/v10/*`, `browsita/v1/browse`, `scrollsita/v1/scroll/*`. Patterns match `*-spclient.spotify.com` and `spclient.wg.spotify.com`.
- Surge blocks QUIC for these hosts, so traffic falls back to HTTPS over TCP and MITM can decrypt it.
- Do not decrypt `login5.spotify.com`, `accounts.spotify.com`, the dealer WebSocket (`*-dealer.*.spotify.com`, decrypting breaks it) or the access point. In a module, `-host` exclusions only work with `%INSERT%`, because Surge applies them only before a matching wildcard.
- Scripts see bodies already decompressed (gzip, brotli), mostly protobuf. Services under `/<package>.<Service>/<Method>` answer `application/grpc`, but the bodies Surge hands to scripts carry no gRPC frame header. `ad-logic/*` and `ads/v3/ads` send JSON labelled `application/x-www-form-urlencoded` and answer JSON.
- ETag endpoints answer a cold start's `If-None-Match` with `304` and no body. `[Header Rewrite] http-request <pattern> header-del if-none-match` forces a full `200`.
- Pages with `cache-control: max-age` are not refetched on a cold start. To see a module change, wait for expiry (check `cache-control` in an older capture) or open a different item.

## Account attributes: `GET nebula/v1/configuration/attributes`

Called on every cold start. It replaces `bootstrap/v1/bootstrap` and `user-customization-service/v1/customize`, which the app no longer calls. Without the header deletion it is `304` except on the first load after login.

The body is `AccountAttributesResponse` from `spotify/source/proto/spotify/nebula.proto`: repeated field 1 map entries `{1: key, 2: {2: bool | 3: int64 | 4: string}}`, 185 entries for a free account. Free values include `type=free`, `ads=true`, `on-demand=false`, `shuffle=true`, `smart-shuffle=FORCED`, `player-license=mft`, `name="Spotify Free"`.

The Premium set in `src/response/premium-attributes.ts` removes the Premium tab, allows playing a chosen track on album pages, and hides the Home "Limited ads" labels. It does not remove the inline ad cards in Search and Now Playing, which the server sends by the real subscription.

Attributes in the real list that the Premium set does not touch yet: `ab-ad-player-targeting`, `ad-formats-preroll-video`, `ad-session-persistence`, `capping-bar-threshold`, `on-demand-trial`, `on-demand-trial-in-progress`, `ab-nft-navigation-menu`, `ab-navigation-menu`, `your-plan-menu-treatment`, `premium-mini`, `speed-control`, and the `Spotify.Feature.*` entries, whose values are base64 permission lists. Keys the Premium set adds that the real list lacks: `payments-initial-campaign`, `subscription-enddate`, `product-expiry`, `unrestricted`, `loudness-levels`, `com.spotify.madprops.*`.

## Plan row and badge: `pam-view-service`

- `GET pam-view-service/v1/GetPremiumPlanRow?locale=<lang>`, `application/protobuf`. The "Your plan" row in the side menu. Free: `3: "Spotify Free"`, `4: "#B3B3B3"`, `12 { 1: "See available plans" }`, `16: 1`, `18: "Spotify Free"`.
- `POST pam-view-service/spotify.pam.v2.PamViewService/GetYourPremiumBadge`, gRPC. Request `1: "yeet"`. Free: `1: "Spotify Free"`, `2: 1`, `3: "#B3B3B3"`.

The row appears only when the attributes say Premium. In app 9.2.0 the menu fetches only `GetYourPremiumBadge` when it opens, and the row label is that badge. The module rewrites both responses to `Spotify Premium` with color `#FFD2D7`.

Plan kind (`16` in the row, `2` in the badge) is `2` for Premium, which retitles the row "Your Premium" instead of "Your plan". Values 0, 2, 3 and 4 do not change where the tap goes. The module sets 2; the row and the tap to the plan page work with it.

### Your plan page: `POST subscription-view-service/v1/getpage`

- Request `application/x-protobuf` `{1: page uri}`. The response is labelled `application/grpc` but is plain protobuf without a gRPC frame. Tapping the row requests `spotify:account-management:your-premium`; for a free account the server answers `200`, `grpc-status: 0` and an empty body, and the app shows "That didn't work right".
- Of the URIs probed (`your-premium`, `your-plan`, `overview`, `manage-plan`, `subscription`, `plans`, `premium`, `your-subscription`, bare `spotify:account-management`), only `spotify:account-management:available-plans` returns a page for this account.
- Layout from `available-plans` (`spotify/source/proto/spotify/subscription.proto`): `{1: title, 3: {1: section}}`, section `{1: title, 2: body, 3: "plans", 100: "tab:plans"}`. The body has repeated `3 {6: plan card}` and `4`, an HTML footer string ("Individual: <a href=…>Terms apply.</a><br /><br />Student: …"). A plan card has `1` offer UUID, `2` name, repeated `4 {2: benefit}`, `5 {1 {1: price}}`, `7 {1: "Premium", 2 {1: color}}`, `9` the "Change plan" button with a spotify.com link, `11 {1: color}`, `13` terms HTML, `100` logging id, `101: 1`. App 9.2.0 draws only the title and the footer; the plan cards stay invisible, even with the real body.
- The server answers `503` when the request URL carries an extra query parameter (`?page=your-premium`). An added request header is accepted.
- The module's request script adds `x-enhance-page: your-premium` to the request for `spotify:account-management:your-premium`, and the response script sees that header in `$request.headers`. Only a marked request's empty answer is replaced with a "Your plan" page whose footer reads Spotify Premium, Premium Individual and its benefits. Other pages and pages the server fills pass through.

## Ads

### Search "Advertisement" card: `GET spclient.wg.spotify.com/browsita/v1/browse?timezone=<tz>`

Solved. The Search tab's browse page (`application/x-protobuf`, `spotify/source/proto/spotify/browse.proto`) is `{1: {repeated 1: section}, 2: {page id}}`. Each section has its header in field 1 (`1: "spotify:section:<id>"`) and one content field: 2 category grid, 4 carousels, 6 ad card. Field 6 carries advertiser, headline, button label ("Learn more", "Shop now"), click-through URL, images and tracking events, with ad format `brand-ads-browse` and slot `browse`. The client renders the "Advertisement" label. The server sends the section even with Premium attributes, and the request carries no tier hint, so the module drops every section with field 6. The page is about 56 KB with the ad and 12 KB without. Not every fetch has the ad; pages without it pass through.

`cache-control: private, max-age=300`, kept across cold starts, so a module change can take several minutes and relaunches to show.

### Now Playing sponsored card: `GET spclient.wg.spotify.com/scrollsita/v1/scroll/<track uri>?...`

Solved. The sections below the player (lyrics preview, live events, About the artist, credits, Explore, Merch) come from this page (`application/x-protobuf`, `spotify/source/proto/spotify/scroll.proto`). Same shape as the browse page, with the section header in field 23 (`1: "spotify:section:<id>"`). Field 30 is the sponsored card (advertiser, button label, click-through URL, images, headline, tracking; ad format `npv-scroll-display`, slot `npv-scroll`), about 23 KB of the 24 KB page, in every capture, free or with Premium attributes. With Premium attributes the client sends no `ads/v3/ads?slots=embedded-npv` request (only `preroll` and `marquee`), yet the card still shows from this inline section, so the module drops every section with field 30.

`cache-control: private, max-age=600` per track. To see a module change, play a track whose page was not fetched in the last ten minutes.

`merch-npv-service/v1/merch/track/<id>` (JSON) is the artist's own store section ("Merch", products on `shop.spotify.com`, "Go to store"). It is not marked as an ad, so the module leaves it.

### Home "Limited ads" labels

No rewrite needed. The label is client-side: the text appears in no response, and `casita/v1/home` cards carry no ad field. Home cards are `spotify.home.v1.SimpleCardTrait` (`1` image, `2` title, `3` subtitle, `4` URI, `6` accessibility label, `9` release date), with the same field sets in free and Premium-attribute captures. The only ad in the Home body is the `home-promos` section (field 24, `native-ads-home-shelf`), the New Music Friday promo.

With Premium attributes no Home card shows the label on screen, but the accessibility tree still lists a hidden `SponsoredLabel.label-internal` "Limited ads" on each Spotify playlist card, at the subtitle's position.

### Other ad surfaces

Not solved. Facts so far:

- Ad-related endpoints seen with a free account: `ad-logic/prefetch` (slot `stream` carries the audio ads), `ad-logic/v3/config`, `ads/v3/ads?slots=...`, `sponsoredplaylist/v1/sponsored`, `capping-api`.
- `ads/v3/ads` is a `POST` with a JSON body (slot list, targeting, client ad state) and answers JSON with `cache-control: no-store`. Slots seen: `marquee` and `preroll` (always the 22-byte empty answer `{"pod":{"<slot>":[]}}`), `embedded-playlist` (about 22 KB, the Liked Songs and playlist ad card) and `embedded-npv` (about 25 KB, free account in Now Playing).
- The Liked Songs and playlist ad card needs no rewrite. With Premium attributes the client never requests `embedded-playlist`, also while a track plays; a free account requests it on every Liked Songs visit. The client still requests `slots=marquee`, answered empty.
- Free-account captures with audio ad breaks, the Liked Songs card and the Now Playing card are in `captures/p2-screenshots/` (screenshots) and `captures/p5-ads-premium-attrs/` (same flows with Premium attributes).

## Other endpoints

- Artist pages: `playlist/v2/list/popular-release-segments-main-roles/artist_<id>/diff`, `affinity/v1/*` and batched `extended-metadata/v0/extended-metadata` POSTs. There is no `artistview/v1/artist` and no `album-entity-view/v2/album` any more.
- Playback: `storage-resolve/v2/files/audio/interactive/*`, `playplay/v1/key/*`, `connect-state/v1/devices/<hex>` (PUT, about 13 KB of player state each way).
- Login: `login5.spotify.com`, then `signup/public/v1` and `v2` on spclient. Logout calls `pushka-tokens/.../DeleteTokenService`.
- Candidates for later work: `ondemand-selector/v2/select-ondemand-set`, `remote-config-resolver/v3/configuration`, `premium-destination-badge`, `premium-marketing/.../premiumdestination`, `trials-facade/start-trial`, `pendragon` `FetchMessage` (in-app messages), `v1/pses/screenconfig`.
- Ignore: `gabo-receiver-service/v3/events` (telemetry), `collection/v2/delta`, `image-resolve`, `social-connect`, `device-capabilities`, `reachability_check`.
