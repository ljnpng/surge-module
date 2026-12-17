import type { Guide, RendererItem } from "../../gen/youtube/response/guide";
import { findObjectsWithKey } from "../../shared/walk";
import type { HandlerContext, HandlerResult } from "../types";

/** browseId of each tab in the app's bottom bar / side menu. */
const BrowseId = {
  premiumPromo: "SPunlimited",
  upload: "FEuploads",
  musicSamples: "FEmusic_immersive",
  shorts: "FEshorts",
} as const;

/** youtubei/v1/guide: the navigation tabs. Removes the Premium promo and the tabs the user turned off. */
export function handleGuide(guide: Guide, { params }: HandlerContext): HandlerResult {
  const blocked: string[] = [BrowseId.premiumPromo];
  if (params.blockUpload) blocked.push(BrowseId.upload);
  if (params.blockImmersive) blocked.push(BrowseId.musicSamples);
  if (params.blockShorts) blocked.push(BrowseId.shorts);

  let changed = false;
  findObjectsWithKey<{ rendererItems: RendererItem[] }>(guide, "rendererItems", (section) => {
    for (let index = section.rendererItems.length - 1; index >= 0; index--) {
      const item = section.rendererItems[index];
      const browseId = item?.iconRender?.browseId ?? item?.labelRender?.browseId;
      if (!browseId || !blocked.includes(browseId)) continue;

      section.rendererItems.splice(index, 1);
      changed = true;
    }
  });

  return { bodyChanged: changed, stateChanged: false };
}
