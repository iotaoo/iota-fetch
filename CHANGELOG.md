# Changelog

All notable changes to this project are documented in this file.

## [0.1.2] - 2026-09-08

### Added

- Added TypeScript usage examples for response generics and `ConfigProps`.
- Exported `ConfigProps` from the package entry point.
- Added request-level configuration, error handling, loading, and request queue documentation.

### Changed

- Replaced the misspelled `ConfigPorps` type with `ConfigProps`.
- Upgraded `axios` to `1.20.0`.
- Improved request queue cleanup and request-data normalization.

## [0.1.1] - 2026-04-17

### Changed

- Updated the package version for the 0.1 release line.

## [0.1.0] - 2026-04-17

### Added

- Initial published version of the Axios-based request wrapper.
- Unified `get`, `post`, `delete`, `put`, and `patch` request methods.
- Request queue support with duplicate-request cancellation.
- Request and response interceptor configuration.
- Optional loading callbacks.

[0.1.2]: https://github.com/iotaoo/itoa-fetch/commit/df47c898db83b07b6d798e72483f6c59130a46fe
[0.1.1]: https://github.com/iotaoo/itoa-fetch/releases/tag/v0.1.1
[0.1.0]: https://github.com/iotaoo/itoa-fetch/releases/tag/v0.1.0
