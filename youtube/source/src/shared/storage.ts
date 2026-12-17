import { env } from "./env";
import type { PlatformKey } from "./config";

const StorageKey = {
  keyConfig: "YouTubeConfig",
  adCache: "YouTubeAdvertiseInfo",
} as const;

/**
 * Onesie keys captured from the config response (base64). clientKey encrypts the
 * player request; encryptKey is the server-wrapped copy sent along as encryptedClientKey.
 */
export interface OnesieKeys {
  clientKey: string;
  encryptKey: string;
}

export type KeyConfig = Partial<Record<PlatformKey, OnesieKeys>>;

export function loadKeyConfig(): KeyConfig {
  return env.getJSON<KeyConfig>(StorageKey.keyConfig) ?? {};
}

export function saveKeyConfig(config: KeyConfig): void {
  env.setJSON(config, StorageKey.keyConfig);
}

/**
 * Learned ad verdicts, so the expensive byte scan runs once per feed item shape.
 * "No" lists hold protobuf field numbers of unknown renderers, "Eml" lists hold element layout names.
 */
export interface AdCache {
  whiteNo: number[];
  blackNo: number[];
  whiteEml: string[];
  blackEml: string[];
  /** Set when a verdict was added and the cache must be persisted. */
  dirty: boolean;
}

const AD_CACHE_VERSION = "1.0";

function createAdCache(): AdCache {
  return {
    whiteNo: [],
    blackNo: [],
    whiteEml: [],
    blackEml: ["inline_injection_entrypoint_layout.eml"],
    dirty: false,
  };
}

export function loadAdCache(): AdCache {
  const stored = env.getJSON<Omit<AdCache, "dirty"> & { version: string }>(StorageKey.adCache);
  if (stored?.version !== AD_CACHE_VERSION) return createAdCache();

  const { whiteNo, blackNo, whiteEml, blackEml } = stored;
  return { whiteNo, blackNo, whiteEml, blackEml, dirty: false };
}

export function saveAdCache(cache: AdCache): void {
  if (!cache.dirty) return;

  const { whiteNo, blackNo, whiteEml, blackEml } = cache;
  env.setJSON({ version: AD_CACHE_VERSION, whiteNo, blackNo, whiteEml, blackEml }, StorageKey.adCache);
}
