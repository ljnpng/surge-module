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
