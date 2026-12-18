// Builds protobuf bodies for differential tests. Prints JSON {name: hex}.
import { BinaryWriter, WireType } from "@protobuf-ts/runtime";
import { PremiumPlanRow, YourPremiumBadge } from "../src/gen/spotify/pam";
import { AccountAttributesResponse, BootstrapResponse, UcsResponseWrapper, type AccountAttribute, type UcsResponse } from "../src/gen/spotify/ucs";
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

const ucsResponse = (attributes: UcsResponse["accountAttributesResult"]): UcsResponse => ({
  resolveResult: {
    oneofKind: "resolveSuccess",
    resolveSuccess: {
      configuration: {
        configurationAssignmentId: "assignment-1",
        fetchTimeMillis: "1734400000123",
        policySnapshotId: "0",
        assignedValues: [
          { propertyId: { scope: "ios-feature-x", name: "enabled" }, metadata: { policyId: "7", externalRealm: "", externalRealmId: "0" }, structuredValue: { oneofKind: "boolValue", boolValue: { value: false } } },
          { propertyId: { scope: "ios-feature-y", name: "limit" }, structuredValue: { oneofKind: "intValue", intValue: { value: 0 } } },
          { propertyId: { scope: "ios-feature-z", name: "mode" }, structuredValue: { oneofKind: "enumValue", enumValue: { value: "CONTROL" } } },
        ],
      },
    },
  },
  accountAttributesResult: attributes,
  fetchTimeMillis: "1734400000456",
});

const attributesSuccess = (): UcsResponse["accountAttributesResult"] => ({
  oneofKind: "accountAttributesSuccess",
  accountAttributesSuccess: { accountAttributes: freeAccountAttributes() },
});

const customize = (attributes = attributesSuccess()) => UcsResponseWrapper.create({ result: { oneofKind: "success", success: ucsResponse(attributes) } });

const bootstrap = (attributes = attributesSuccess()) =>
  BootstrapResponse.create({
    ucsResponse: { oneofKind: "ucsResponseV0", ucsResponseV0: { result: { oneofKind: "success", success: { customization: customize(attributes) } } } },
    trialsFacadeResponse: { oneofKind: "trialsFacadeResponseV1", trialsFacadeResponseV1: { result: { oneofKind: "success", success: { field1: 0 } } } },
  });

const attributesError = (): UcsResponse["accountAttributesResult"] => ({ oneofKind: "accountAttributesError", accountAttributesError: { errorCode: 500, errorMessage: "unavailable" } });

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

const out: Record<string, string> = {
  bootstrap: hex(BootstrapResponse.toBinary(bootstrap())),
  bootstrapWithUnknown: hex(withUnknownField(BootstrapResponse.toBinary(bootstrap()), 9, "server-only field")),
  bootstrapAttributesError: hex(BootstrapResponse.toBinary(bootstrap(attributesError()))),
  bootstrapUcsError: hex(BootstrapResponse.toBinary(BootstrapResponse.create({ ucsResponse: { oneofKind: "ucsResponseV0", ucsResponseV0: { result: { oneofKind: "error", error: { errorCode: 1, message: "x", logId: "l" } } } } }))),
  customize: hex(UcsResponseWrapper.toBinary(customize())),
  customizeEmptyAttributes: hex(UcsResponseWrapper.toBinary(customize({ oneofKind: "accountAttributesSuccess", accountAttributesSuccess: { accountAttributes: {} } }))),
  nebula: hex(AccountAttributesResponse.toBinary(nebula())),
  nebulaEmpty: "",
  planRow: hex(withUnknownField(PremiumPlanRow.toBinary(freePlanRow()), 20, "server-only field")),
  badge: hex(freeBadge()),
  badgeFramed: hex(wrapGrpcBody(freeBadge(), true)),
  badgeCompressed: hex(compressedFrame(freeBadge())),
  customizeError: hex(UcsResponseWrapper.toBinary(UcsResponseWrapper.create({ result: { oneofKind: "error", error: { errorCode: 403 } } }))),
};
console.log(JSON.stringify(out));
