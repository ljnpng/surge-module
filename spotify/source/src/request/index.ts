// spotify.request.js: marks the subscription-view-service request for the side menu's plan page,
// whose page URI only the request body names, so the response script can fill that page alone.
import "../shared/text-encoding";
import { env } from "../shared/env";
import { markYourPremiumPage } from "./your-premium-page";

interface Route {
  path: string;
  method: "GET" | "POST";
  /** Returns the new headers, or undefined to let the request pass through. */
  rewriteHeaders: (headers: Record<string, string>, body: Uint8Array) => Record<string, string> | undefined;
}

const ROUTES: Route[] = [{ path: "subscription-view-service/v1/getpage", method: "POST", rewriteHeaders: markYourPremiumPage }];

function main(): void {
  const { url, method, headers, body } = env.request;
  const route = ROUTES.find((candidate) => url.includes(candidate.path));
  if (!route || method !== route.method) {
    env.notify("Spotify Enhance", "路径或请求方法不匹配", `${method}, ${url}`);
    return env.exit();
  }

  const rewrittenHeaders = route.rewriteHeaders(headers, body ?? new Uint8Array());
  if (!rewrittenHeaders) return env.exit();
  env.doneWithHeaders(rewrittenHeaders);
}

try {
  main();
} catch (error) {
  console.log(String(error));
  env.exit();
}
