// Fills the "Your plan" page, which subscription-view-service leaves empty for a free account.
import { SubscriptionPage } from "../gen/spotify/subscription";
import { hasYourPremiumPageMarker } from "../shared/your-premium-page";

const PAGE_TITLE = "Your plan";
const PLAN_TEXT = "Spotify Premium<br /><br />Premium Individual: ad-free music listening, play songs in any order, and download to listen offline.";

/** Returns undefined for other pages and when the server sent a page, so only the empty plan page is replaced. */
export function fillPremiumPlanPage(body: Uint8Array, requestHeaders: Record<string, string>): Uint8Array | undefined {
  if (!hasYourPremiumPageMarker(requestHeaders) || body.length > 0) return undefined;

  const page = SubscriptionPage.create({
    title: PAGE_TITLE,
    content: { sections: [{ title: PAGE_TITLE, id: "plans", body: { footerHtml: PLAN_TEXT } }] },
  });
  return SubscriptionPage.toBinary(page);
}
