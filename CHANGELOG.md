# Changelog

Notable changes to Lens are recorded here.


## [1.0.3] - 2026-12-27

### Changed

- CLI commands now print next-step and error-recovery hints on stderr.

## [1.0.2] - 2026-12-23

### Changed

- Manifest description now reads "Give AI agents a real browser."

## [1.0.1] - 2026-12-22

### Changed

- Fixed the extension ID in `manifest.json` so every Lens Tab build shares one ID; `lens-tab install` now works without an ID. Custom IDs remain supported for forks.
- Fixed the native-host lookup path for npm-global installs and renamed wrapper folders to `lens-tab`.

## [1.0.0] - 2026-12-22

### Changed

- Renamed the package from `@lens-cli/lens` to `@lens-cli/tab` and the command from `lens` to `lens-tab`.
- Moved the repository to `https://github.com/lens-cli/tab`.

## [1.0.1] - 2026-11-23

### Added

- Browser control: tabs, windows, frames, page inspection, semantic locators, and ref-based actions.
- Network capture, response bodies, request export, and performance metrics.
- Emulation for network, CPU, geolocation, devices, viewports, and touch.
- Publishing from the same CLI.
- Verification tooling: visual diff, DOM diff, and screenshot bisect.
- Headless mode, request interception through `serve`, named flows, and a socket API.
- A supported client for the host socket (`@lens-cli/lens/client`).
