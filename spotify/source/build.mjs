import { build } from "esbuild";
import { fileURLToPath } from "node:url";

export const SCRIPT_NAMES = ["request", "response"];

export function bundleOptions(name) {
  return {
    entryPoints: [`src/${name}/index.ts`],
    outfile: `dist/spotify.${name}.js`,
    bundle: true,
    format: "iife",
    target: "es2020",
    legalComments: "none",
  };
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  for (const name of SCRIPT_NAMES) await build(bundleOptions(name));
}
