// Scenario tests: runs the built request and response scripts on synthetic bodies for each live route and checks the result.
// Usage: npm test
import fs from "node:fs";
import { createRequire } from "node:module";
import { describeResult, runScript, scriptPath } from "./sandbox.mjs";

const require = createRequire(import.meta.url);
const { browseFields, nebulaFields, planFields, scrollFields, subscriptionPageFields } = require("../dist/test/inspect.cjs");
const [scriptDir = "dist"] = process.argv.slice(2);
const fixtures = JSON.parse(fs.readFileSync(new URL("../dist/test/fixtures.json", import.meta.url)));

const SPCLIENT = "https://spclient.wg.spotify.com/";
const GEW_SPCLIENT = "https://gew1-spclient.spotify.com:443/";
const NEBULA = GEW_SPCLIENT + "nebula/v1/configuration/attributes";
const PLAN_ROW = SPCLIENT + "pam-view-service/v1/GetPremiumPlanRow?locale=en";
const BADGE = GEW_SPCLIENT + "pam-view-service/spotify.pam.v2.PamViewService/GetYourPremiumBadge";
const PLAN_PAGE = GEW_SPCLIENT + "subscription-view-service/v1/getpage";
const PAGE_REQUEST_HEADERS = { "content-type": "application/x-protobuf" };
const YOUR_PREMIUM_PAGE_HEADERS = { ...PAGE_REQUEST_HEADERS, "x-enhance-page": "your-premium" };
const BROWSE = SPCLIENT + "browsita/v1/browse?timezone=America/Chicago";
const SCROLL = GEW_SPCLIENT + "scrollsita/v1/scroll/spotify:track:4EoJ151oQ5jY48z4RhSE96?is_tablet=false&timezone=America/Chicago";
const PREMIUM_PLAN = { planName: "Spotify Premium", planColor: "#FFD2D7" };
const DEFAULT_NOW = Date.UTC(2026, 11, 17, 8, 0, 0);
// 2026-01-31 local time: one month later overflows into March, which the end date must follow.
const MONTH_END = new Date(2026, 0, 31, 12, 0, 0).getTime();
const MONTH_END_PLUS_ONE_MONTH = new Date(2026, 2, 3, 12, 0, 0).toISOString().split(".")[0] + "Z";
const PASSTHROUGH = "{}";
// Premium values, plus free-account keys the Premium set does not name, which must survive.
const NEBULA_PREMIUM_ATTRIBUTES = { type: "premium", ads: false, "on-demand": true, shuffle: false, "smart-shuffle": "AVAILABLE", "player-license": "premium", country: "US", radio: true, "capping-bar-threshold": "3601", "payments-cycle-start": "1734400000000" };

