# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [1.1.0] - 2026-03-07

### Added
- Integrated ESLint with `typescript-eslint` for strict type checking and security.
- Created `tests/cli.test.ts` to ensure robust CLI argument parsing.
- Added `@types/bun` for better type support in tests.
- Added `lint` script to `package.json`.

### Changed
- **Behavior:** `--hidden` now correctly displays "Smart Default" ignored directories like `node_modules`, `.git`, and `dist`.
- **Architecture:** Modernized CLI argument parsing in `src/cli.ts` using `node:util/parseArgs` for better maintainability and standard compliance.
- **Consistency:** Unified the default ignore list across the CLI and library (`src/walker.ts`).
- **Smart Defaults:** Added `dist` to the default ignore list to keep tree outputs clean by default.
- **Type Safety:** Improved error handling in `src/index.ts` and resolved several strict type-checking issues across the codebase.
- **Configuration:** Updated `tsconfig.json` to include tests and explicit `bun-types`.

## [1.0.0] - 2026-03-07

### Added
- Initial release of `fstree`.
- Core tree walking and rendering logic.
- Support for depth limits, custom ignore patterns, and size reporting.
- Export to file functionality.
- Basic test suite for walker and renderer.
