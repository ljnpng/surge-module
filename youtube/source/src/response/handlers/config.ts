import { base64encode } from "@protobuf-ts/runtime";
import type { Config } from "../../gen/youtube/response/config";
import type { HandlerContext, HandlerResult } from "../types";

const UNCHANGED: HandlerResult = { bodyChanged: false, stateChanged: false };

/**
 * youtubei/v1/config and log_event: the server's "hot config" carries the Onesie key pair.
 * Saving it lets youtube.request.js recognise Onesie requests made with these keys.
 * The body is never modified.
 */
export function handleConfig(config: Config, { state, platformKey }: HandlerContext): HandlerResult {
  const onesie = config.responseContext?.globalConfigGroup?.hotConfigGroup?.mediaHotConfig?.onesieHotConfig;
  if (!onesie) return { ...UNCHANGED };

  if (!onesie.clientKey?.length || !onesie.encryptKey?.length) {
    console.log("异常：hotConfig 未包含完整的 onesie key");
    return { ...UNCHANGED };
  }

  const clientKey = base64encode(onesie.clientKey);
  const encryptKey = base64encode(onesie.encryptKey);
  const saved = state.keyConfig[platformKey];
  if (saved?.clientKey === clientKey && saved?.encryptKey === encryptKey) return { ...UNCHANGED };

  state.keyConfig[platformKey] = { clientKey, encryptKey };
  return { bodyChanged: false, stateChanged: true };
}
