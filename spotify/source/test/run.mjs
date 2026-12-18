// Differential test: runs the upstream scripts and the rebuilt ones on the same scenarios and compares $done output.
// Usage: npm test (expects the upstream scripts in ../upstream).
import fs from "node:fs";
import { createRequire } from "node:module";
import { UPSTREAM_DIR, describeResult, runScript, scriptPath } from "./sandbox.mjs";

const require = createRequire(import.meta.url);
const { nebulaAttributeValues, planFields, unknownFieldBytes } = require("../dist/test/canon.cjs");
const [upstreamDir = UPSTREAM_DIR, newDir = "dist"] = process.argv.slice(2);
const fixtures = JSON.parse(fs.readFileSync(new URL("../dist/test/fixtures.json", import.meta.url)));

const SPCLIENT = "https://spclient.wg.spotify.com/";
const GEW_SPCLIENT = "https://gew1-spclient.spotify.com:443/";
const BOOTSTRAP = SPCLIENT + "bootstrap/v1/bootstrap";
const CUSTOMIZE = GEW_SPCLIENT + "user-customization-service/v1/customize";
const NEBULA = GEW_SPCLIENT + "nebula/v1/configuration/attributes";
const PLAN_ROW = GEW_SPCLIENT + "pam-view-service/v1/GetPremiumPlanRow?locale=en";
const BADGE = GEW_SPCLIENT + "pam-view-service/spotify.pam.v2.PamViewService/GetYourPremiumBadge";
const PREMIUM_PLAN = { planName: "Spotify Premium", planColor: "#FFD2D7" };
// 2026-01-31 local time: one month later overflows into March, exercising Date#setMonth.
const MONTH_END = new Date(2026, 0, 31, 12, 0, 0).getTime();
const PASSTHROUGH = "{}";
// Premium values, plus free-account keys the Premium set does not touch, which must survive.
const NEBULA_PREMIUM_ATTRIBUTES = { type: "premium", ads: false, "on-demand": true, shuffle: false, "smart-shuffle": "AVAILABLE", "player-license": "premium", country: "US", radio: true, "capping-bar-threshold": "3601" };

function run(file, kind, scenario) {
  const body = scenario.body ? Uint8Array.from(Buffer.from(fixtures[scenario.body], "hex")) : undefined;
  const outcome = runScript(file, { kind, url: scenario.url, method: scenario.method, status: scenario.status, body, now: scenario.now ?? Date.UTC(2026, 11, 17, 8, 0, 0) });
  if (process.env.DEBUG) outcome.logs.forEach((line) => console.error("[log]", line));
  return { out: describeResult(kind, scenario.url, outcome.result), raw: outcome.result, notification: outcome.notification };
}

const scenarios = [
  ["response", { name: "bootstrap", url: BOOTSTRAP, body: "bootstrap" }],
  ["response", { name: "bootstrap at month end", url: BOOTSTRAP, body: "bootstrap", now: MONTH_END }],
  ["response", { name: "bootstrap keeps unknown fields", url: BOOTSTRAP, body: "bootstrapWithUnknown", keepsUnknown: true }],
  ["response", { name: "customize", url: CUSTOMIZE, body: "customize" }],
  ["response", { name: "customize with no attributes", url: CUSTOMIZE, body: "customizeEmptyAttributes" }],
  ["response", { name: "status 304", url: CUSTOMIZE, body: "customize", status: 304 }],
  // Intentional differences: upstream throws where the response has no account attributes; this version passes it through.
  ["response", { name: "bootstrap attributes error", url: BOOTSTRAP, body: "bootstrapAttributesError", expected: PASSTHROUGH }],
  ["response", { name: "bootstrap ucs error", url: BOOTSTRAP, body: "bootstrapUcsError", expected: PASSTHROUGH }],
  ["response", { name: "customize error", url: CUSTOMIZE, body: "customizeError", expected: PASSTHROUGH }],
  // Upstream answers a mismatch with an undefined body, which Surge also treats as passthrough.
  ["response", { name: "GET is not patched", url: CUSTOMIZE, body: "customize", method: "GET", expected: PASSTHROUGH, notifies: true }],
  // Upstream has no nebula or pam-view-service route, so these scenarios check the rebuilt result only.
  ["response", { name: "nebula", url: NEBULA, body: "nebula", method: "GET", attributes: NEBULA_PREMIUM_ATTRIBUTES }],
  ["response", { name: "nebula empty body", url: NEBULA, body: "nebulaEmpty", method: "GET", expected: PASSTHROUGH }],
  ["response", { name: "nebula status 304", url: NEBULA, body: "nebula", method: "GET", status: 304, expected: PASSTHROUGH }],
  // The plan row keeps its action, plan kind and unknown fields; the badge keeps or omits its gRPC frame as received.
  ["response", { name: "plan row", url: PLAN_ROW, body: "planRow", method: "GET", plan: { ...PREMIUM_PLAN, planTitle: "Spotify Premium", action: { label: "See available plans" }, planKind: 1, unknownBytes: 20 } }],
  ["response", { name: "badge", url: BADGE, body: "badge", method: "POST", plan: { ...PREMIUM_PLAN, planKind: 1, framed: false } }],
  ["response", { name: "badge in a gRPC frame", url: BADGE, body: "badgeFramed", method: "POST", plan: { ...PREMIUM_PLAN, planKind: 1, framed: true } }],
  ["response", { name: "badge in a compressed frame", url: BADGE, body: "badgeCompressed", method: "POST", expected: PASSTHROUGH }],
  ["request", { name: "artist on iphone", url: GEW_SPCLIENT + "artistview/v1/artist/spotify:artist:1?platform=iphone&locale=en" }],
  ["request", { name: "album on iphone", url: SPCLIENT + "album-entity-view/v2/album/spotify:album:1?platform=iphone" }],
  ["request", { name: "album on ipad", url: SPCLIENT + "album-entity-view/v2/album/spotify:album:1?platform=ipad" }],
];