const scenarios = [
  { name: "nebula gets Premium attributes, keeps the rest", url: NEBULA, method: "GET", body: "nebula", nebula: { attributes: NEBULA_PREMIUM_ATTRIBUTES, unknownBytes: 19 } },
  { name: "nebula end date one month ahead", url: NEBULA, method: "GET", body: "nebula", now: MONTH_END, nebula: { attributes: { "subscription-enddate": MONTH_END_PLUS_ONE_MONTH, "product-expiry": MONTH_END_PLUS_ONE_MONTH } } },
  { name: "nebula without attributes", url: NEBULA, method: "GET", body: "nebulaNoAttributes", expected: PASSTHROUGH },
  { name: "nebula status 304", url: NEBULA, method: "GET", body: "nebula", status: 304, expected: PASSTHROUGH },
  { name: "nebula with the wrong method", url: NEBULA, method: "POST", body: "nebula", expected: PASSTHROUGH, notifies: true },
  { name: "plan row renamed, other fields kept", url: PLAN_ROW, method: "GET", body: "planRow", plan: { ...PREMIUM_PLAN, planTitle: "Spotify Premium", action: { label: "See available plans" }, planKind: 2, unknownBytes: 20 } },
  { name: "badge renamed, other fields kept", url: BADGE, method: "POST", body: "badge", plan: { ...PREMIUM_PLAN, planKind: 2, framed: false } },
  { name: "badge in a gRPC frame keeps it", url: BADGE, method: "POST", body: "badgeFramed", plan: { ...PREMIUM_PLAN, planKind: 2, framed: true } },
  { name: "badge in a compressed frame", url: BADGE, method: "POST", body: "badgeCompressed", expected: PASSTHROUGH },
  { name: "plan page request gets the marker", kind: "request", url: PLAN_PAGE, method: "POST", headers: PAGE_REQUEST_HEADERS, body: "yourPremiumPageRequest", expected: JSON.stringify({ headers: YOUR_PREMIUM_PAGE_HEADERS }) },
  { name: "other account page request", kind: "request", url: PLAN_PAGE, method: "POST", body: "availablePlansPageRequest", expected: PASSTHROUGH },
  { name: "malformed page request", kind: "request", url: PLAN_PAGE, method: "POST", body: "truncatedPageRequest", expected: PASSTHROUGH },
  { name: "empty plan page gets a Premium page", url: PLAN_PAGE, headers: YOUR_PREMIUM_PAGE_HEADERS, method: "POST", body: "emptyPlanPage", planPage: { title: "Your plan", footers: ["Spotify Premium<br /><br />Premium Individual: ad-free music listening, play songs in any order, and download to listen offline."] } },
  { name: "plan page body left out by Surge", url: PLAN_PAGE, headers: YOUR_PREMIUM_PAGE_HEADERS, method: "POST", body: null, planPage: { title: "Your plan" } },
  { name: "empty page without the marker", url: PLAN_PAGE, headers: PAGE_REQUEST_HEADERS, method: "POST", body: null, expected: PASSTHROUGH },
  { name: "account page the server filled", url: PLAN_PAGE, headers: YOUR_PREMIUM_PAGE_HEADERS, method: "POST", body: "plansPage", expected: PASSTHROUGH },
  { name: "browse page loses its ad card, keeps the rest", url: BROWSE, method: "GET", body: "browseWithAd", browse: { sections: ["shortcuts", "discover"], unknownBytes: 21 } },
  { name: "browse page without an ad card", url: BROWSE, method: "GET", body: "browseWithoutAd", expected: PASSTHROUGH },
  { name: "Now Playing loses its ad card, keeps the rest", url: SCROLL, method: "GET", body: "scrollWithAd", scroll: { sections: ["lyrics", "artist"], unknownBytes: 9 } },
  { name: "Now Playing without an ad card", url: SCROLL, method: "GET", body: "scrollWithoutAd", expected: PASSTHROUGH },
];

/** Keys of `expected` whose value differs in `actual`. */
function mismatches(actual, expected) {
  return Object.entries(expected)
    .filter(([key, value]) => JSON.stringify(actual[key]) !== JSON.stringify(value))
    .map(([key, value]) => `${key}=${JSON.stringify(actual[key])}, want ${JSON.stringify(value)}`);
}

function check(scenario, result) {
  if (scenario.expected) return describeResult(result) === scenario.expected ? [] : ["result"];
  if (!result?.body) return ["no body"];

  const hex = Buffer.from(result.body).toString("hex");
  if (scenario.plan) return mismatches(planFields(scenario.url, hex), scenario.plan);
  if (scenario.browse) return mismatches(browseFields(hex), scenario.browse);
  if (scenario.scroll) return mismatches(scrollFields(hex), scenario.scroll);
  if (scenario.planPage) return mismatches(subscriptionPageFields(hex), scenario.planPage);

  const { attributes, unknownBytes } = nebulaFields(hex);
  const problems = mismatches(attributes, scenario.nebula.attributes);
  if (scenario.nebula.unknownBytes !== undefined && unknownBytes !== scenario.nebula.unknownBytes) problems.push(`unknownBytes=${unknownBytes}, want ${scenario.nebula.unknownBytes}`);
  return problems;
}

let failures = 0;
for (const scenario of scenarios) {
  const body = scenario.body === null ? undefined : Uint8Array.from(Buffer.from(fixtures[scenario.body], "hex"));
  const kind = scenario.kind ?? "response";
  const outcome = runScript(scriptPath(scriptDir, kind), { kind, url: scenario.url, method: scenario.method, headers: scenario.headers, status: scenario.status, body, now: scenario.now ?? DEFAULT_NOW });
  if (process.env.DEBUG) outcome.logs.forEach((line) => console.error("[log]", line));

  const problems = check(scenario, outcome.result);
  if (Boolean(outcome.notification) !== Boolean(scenario.notifies)) problems.push("notification");

  if (problems.length) failures++;
  const shown = describeResult(outcome.result);
  console.log(`${problems.length ? "FAIL" : "pass"}  ${scenario.name.padEnd(48)} ${shown.length > 60 ? shown.slice(0, 60) + "…" : shown}`);
  if (problems.length) console.log(`  ${problems.join("; ")}`);
}
console.log(failures ? `${failures} scenario(s) failed` : `all ${scenarios.length} scenarios pass`);
process.exitCode = failures ? 1 : 0;
