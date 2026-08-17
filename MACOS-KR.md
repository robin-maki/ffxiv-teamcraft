# Teamcraft macOS KR fork

This checkout follows Teamcraft PR #3236 on top of the upstream `staging`
branch and adds macOS packet capture support for the Korean FFXIV client.
It uses its own package name, macOS application ID, and product name, so its
settings do not collide with an official Teamcraft installation. The official
update feed is disabled on macOS; update this project by rebasing from
`upstream/staging` and building a new DMG.

## Wine session discovery

When packet capture starts on macOS, Teamcraft first matches the running
`ffxiv_dx11.exe` process with the `wineserver` that owns its `WINEPREFIX`.
The Deucalion bridge is then launched with that same prefix and the Wine binary
beside the matched wineserver. This avoids binding capture to a particular
launcher or bottle name and supports multiple installed Wine distributions.

If no running session can be matched, installed-launcher detection is used as a
fallback. The current Korean launcher layout is:

- Prefix: `~/Library/Application Support/XIV KR Launcher/wineprefix`
- Wine: `~/Library/Application Support/XIV KR Launcher/runtime/current/wine/bin/wine`

Steam, XIVLauncher Core, XIV on Mac, and the legacy CrossOver Korean bottle
remain available as compatibility fallbacks. Explicit Wine path overrides in
Teamcraft settings take priority over all automatic detection.

## Build and run

```sh
npx --yes yarn@1.22.22 install --frozen-lockfile
npx --yes yarn@1.22.22 build:dmg
```

For a faster unpackaged app directory, use `build:dmg:dir`. The generated
artifacts are written to `release/`. The local build is not published. An
`afterPack` hook applies an ad-hoc signature before the DMG is created so the
locally modified Electron bundle remains internally valid. Because it is not
notarized with an Apple Developer ID, macOS may still require opening the app
from Finder or approving it in System Settings on first launch.

Packet capture is opt-in at runtime and was not enabled as part of local
validation. The bridge uses the running game's Wine bottle only when capture
is explicitly started.