/** Keys of `expected` whose value differs in the patched nebula body. */
function attributeMismatches(raw, expected) {
  if (!raw?.body) return ["no body"];
  const actual = nebulaAttributeValues(Buffer.from(raw.body).toString("hex"));
  return Object.entries(expected)
    .filter(([key, value]) => actual[key] !== value)
    .map(([key, value]) => `${key}=${JSON.stringify(actual[key])}, want ${JSON.stringify(value)}`);
}

/** Keys of `expected` whose value differs in the patched plan row or badge. */
function planMismatches(url, raw, expected) {
  if (!raw?.body) return ["no body"];
  const actual = planFields(url, Buffer.from(raw.body).toString("hex"));
  return Object.entries(expected)
    .filter(([key, value]) => JSON.stringify(actual[key]) !== JSON.stringify(value))
    .map(([key, value]) => `${key}=${JSON.stringify(actual[key])}, want ${JSON.stringify(value)}`);
}

function resultMatches(scenario, upstream, rebuilt) {
  if (scenario.plan) return planMismatches(scenario.url, rebuilt.raw, scenario.plan).length === 0;
  if (scenario.attributes) return attributeMismatches(rebuilt.raw, scenario.attributes).length === 0;
  if (scenario.expected) return rebuilt.out === scenario.expected;
  return upstream.out === rebuilt.out;
}

let failures = 0;
for (const [kind, scenario] of scenarios) {
  const upstream = run(scriptPath(upstreamDir, kind), kind, scenario);
  const rebuilt = run(scriptPath(newDir, kind), kind, scenario);

  const problems = [];
  if (!resultMatches(scenario, upstream, rebuilt)) problems.push("result");
  if (Boolean(rebuilt.notification) !== Boolean(scenario.notifies)) problems.push("notification");
  if (scenario.keepsUnknown && !(unknownFieldBytes(scenario.url, Buffer.from(rebuilt.raw.body).toString("hex")) > 0)) problems.push("unknown fields dropped");

  if (problems.length) failures++;
  const shown = scenario.expected || scenario.attributes || scenario.plan ? rebuilt.out : upstream.out;
  const summary = shown.length > 90 ? shown.slice(0, 90) + "…" : shown;
  console.log(`${problems.length ? "DIFF" : "same"}  ${kind.padEnd(8)} ${scenario.name.padEnd(32)} ${summary}`);
  if (scenario.attributes && problems.length) console.log(`  attributes: ${attributeMismatches(rebuilt.raw, scenario.attributes).join("; ")}`);
  if (scenario.plan && problems.length) console.log(`  plan: ${planMismatches(scenario.url, rebuilt.raw, scenario.plan).join("; ")}`);
  if (problems.length) console.log(`  ${problems.join(", ")}\n  upstream: ${upstream.out.slice(0, 400)}\n  rebuilt:  ${rebuilt.out.slice(0, 400)}`);
}
console.log(failures ? `${failures} scenario(s) failed` : "all scenarios pass");
process.exitCode = failures ? 1 : 0;
