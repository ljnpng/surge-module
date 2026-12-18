// Summarizes ../research/captures/ by host and path template. See README "Research capture".
// It prints no header values and no query values, so bearer tokens and cookies never reach the output.
import fs from "node:fs";

const CAPTURES_DIR = new URL(`../../research/captures/${captureSubdirectory()}`, import.meta.url);
/** `--dir <name>` summarizes captures/<name>/ instead of the top level. */
function captureSubdirectory() {
  const index = process.argv.indexOf("--dir");
  return index === -1 ? "" : `${process.argv[index + 1].replace(/[^\w.-]/g, "-")}/`;
}

const PROTOBUF_WIRE_TYPES = new Set([0, 1, 2, 5]);

function templateOf(segment, index, segments) {
  const previous = segments[index - 1];
  if ((previous === "user" && segment !== "username") || previous === "username") return "{user}";
  const decoded = safeDecode(segment);
  if (decoded.startsWith("spotify:")) return "{uri}";
  return decoded.split(/([:,])/).map(templateOfPiece).join("");
}

function templateOfPiece(piece) {
  if (/^\d+$/.test(piece)) return "{n}";
  if (/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(piece)) return "{uuid}";
  if (/^[0-9a-f]{16,}$/i.test(piece)) return "{hex}";
  if (/^[0-9A-Za-z]{22}$/.test(piece) && /\d/.test(piece) && /[A-Za-z]/.test(piece)) return "{id}";
  const prefixedId = piece.match(/^([a-z]+)_([0-9A-Za-z]{22})$/);
  if (prefixedId) return `${prefixedId[1]}_{id}`;
  if (/^[\w=-]{24,}$/.test(piece) && /\d/.test(piece)) return "{token}";
  return piece;
}

function safeDecode(text) {
  try {
    return decodeURIComponent(text);
  } catch {
    return text;
  }
}

function bodyBytes(body) {
  if (body == null) return new Uint8Array();
  if (typeof body === "string") return new Uint8Array(Buffer.from(body));
  return new Uint8Array(Buffer.from(body.$bytes, "base64"));
}

function readVarint(bytes, offset) {
  let value = 0;
  for (let shift = 0; shift < 64 && offset < bytes.length; shift += 7) {
    const byte = bytes[offset++];
    value += (byte & 0x7f) * 2 ** shift;
    if (byte < 0x80) return [value, offset];
  }
  return [null, offset];
}

/** True when the bytes parse cleanly as a sequence of top-level protobuf fields. */
function looksLikeProtobuf(bytes) {
  let offset = 0;
  while (offset < bytes.length) {
    const [tag, afterTag] = readVarint(bytes, offset);
    if (tag === null || tag >>> 3 === 0 || !PROTOBUF_WIRE_TYPES.has(tag & 7)) return false;
    offset = afterTag;

    const wireType = tag & 7;
    if (wireType === 0) [, offset] = readVarint(bytes, offset);
    if (wireType === 1) offset += 8;
    if (wireType === 5) offset += 4;
    if (wireType === 2) {
      const [length, afterLength] = readVarint(bytes, offset);
      if (length === null) return false;
      offset = afterLength + length;
    }
  }
  return offset === bytes.length;
}

function formatOf(bytes) {
  if (bytes.length === 0) return "empty";
  if (bytes[0] === 0x1f && bytes[1] === 0x8b) return "gzip";

  const text = Buffer.from(bytes).toString("utf8");
  if (/^\s*[[{]/.test(text)) {
    try {
      JSON.parse(text);
      return "json";
    } catch {}
  }
  if (looksLikeProtobuf(bytes)) return "protobuf";
  if (!/[\x00-\x08\x0e-\x1f]/.test(text) && !text.includes("\ufffd")) return "text";
  return "binary";
}

function headerValue(headers, name) {
  const entry = Object.entries(headers ?? {}).find(([key]) => key.toLowerCase() === name);
  return entry?.[1];
}

function median(values) {
  const sorted = [...values].sort((a, b) => a - b);
  return sorted[Math.floor(sorted.length / 2)] ?? 0;
}

function formatSize(bytes) {
  if (bytes < 1024) return `${bytes}B`;
  return `${(bytes / 1024).toFixed(1)}KB`;
}

function tally(values) {
  const counts = new Map();
  for (const value of values) counts.set(value, (counts.get(value) ?? 0) + 1);
  return [...counts].sort((a, b) => b[1] - a[1]).map(([value, count]) => (counts.size === 1 ? String(value) : `${value}x${count}`)).join(" ");
}

function describeBodies(bodies, contentTypes) {
  const sizes = bodies.map((bytes) => bytes.length);
  const types = tally(contentTypes.filter(Boolean).map((type) => type.split(";")[0]));
  return `${formatSize(median(sizes))} ${tally(bodies.map(formatOf))}${types ? ` (${types})` : ""}`;
}

function loadExchanges() {
  if (!fs.existsSync(CAPTURES_DIR)) return [];
  return fs
    .readdirSync(CAPTURES_DIR)
    .filter((name) => name.endsWith(".json"))
    .map((name) => JSON.parse(fs.readFileSync(new URL(name, CAPTURES_DIR), "utf8")));
}

function groupExchanges(exchanges) {
  const hosts = new Map();
  for (const exchange of exchanges) {
    const url = new URL(exchange.url);
    const template = url.pathname.split("/").map(templateOf).join("/");
    const endpoints = hosts.get(url.host) ?? new Map();
    hosts.set(url.host, endpoints);
    const group = endpoints.get(template) ?? [];
    endpoints.set(template, group);
    group.push({ exchange, queryKeys: [...url.searchParams.keys()] });
  }
  return hosts;
}

function printEndpoint(template, group) {
  const exchanges = group.map((entry) => entry.exchange);
  const answered = exchanges.filter((exchange) => exchange.response);
  const queryKeys = [...new Set(group.flatMap((entry) => entry.queryKeys))].sort();

  console.log(`  ${template}${queryKeys.length ? `?${queryKeys.join("&")}` : ""}`);
  const summary = [`count ${exchanges.length}`, `methods ${tally(exchanges.map((exchange) => exchange.method))}`, `status ${tally(answered.map((exchange) => exchange.response.status)) || "none"}`];
  console.log(`    ${summary.join("  ")}`);

  const requestBodies = exchanges.filter((exchange) => !exchange.request.missing).map((exchange) => bodyBytes(exchange.request.body));
  const requestTypes = exchanges.map((exchange) => headerValue(exchange.request.headers, "content-type"));
  console.log(`    request  ${requestBodies.length ? describeBodies(requestBodies, requestTypes) : "not captured"}`);

  const responseBodies = answered.map((exchange) => bodyBytes(exchange.response.body));
  const responseTypes = answered.map((exchange) => headerValue(exchange.response.headers, "content-type"));
  console.log(`    response ${responseBodies.length ? describeBodies(responseBodies, responseTypes) : "not captured"}`);
}

const hosts = groupExchanges(loadExchanges());
if (!hosts.size) console.log(`No captures in ${CAPTURES_DIR.pathname}`);

const byCount = (a, b) => b[1].length - a[1].length;
const hostTotal = (endpoints) => [...endpoints.values()].reduce((total, group) => total + group.length, 0);
for (const [host, endpoints] of [...hosts].sort((a, b) => hostTotal(b[1]) - hostTotal(a[1]))) {
  console.log(`${host} (${hostTotal(endpoints)})`);
  for (const [template, group] of [...endpoints].sort(byCount)) printEndpoint(template, group);
}
