// Real-device dev server. See README "Real-device testing".
//   - Rebuilds dist/spotify.{request,response}.js on every source change, and regenerates src/gen when proto/ changes.
//   - Serves the dev module, the loaders and the latest bundles to Surge.
//   - Receives one report per script run, prints a summary line and saves it to samples/.
import { execSync } from "node:child_process";
import esbuild from "esbuild";
import fs from "node:fs";
import http from "node:http";
import { bundleOptions, SCRIPT_NAMES } from "../build.mjs";
import { parseReport } from "../test/sandbox.mjs";
import { lanAddress } from "./lan.mjs";

const PORT = Number(process.env.PORT ?? 8788);
const HOST = process.env.DEV_HOST ?? lanAddress();
const ORIGIN = `http://${HOST}:${PORT}`;
const SAMPLES_DIR = "samples";

const color = (code) => (text) => `\x1b[${code}m${text}\x1b[0m`;
const red = color(31);
const green = color(32);
const dim = color(2);

function timestamp() {
  return new Date().toTimeString().slice(0, 8);
}

// The module and the loader are read on every request, so edits reach Surge without restarting the server.
function devModule() {
  return fs.readFileSync(new URL("./Spotify.Dev.sgmodule", import.meta.url), "utf8").replaceAll("__DEV_ORIGIN__", ORIGIN);
}

function loader(kind) {
  return fs.readFileSync(new URL("./loader.js", import.meta.url), "utf8").replace("__DEV_ORIGIN__", ORIGIN).replace("__KIND__", kind);
}

function endpointOf(report) {
  const path = new URL(report.url).pathname;
  return path.split("/").slice(1, 4).join("/");
}

function describeOutcome(report) {
  const { result } = report;
  if (result?.headers) return "headers rewritten";
  if (result?.body) return `modified ${kilobytes(report.body)} -> ${kilobytes(result.body)}`;
  return "passthrough";
}

function kilobytes(bytes) {
  return bytes ? `${(bytes.length / 1024).toFixed(1)}KB` : "0KB";
}

function saveSample(report, text) {
  fs.mkdirSync(SAMPLES_DIR, { recursive: true });
  const time = new Date().toISOString().replace(/[:.]/g, "-");
  const file = `${SAMPLES_DIR}/${time}-${report.kind}-${endpointOf(report).replace(/\//g, "_")}.json`;
  fs.writeFileSync(file, text);
  return file;
}

function handleReport(text) {
  const report = parseReport(text);
  saveSample(report, text);
  const fields = [dim(timestamp()), report.kind.padEnd(8), endpointOf(report).padEnd(34), `${report.executionMs}ms`.padStart(6), describeOutcome(report)];
  console.log(fields.join("  "));

  if (report.error) console.log(red(`  error: ${report.error}`));
  for (const line of report.logs ?? []) console.log(dim(`  log: ${line}`));
  if (report.notification) console.log(dim(`  notify: ${report.notification.join(" | ")}`));
}

function send(response, status, contentType, body) {
  response.writeHead(status, { "Content-Type": contentType, "Cache-Control": "no-store" });
  response.end(body);
}

const SCRIPT_NAME_PATTERN = SCRIPT_NAMES.join("|");
const routes = [
  [/^\/Spotify\.Dev\.sgmodule$/, () => ["text/plain; charset=utf-8", devModule()]],
  [new RegExp(`^/loader/(${SCRIPT_NAME_PATTERN})\\.js$`), (match) => ["application/javascript", loader(match[1])]],
  [new RegExp(`^/spotify\\.(${SCRIPT_NAME_PATTERN})\\.js$`), (match) => ["application/javascript", fs.readFileSync(`dist/spotify.${match[1]}.js`)]],
];

const server = http.createServer((request, response) => {
  const path = new URL(request.url, ORIGIN).pathname;

  if (request.method === "POST" && path === "/report") {
    const chunks = [];
    request.on("data", (chunk) => chunks.push(chunk));
    request.on("end", () => {
      send(response, 204, "text/plain", "");
      try {
        handleReport(Buffer.concat(chunks).toString("utf8"));
      } catch (error) {
        console.log(red(`bad report: ${error.stack ?? error}`));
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

const buildContexts = [];

for (const name of SCRIPT_NAMES) {
  const reportBuild = {
    name: "report-build",
    setup(build) {
      build.onEnd((result) => {
        const status = result.errors.length ? red(`${result.errors.length} error(s)`) : green("ok");
        console.log(`${dim(timestamp())}  build    spotify.${name}.js ${status}`);
      });
    },
  };
  const context = await esbuild.context({ ...bundleOptions(name), logLevel: "error", plugins: [reportBuild] });
  await context.watch();
  buildContexts.push(context);
}

function regenerateProtoCode() {
  try {
    execSync("npm run -s gen", { stdio: "pipe" });
    console.log(`${dim(timestamp())}  gen      src/gen ${green("ok")}`);
  } catch (error) {
    console.log(`${dim(timestamp())}  gen      src/gen ${red("failed")}\n${error.stderr ?? error}`);
    return;
  }
  for (const context of buildContexts) context.rebuild().catch(() => {});
}

let protoChangeTimer;
fs.watch("proto", { recursive: true }, (_event, file) => {
  if (!file?.endsWith(".proto")) return;
  clearTimeout(protoChangeTimer);
  protoChangeTimer = setTimeout(regenerateProtoCode, 200);
});

server.listen(PORT, "0.0.0.0", () => {
  console.log(`Dev server: ${ORIGIN}`);
  console.log(`Install in Surge: ${ORIGIN}/Spotify.Dev.sgmodule (disable any other Spotify module first)`);
});
