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
for (const file of files) {
  const report = parseReport(fs.readFileSync(`${SAMPLES_DIR}/${file}`, "utf8"));
  const comparison = compareWithReport(scriptPath(scriptDir, report.kind), report);
  if (!comparison.same) failures++;
  console.log(`${comparison.same ? "same" : "DIFF"}  ${file}`);
}
console.log(failures ? `${failures} of ${files.length} sample(s) differ` : `all ${files.length} samples identical`);
process.exitCode = failures ? 1 : 0;
