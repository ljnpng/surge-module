// Re-encodes a body with the generated types so field order differences do not count as changes.
import { Player } from "../src/gen/youtube/response/player";
import { Watch } from "../src/gen/youtube/response/watch";
const types: Record<string, any> = { player: Player, get_watch: Watch };
export function canonicalize(url: string, hex: string): string {
  const entry = Object.entries(types).find(([path]) => url.includes(path));
  if (!entry) return hex;
  const type = entry[1];
  return Buffer.from(type.toBinary(type.fromBinary(Buffer.from(hex, "hex")))).toString("hex");
}
