// spotify.response.js: decodes the protobuf responses that carry the account attributes
// (nebula on current clients, user-customization (UCS) on older ones), replaces them with
// Premium ones, and re-encodes. It also renames the plan in the side menu's "Your plan" row.
import "../shared/text-encoding";
import type { IMessageType } from "@protobuf-ts/runtime";
import { AccountAttributesResponse, BootstrapResponse, UcsResponseWrapper, type AccountAttribute } from "../gen/spotify/ucs";
import { env } from "../shared/env";
import { applyPremiumAttributes } from "./premium-attributes";
import { patchPremiumPlanRow, patchYourPremiumBadge } from "./premium-plan";

const HTTP_OK = 200;

interface Route {
  path: string;
  method: "GET" | "POST";
  /** Returns undefined to let the response pass through. */
  patch: (body: Uint8Array) => Uint8Array | undefined;
}

interface AttributesRoute<T extends object> {
  path: string;
  method: "GET" | "POST";
  messageType: IMessageType<T>;
  findAttributes: (message: T) => Record<string, AccountAttribute> | undefined;
}

function ucsAttributes(wrapper: UcsResponseWrapper | undefined) {
  if (wrapper?.result.oneofKind !== "success") return undefined;

  const attributesResult = wrapper.result.success.accountAttributesResult;
  if (attributesResult.oneofKind !== "accountAttributesSuccess") return undefined;
  return attributesResult.accountAttributesSuccess.accountAttributes;
}

const bootstrapRoute: AttributesRoute<BootstrapResponse> = {
  path: "bootstrap/v1/bootstrap",
  method: "POST",
  messageType: BootstrapResponse,
  findAttributes: (message) => {
    const ucsResponse = message.ucsResponse;
    if (ucsResponse.oneofKind !== "ucsResponseV0") return undefined;
    if (ucsResponse.ucsResponseV0.result.oneofKind !== "success") return undefined;
    return ucsAttributes(ucsResponse.ucsResponseV0.result.success.customization);
  },
};

const customizeRoute: AttributesRoute<UcsResponseWrapper> = {
  path: "user-customization-service/v1/customize",
  method: "POST",
  messageType: UcsResponseWrapper,
  findAttributes: ucsAttributes,
};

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
  attributesRoute(bootstrapRoute),
  attributesRoute(customizeRoute),
  { path: "pam-view-service/v1/GetPremiumPlanRow", method: "GET", patch: patchPremiumPlanRow },
  { path: "pam-view-service/spotify.pam.v2.PamViewService/GetYourPremiumBadge", method: "POST", patch: patchYourPremiumBadge },
];

function main(): void {
  const { url, method } = env.request;
  const response = env.response;
  if (response?.status !== HTTP_OK || response.body == null) return env.exit();

  const route = ROUTES.find((candidate) => url.includes(candidate.path));
  if (!route || method !== route.method) {
    env.notify("Spotify Enhance", "路径或请求方法不匹配", `${method}, ${url}`);
    return env.exit();
  }

  const patched = route.patch(response.body);
  if (!patched) return env.exit();
  env.doneWithBody(patched);
}

try {
  main();
} catch (error) {
  console.log(String(error));
  env.exit();
}
