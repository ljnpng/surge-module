// Builds synthetic protobuf bodies for the scenario tests. Prints JSON {name: hex}.
import { BinaryWriter, WireType } from "@protobuf-ts/runtime";
import { BrowsePage, type BrowseSection } from "../src/gen/spotify/browse";
import { ScrollPage, type ScrollSection } from "../src/gen/spotify/scroll";
import { PremiumPlanRow, YourPremiumBadge } from "../src/gen/spotify/pam";
import { SubscriptionPage, SubscriptionPageRequest } from "../src/gen/spotify/subscription";
import { AccountAttributesResponse, type AccountAttribute } from "../src/gen/spotify/nebula";
import { wrapGrpcBody } from "../src/shared/grpc";

const hex = (bytes: Uint8Array) => Buffer.from(bytes).toString("hex");

/** Appends a length-delimited field the schema does not declare, as newer server responses do. */
const withUnknownField = (base: Uint8Array, fieldNo: number, text: string) => {
  const extra = new BinaryWriter().tag(fieldNo, WireType.LengthDelimited).string(text).finish();
  return Buffer.concat([base, extra]);
};

const bool = (value: boolean): AccountAttribute => ({ value: { oneofKind: "boolValue", boolValue: value } });
const text = (value: string): AccountAttribute => ({ value: { oneofKind: "stringValue", stringValue: value } });
const long = (value: string): AccountAttribute => ({ value: { oneofKind: "longValue", longValue: value } });

const freeAccountAttributes = () => ({
  type: text("free"),
  ads: bool(true),
  country: text("US"),
  shuffle: bool(true),
  "on-demand": bool(false),
  "payments-cycle-start": long("1734400000000"),
  "audio-quality": text("0"),
});

/** Free-account attributes as the nebula endpoint returns them: the map on its own, with keys the Premium set does not touch. */
const nebula = () =>
  AccountAttributesResponse.create({
    accountAttributes: { ...freeAccountAttributes(), "smart-shuffle": text("FORCED"), "player-license": text("mft"), "capping-bar-threshold": long("3601"), radio: bool(true) },
  });

/** The side menu plan row and badge as a free account gets them. */
const freePlanRow = () => PremiumPlanRow.create({ planName: "Spotify Free", planColor: "#B3B3B3", action: { label: "See available plans" }, planKind: 1, planTitle: "Spotify Free" });
const freeBadge = () => YourPremiumBadge.toBinary(YourPremiumBadge.create({ planName: "Spotify Free", planKind: 1, planColor: "#B3B3B3" }));

/** A gRPC frame with the compressed flag set; the scripts cannot decode it. */
const compressedFrame = (message: Uint8Array) => {
  const frame = wrapGrpcBody(message, true);
  frame[0] = 1;
  return frame;
};

/** A Search tab browse page: a shortcut grid, an optional brand ad card and a carousel. */
const browsePage = (withAd: boolean) => {
  const section = (id: string, extra: Partial<BrowseSection> = {}): BrowseSection => ({ header: { uri: `spotify:section:${id}` }, ...extra });
  const sections = [section("shortcuts"), ...(withAd ? [section("ad", { brandAd: new TextEncoder().encode("Brand • Advertisement") })] : []), section("discover")];
  return withUnknownField(BrowsePage.toBinary(BrowsePage.create({ content: { sections } })), 2, "spotify:page:browse");
};

/** A Now Playing scroll page: lyrics, an optional sponsored card and the artist section. */
const scrollPage = (withAd: boolean) => {
  const section = (id: string, extra: Partial<ScrollSection> = {}): ScrollSection => ({ header: { uri: `spotify:section:${id}` }, ...extra });
  const sections = [section("lyrics"), ...(withAd ? [section("ad", { sponsoredCard: new TextEncoder().encode("Brand • Learn more") })] : []), section("artist")];
  return withUnknownField(ScrollPage.toBinary(ScrollPage.create({ content: { sections } })), 2, "page-id");
};

const out: Record<string, string> = {
  nebula: hex(withUnknownField(AccountAttributesResponse.toBinary(nebula()), 9, "server-only field")),
  nebulaNoAttributes: hex(AccountAttributesResponse.toBinary(AccountAttributesResponse.create())),
  planRow: hex(withUnknownField(PremiumPlanRow.toBinary(freePlanRow()), 20, "server-only field")),
  badge: hex(freeBadge()),
  badgeFramed: hex(wrapGrpcBody(freeBadge(), true)),
  badgeCompressed: hex(compressedFrame(freeBadge())),
  browseWithAd: hex(browsePage(true)),
  browseWithoutAd: hex(browsePage(false)),
  scrollWithAd: hex(scrollPage(true)),
  scrollWithoutAd: hex(scrollPage(false)),
  yourPremiumPageRequest: hex(SubscriptionPageRequest.toBinary({ uri: "spotify:account-management:your-premium" })),
  availablePlansPageRequest: hex(SubscriptionPageRequest.toBinary({ uri: "spotify:account-management:available-plans" })),
  // Field 1 announces 5 bytes but the body ends after 2.
  truncatedPageRequest: "0a05aaaa",
  emptyPlanPage: "",
  plansPage: hex(SubscriptionPage.toBinary(SubscriptionPage.create({ title: "Available plans", content: { sections: [{ title: "Plans", id: "plans", body: { footerHtml: "Individual: Terms apply." } }] } }))),
};
console.log(JSON.stringify(out));
