// Replays device samples saved by the dev server (samples/*.json) through a script and compares
// with what the device produced. Default: the current dist build. Pass another directory, such as ../release, to check that build.
// Usage: npm run replay [-- <script dir>]
import fs from "node:fs";
import { compareWithReport, parseReport, scriptPath } from "./sandbox.mjs";

const [scriptDir = "dist"] = process.argv.slice(2);
const SAMPLES_DIR = "samples";
const files = fs.existsSync(SAMPLES_DIR) ? fs.readdirSync(SAMPLES_DIR).filter((file) => file.endsWith(".json")).sort() : [];

if (files.length === 0) {
  console.log("no samples, run npm run dev and use the app first");
  process.exit(0);
}

let failures = 0;
let skipped = 0;
for (const file of files) {
  const report = parseReport(fs.readFileSync(`${SAMPLES_DIR}/${file}`, "utf8"));
  // The dev loader cannot read a request body (Surge hands it $request.body as null), so such a run cannot be replayed.
  if (report.kind === "request" && !report.body) {
    skipped++;
    continue;
  }
  const comparison = compareWithReport(scriptPath(scriptDir, report.kind), report);
  if (!comparison.same) failures++;
  console.log(`${comparison.same ? "same" : "DIFF"}  ${file}`);
}
const replayed = files.length - skipped;
if (skipped) console.log(`skipped ${skipped} request sample(s) without a body`);
console.log(failures ? `${failures} of ${replayed} sample(s) differ` : `all ${replayed} samples identical`);
process.exitCode = failures ? 1 : 0;
