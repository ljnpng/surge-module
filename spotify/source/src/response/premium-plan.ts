// Shows a Premium plan in the side menu's "Your plan" row, which pam-view-service fills from the real subscription.
import { PremiumPlanRow, YourPremiumBadge } from "../gen/spotify/pam";
import { unwrapGrpcBody, wrapGrpcBody } from "../shared/grpc";

const PREMIUM_PLAN_NAME = "Spotify Premium";
// Spotify's Premium Individual plan color; free plans use grey #B3B3B3.
const PREMIUM_PLAN_COLOR = "#FFD2D7";
// Free accounts get 1; 2 retitles the side-menu row "Your Premium".
const PREMIUM_PLAN_KIND = 2;

/** Returns undefined when the row names no plan. */
export function patchPremiumPlanRow(body: Uint8Array): Uint8Array | undefined {
  const row = PremiumPlanRow.fromBinary(body);
  if (!row.planName) return undefined;

  row.planName = PREMIUM_PLAN_NAME;
  row.planColor = PREMIUM_PLAN_COLOR;
  row.planKind = PREMIUM_PLAN_KIND;
  if (row.planTitle) row.planTitle = PREMIUM_PLAN_NAME;
  return PremiumPlanRow.toBinary(row);
}

/** Returns undefined when the badge names no plan or its gRPC frame is compressed. */
export function patchYourPremiumBadge(body: Uint8Array): Uint8Array | undefined {
  const grpcBody = unwrapGrpcBody(body);
  if (!grpcBody) return undefined;

  const badge = YourPremiumBadge.fromBinary(grpcBody.message);
  if (!badge.planName) return undefined;

  badge.planName = PREMIUM_PLAN_NAME;
  badge.planColor = PREMIUM_PLAN_COLOR;
  badge.planKind = PREMIUM_PLAN_KIND;
  return wrapGrpcBody(YourPremiumBadge.toBinary(badge), grpcBody.framed);
}
