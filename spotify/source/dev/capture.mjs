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
const PAIRING_WINDOW_MS = 120_000;

/** `--dir <name>` saves into captures/<name>/, so each flow of a session can be kept apart. */
function captureSubdirectory() {
  const index = process.argv.indexOf("--dir");
  return index === -1 ? "" : `${process.argv[index + 1].replace(/[^\w.-]/g, "-")}/`;
}

// Surge runs only one response script per request and the capture script wins, so paths the
// Enhance module rewrites must be left out of the capture pattern to observe the rewritten flow.
const CAPTURE_PATTERN_ROOT = String.raw`pattern=^https:\/\/[^\/]+\.spotify\.com(:\d+)?\/`;
const REGEX_METACHARACTERS = new Set([..."^$.*+?()[]{}|"]);

/** `--exclude <prefix,...>` lists path prefixes below the host root that the capture module skips. */
function excludeOption() {
  const index = process.argv.indexOf("--exclude");
  if (index === -1) return [];
  return process.argv[index + 1].split(",").map((prefix) => prefix.trim().replace(/^\//, "")).filter(Boolean);
}

/** The literal leading part of each path alternative in the dev module's response pattern. */
function devRewrittenPrefixes() {
  const module = fs.readFileSync(new URL("./Spotify.Dev.sgmodule", import.meta.url), "utf8");
  const pattern = module.match(/type=http-response,pattern=(\S+?),requires-body/)?.[1];
  const paths = pattern?.match(/\\\/\(([^()]*)\)\(\\\?\|\$\)$/)?.[1];
  if (!paths) throw new Error("cannot find the path group in the response pattern of Spotify.Dev.sgmodule");
  return splitTopLevelAlternatives(paths).map(literalPrefix);
}

function splitTopLevelAlternatives(regex) {
  const alternatives = [""];
  let depth = 0;
  for (let i = 0; i < regex.length; i++) {
    const char = regex[i];
    if (char === "\\") {
      alternatives[alternatives.length - 1] += char + regex[++i];
      continue;
    }
    if (char === "(" || char === "[") depth++;
    if (char === ")" || char === "]") depth--;
    if (char === "|" && depth === 0) {
      alternatives.push("");
      continue;
    }
    alternatives[alternatives.length - 1] += char;
  }
  return alternatives;
}

/** Unescapes a regex up to its first unescaped metacharacter, e.g. `scrollsita\/v1\/scroll\/[^?\/]+` -> `scrollsita/v1/scroll/`. */
function literalPrefix(regex) {
  let prefix = "";
  for (let i = 0; i < regex.length; i++) {
    if (regex[i] === "\\") {
      prefix += regex[++i];
      continue;
    }
    if (REGEX_METACHARACTERS.has(regex[i])) break;
    prefix += regex[i];
  }
  return prefix;
}

function escapeForPattern(text) {
  return text.replace(/[\\^$.*+?()[\]{}|\/]/g, "\\$&");
}

function excludedPrefixes() {
  const prefixes = excludeOption();
  if (process.argv.includes("--exclude-dev")) prefixes.push(...devRewrittenPrefixes());
  return [...new Set(prefixes)];
}

// Read on every request, like the dev module, so template and dev pattern edits apply without a restart.
function captureModule() {
  const template = fs.readFileSync(new URL("./Spotify.Capture.sgmodule", import.meta.url), "utf8").replaceAll("__CAPTURE_ORIGIN__", ORIGIN);
  const prefixes = excludedPrefixes();
  if (!prefixes.length) return template;
  if (!template.includes(CAPTURE_PATTERN_ROOT)) throw new Error(`Spotify.Capture.sgmodule no longer contains ${CAPTURE_PATTERN_ROOT}`);

  const lookahead = `(?!${prefixes.map(escapeForPattern).join("|")})`;
  return template.replaceAll(CAPTURE_PATTERN_ROOT, `${CAPTURE_PATTERN_ROOT}${lookahead}`);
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
  [/^\/Spotify\.Capture\.sgmodule$/, () => ["text/plain; charset=utf-8", captureModule()]],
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
  const prefixes = excludedPrefixes();
  if (prefixes.length) console.log(`Not capturing paths starting with: ${prefixes.join(", ")}`);
});
