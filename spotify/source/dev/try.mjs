// Runs the built response script on captured responses, in the same sandbox as the tests and replay.
// A capture whose URL the request pattern matches first goes through the request script, and the response
// script sees the headers it returns.
// Usage: npm run try -- [--dir <name>] [--build <script dir>] [--all] <capture file, glob or substring>...
// A capture is a file path, a glob, or a substring of a file name under ../research/captures/<dir>/.
// Captures whose URL the response pattern does not match are skipped unless --all is passed. The pattern
// comes from the .sgmodule in the build directory (../release), or from dev/Spotify.Dev.sgmodule.
// The default build directory, dist/, is rebuilt first when it is missing or older than src/ or proto/.
// It prints the endpoint path, the outcome and the script's errors, logs and notifications, never headers or bodies.
import { execSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { parseReport, runScript, scriptPath } from "../test/sandbox.mjs";

const SOURCE_ROOT = fileURLToPath(new URL("../", import.meta.url));
const CAPTURES_ROOT = fileURLToPath(new URL("../../research/captures/", import.meta.url));
const DEFAULT_BUILD_DIR = "dist";
const BYTES_PER_KB = 1024;

function parseArguments(argv) {
  const options = { directory: "", buildDir: DEFAULT_BUILD_DIR, all: false, targets: [] };
  for (let index = 0; index < argv.length; index++) {
    const argument = argv[index];
    if (argument === "--dir") options.directory = argv[++index];
    else if (argument === "--build") options.buildDir = argv[++index];
    else if (argument === "--all") options.all = true;
    else options.targets.push(argument);
  }
  return options;
}

function newestModificationTime(directory) {
  return fs
    .readdirSync(directory, { recursive: true, withFileTypes: true })
    .filter((entry) => entry.isFile())
    .reduce((newest, entry) => Math.max(newest, fs.statSync(path.join(entry.parentPath, entry.name)).mtimeMs), 0);
}

function buildDistIfStale() {
  const script = scriptPath(path.join(SOURCE_ROOT, DEFAULT_BUILD_DIR), "response");
  const sourceTime = Math.max(newestModificationTime(path.join(SOURCE_ROOT, "proto")), newestModificationTime(path.join(SOURCE_ROOT, "src")));
  if (fs.existsSync(script) && fs.statSync(script).mtimeMs >= sourceTime) return;
  execSync("npm run build", { cwd: SOURCE_ROOT, stdio: ["ignore", "ignore", "inherit"] });
}

function scriptPattern(buildDir, kind) {
  const buildModule = fs.readdirSync(buildDir).find((name) => name.endsWith(".sgmodule"));
  const moduleFile = buildModule ? path.join(buildDir, buildModule) : path.join(SOURCE_ROOT, "dev/Spotify.Dev.sgmodule");
  const pattern = fs.readFileSync(moduleFile, "utf8").match(new RegExp(`type=http-${kind},pattern=(\\S+?),requires-body`))?.[1];
  if (!pattern && kind === "response") throw new Error(`cannot find the response pattern in ${moduleFile}`);
  return pattern ? new RegExp(pattern) : undefined;
}

/** The headers the request script hands on, or the captured ones when no request script matches the URL. */
function requestScriptHeaders(buildDir, pattern, capture) {
  const headers = capture.request?.headers;
  if (!pattern?.test(capture.url)) return headers;
  const { result } = runScript(scriptPath(buildDir, "request"), {
    kind: "request",
    url: capture.url,
    method: capture.method,
    headers,
    body: capture.request?.body ?? undefined,
    now: capture.startedAt,
  });
  return result?.headers ?? headers;
}

function captureFiles(directory, targets) {
  const all = fs.readdirSync(directory, { recursive: true }).filter((name) => name.endsWith(".json"));
  const files = new Set();
  for (const target of targets) {
    if (fs.existsSync(target) && fs.statSync(target).isFile()) files.add(path.resolve(target));
    else if (/[*?[]/.test(target)) for (const name of fs.globSync(target, { cwd: directory })) files.add(path.join(directory, name));
    else for (const name of all.filter((name) => name.includes(target))) files.add(path.join(directory, name));
  }
  return [...files].sort();
}

function kilobytes(byteLength) {
  return `${(byteLength / BYTES_PER_KB).toFixed(1)} KB`;
}

function outcome(input, result) {
  if (typeof result === "string") return result;
  if (!result?.body) return "passthrough";
  if (input && Buffer.compare(Buffer.from(input), Buffer.from(result.body)) === 0) return "passthrough (same body)";
  return `modified ${kilobytes(input?.length ?? 0)} -> ${kilobytes(result.body.length)}`;
}

const { directory, buildDir, all, targets } = parseArguments(process.argv.slice(2));
if (targets.length === 0) {
  console.log("usage: npm run try -- [--dir <name>] [--build <script dir>] [--all] <capture file, glob or substring>...");
  process.exit(1);
}

if (buildDir === DEFAULT_BUILD_DIR) buildDistIfStale();
const script = scriptPath(buildDir, "response");
const pattern = scriptPattern(buildDir, "response");
const requestPattern = scriptPattern(buildDir, "request");
const capturesDir = path.join(CAPTURES_ROOT, directory);
const files = captureFiles(capturesDir, targets);
if (files.length === 0) console.log("no capture matches");

let skipped = 0;
for (const file of files) {
  const capture = parseReport(fs.readFileSync(file, "utf8"));
  if (!all && !pattern.test(capture.url)) {
    skipped++;
    continue;
  }

  const endpoint = new URL(capture.url).pathname;
  const relativeFile = path.relative(capturesDir, file);
  if (!capture.response) {
    console.log(`${endpoint}  no response  ${relativeFile}`);
    continue;
  }

  const input = capture.response.body ?? undefined;
  const headers = requestScriptHeaders(buildDir, requestPattern, capture);
  const { result, notification, logs } = runScript(script, {
    kind: "response",
    url: capture.url,
    method: capture.method,
    headers,
    status: capture.response.status,
    body: input,
    now: capture.startedAt,
  });

  const marked = headers === capture.request?.headers ? "" : "  (request script rewrote the headers)";
  console.log(`${endpoint}  ${capture.response.status}  ${outcome(input, result)}${marked}  ${relativeFile}`);
  for (const line of logs) console.log(`  log: ${line}`);
  if (notification) console.log(`  notification: ${notification.join(" | ")}`);
}
if (skipped) console.log(`skipped ${skipped} capture(s) the response pattern does not match (pass --all to run them)`);
