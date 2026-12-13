# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](http://keepachangelog.com/en/1.0.0/)
and this project adheres to [Semantic Versioning](http://semver.org/spec/v2.0.0.html).

<!-- order is REMOVED, CHANGED, ADDED, FIXED -->

## v1.1.0 - 2026-12-13

### REMOVED

- ci: removed dev-branch CI workflow (`ci-dev.yml`).
- tooling: removed legacy ESLint, Prettier, Jest, and `.npmrc` configurations.

### CHANGED

- core: migrated codebase from CommonJS to ES Modules (`"type": "module"`) using `node:` built-in import specifiers (`node:fs/promises`, `node:path`).
- core: require Node.js `>=22.18.0` (CI tests on Node 22, 24, and 26).
- tooling: replaced ESLint, Prettier, and Jest with Oxlint, Oxfmt, and Vitest.
- ci: updated publish workflow to use npm trusted publishing (`id-token: write`) and pinned GitHub Actions digests.

### ADDED

- tooling: added passive Renovate configuration (`renovate.json`).
- docs: added `AGENTS.md` and `CHANGELOG.md`.

## v1.0.11 - 2023-02-18

### CHANGED

- ci: added GitHub Actions workflows and removed Renovate.
- tooling: upgraded dependencies and updated Jest snapshots across platforms.
- docs: clarified wildcard example and added README badges.

## v1.0.10 - 2021-05-11

### FIXED

- tests: fixed test suite.

## v1.0.9 - 2021-05-11

### CHANGED

- tooling: updated dev dependencies.

## v1.0.8 - 2020-12-23

### CHANGED

- tooling: upgraded lockfile and dev dependencies.

## v1.0.7 - 2020-07-22

### CHANGED

- tooling: upgraded dev dependencies.

## v1.0.6 - 2020-04-01

### CHANGED

- tooling: upgraded to Prettier 2.x and refined lint/test setup.
- docs: removed outdated README example.

### FIXED

- filter: fixed Windows path compatibility.

## v1.0.5 - 2019-12-21

### CHANGED

- cli: more compact summary logging and improved usage documentation.

### ADDED

- directives: added support for wildcard markers (`*`) and escaping (`\*`, `\\`).

### FIXED

- directives: fixed marker matching edge cases.

## v1.0.4 - 2019-12-15

### ADDED

- cli: added `--on` and `--off` directive aliases for `--push` and `--pull`.
- docs: added more usage examples.

## v1.0.3 - 2019-11-30

### ADDED

- filter: added support for multiple file filter inputs.

## v1.0.2 - 2019-11-20

### CHANGED

- core: separated `bin/` CLI entrypoint from `src/` library code.

### ADDED

- cli: added handling for quoted arguments for cross-platform compatibility.

## v1.0.1 - 2019-11-17

### FIXED

- filter: avoided unnecessary directory recursion when `**/` is not used.

## v1.0.0 - 2019-11-16

### ADDED

- initial release with `--push`, `--pull`, `--switch`, `--silent`, and simplified glob file filtering.
