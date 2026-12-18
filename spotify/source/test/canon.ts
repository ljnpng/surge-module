// Re-encodes a body with the generated types and without unknown fields, so only declared fields are compared.
import type { IMessageType } from "@protobuf-ts/runtime";
import { PremiumPlanRow, YourPremiumBadge } from "../src/gen/spotify/pam";
import { unwrapGrpcBody } from "../src/shared/grpc";
import { AccountAttributesResponse, BootstrapResponse, UcsResponseWrapper, type AccountAttribute } from "../src/gen/spotify/ucs";

const types: Record<string, IMessageType<any>> = {
  "bootstrap/v1/bootstrap": BootstrapResponse,
  "user-customization-service/v1/customize": UcsResponseWrapper,
  "nebula/v1/configuration/attributes": AccountAttributesResponse,
};

export function canonicalize(url: string, hex: string): string {
  const entry = Object.entries(types).find(([path]) => url.includes(path));
  if (!entry) return hex;

  const type = entry[1];
  try {
    const message = type.fromBinary(Buffer.from(hex, "hex"), { readUnknownField: false });
    return Buffer.from(type.toBinary(message, { writeUnknownFields: false })).toString("hex");
  } catch {
    return hex;
  }
}

/** Number of unknown-field bytes kept anywhere in the message tree. */
export function unknownFieldBytes(url: string, hex: string): number {
  const entry = Object.entries(types).find(([path]) => url.includes(path));
  if (!entry) return 0;

  const type = entry[1];
  const bytes = Buffer.from(hex, "hex");
  return bytes.length - type.toBinary(type.fromBinary(bytes), { writeUnknownFields: false }).length;
}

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

/** Attribute values of a nebula body as `{ key: value }`, with int64 values as strings. */
export function nebulaAttributeValues(hex: string): Record<string, boolean | string | undefined> {
  const { accountAttributes } = AccountAttributesResponse.fromBinary(Buffer.from(hex, "hex"));
  return Object.fromEntries(Object.entries(accountAttributes).map(([key, attribute]) => [key, attributeValue(attribute)]));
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
