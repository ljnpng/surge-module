// Prints one capture: method, URL path, status, allowlisted headers, and both bodies decoded.
// Usage: npm run decode -- <capture file> [request|response] [--depth <n>]
// Protobuf goes through `protoc --decode_raw`. A gRPC body is unframed first when it carries the
// 5-byte frame header; the captured gRPC bodies so far arrive without one.
// JSON is pretty-printed. --depth collapses blocks nested deeper than n indentation levels into a
// line-count marker, so a non-empty nested message never looks empty.
// Only the headers in PRINTABLE_HEADERS are printed, so bearer tokens and cookies stay out of the output.
import { execFileSync } from "node:child_process";
import fs from "node:fs";

const GRPC_FRAME_HEADER_BYTES = 5;
const INDENT_WIDTH = 2;
const PRINTABLE_HEADERS = new Set([
  "cache-control",
  "etag",
  "age",
  "expires",
  "last-modified",
  "if-none-match",
  "if-modified-since",
  "content-type",
  "content-encoding",
  "grpc-status",
  "grpc-message",
]);

function bytesOf(body) {
  return body?.$bytes ? Buffer.from(body.$bytes, "base64") : Buffer.alloc(0);
}

function contentTypeOf(headers = {}) {
  const key = Object.keys(headers).find((name) => name.toLowerCase() === "content-type");
  return key ? headers[key] : "";
}

function printableHeaderLines(headers = {}) {
  return Object.entries(headers)
    .filter(([name]) => PRINTABLE_HEADERS.has(name.toLowerCase()))
    .map(([name, value]) => `${name.toLowerCase()}: ${value}`);
}

function hasGrpcFrame(bytes) {
  if (bytes.length < GRPC_FRAME_HEADER_BYTES || bytes[0] > 1) return false;
  return bytes.readUInt32BE(1) === bytes.length - GRPC_FRAME_HEADER_BYTES;
}

function decodeBody(bytes, contentType) {
  if (bytes.length === 0) return "(empty)";

  const payload = contentType.includes("grpc") && hasGrpcFrame(bytes) ? bytes.subarray(GRPC_FRAME_HEADER_BYTES) : bytes;
  const text = payload.toString("utf8");
  if (/^\s*[[{]/.test(text)) {
    try {
      return JSON.stringify(JSON.parse(text), null, 2);
    } catch {}
  }

  try {
    return execFileSync("protoc", ["--decode_raw"], { input: payload, stdio: ["pipe", "pipe", "ignore"] }).toString();
  } catch {
    return `(not protobuf or JSON, ${payload.length} bytes)\n${payload.subarray(0, 256).toString("hex")}`;
  }
}

function indentLevel(line) {
  return Math.floor((line.length - line.trimStart().length) / INDENT_WIDTH);
}

// Works on both `protoc --decode_raw` and pretty-printed JSON, which both indent nested blocks by two
// spaces and close a block with `}` or `]` at the indentation of the line that opened it.
function collapseDeeperThan(text, maxDepth) {
  const lines = text.split("\n");
  const output = [];

  for (let index = 0; index < lines.length; index++) {
    const line = lines[index];
    const opener = line.trimEnd().slice(-1);
    if (indentLevel(line) !== maxDepth || (opener !== "{" && opener !== "[")) {
      if (indentLevel(line) <= maxDepth || line.trim() === "") output.push(line);
      continue;
    }

    const closer = opener === "{" ? "}" : "]";
    let end = index + 1;
    while (end < lines.length && !(indentLevel(lines[end]) === maxDepth && lines[end].trim().startsWith(closer))) end++;

    const innerLineCount = end - index - 1;
    const trailingComma = lines[end]?.trim().endsWith(",") ? "," : "";
    output.push(`${line.trimEnd()} … ${innerLineCount} lines ${closer}${trailingComma}`);
    index = end;
  }

  return output.join("\n");
}

function parseArguments(argv) {
  const depthIndex = argv.indexOf("--depth");
  const positional = depthIndex === -1 ? argv : argv.filter((_, index) => index !== depthIndex && index !== depthIndex + 1);
  const maxDepth = depthIndex === -1 ? undefined : Number(argv[depthIndex + 1]);
  return { file: positional[0], onlySide: positional[1], maxDepth };
}

const { file, onlySide, maxDepth } = parseArguments(process.argv.slice(2));
if (!file || (maxDepth !== undefined && !(Number.isInteger(maxDepth) && maxDepth >= 0))) {
  console.log("usage: npm run decode -- <capture file> [request|response] [--depth <n>]");
  process.exit(1);
}

const capture = JSON.parse(fs.readFileSync(file, "utf8"));
const url = new URL(capture.url);
console.log(`${capture.method} ${url.host}${url.pathname}  status ${capture.response?.status ?? "none"}`);

for (const side of ["request", "response"]) {
  if (onlySide && side !== onlySide) continue;
  const part = capture[side];
  const contentType = contentTypeOf(part?.headers);
  console.log(`\n--- ${side} (${contentType || "no content-type"})`);
  for (const headerLine of printableHeaderLines(part?.headers)) console.log(headerLine);

  const decoded = decodeBody(bytesOf(part?.body), contentType);
  console.log(maxDepth === undefined ? decoded : collapseDeeperThan(decoded, maxDepth));
}
