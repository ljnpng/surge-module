import { build } from "esbuild";

for (const name of ["request", "response"]) {
  await build({
    entryPoints: [`src/${name}/index.ts`],
    outfile: `dist/youtube.${name}.js`,
    bundle: true,
    format: "iife",
    target: "es2020",
    legalComments: "none",
  });
}
