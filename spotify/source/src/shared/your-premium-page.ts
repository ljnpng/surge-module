// The side menu's plan row opens subscription-view-service/v1/getpage with this URI in the request body.
// The response script cannot read the request body, so the request script adds a marker header, which
// the response script sees in $request.headers. The server answers 503 to an extra query parameter.
export const YOUR_PREMIUM_PAGE_URI = "spotify:account-management:your-premium";

const MARKER_HEADER = "x-enhance-page";
const MARKER_VALUE = "your-premium";

export function withYourPremiumPageMarker(headers: Record<string, string>): Record<string, string> {
  return { ...headers, [MARKER_HEADER]: MARKER_VALUE };
}

export function hasYourPremiumPageMarker(headers: Record<string, string>): boolean {
  return Object.entries(headers).some(([name, value]) => name.toLowerCase() === MARKER_HEADER && value === MARKER_VALUE);
}
