import {
  SettingItem,
  SubSetting,
  type Setting,
  type SettingCategoryCollectionRenderer,
} from "../../gen/youtube/response/setting";
import { findObjectsWithKey } from "../../shared/walk";
import type { HandlerResult } from "../types";

/** The settings page category that hosts the background-play switch. */
const BACKGROUND_CATEGORY_ID = 10135;
/** Client setting id that the switch toggles (background playback). */
const BACKGROUND_PLAY_SETTING = 151;
const BACKGROUND_PLAY_ICON = 1093;

function setBackgroundPlay(enabled: boolean) {
  return {
    setClientSettingEndpoint: {
      settingData: { clientSettingEnum: { item: BACKGROUND_PLAY_SETTING }, boolValue: enabled },
    },
  };
}

/**
 * youtubei/v1/account/get_setting: adds the Premium-only "Background & downloads" settings
 * so the app shows and honours them.
 */
export function handleSetting(setting: Setting): HandlerResult {
  findObjectsWithKey<SettingCategoryCollectionRenderer>(setting.settingItems, "categoryId", (category) => {
    if (category.categoryId !== BACKGROUND_CATEGORY_ID) return;

    category.subSettings.push(
      SubSetting.create({
        settingBooleanRenderer: {
          itemId: 0,
          enableServiceEndpoint: setBackgroundPlay(true),
          disableServiceEndpoint: setBackgroundPlay(false),
        },
      }),
    );
  });

  setting.settingItems.push(
    SettingItem.create({
      backgroundPlayBackSettingRenderer: {
        backgroundPlayback: true,
        download: true,
        downloadQualitySelection: true,
        smartDownload: true,
        icon: { iconType: BACKGROUND_PLAY_ICON },
      },
    }),
  );

  return { bodyChanged: true, stateChanged: false };
}
