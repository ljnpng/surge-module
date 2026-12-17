import { env } from "./env";

/** Module arguments, see #!arguments in YouTube.Enhance.sgmodule. */
export interface ModuleParams {
  /** Google Translate language code for the extra auto-translated caption track, or "off". */
  captionLang: string;
  /** Hide the "upload" (+) tab. */
  blockUpload: boolean;
  /** Hide YouTube Music's immersive "Samples" tab. */
  blockImmersive: boolean;
  /** Hide the Shorts tab. */
  blockShorts: boolean;
}

export function getParams(): ModuleParams {
  return env.readArguments<ModuleParams>({
    captionLang: "off",
    blockUpload: true,
    blockImmersive: true,
    blockShorts: false,
  });
}

/** YouTube and YouTube Music get separate Onesie keys, so state is kept per app. */
export type PlatformKey = "youtube" | "youtubeMusic";

export function getPlatformKey(): PlatformKey {
  const userAgent = env.request.headers["user-agent"] ?? env.request.headers["User-Agent"];
  return userAgent.includes("music") ? "youtubeMusic" : "youtube";
}
