// Dev loader, installed by the dev module in place of the real script (see dev/server.mjs).
// On every run it fetches the latest bundle from the dev server, runs it, and posts the input
// and result to the dev server before handing the result to Surge.
// If the dev server is unreachable the traffic passes through unchanged.
const DEV_ORIGIN = "__DEV_ORIGIN__";
const KIND = "__KIND__";
const REPORT_TIMEOUT_SECONDS = 3;

const surgeDone = $done;
const logs = [];
let notification = null;
let finished = false;
let startedAt = 0;

const BASE64_ALPHABET = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";

function toBase64(bytes) {
  let output = "";
  for (let i = 0; i < bytes.length; i += 3) {
    const triple = (bytes[i] << 16) | ((bytes[i + 1] ?? 0) << 8) | (bytes[i + 2] ?? 0);
    output += BASE64_ALPHABET[(triple >> 18) & 63] + BASE64_ALPHABET[(triple >> 12) & 63];
    output += i + 1 < bytes.length ? BASE64_ALPHABET[(triple >> 6) & 63] : "=";
    output += i + 2 < bytes.length ? BASE64_ALPHABET[triple & 63] : "=";
  }
  return output;
}

function encodeReport(report) {
  return JSON.stringify(report, (_key, value) =>
    value && typeof value === "object" && ArrayBuffer.isView(value)
      ? { $bytes: toBase64(new Uint8Array(value.buffer, value.byteOffset, value.byteLength)) }
      : value,
  );
}

function finish(result, error) {
  if (finished) return;
  finished = true;

  const report = {
    kind: KIND,
    url: $request.url,
    method: $request.method,
    headers: $request.headers,
    status: KIND === "response" ? $response.status : null,
    body: KIND === "response" ? $response.body : null,
    result,
    notification,
    logs,
    error: error ?? null,
    startedAt,
    executionMs: Date.now() - startedAt,
  };
  const request = {
    url: `${DEV_ORIGIN}/report`,
    headers: { "Content-Type": "application/json" },
    body: encodeReport(report),
    timeout: REPORT_TIMEOUT_SECONDS,
  };
  $httpClient.post(request, () => surgeDone(result));
}

const recordingConsole = {
  log: (...args) => {
    logs.push(args.map(String).join(" "));
    console.log(...args);
  },
};

const recordingNotification = {
  post: (...args) => {
    notification = args.slice(0, 3);
    $notification.post(...args);
  },
};

$httpClient.get({ url: `${DEV_ORIGIN}/spotify.${KIND}.js?t=${Date.now()}`, timeout: 2 }, (error, response, code) => {
  if (error || response.status !== 200) {
    console.log(`dev server unreachable: ${error ?? response.status}`);
    surgeDone({});
    return;
  }

  startedAt = Date.now();
  try {
    new Function("$done", "$notification", "console", code)((result = {}) => finish(result), recordingNotification, recordingConsole);
  } catch (thrown) {
    finish({}, String((thrown && thrown.stack) || thrown));
  }
  if (!finished) finish({}, "script returned without calling $done");
});
