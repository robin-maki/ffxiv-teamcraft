# Teamcraft macOS / CrossOver KR fork

This checkout follows Teamcraft PR #3236 on top of the upstream `staging`
branch and adds autodetection for the local CrossOver Korean FFXIV setup.
It uses its own package name, macOS application ID, and product name, so its
settings do not collide with an official Teamcraft installation. The official
update feed is disabled on macOS; update this project by rebasing from
`upstream/staging` and building a new DMG.

## Local assumptions

- CrossOver Wine wrapper: `/Applications/CrossOver.app/Contents/SharedSupport/CrossOver/bin/wine`
- Bottle: `~/Library/Application Support/CrossOver/Bottles/FFXIV KR`
- Korean game config: `~/Documents/My Games/FINAL FANTASY XIV - KOREA`
- Teamcraft region: `KR`
- CrossOver bridge environment: `CX_BOTTLE=FFXIV KR WINEMSYNC=1 CX_GRAPHICS_BACKEND=dxmt DXMT_ENABLE_NVEXT=1`

The config path may be a symlink into the bottle. If that link is absent, the
DAT watcher scans the bottle's Windows users' Documents folders. Existing XIV
on Mac autodetection remains available and is preferred when the region is not
`KR`.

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
