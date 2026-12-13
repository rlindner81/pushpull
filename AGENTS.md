# AGENTS.md

Guidance for coding agents working in this repository.

## Project Overview

`pushpull` (`pushpulljs` on npm) is a zero-runtime-dependency Node.js CLI and library for toggling comment/marker directives on lines across matched files. It moves markers between the start and end of lines via `--push` (`--on`), `--pull` (`--off`), and `--switch`, with simplified glob file filtering and wildcard/escaped marker support.

## Commands

- **Test:** `npm test` (runs Vitest)
- **Lint & format check:** `npm run lint` (runs `oxlint` and `oxfmt --check`)
- **Auto-fix lint & formatting:** `npm run lint:fix`
- **Individual checks:** `npm run oxlint`, `npm run oxfmt`, `npm run oxlint:fix`, `npm run oxfmt:fix`
- **Run CLI locally:** `node bin/cli.js`

Always run `npm test` and `npm run lint` after making changes. Oxfmt checks all supported non-ignored files including Markdown and YAML, not just JavaScript.

## Repository Structure

- `bin/` — Executable entrypoint:
  - `cli.js` — Main `pushpull` CLI entrypoint.
- `src/` — Core implementation:
  - `index.js` — Public module exports (`processFilters`, `processDirectives`, and helpers).
  - `args.js` — CLI argument parser (`parseArgs`) and `usage()` text.
  - `filter.js` — Simplified glob file matcher (`processFilters`) supporting `**/`, `*.*`, `*.ext`, `name.*`, and skipping `.git` and `node_modules`.
  - `directives.js` — Line marker processor (`processDirectives`) for `push`, `pull`, and `switch`, including `*` wildcards and `\` escaping.
  - `helper.js` — Utilities (`assert`, `ordinal`, `escapeRegExp`, `noop`).
- `test/` — Vitest test suite (`*.test.js`) and snapshots (`test/__snapshots__/`).
- `temp/` — Gitignored local scratch directory for manual runs.

## Code Style & Conventions

- **Zero runtime dependencies:** Do not add runtime `dependencies` to `package.json`; use Node.js built-in modules only (with the `node:` prefix, e.g., `node:fs/promises`, `node:path`).
- **ES Modules:** The package uses `"type": "module"`. Use `import`/`export` with explicit `.js` extensions on relative imports and explicit `vitest` imports in tests (no magic globals).
- **Formatting & Linting:** Oxfmt with `printWidth: 120` (`.oxfmtrc.json`) and Oxlint (`.oxlintrc.json`, with the built-in `vitest` plugin on tests).
- **Internal helpers:** Module-private helpers are conventionally prefixed with `_` (e.g., `_unquoteArg`, `_prepareMarker`).

## Testing & CI Gotchas

- `test/args.test.js` asserts that `usage()` in `src/args.js` matches the `## Usage` code block in `README.md`. Whenever CLI flags or help text change, update both `src/args.js` and `README.md` together.
- `test/shell.test.js` contains platform-specific inline snapshots (`win32`, `darwin`, `linux`) that expand `**/*.js` in the workspace; adding or removing `.js` files under `bin/` or `src/` will affect the `expand` snapshot.
- CI (`.github/workflows/ci-main.yml`) runs `npm test` on Node 22, 24, and 26, and `npm run lint` on Node 24.
- Only `bin` and `src` are included in the published npm package (`package.json` `files`).
