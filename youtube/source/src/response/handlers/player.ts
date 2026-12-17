import {
  BackgroundSupportedRenderer,
  CaptionTrack,
  PictureInPictureSupportedRenderer,
  TranslationLanguage,
  type Player,
  type PlayerCaptionsTrackListRenderer,
} from "../../gen/youtube/response/player";
import { findObjectsWithKey } from "../../shared/walk";
import type { HandlerContext, HandlerResult } from "../types";

/** Pre-roll/mid-roll ad schedule, plus the ad conversion tracking ping. */
function removeAds(player: Player): void {
  if (player.adPlacements?.length) player.adPlacements.length = 0;
  if (player.adSlots?.length) player.adSlots.length = 0;
  delete player.playbackTracking?.pageadViewthroughconversion;
}

/**
 * Premium-only abilities are just flags in the player response; setting them unlocks
 * background play and picture-in-picture in the app.
 * f4/f6/f8 are unnamed fields copied from a Premium response.
 */
function enableBackgroundAndPip(player: Player): void {
  const status = player.playabilityStatus!;
  status.pictureInPictureRender = PictureInPictureSupportedRenderer.create({
    pictureInPictureAbility: { active: true, f4: 0, f6: 0, f8: 1 },
  });
  status.backgroundPlayerRender = BackgroundSupportedRenderer.create({
    backgroundAbility: { active: true },
  });
}

/** Languages offered in the app's "auto-translate" caption menu. */
const TRANSLATION_LANGUAGES: Record<string, string> = {
  de: "Deutsch",
  ru: "Русский",
  fr: "Français",
  fil: "Filipino",
  ko: "한국어",
  ja: "日本語",
  en: "English",
  vi: "Tiếng Việt",
  "zh-Hant": "中文（繁體）",
  "zh-Hans": "中文（简体）",
  und: "@VirgilClyne",
};

/** YouTube's caption state "on"; makes the chosen track show without user action. */
const CAPTIONS_INITIAL_STATE_ON = 3;

/**
 * Make `languageCode` the default caption track. If the video has no such track, add one
 * that is the best source track machine-translated by YouTube (&tlang=). English is the
 * preferred translation source.
 */
function addTranslatedCaptions(player: Player, languageCode: string): void {
  if (languageCode === "off") return;

  findObjectsWithKey<PlayerCaptionsTrackListRenderer>(player, "captionTracks", (renderer) => {
    const { captionTracks, audioTracks } = renderer;
    const priorityByLanguage: Record<string, number> = { [languageCode]: 2, en: 1 };

    let bestPriority = -1;
    let bestTrackIndex = 0;
    captionTracks.forEach((track, index) => {
      const priority = priorityByLanguage[track.languageCode];
      if (priority && priority > bestPriority) {
        bestPriority = priority;
        bestTrackIndex = index;
      }
      track.isTranslatable = true;
    });

    const hasTargetLanguage = bestPriority === 2;
    if (!hasTargetLanguage) {
      captionTracks.push(
        CaptionTrack.create({
          baseUrl: `${captionTracks[bestTrackIndex].baseUrl}&tlang=${languageCode}`,
          name: { runs: [{ text: `@Enhance (${languageCode})` }] },
          vssId: `.${languageCode}`,
          languageCode,
        }),
      );
    }

    const defaultTrackIndex = hasTargetLanguage ? bestTrackIndex : captionTracks.length - 1;
    for (const audioTrack of audioTracks) {
      if (!audioTrack.captionTrackIndices.includes(defaultTrackIndex)) {
        audioTrack.captionTrackIndices.push(defaultTrackIndex);
      }
      audioTrack.defaultCaptionTrackIndex = defaultTrackIndex;
      audioTrack.captionsInitialState = CAPTIONS_INITIAL_STATE_ON;
    }

    renderer.translationLanguages = Object.entries(TRANSLATION_LANGUAGES).map(([code, name]) =>
      TranslationLanguage.create({ languageCode: code, languageName: { runs: [{ text: name }] } }),
    );
    return true;
  });
}

export function patchPlayer(player: Player, captionLang: string): void {
  removeAds(player);
  enableBackgroundAndPip(player);
  addTranslatedCaptions(player, captionLang);
}

/** youtubei/v1/player: video playback info. */
export function handlePlayer(player: Player, { params }: HandlerContext): HandlerResult {
  patchPlayer(player, params.captionLang);
  return { bodyChanged: true, stateChanged: false };
}
