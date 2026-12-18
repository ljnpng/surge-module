import os from "node:os";

/** The Mac's IPv4 address on the LAN, preferring en0, so the phone can reach the dev servers. */
export function lanAddress() {
  const candidates = Object.entries(os.networkInterfaces())
    .sort(([a], [b]) => (a === "en0" ? -1 : b === "en0" ? 1 : 0))
    .flatMap(([, addresses]) => addresses ?? [])
    .filter((address) => address.family === "IPv4" && !address.internal);
  return candidates[0]?.address ?? "127.0.0.1";
}
