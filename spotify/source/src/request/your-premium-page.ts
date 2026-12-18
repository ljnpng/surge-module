// Marks the request for the side menu's plan page, so the response script fills only that page.
import { SubscriptionPageRequest } from "../gen/spotify/subscription";
import { YOUR_PREMIUM_PAGE_URI, withYourPremiumPageMarker } from "../shared/your-premium-page";

/** Returns undefined when the request asks for another page. */
export function markYourPremiumPage(headers: Record<string, string>, body: Uint8Array): Record<string, string> | undefined {
  const request = SubscriptionPageRequest.fromBinary(body);
  if (request.uri !== YOUR_PREMIUM_PAGE_URI) return undefined;
  return withYourPremiumPageMarker(headers);
}
