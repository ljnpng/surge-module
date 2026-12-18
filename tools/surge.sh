#!/usr/bin/env bash
# Runs surge-cli against Surge on the iPhone. SURGE_REMOTE and SURGE_CLI_PASSWORD come from ~/.zshenv.
#
#   tools/surge.sh <surge-cli arguments>        for example: module list, module enable "<name>", reload
#   tools/surge.sh requests <regex> [seconds]   record requests whose URL matches for a while (default 15 s)
#
# Surge keeps only the last 50 finished requests, which an app launch overflows within seconds.
# `requests` therefore subscribes to new requests and polls their state until the time is up, so
# start it in the background before triggering the traffic.
set -euo pipefail

SURGE_CLI=/Applications/Surge.app/Contents/Applications/surge-cli
: "${SURGE_REMOTE:?set SURGE_REMOTE in ~/.zshenv}"
: "${SURGE_CLI_PASSWORD:?set SURGE_CLI_PASSWORD in ~/.zshenv}"
export SURGE_CLI_PASSWORD

surge() { "$SURGE_CLI" -r "$SURGE_REMOTE" "$@"; }

record_requests() {
  local pattern=$1 seconds=${2:-15}
  local work
  work=$(mktemp -d)
  trap 'kill "$watcher" 2>/dev/null; rm -rf "$work"' EXIT

  surge --raw watch request >"$work/created.jsonl" 2>/dev/null &
  watcher=$!

  local deadline=$((SECONDS + seconds))
  while ((SECONDS < deadline)); do
    surge --raw dump active >>"$work/state.jsonl" 2>/dev/null || true
    surge --raw dump recent >>"$work/state.jsonl" 2>/dev/null || true
    sleep 0.5
  done
  kill "$watcher" 2>/dev/null || true

  # Latest known state per request id; the creation event supplies requests that were never polled.
  {
    jq -c 'select(.id?)' "$work/created.jsonl"
    jq -c '.requests[]?' "$work/state.jsonl"
  } | jq -s -r --arg pattern "$pattern" '
    group_by(.id) | map(.[-1]) | .[]
    | select(.URL | test($pattern))
    | [ .id,
        (.startDate | strflocaltime("%H:%M:%S")),
        .method,
        ((.responseHeader // "") | split("\r\n")[0] | split(" ")[1] // "-"),
        (if .modified then "modified" else "-" end),
        .URL ]
    | @tsv'
}

if [[ ${1:-} == requests ]]; then
  shift
  record_requests "$@"
else
  surge "$@"
fi
