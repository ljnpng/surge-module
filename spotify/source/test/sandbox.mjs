// Runs a Surge script in a Node vm with stubbed Surge globals, and normalizes its outcome for comparison.
import fs from "node:fs";
import vm from "node:vm";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
let canonicalize;

export const UPSTREAM_DIR = "../upstream";
const UPSTREAM_FILES = { request: "spotify-json.js", response: "spotify-proto.js" };

/** Upstream names its scripts after their format, this version after their hook type. */
export function scriptPath(dir, kind) {
  return `${dir}/${dir === UPSTREAM_DIR ? UPSTREAM_FILES[kind] : `spotify.${kind}.js`}`;
}

/** A Date class whose clock is frozen at `now`, so the generated subscription end date is reproducible. */
function frozenDate(now) {
  return class FrozenDate extends Date {
    constructor(...args) {
      if (args.length === 0) super(now);
      else super(...args);
    }

    static now() {
      return now;
    }
  };
}

/** Runs `file` once. A notification is recorded in the returned `notification`. */
export function runScript(file, { kind, url, method = "POST", headers = {}, status = 200, body, now = Date.now() }) {
  const logs = [];
  let notification = null;
  let result = "NOT_DONE";
  const isResponse = kind === "response";
  const context = {
    console: { log: (...args) => logs.push(args.map(String).join(" ")) },
    Date: frozenDate(now),
    $request: { url, method, headers: { ...headers } },
    $response: isResponse ? { status, headers: {} } : undefined,
    $notification: { post: (...args) => (notification = args.slice(0, 3)) },
    $done: (value) => (result = value),
  };
  context.globalThis = context;
  vm.createContext(context);
  // protobufjs checks `instanceof Uint8Array`, so the body must come from the script's own realm.
  if (isResponse && body) context.$response.body = new (vm.runInContext("Uint8Array", context))(body);

  try {
    vm.runInContext(fs.readFileSync(file, "utf8"), context);
  } catch (error) {
    result = "THROW " + error.message;
  }
  return { result, notification, logs };
}

/**
 * JSON of a $done result with bytes as hex. Response bodies are re-encoded without unknown fields,
 * because upstream drops the fields its schema does not declare and this version keeps them.
 */
export function describeResult(kind, url, result) {
  canonicalize ??= require("../dist/test/canon.cjs").canonicalize;
  return JSON.stringify(result, (_key, value) => {
    if (!value || typeof value !== "object" || !ArrayBuffer.isView(value)) return value;
    const hex = Buffer.from(value.buffer, value.byteOffset, value.byteLength).toString("hex");
    return "hex:" + (kind === "response" ? canonicalize(url, hex) : hex);
  });
}

/** Parses a device report or saved sample; `{ "$bytes": base64 }` becomes a Uint8Array. */
export function parseReport(text) {
  return JSON.parse(text, (_key, value) =>
    value && typeof value === "object" && typeof value.$bytes === "string" ? Uint8Array.from(Buffer.from(value.$bytes, "base64")) : value,
  );
}

/** Replays a device report through `file` at the time the device ran it, and checks that it produces the same result. */
export function compareWithReport(file, report) {
  const { kind, url } = report;
  const local = runScript(file, { kind, url, method: report.method, headers: report.headers, status: report.status, body: report.body ?? undefined, now: report.startedAt });

  const localResult = describeResult(kind, url, local.result);
  const deviceResult = describeResult(kind, url, report.result);
  return { same: localResult === deviceResult, localResult, deviceResult };
}
