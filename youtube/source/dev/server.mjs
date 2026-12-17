// Real-device dev server. See README "Real-device testing".
//   - Rebuilds dist/youtube.{request,response}.js on every source change.
//   - Serves the dev module, the loaders and the latest bundles to Surge.
//   - Receives one report per script run, prints a summary line, saves it to samples/,
//     and replays it through the upstream script to check the result is the same.
import esbuild from "esbuild";
import fs from "node:fs";
import http from "node:http";
import os from "node:os";
import { bundleOptions, SCRIPT_NAMES } from "../build.mjs";
import { compareWithReport, parseReport } from "../test/sandbox.mjs";

const PORT = Number(process.env.PORT ?? 8787);
const HOST = process.env.DEV_HOST ?? lanAddress();
const ORIGIN = `http://${HOST}:${PORT}`;
const UPSTREAM_SCRIPT_DIR = "../Script/Youtube";
const SAMPLES_DIR = "samples";
const LOADER_TEMPLATE = fs.readFileSync(new URL("./loader.js", import.meta.url), "utf8");
const MODULE_TEMPLATE = fs.readFileSync(new URL("./YouTube.Dev.sgmodule", import.meta.url), "utf8");

const color = (code) => (text) => `\x1b[${code}m${text}\x1b[0m`;
const red = color(31);
const green = color(32);
const yellow = color(33);
const dim = color(2);

function lanAddress() {
  const candidates = Object.entries(os.networkInterfaces())
    .sort(([a], [b]) => (a === "en0" ? -1 : b === "en0" ? 1 : 0))
    .flatMap(([, addresses]) => addresses ?? [])
    .filter((address) => address.family === "IPv4" && !address.internal);
  return candidates[0]?.address ?? "127.0.0.1";
}

function timestamp() {
  return new Date().toTimeString().slice(0, 8);
}

function devModule() {
  return MODULE_TEMPLATE.replaceAll("__DEV_ORIGIN__", ORIGIN);
}

function loader(kind) {
  return LOADER_TEMPLATE.replace("__DEV_ORIGIN__", ORIGIN).replace("__KIND__", kind);
}

function endpointOf(report) {
  if (report.kind === "request") return "initplayback";
  return new URL(report.url).pathname.replace("/youtubei/v1/", "");
}

function describeOutcome(report) {
  const { result } = report;
  if (result?.response) return `synthetic ${result.response.status}`;
  if (result?.body) return `modified ${kilobytes(report.body)} -> ${kilobytes(result.body)}`;
  if (result?.headers) return "headers rewritten";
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
  const sampleFile = saveSample(report, text);
  const comparison = compareWithReport(`${UPSTREAM_SCRIPT_DIR}/youtube.${report.kind}.js`, report);

  const verdict = comparison.same ? green("upstream=same") : yellow("upstream=DIFF");
  const fields = [dim(timestamp()), report.kind.padEnd(8), endpointOf(report).padEnd(22), `${report.executionMs}ms`.padStart(6), describeOutcome(report).padEnd(34), verdict];
  console.log(fields.join("  "));

  if (report.error) console.log(red(`  error: ${report.error}`));
  for (const line of report.logs ?? []) console.log(dim(`  log: ${line}`));
  if (report.notification) console.log(dim(`  notify: ${report.notification.join(" | ")}`));
  if (!comparison.same) {
    console.log(dim(`  sample: ${sampleFile}`));
    console.log(dim(`  upstream: ${comparison.localResult.slice(0, 200)}`));
    console.log(dim(`  device:   ${comparison.deviceResult.slice(0, 200)}`));
  }
}

function send(response, status, contentType, body) {
  response.writeHead(status, { "Content-Type": contentType, "Cache-Control": "no-store" });
  response.end(body);
}

const routes = [
  [/^\/YouTube\.Dev\.sgmodule$/, () => ["text/plain; charset=utf-8", devModule()]],
  [/^\/loader\/(request|response)\.js$/, (match) => ["application/javascript", loader(match[1])]],
  [/^\/youtube\.(request|response)\.js$/, (match) => ["application/javascript", fs.readFileSync(`dist/youtube.${match[1]}.js`)]],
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

for (const name of SCRIPT_NAMES) {
  const reportBuild = {
    name: "report-build",
    setup(build) {
      build.onEnd((result) => {
        const status = result.errors.length ? red(`${result.errors.length} error(s)`) : green("ok");
        console.log(`${dim(timestamp())}  build    youtube.${name}.js ${status}`);
      });
    },
  };
  const context = await esbuild.context({ ...bundleOptions(name), logLevel: "error", plugins: [reportBuild] });
  await context.watch();
}

server.listen(PORT, "0.0.0.0", () => {
  console.log(`Dev server: ${ORIGIN}`);
  console.log(`Install in Surge: ${ORIGIN}/YouTube.Dev.sgmodule (disable the upstream YouTube module first)`);
});
