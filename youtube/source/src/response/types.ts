import type { ModuleParams, PlatformKey } from "../shared/config";
import type { AdCache, KeyConfig } from "../shared/storage";

/** Persistent state that handlers may update; saved after the response when stateChanged. */
export interface ScriptState {
  adCache: AdCache;
  keyConfig: KeyConfig;
}

export interface HandlerContext {
  params: ModuleParams;
  state: ScriptState;
  platformKey: PlatformKey;
}

export interface HandlerResult {
  /** Re-encode and return the modified message. */
  bodyChanged: boolean;
  /** Persist ScriptState. */
  stateChanged: boolean;
}
