// spotify.response.js: decodes the nebula account attributes response, replaces the attributes
// with Premium ones, and re-encodes. It also renames the plan in the side menu's plan row, fills the empty page behind it, and removes
// the ad cards from the Search tab and the Now Playing view.
import "../shared/text-encoding";
import type { IMessageType } from "@protobuf-ts/runtime";
import { AccountAttributesResponse, type AccountAttribute } from "../gen/spotify/nebula";
import { env } from "../shared/env";
import { removeBrowseAds } from "./browse-ads";
import { removeScrollAds } from "./scroll-ads";
import { applyPremiumAttributes } from "./premium-attributes";
import { patchPremiumPlanRow, patchYourPremiumBadge } from "./premium-plan";
import { fillPremiumPlanPage } from "./premium-plan-page";

const HTTP_OK = 200;

interface Route {
  path: string;
  method: "GET" | "POST";
  /** Returns undefined to let the response pass through. */
  patch: (body: Uint8Array, requestHeaders: Record<string, string>) => Uint8Array | undefined;
}

interface AttributesRoute<T extends object> {
  path: string;
  method: "GET" | "POST";
  messageType: IMessageType<T>;
  findAttributes: (message: T) => Record<string, AccountAttribute> | undefined;
}

// An empty map passes through, because patching it would leave the client with only the Premium keys.
const nebulaRoute: AttributesRoute<AccountAttributesResponse> = {
  path: "nebula/v1/configuration/attributes",
  method: "GET",
  messageType: AccountAttributesResponse,
  findAttributes: (message) => (Object.keys(message.accountAttributes).length ? message.accountAttributes : undefined),
};

function patchAttributes<T extends object>(route: AttributesRoute<T>, body: Uint8Array): Uint8Array | undefined {
  const message = route.messageType.fromBinary(body);
  const attributes = route.findAttributes(message);
  if (!attributes) {
    console.log(`${route.path}: no account attributes, passing through`);
    return undefined;
  }

  applyPremiumAttributes(attributes, new Date());
  return route.messageType.toBinary(message);
}

const attributesRoute = <T extends object>(route: AttributesRoute<T>): Route => ({
  path: route.path,
  method: route.method,
  patch: (body) => patchAttributes(route, body),
});

const ROUTES: Route[] = [
  attributesRoute(nebulaRoute),
  { path: "pam-view-service/v1/GetPremiumPlanRow", method: "GET", patch: patchPremiumPlanRow },
  { path: "pam-view-service/spotify.pam.v2.PamViewService/GetYourPremiumBadge", method: "POST", patch: patchYourPremiumBadge },
  { path: "subscription-view-service/v1/getpage", method: "POST", patch: fillPremiumPlanPage },
  { path: "browsita/v1/browse", method: "GET", patch: removeBrowseAds },
  { path: "scrollsita/v1/scroll/", method: "GET", patch: removeScrollAds },
];

function main(): void {
  const { url, method, headers } = env.request;
  const response = env.response;
  if (response?.status !== HTTP_OK) return env.exit();

  const route = ROUTES.find((candidate) => url.includes(candidate.path));
  if (!route || method !== route.method) {
    env.notify("Spotify Enhance", "路径或请求方法不匹配", `${method}, ${url}`);
    return env.exit();
  }

  // Surge leaves the body out when the server sends none, as subscription-view-service does for an empty page.
  const patched = route.patch(response.body ?? new Uint8Array(), headers);
  if (!patched) return env.exit();
  env.doneWithBody(patched);
}

try {
  main();
} catch (error) {
  console.log(String(error));
  env.exit();
}
