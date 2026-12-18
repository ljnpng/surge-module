// Removes the sponsored card from the Now Playing view. The server sends it inline in the scroll page
// whatever the account attributes say, so the Premium attributes do not hide it.
import { ScrollPage } from "../gen/spotify/scroll";

/** Returns undefined when the page has no sponsored card section. */
export function removeScrollAds(body: Uint8Array): Uint8Array | undefined {
  const page = ScrollPage.fromBinary(body);
  const content = page.content;
  if (!content?.sections.some((section) => section.sponsoredCard)) return undefined;

  content.sections = content.sections.filter((section) => !section.sponsoredCard);
  return ScrollPage.toBinary(page);
}
