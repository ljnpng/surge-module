// Feed ads (home, search results, "up next").
//
// Ad cards sit in the same richItemContents list as videos. The script does not model ad
// renderers; it relies on two signals instead:
// - An item whose renderer is not the known video renderer shows up as an unknown protobuf
//   field. Its field number identifies the renderer type.
// - Known video renderers carry an element layout name ("eml"), e.g. a Shorts shelf layout.
// Either way, the first time a type is seen its raw bytes are scanned for "pagead"
// (the ad-serving URL path). The verdict is cached per field number or layout name.
import { UnknownFieldHandler } from "@protobuf-ts/runtime";
import type { RichItemContent, VideoContent } from "../../gen/youtube/response/browse";
import type { AdCache } from "../../shared/storage";
import { findObjectsWithKey } from "../../shared/walk";
import type { HandlerContext, HandlerResult } from "../types";

type UnknownField = ReturnType<typeof UnknownFieldHandler.list>[number];

const PAGEAD = [..."pagead"].map((char) => char.charCodeAt(0));
/** Real ad payloads are large; skipping small ones avoids false positives and wasted scans. */
const MIN_AD_PAYLOAD_BYTES = 1000;

/** Sunday string search for "pagead" in raw protobuf bytes. */
function containsPagead(data: Uint8Array): boolean {
  if (data.length < MIN_AD_PAYLOAD_BYTES) return false;

  const patternLength = PAGEAD.length;
  const shift = new Int32Array(256).fill(patternLength + 1);
  PAGEAD.forEach((byte, index) => (shift[byte] = patternLength - index));

  let offset = 0;
  while (offset <= data.length - patternLength) {
    if (PAGEAD.every((byte, index) => data[offset + index] === byte)) return true;
    offset += shift[data[offset + patternLength]] || patternLength + 1;
  }
  return false;
}

function isAdRenderer(field: UnknownField, cache: AdCache): boolean {
  if (cache.whiteNo.includes(field.no)) return false;
  if (cache.blackNo.includes(field.no)) return true;

  const isAd = containsPagead(field.data);
  (isAd ? cache.blackNo : cache.whiteNo).push(field.no);
  cache.dirty = true;
  return isAd;
}

/** Shorts layouts count as ads here (feed Shorts are removed); the "shorts pivot" chip is kept. */
const SHORTS_LAYOUT = /shorts(?!_pivot_item)/;

function isAdLayout(item: RichItemContent, cache: AdCache): boolean {
  let isAd = false;

  findObjectsWithKey(item, "renderInfo", (node: any) => {
    const layoutName: string = node.renderInfo?.layoutRender?.eml?.split("|")?.[0] ?? "";

    if (cache.whiteEml.includes(layoutName)) {
      isAd = false;
    } else if (cache.blackEml.includes(layoutName) || SHORTS_LAYOUT.test(layoutName)) {
      isAd = true;
    } else {
      const videoContent: VideoContent | undefined = node?.videoInfo?.videoContext?.videoContent;
      if (videoContent) {
        isAd = UnknownFieldHandler.list(videoContent).some((field) => containsPagead(field.data));
        (isAd ? cache.blackEml : cache.whiteEml).push(layoutName);
        cache.dirty = true;
      }
    }
    return true;
  });

  return isAd;
}

function isAdItem(item: RichItemContent, cache: AdCache): boolean {
  const unknownRenderer = UnknownFieldHandler.list(item)[0];
  return unknownRenderer ? isAdRenderer(unknownRenderer, cache) : isAdLayout(item, cache);
}

/** Removes ad items from every richItemContents list in the message. Returns true if any were removed. */
export function removeFeedAds(message: object, cache: AdCache): boolean {
  let changed = false;

  findObjectsWithKey(message, "richItemContents", (node: { richItemContents: RichItemContent[] }) => {
    const items = node.richItemContents;
    if (!Array.isArray(items)) return false;

    for (let index = items.length - 1; index >= 0; index--) {
      if (!isAdItem(items[index], cache)) continue;
      items.splice(index, 1);
      changed = true;
    }
  });

  return changed;
}

/** youtubei/v1/browse, next, search. */
export function handleFeed(message: object, { state }: HandlerContext): HandlerResult {
  return {
    bodyChanged: removeFeedAds(message, state.adCache),
    stateChanged: state.adCache.dirty,
  };
}
