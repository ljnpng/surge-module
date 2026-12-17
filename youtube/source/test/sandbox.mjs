// Runs a Surge script in a Node vm with stubbed Surge globals, and normalizes its outcome for comparison.
import fs from "node:fs";
import vm from "node:vm";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
let canonicalize;

/**
 * Runs `file` once. Notifications are recorded in the returned store under `__notify`,
 * so comparing stores also compares notifications.
 */
export function runScript(file, { kind, url, headers, body, argument, store = {} }) {
  const nextStore = { ...store };
  const logs = [];
  let result = "NOT_DONE";
  const isResponse = kind === "response";
  const context = {
    console: { log: (...args) => logs.push(args.map(String).join(" ")) },
    $request: { url, headers: { ...headers }, ...(isResponse ? {} : { body }) },
    $response: isResponse ? { headers: {}, body } : undefined,
    $argument: argument,
    $persistentStore: {
      read: (key) => nextStore[key] ?? null,
      write: (value, key) => {
        nextStore[key] = value;
        return true;
      },
    },
    $notification: { post: (...args) => (nextStore.__notify = JSON.stringify(args.slice(0, 3))) },
    $done: (value) => (result = value),
  };
  context.globalThis = context;
  vm.createContext(context);

  try {
    vm.runInContext(fs.readFileSync(file, "utf8"), context);
  } catch (error) {
    result = "THROW " + error.message;
  }
  return { result, store: nextStore, logs };
}

/** JSON of a $done result with bytes as hex. Player and get_watch bodies are re-encoded so field order does not matter. */
export function describeResult(kind, url, result) {
  canonicalize ??= require("../dist/test/canon.cjs").canonicalize;
  return JSON.stringify(result, (_key, value) => {
    if (!value || typeof value !== "object" || !ArrayBuffer.isView(value)) return value;
    const hex = Buffer.from(value.buffer, value.byteOffset, value.byteLength).toString("hex");
    return "hex:" + (kind === "response" ? canonicalize(url, hex) : hex);
  });
}

export function sortedJson(object) {
  return JSON.stringify(Object.fromEntries(Object.entries(object).sort(([a], [b]) => a.localeCompare(b))));
}

/** Parses a device report or saved sample; `{ "$bytes": base64 }` becomes a Uint8Array. */
export function parseReport(text) {
  return JSON.parse(text, (_key, value) =>
    value && typeof value === "object" && typeof value.$bytes === "string" ? Uint8Array.from(Buffer.from(value.$bytes, "base64")) : value,
  );
}

/** Replays a device report through `file` and checks that it produces the same result and storage as the device did. */
export function compareWithReport(file, report) {
  const { kind, url } = report;
  const storeBefore = withoutNulls(report.storeBefore);
  const local = runScript(file, { kind, url, headers: report.headers, body: report.body ?? undefined, argument: report.argument ?? undefined, store: storeBefore });

  const deviceStore = withoutNulls(report.storeAfter);
  if (report.notification) deviceStore.__notify = JSON.stringify(report.notification);

  const localResult = describeResult(kind, url, local.result);
  const deviceResult = describeResult(kind, url, report.result);
  const localStore = withoutOnesieKeys(local.store);
  const same = localResult === deviceResult && sortedJson(localStore) === sortedJson(withoutOnesieKeys(deviceStore));
  return { same, localResult, deviceResult, localStore, deviceStore };
}

/** Upstream persists Onesie keys for its Worker under YouTubeConfig; this version has no Worker, so the key is ignored. */
export function withoutOnesieKeys(store) {
  const { YouTubeConfig: _onesieKeys, ...rest } = store;
  return rest;
}

function withoutNulls(object = {}) {
  return Object.fromEntries(Object.entries(object).filter(([, value]) => value != null));
}
