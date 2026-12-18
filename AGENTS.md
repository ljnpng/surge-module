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

Modules are managed in Surge's Config tab (配置) under 模块.

- Install from a URL: 添加, then 安装新模块…, enter the URL, press 好的, then 安装.
- Toggle a module by tapping its row. Snapshot refs for these rows are often reported as covered, so tap the row near its left edge (x≈50) at the y of the row in a screenshot.
- After a module's text changes on the dev server, update it from the row's 更多 button, or reinstall it from its URL.
- Changes apply only after pressing 完成. If an 外部资源 screen follows, press 完成 there too.
- Recent requests are under 工具, then 最近请求. The search there matches URLs only.
- A module served by a dev server on the Mac stays enabled when the server stops. Its scripts then wait for the timeout and pass traffic through, while its header rewrites still apply.

To force an app to reload its startup data, kill and reopen it (`agent-device open <app> --relaunch`). Logging out is rarely needed.

The `agent-device` MCP server is configured per agent: `.mcp.json` (Claude Code), `.codex/config.toml` (Codex), `.agents/plugins/agent-device/` (Antigravity `agy`), and `.pi/mcp.json` (pi). Keep these in sync when changing the server command or env.
