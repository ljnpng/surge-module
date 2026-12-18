# surge-module

## agent-device

Use `agent-device` (CLI or the `agent-device` MCP server) for iOS, Android, and macOS app automation. Do not drive devices with raw `xcrun simctl`, `devicectl`, or `adb` unless `agent-device` help names a gap. Skills live in `.agents/skills/` (symlinked into `.claude/skills/`).

- Start app tasks directly with `agent-device open <app>`; do not probe with `--help`, `devices`, or `snapshot` first.
- Loop: act with `press`/`fill`/`scroll ... --settle`, continue from the printed diff, verify with `wait`/`is`/`get`, then `agent-device close`.
- Run one `agent-device` call per shell command. Do not chain it with `;`, `&&`, or `|`.
- For specialized work, read `agent-device help <topic>` (`physical-device`, `debugging`, `macos`, `dogfood`, ...).
- Save screenshots, logs, and recordings only when they add evidence.
- Never upgrade or reinstall `agent-device` yourself, and never fall back to `npx agent-device@latest`.

## E2E testing

All end-to-end testing in this repository uses `agent-device`. Do not add Appium, WebDriverAgent, Maestro, Detox, or hand-written XCUITest harnesses.

- Run E2E on the physical iPhone below by default. Surge's network extension does not run in the iOS Simulator, so module behavior is only observable on a real device.
- Explore a flow once with refs, then save it as an `.ad` replay script (see `agent-device help workflow`) so it can be rerun with `agent-device replay <path>`. Use selectors, not refs, in saved scripts.
- Keep replay scripts and their notes next to the module they test, for example `youtube/e2e/`. Do not commit screenshots or recordings unless they are evidence a change needs.

The physical iPhone is `Nexus` (UDID `00008150-001905C936F0401C`). It must be unlocked for runner startup. Its XCTest runner uses team `8X4VD3VT43` and bundle ID `com.ljnpng.agentdevice.runner`, set through `AGENT_DEVICE_IOS_TEAM_ID` and `AGENT_DEVICE_IOS_BUNDLE_ID` in `~/.zshenv` and in each MCP config's server `env`. `agent-device screenshot` returns device pixels (3 per point, times `scale`), while `press` takes points, so divide screenshot coordinates by `3 × scale`.

## Surge on the phone

Control Surge on `Nexus` from the Mac with `tools/surge.sh` (`surge-cli --remote`). Use the UI only for what the CLI cannot do.

- `module list` shows every module with its state; `module show "<name>"` prints its installed text and update time.
- `module enable "<name>"` / `module disable "<name>"` toggle a module and schedule the reload.
- `external-resource update all` refetches remote scripts and rule sets, not the text of an installed module.
- `requests <regex> [seconds]` records matching requests (id, start time, method, status, modified, URL). Start it in the background before triggering traffic: Surge keeps only the last 50 finished requests, so a one-off `dump recent` misses an app launch.
- `--raw dump recent` gives headers and `.notes` (which rewrite and script ran); filter with jq, for example `.requests[] | select(.URL | test("nebula")) | .notes`. Records include `requestHeader` with bearer tokens; never paste them into notes or commits.
- `script-log` returns nothing usable; script output reaches the Mac through the dev server.

`tools/surge.sh` reads `SURGE_REMOTE` (phone IP, port 6170) and `SURGE_CLI_PASSWORD` from `~/.zshenv`. The phone IP comes from DHCP; if the CLI cannot connect, read the current IP in Surge under 配置 > 通用 > 更多设置 > 允许 Wi-Fi 访问 and update `SURGE_REMOTE`.

UI-only tasks, in Surge's Config tab (配置) under 模块:

- Install from a URL: 添加, 安装新模块…, enter the URL, 好的, 安装.
- After a module's text changes on the dev server, update it from the row's 更多 button, or reinstall it from its URL. Script changes need no module update, because the dev module loads its script from the dev server.
- Changes apply only after pressing 完成, and again on an 外部资源 screen if one follows.

A module served by a dev server on the Mac stays enabled when the server stops. Its scripts then wait for the timeout and pass traffic through, while its header rewrites still apply.

To force an app to reload its startup data, use `agent-device open <app> --relaunch`. Logging out is rarely needed.

The `agent-device` MCP server is configured per agent: `.mcp.json` (Claude Code), `.codex/config.toml` (Codex), `.agents/plugins/agent-device/` (Antigravity `agy`), and `.pi/mcp.json` (pi). Keep these in sync when changing the server command or env.
