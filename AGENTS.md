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

The physical iPhone is `Nexus` (UDID `00008150-001905C936F0401C`). It must be unlocked for runner startup. Its XCTest runner is signed with team `8X4VD3VT43` and bundle ID `com.ljnpng.agentdevice.runner`, set through `AGENT_DEVICE_IOS_TEAM_ID` and `AGENT_DEVICE_IOS_BUNDLE_ID`. Shell calls get them from `~/.zshenv`; each MCP config also sets them in its server `env`.

## Surge on the phone

Control Surge on the phone from the Mac with `tools/surge.sh`, which runs `surge-cli --remote` against Surge's remote controller. Use the UI only for what the CLI cannot do.

- `tools/surge.sh module list` shows every module with its state. `module show "<name>"` prints its installed text and update time.
- `tools/surge.sh module enable "<name>"` and `module disable "<name>"` toggle a module and schedule the reload themselves.
- `tools/surge.sh external-resource update all` refetches remote scripts and rule sets. It does not refetch the text of an installed module.
- `tools/surge.sh requests <regex> [seconds]` records requests whose URL matches, printing id, start time, method, status, whether Surge modified it, and URL. Start it in the background, then trigger the traffic: Surge keeps only the last 50 finished requests, so a one-off `dump recent` misses an app launch.
- For one request's headers and notes (which rewrite and script ran), use `tools/surge.sh --raw dump recent` and filter with jq, for example `.requests[] | select(.URL | test("nebula")) | .notes`. Raw records include `requestHeader` with bearer tokens, so do not paste them into notes or commits.
- `script-log` returns nothing usable; script output reaches the Mac through the dev server instead.

One-time setup, already done on `Nexus`: Surge 配置, 通用, 更多设置, 远程控制器 is on with port 6170, a random password, and 允许由 Wi-Fi 控制. The Mac reads `SURGE_REMOTE` (phone IP and port) and `SURGE_CLI_PASSWORD` from `~/.zshenv`. The phone's IP comes from DHCP; if the CLI cannot connect, read the current IP under 更多设置, 允许 Wi-Fi 访问, and update `SURGE_REMOTE`.

UI-only tasks, in Surge's Config tab (配置) under 模块:

- Install from a URL: 添加, then 安装新模块…, enter the URL, press 好的, then 安装.
- After a module's text changes on the dev server, update it from the row's 更多 button, or reinstall it from its URL. Script changes need no module update, because the dev module loads its script from the dev server.
- Changes apply only after pressing 完成. If an 外部资源 screen follows, press 完成 there too.

A module served by a dev server on the Mac stays enabled when the server stops. Its scripts then wait for the timeout and pass traffic through, while its header rewrites still apply.

To force an app to reload its startup data, kill and reopen it (`agent-device open <app> --relaunch`). Logging out is rarely needed.

The `agent-device` MCP server is configured per agent: `.mcp.json` (Claude Code), `.codex/config.toml` (Codex), `.agents/plugins/agent-device/` (Antigravity `agy`), and `.pi/mcp.json` (pi). Keep these in sync when changing the server command or env.
