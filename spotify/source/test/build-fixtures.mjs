// Bundles the fixture generator and body inspector, then writes dist/test/fixtures.json.
import { build } from "esbuild";
import { execFileSync } from "node:child_process";
import fs from "node:fs";

fs.mkdirSync("dist/test", { recursive: true });
await build({ entryPoints: ["test/fixtures.ts"], outfile: "dist/test/fixtures.cjs", bundle: true, platform: "node", logLevel: "warning" });
await build({ entryPoints: ["test/inspect.ts"], outfile: "dist/test/inspect.cjs", bundle: true, platform: "node", format: "cjs", logLevel: "warning" });
fs.writeFileSync("dist/test/fixtures.json", execFileSync("node", ["dist/test/fixtures.cjs"]));
