import type { AccountAttribute } from "../gen/spotify/nebula";

type AttributeValue = boolean | string;

/**
 * Account attributes that make the client behave like a Premium account: no ads, on-demand playback
 * without forced shuffle, no Premium upsell tab. Audio quality stays limited, because the streaming
 * servers check the real subscription. The insertion order is the order upstream writes new keys.
 */
const PREMIUM_ATTRIBUTES: Record<string, AttributeValue> = {
  "smart-shuffle": "AVAILABLE",
  "is-euterpe": true,
  "has-audiobooks-subscription": true,
  type: "premium",
  "payments-initial-campaign": "prepaid",
  "subscription-enddate": "",
  "social-session-free-tier": false,
  can_use_superbird: true,
  "jam-social-session": "EXPANDED",
  offline: true,
  "audio-quality": "1",
  "shuffle-algorithm": "RANDOM",
  "is-thalia": true,
  shuffle: false,
  "is-pigeon": true,
  // Hides the Premium promotion tab in the bottom-right corner.
  "nft-disabled": "1",
  libspotify: true,
  "high-bitrate": true,
  unrestricted: true,
  catalogue: "premium",
  "your-library-tags": true,
  ads: false,
  "on-demand": true,
  name: "Spotify Premium",
  "loudness-levels": "1:-5.0,0.0,3.0:-2.0",
  "product-expiry": "",
  "social-session": true,
  "pick-and-shuffle": false,
  "offline-backup": "UNRESTRICTED",
  "lyrics-offline": true,
  "financial-product": "pr:premium,tc:0",
  "streaming-rules": "",
  "mixing-tools": "EDIT",
  mobile: true,
  "player-license": "premium",
  // Without these the client ignores the customize response; some accounts do not have them.
  "com.spotify.madprops.use.ucs.product.state": true,
  "com.spotify.madprops.delivered.by.ucs": true,
};

const EXPIRY_ATTRIBUTES = ["subscription-enddate", "product-expiry"];

/** One month from now, as `YYYY-MM-DDTHH:mm:ssZ`. */
function subscriptionEndDate(now: Date): string {
  const endDate = new Date(now.getTime());
  endDate.setMonth(endDate.getMonth() + 1);
  return endDate.toISOString().split(".")[0] + "Z";
}

function toAccountAttribute(value: AttributeValue): AccountAttribute {
  if (typeof value === "boolean") return { value: { oneofKind: "boolValue", boolValue: value } };
  return { value: { oneofKind: "stringValue", stringValue: value } };
}

export function applyPremiumAttributes(attributes: Record<string, AccountAttribute>, now: Date): void {
  const endDate = subscriptionEndDate(now);

  for (const [key, value] of Object.entries(PREMIUM_ATTRIBUTES)) {
    attributes[key] = toAccountAttribute(EXPIRY_ATTRIBUTES.includes(key) ? endDate : value);
  }
}
