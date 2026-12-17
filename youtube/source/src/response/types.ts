import type { ModuleParams } from "../shared/config";
import type { AdCache } from "../shared/storage";

/** Persistent state that handlers may update; saved after the response when stateChanged. */
export interface ScriptState {
  adCache: AdCache;
}

export interface HandlerContext {
  params: ModuleParams;
  state: ScriptState;
}

export interface HandlerResult {
  /** Re-encode and return the modified message. */
  bodyChanged: boolean;
  /** Persist ScriptState. */
  stateChanged: boolean;
}
