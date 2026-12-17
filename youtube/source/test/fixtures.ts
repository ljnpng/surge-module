// Builds protobuf bodies for differential tests. Prints JSON {name: hex}.
import { BinaryWriter, WireType } from "@protobuf-ts/runtime";
import { Browse, RichItemContent } from "../src/gen/youtube/response/browse";
import { Next } from "../src/gen/youtube/response/next";
import { Search } from "../src/gen/youtube/response/search";
import { Player } from "../src/gen/youtube/response/player";
import { Shorts } from "../src/gen/youtube/response/shorts";
import { Guide } from "../src/gen/youtube/response/guide";
import { Setting } from "../src/gen/youtube/response/setting";
import { Watch } from "../src/gen/youtube/response/watch";
import { Config } from "../src/gen/youtube/response/config";
import { OnesieRequest } from "../src/gen/youtube/request/init";

const hex = (b: Uint8Array) => Buffer.from(b).toString("hex");
const filler = (n: number, marker = "") => {
  const s = "x".repeat(n / 2) + marker + "y".repeat(n / 2);
  return new TextEncoder().encode(s);
};
const withUnknown = (base: Uint8Array, no: number, data: Uint8Array) => {
  const w = new BinaryWriter();
  w.tag(no, WireType.LengthDelimited).bytes(data);
  const extra = w.finish();
  const out = new Uint8Array(base.length + extra.length);
  out.set(base);
  out.set(extra, base.length);
  return out;
};
const videoItem = (eml: string, videoContentUnknown?: Uint8Array) => {
  let videoContentBytes = new Uint8Array();
  if (videoContentUnknown) videoContentBytes = withUnknown(videoContentBytes, 77, videoContentUnknown);
  const w = new BinaryWriter();
  // RichItemContent.videoWithContextRenderer(153515154) -> ElementRenderer.videoRendererContent(172660663)
  // -> VideoRendererContent{ videoInfo(1){ videoContext(168777401){ videoContent(5) } }, renderInfo(2){ layoutRender(183314536){ eml(1) } } }
  const videoContext = new BinaryWriter().tag(5, WireType.LengthDelimited).bytes(videoContentBytes).finish();
  const videoInfo = new BinaryWriter().tag(168777401, WireType.LengthDelimited).bytes(videoContext).finish();
  const layout = new BinaryWriter().tag(1, WireType.LengthDelimited).string(eml).finish();
  const renderInfo = new BinaryWriter().tag(183314536, WireType.LengthDelimited).bytes(layout).finish();
  const vrc = new BinaryWriter().tag(1, WireType.LengthDelimited).bytes(videoInfo).tag(2, WireType.LengthDelimited).bytes(renderInfo).finish();
  const er = new BinaryWriter().tag(172660663, WireType.LengthDelimited).bytes(vrc).finish();
  w.tag(153515154, WireType.LengthDelimited).bytes(er);
  return RichItemContent.fromBinary(w.finish());
};
const unknownItem = (no: number, data: Uint8Array) => RichItemContent.fromBinary(withUnknown(new Uint8Array(), no, data));

const feedItems = () => [
  videoItem("video_layout.eml|abc", filler(1200)),
  unknownItem(999, filler(1200, "pagead")),
  videoItem("shorts_shelf.eml|z"),
  videoItem("shorts_pivot_item.eml"),
  unknownItem(888, filler(1200)),
  videoItem("promo_layout.eml|q", filler(1200, "pagead")),
  videoItem("inline_injection_entrypoint_layout.eml"),
  unknownItem(999, filler(1500, "pagead")),
];

const feedContent = () => ({ sectionListRenderer: { sectionListSupportedRenderers: [{ itemSectionRenderer: { richItemContents: feedItems() } }] } });

const player = (tracks: string[]) =>
  Player.create({
    adPlacements: [{ adPlacementRenderer: { params: "p" } }],
    adSlots: [{ render: {} }],
    playabilityStatus: {},
    playbackTracking: { pageadViewthroughconversion: { baseUrl: "https://x/pagead" }, qoeUrl: { baseUrl: "https://x/qoe" } },
    captions: {
      playerCaptionsTrackListRenderer: {
        captionTracks: tracks.map((code, i) => ({ baseUrl: `https://cap/${i}?v=1`, languageCode: code, vssId: `.${code}`, name: { runs: [{ text: code }] } })),
        audioTracks: [{ captionTrackIndices: [0] }, { captionTrackIndices: [] }],
      },
    },
  });

const out: Record<string, string> = {
  browse: hex(Browse.toBinary(Object.assign(Browse.create(), { content: feedContent() }) as any)),
  next: hex(Next.toBinary(Object.assign(Next.create(), { content: { nextResult: { content: feedContent() } } }) as any)),
  search: hex(Search.toBinary(Object.assign(Search.create(), { content: feedContent() }) as any)),
  playerJaEn: hex(Player.toBinary(player(["ja", "en"]))),
  playerHasZh: hex(Player.toBinary(player(["en", "zh-Hans"]))),
  playerNoCaptions: hex(Player.toBinary(Player.create({ playabilityStatus: {}, adPlacements: [{}] }))),
  playerNoStatus: hex(Player.toBinary(Player.create({ adPlacements: [{}] }))),
  shorts: hex(Shorts.toBinary(Shorts.create({ entries: [
    { command: { reelWatchEndpoint: { adClientParams: { isAd: false } } } },
    { command: { reelWatchEndpoint: { adClientParams: { isAd: true } } } },
    { command: {} },
  ] }))),
  guide: hex(Guide.toBinary(Guide.create({
    iconItems: [{ guideSectionRenderer: { rendererItems: ["FEwhat_to_watch", "FEshorts", "FEuploads", "SPunlimited"].map((id) => ({ iconRender: { browseId: id } })) } }],
    labelItems: [{ guideSectionRenderer: { rendererItems: ["FEmusic_immersive", "FElibrary"].map((id) => ({ labelRender: { browseId: id } })) } }],
  }))),
  setting: hex(Setting.toBinary(Setting.create({ settingItems: [
    { settingCategoryCollectionRenderer: { categoryId: 10135, subSettings: [] } },
    { settingCategoryCollectionRenderer: { categoryId: 1, subSettings: [] } },
  ] }))),
  watch: hex(Watch.toBinary(Object.assign(Watch.create(), { contents: [{ player: player(["ja"]), next: { content: { nextResult: { content: feedContent() } } } }] }) as any)),
  watchEmpty: hex(Watch.toBinary(Watch.create({ contents: [] }))),
  config: hex(Config.toBinary(Config.create({ responseContext: { globalConfigGroup: { hotConfigGroup: { mediaHotConfig: { onesieHotConfig: { clientKey: new Uint8Array([9, 8, 7]), encryptKey: new Uint8Array([0, 1, 2]) } } } } } }))),
  configNoKey: hex(Config.toBinary(Config.create({ responseContext: { globalConfigGroup: {} } }))),
  onesieMatch: hex(OnesieRequest.toBinary(OnesieRequest.create({ encryptedInnertubeRequest: { encryptedClientKey: new Uint8Array([0, 1, 2]) } }))),
  onesieOther: hex(OnesieRequest.toBinary(OnesieRequest.create({ encryptedInnertubeRequest: { encryptedClientKey: new Uint8Array([5]) } }))),
};
console.log(JSON.stringify(out));
