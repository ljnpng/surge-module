// Builds the installable module: minified scripts plus an sgmodule whose
// script-path points at this repository's raw GitHub URLs.
import { build } from "esbuild";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { SCRIPT_NAMES, bundleOptions } from "./build.mjs";

const RELEASE_DIR = "../release";
const RAW_BASE = "https://raw.githubusercontent.com/ljnpng/surge-module/main/spotify/release";

await mkdir(RELEASE_DIR, { recursive: true });

for (const name of SCRIPT_NAMES) {
  await build({ ...bundleOptions(name), outfile: `${RELEASE_DIR}/spotify.${name}.js`, minify: true });
}

const devModule = await readFile("dev/Spotify.Dev.sgmodule", "utf8");
const releaseModule = devModule
  .replace("#!name=Spotify Enhance (Dev)", "#!name=Spotify Enhance")
  .replace("#!desc=Dev build served by __DEV_ORIGIN__", "#!desc=去除播放广告，歌手和专辑按列表展示，关闭强制随机播放。音质不能设为极高。登录后再启用，然后重启 App")
  .replace(/__DEV_ORIGIN__\/loader\/(request|response)\.js/g, `${RAW_BASE}/spotify.$1.js`);

if (releaseModule.includes("__DEV_ORIGIN__")) throw new Error("dev template has an unreplaced __DEV_ORIGIN__");
await writeFile(`${RELEASE_DIR}/Spotify.Enhance.sgmodule`, releaseModule);
