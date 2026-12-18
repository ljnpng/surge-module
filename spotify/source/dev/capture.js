// Capture loader, installed by the capture module on every Spotify HTTP request and response
// (see dev/capture.mjs). It posts the exchange to the capture server and passes the traffic
// through unchanged. If the capture server is unreachable it gives up after a short timeout.
const CAPTURE_ORIGIN = "__CAPTURE_ORIGIN__";
const KIND = "__KIND__";
const REPORT_TIMEOUT_SECONDS = 1;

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

function encodeBody(body) {
  if (body == null) return null;
  if (typeof body === "string") return body;
  return { $bytes: toBase64(new Uint8Array(body.buffer ?? body, body.byteOffset ?? 0, body.byteLength)) };
}

const isResponse = KIND === "response";
const report = {
  kind: KIND,
  url: $request.url,
  method: $request.method,
  requestHeaders: $request.headers,
  status: isResponse ? $response.status : null,
  responseHeaders: isResponse ? $response.headers : null,
  body: encodeBody(isResponse ? $response.body : $request.body),
  at: Date.now(),
};

let encoded;
try {
  encoded = JSON.stringify(report);
} catch (error) {
  console.log(`capture: cannot encode ${report.url}: ${error}`);
  $done({});
}

if (encoded) {
  const request = {
    url: `${CAPTURE_ORIGIN}/capture`,
    headers: { "Content-Type": "application/json" },
    body: encoded,
    timeout: REPORT_TIMEOUT_SECONDS,
  };
  $httpClient.post(request, () => $done({}));
}
