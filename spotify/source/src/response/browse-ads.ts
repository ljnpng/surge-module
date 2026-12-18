// Removes the "Advertisement" card from the Search tab. The server picks the browse page by the real
// subscription, so the Premium account attributes do not hide it.
import { BrowsePage } from "../gen/spotify/browse";

/** Returns undefined when the page has no ad section. */
export function removeBrowseAds(body: Uint8Array): Uint8Array | undefined {
  const page = BrowsePage.fromBinary(body);
  const content = page.content;
  if (!content?.sections.some((section) => section.brandAd)) return undefined;

  content.sections = content.sections.filter((section) => !section.brandAd);
  return BrowsePage.toBinary(page);
}
