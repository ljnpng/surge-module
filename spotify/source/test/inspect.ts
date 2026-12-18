// Decodes patched bodies so scenarios can check named fields.
import { BrowsePage } from "../src/gen/spotify/browse";
import { ScrollPage } from "../src/gen/spotify/scroll";
import { SubscriptionPage } from "../src/gen/spotify/subscription";
import { PremiumPlanRow, YourPremiumBadge } from "../src/gen/spotify/pam";
import { unwrapGrpcBody } from "../src/shared/grpc";
import { AccountAttributesResponse, type AccountAttribute } from "../src/gen/spotify/nebula";

function attributeValue({ value }: AccountAttribute): boolean | string | undefined {
  switch (value.oneofKind) {
    case "boolValue":
      return value.boolValue;
    case "longValue":
      return value.longValue;
    case "stringValue":
      return value.stringValue;
    default:
      return undefined;
  }
}

/** Attribute values of a nebula body as `{ key: value }`, with int64 values as strings, plus the number of unknown-field bytes kept. */
export function nebulaFields(hex: string): { attributes: Record<string, boolean | string | undefined>; unknownBytes: number } {
  const bytes = Buffer.from(hex, "hex");
  const message = AccountAttributesResponse.fromBinary(bytes);
  const attributes = Object.fromEntries(Object.entries(message.accountAttributes).map(([key, attribute]) => [key, attributeValue(attribute)]));
  return { attributes, unknownBytes: bytes.length - AccountAttributesResponse.toBinary(message, { writeUnknownFields: false }).length };
}

/** Fields of a pam-view-service plan row or badge body, with `framed` telling whether the body has a gRPC frame. */
export function planFields(url: string, hex: string): Record<string, unknown> {
  const bytes = Buffer.from(hex, "hex");
  if (url.includes("GetPremiumPlanRow")) {
    const row = PremiumPlanRow.fromBinary(bytes);
    return { ...row, unknownBytes: bytes.length - PremiumPlanRow.toBinary(row, { writeUnknownFields: false }).length };
  }

  const grpcBody = unwrapGrpcBody(bytes);
  if (!grpcBody) return { compressed: true };
  return { ...YourPremiumBadge.fromBinary(grpcBody.message), framed: grpcBody.framed };
}

/** Section ids of a browse page body, plus the number of unknown-field bytes kept. */
export function browseFields(hex: string): { sections: string[]; unknownBytes: number } {
  const bytes = Buffer.from(hex, "hex");
  const page = BrowsePage.fromBinary(bytes);
  const sections = (page.content?.sections ?? []).map((section) => section.header?.uri?.replace("spotify:section:", "") ?? "");
  return { sections, unknownBytes: bytes.length - BrowsePage.toBinary(page, { writeUnknownFields: false }).length };
}

/** Section ids of a Now Playing scroll page body, plus the number of unknown-field bytes kept. */
export function scrollFields(hex: string): { sections: string[]; unknownBytes: number } {
  const bytes = Buffer.from(hex, "hex");
  const page = ScrollPage.fromBinary(bytes);
  const sections = (page.content?.sections ?? []).map((section) => section.header?.uri?.replace("spotify:section:", "") ?? "");
  return { sections, unknownBytes: bytes.length - ScrollPage.toBinary(page, { writeUnknownFields: false }).length };
}

/** Title and section footers of a subscription-view-service page body. */
export function subscriptionPageFields(hex: string): { title?: string; footers: string[] } {
  const page = SubscriptionPage.fromBinary(Buffer.from(hex, "hex"));
  const footers = (page.content?.sections ?? []).map((section) => section.body?.footerHtml ?? "");
  return { title: page.title, footers };
}
