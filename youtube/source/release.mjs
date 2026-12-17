// Builds the installable module: minified scripts plus an sgmodule whose
// script-path points at this repository's raw GitHub URLs.
import { build } from "esbuild";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { SCRIPT_NAMES, bundleOptions } from "./build.mjs";

const RELEASE_DIR = "../release";
const RAW_BASE = "https://raw.githubusercontent.com/ljnpng/surge-module/main/youtube/release";

await mkdir(RELEASE_DIR, { recursive: true });

for (const name of SCRIPT_NAMES) {
  await build({ ...bundleOptions(name), outfile: `${RELEASE_DIR}/youtube.${name}.js`, minify: true });
}

const devModule = await readFile("dev/YouTube.Dev.sgmodule", "utf8");
const releaseModule = devModule
  .replace("#!name=Youtube Enhance (Dev)", "#!name=Youtube Enhance")
  .replace("#!desc=Dev build served by __DEV_ORIGIN__", "#!desc=适用于 Youtube & Youtube Music")
  .replace(/__DEV_ORIGIN__\/loader\/(request|response)\.js/g, `${RAW_BASE}/youtube.$1.js`);

if (releaseModule.includes("__DEV_ORIGIN__")) throw new Error("dev template has an unreplaced __DEV_ORIGIN__");
await writeFile(`${RELEASE_DIR}/YouTube.Enhance.sgmodule`, releaseModule);
