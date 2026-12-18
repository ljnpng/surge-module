// Research capture server. See README "Research capture".
//   - Serves the capture module and its pass-through loaders to Surge.
//   - Receives one report per request and per response, pairs them, and saves each exchange
//     as one JSON file in ../research/captures/.
// Surge gives a request and its response no shared id, so a response is paired with the oldest
// unanswered request that has the same method and URL. Identical requests in flight at the
// same time can therefore swap responses.
import fs from "node:fs";
import http from "node:http";
import { lanAddress } from "./lan.mjs";

const PORT = Number(process.env.PORT ?? 8789);
const HOST = process.env.DEV_HOST ?? lanAddress();
const ORIGIN = `http://${HOST}:${PORT}`;
const CAPTURES_DIR = new URL(`../../research/captures/${captureSubdirectory()}`, import.meta.url);
const LOADER_TEMPLATE = fs.readFileSync(new URL("./capture.js", import.meta.url), "utf8");
const MODULE_TEMPLATE = fs.readFileSync(new URL("./Spotify.Capture.sgmodule", import.meta.url), "utf8");
const PAIRING_WINDOW_MS = 120_000;

/** `--dir <name>` saves into captures/<name>/, so each flow of a session can be kept apart. */
function captureSubdirectory() {
  const index = process.argv.indexOf("--dir");
  return index === -1 ? "" : `${process.argv[index + 1].replace(/[^\w.-]/g, "-")}/`;
}

const dim = (text) => `\x1b[2m${text}\x1b[0m`;
const red = (text) => `\x1b[31m${text}\x1b[0m`;

/** Unanswered requests by "METHOD url", oldest first. */
const pendingRequests = new Map();
let exchangeCount = 0;

function bodySize(body) {
  if (body == null) return 0;
  if (typeof body === "string") return Buffer.byteLength(body);
  return Buffer.from(body.$bytes, "base64").length;
}

function exchangeFile(report) {
  const { host, pathname } = new URL(report.url);
  const slug = pathname.split("/").filter(Boolean).slice(0, 3).join("_").replace(/[^\w.-]/g, "-").slice(0, 60);
  const time = new Date(report.at).toISOString().replace(/[:.]/g, "-");
  exchangeCount += 1;
  return new URL(`${time}-${String(exchangeCount).padStart(5, "0")}-${host}-${slug}.json`, CAPTURES_DIR);
}

function save(entry) {
  fs.writeFileSync(entry.file, JSON.stringify(entry.exchange, null, 2));
}

function takePendingRequest(key, at) {
  const queue = pendingRequests.get(key) ?? [];
  while (queue.length && at - queue[0].exchange.startedAt > PAIRING_WINDOW_MS) queue.shift();
  const entry = queue.shift();
  if (!queue.length) pendingRequests.delete(key);
  return entry;
}

function recordRequest(report) {
  const exchange = {
    method: report.method,
    url: report.url,
    startedAt: report.at,
    request: { headers: report.requestHeaders, body: report.body },
    response: null,
  };
  const entry = { file: exchangeFile(report), exchange };
  save(entry);

  const key = `${report.method} ${report.url}`;
  pendingRequests.set(key, [...(pendingRequests.get(key) ?? []), entry]);
}

function recordResponse(report) {
  const key = `${report.method} ${report.url}`;
  const entry = takePendingRequest(key, report.at) ?? {
    file: exchangeFile(report),
    exchange: { method: report.method, url: report.url, startedAt: report.at, request: { headers: report.requestHeaders, body: null, missing: true } },
  };
  entry.exchange.response = { status: report.status, headers: report.responseHeaders, body: report.body, receivedAt: report.at };
  entry.exchange.durationMs = report.at - entry.exchange.startedAt;
  save(entry);

  const { host, pathname } = new URL(report.url);
  const sizes = `${bodySize(entry.exchange.request.body)}B -> ${bodySize(report.body)}B`;
  const fields = [dim(new Date().toTimeString().slice(0, 8)), report.method.padEnd(6), String(report.status).padEnd(4), `${host}${pathname}`.slice(0, 90).padEnd(90), sizes];
  console.log(fields.join("  "));
}

function handleCapture(text) {
  const report = JSON.parse(text);
  if (report.kind === "request") recordRequest(report);
  else recordResponse(report);
}

function send(response, status, contentType, body) {
  response.writeHead(status, { "Content-Type": contentType, "Cache-Control": "no-store" });
  response.end(body);
}

const routes = [
  [/^\/Spotify\.Capture\.sgmodule$/, () => ["text/plain; charset=utf-8", MODULE_TEMPLATE.replaceAll("__CAPTURE_ORIGIN__", ORIGIN)]],
  [/^\/capture\/(request|response)\.js$/, (match) => ["application/javascript", LOADER_TEMPLATE.replace("__CAPTURE_ORIGIN__", ORIGIN).replace("__KIND__", match[1])]],
];

const server = http.createServer((request, response) => {
  const path = new URL(request.url, ORIGIN).pathname;

  if (request.method === "POST" && path === "/capture") {
    const chunks = [];
    request.on("data", (chunk) => chunks.push(chunk));
    request.on("end", () => {
      send(response, 204, "text/plain", "");
      try {
        handleCapture(Buffer.concat(chunks).toString("utf8"));
      } catch (error) {
        console.log(red(`bad capture: ${error.stack ?? error}`));
      }
    });
    return;
  }

  for (const [pattern, render] of routes) {
    const match = path.match(pattern);
    if (!match) continue;
    const [contentType, body] = render(match);
    return send(response, 200, contentType, body);
  }
  send(response, 404, "text/plain", "not found");
});

fs.mkdirSync(CAPTURES_DIR, { recursive: true });
server.listen(PORT, "0.0.0.0", () => {
  console.log(`Capture server: ${ORIGIN}`);
  console.log(`Install in Surge: ${ORIGIN}/Spotify.Capture.sgmodule (disable Spotify Enhance (Dev) first)`);
  console.log(`Saving to ${CAPTURES_DIR.pathname}`);
});
