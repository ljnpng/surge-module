// Prints one capture: method, URL path, status, content types, and both bodies decoded.
// Usage: npm run decode -- <capture file> [request|response]
// Protobuf goes through `protoc --decode_raw`. A gRPC body is unframed first when it carries the
// 5-byte frame header; the captured gRPC bodies so far arrive without one.
// JSON is pretty-printed. Header values are not printed, so bearer tokens stay out of the output.
import { execFileSync } from "node:child_process";
import fs from "node:fs";

const GRPC_FRAME_HEADER_BYTES = 5;

function bytesOf(body) {
  return body?.$bytes ? Buffer.from(body.$bytes, "base64") : Buffer.alloc(0);
}

function contentTypeOf(headers = {}) {
  const key = Object.keys(headers).find((name) => name.toLowerCase() === "content-type");
  return key ? headers[key] : "";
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

const [file, onlySide] = process.argv.slice(2);
if (!file) {
  console.log("usage: npm run decode -- <capture file> [request|response]");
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
  console.log(decodeBody(bytesOf(part?.body), contentType));
}
