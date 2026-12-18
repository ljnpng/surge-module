// Lists the captures whose request or response body contains any of the given strings.
// Usage: npm run find -- [--dir <name>] <text>...
// Bodies are searched as Latin-1 text, so plain strings inside protobuf and JSON bodies match.
// It prints the match count per side, endpoint paths and file names only, never header or body content.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const CAPTURES_ROOT = fileURLToPath(new URL("../../research/captures/", import.meta.url));

function parseArguments(argv) {
  const dirIndex = argv.indexOf("--dir");
  if (dirIndex === -1) return { directory: "", needles: argv };

  const needles = argv.filter((_, index) => index !== dirIndex && index !== dirIndex + 1);
  return { directory: argv[dirIndex + 1], needles };
}

function* captureFiles(directory) {
  for (const entry of fs.readdirSync(directory, { withFileTypes: true })) {
    const file = path.join(directory, entry.name);
    if (entry.isDirectory()) yield* captureFiles(file);
    else if (entry.name.endsWith(".json")) yield file;
  }
}

function bodyText(body) {
  return body?.$bytes ? Buffer.from(body.$bytes, "base64").toString("latin1") : "";
}

const { directory, needles } = parseArguments(process.argv.slice(2));
if (needles.length === 0) {
  console.log("usage: npm run find -- [--dir <name>] <text>...");
  process.exit(1);
}

const matches = new Map(needles.map((needle) => [needle, []]));
for (const file of captureFiles(path.join(CAPTURES_ROOT, directory))) {
  const capture = JSON.parse(fs.readFileSync(file, "utf8"));
  const sides = { request: bodyText(capture.request?.body), response: bodyText(capture.response?.body) };

  for (const needle of needles) {
    const foundIn = Object.entries(sides)
      .map(([side, text]) => ({ side, count: text.split(needle).length - 1 }))
      .filter(({ count }) => count > 0)
      .map(({ side, count }) => `${side}(${count})`);
    if (foundIn.length === 0) continue;
    const endpoint = new URL(capture.url).pathname;
    matches.get(needle).push(`${foundIn.join("+").padEnd(24)} ${endpoint}  ${path.relative(CAPTURES_ROOT, file)}`);
  }
}

for (const [needle, lines] of matches) {
  console.log(`${needle}: ${lines.length} capture(s)`);
  for (const line of lines) console.log(`  ${line}`);
}
