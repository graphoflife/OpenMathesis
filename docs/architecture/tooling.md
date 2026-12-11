# Tooling and workspace

How the repository is built, checked and tested. Commands are also listed in [CLAUDE.md](../../CLAUDE.md).

**Status:** phase 0. All checks below pass locally on 2026-12-04; the GitHub Actions run is the
authority for every push.

## Workspace

- **Node 24 LTS** and **pnpm 12** (pinned in `package.json` → `packageManager`). On the development
  machine Node lives in `~/.local/share/node-24` (official tarball, nothing installed system-wide); put
  its `bin` on `PATH` before running commands.
- **pnpm workspace** (`pnpm-workspace.yaml`): `apps/*`, `packages/*`, `packs/*`, `tools/*`. Internal packages are
  named `@openmathesis/<name>` and export their TypeScript source directly (`"exports": "./src/index.ts"`);
  there is no separate build step for libraries, Vite and Vitest compile them.
- **TypeScript 6.0** (strict, `noUncheckedIndexedAccess`, `verbatimModuleSyntax`,
  `allowImportingTsExtensions`, `erasableSyntaxOnly`). Imports carry the `.ts` extension so Node can run
  TypeScript files directly (type stripping), for example tools and Playwright helpers. Pinned to 6.0
  because typescript-eslint 8 does not support TypeScript 7 yet.
- Shared configs: `tsconfig.base.json`; `tsconfig.pure.json` (ES2023 library only, no DOM) for pure
  packages; `tsconfig.react.json` (DOM, JSX) for `ui` and the app.

## Commands

| Command | What it does |
|---|---|
| `pnpm install` | Install dependencies |
| `pnpm dev` | Vite dev server for the app (http://localhost:5173) |
| `pnpm build` | Production build of the app into `apps/app/dist` (with service worker and CSP) |
| `pnpm preview` | Serve the production build (http://localhost:4173) |
| `pnpm lint` | ESLint, including the layering rules |
| `pnpm format` / `pnpm format:check` | Prettier (Markdown is not formatted, to keep hand-made tables) |
| `pnpm typecheck` | `tsc --noEmit` in every package |
| `pnpm test` | Vitest: projects `pure` (Node), `ui`, `widgets` and `app` (happy-dom); the pack test validates with 20 seeds |
| `pnpm e2e` | Playwright against the production build on desktop, tablet and phone (run `pnpm build` first); includes the axe-core accessibility audit (`e2e/a11y.spec.ts`) |
| `pnpm screenshots` | Screenshots of the key screens for design review into `docs/screenshots/` |
| `pnpm check-licenses` | License gate (below) |
| `pnpm omp validate <pack-dir> [<pack-dir> …]` | Pack validator, one report per pack ([pack-cli.md](pack-cli.md)) |
| `pnpm validate` | The four content packs (math-ch, math-ch-sek2, nmg-ch, nl-de) with 500 seeds per level in their locales, in one `omp validate` run; part of CI (`validate:sandbox`: the same packs built and run in the sandbox, 20 seeds, two locales) |
| `pnpm outline` | `omp outline` for the same four packs (each one's `src/outline-generators.ts`), then prettier |
| `pnpm omp sample <pack-dir> <generator>` | Generated problems as text, for review |
| `pnpm review-sheets` | Review sheets for native reviewers, all five languages, into `docs/review-sheets/` (not committed) |
| `pnpm sim` | Simulated students through the engine against the targets of PLAN.md 8.8 (about 10 s); part of CI ([sim.md](sim.md)) |
| `pnpm ink train` / `pnpm ink eval` / `pnpm ink preview` | Training and measuring the handwriting classifier ([ink.md](ink.md#training)); not part of CI, the unit tests check the shipped model |
| `pnpm run ci` | All of the above in CI order (`pnpm ci` without `run` is pnpm's own clean install since pnpm 12) |

## Layering rules (ESLint, `eslint.config.js`)

- **Pure code** (`packages/core`, `packages/engine`, `packages/pack-sdk`, `packages/ink`, `packs/`; not
  `pack-cli`, `tools/sim` and `tools/ink`, which are Node tools): `Math.random`,
  `Date.now` and `new Date()` are errors (clock and RNG are injected), and so are imports of React or of
  view packages.
- **View packages** (`packages/ui`, later `packages/widgets`): may not import the engine or the app.
- typescript-eslint `recommendedTypeChecked` everywhere, React hooks rules in `.tsx` files.

## Tests

- **Vitest 5** with four projects (`vitest.config.ts` at the root); `pure` also runs the tests in `tools/*/src`. Data tests use `fake-indexeddb`.
- **Playwright** uses the Google Chrome installed on the machine (`channel: 'chrome'`), so there is no
  browser download; GitHub's Ubuntu runners have Chrome preinstalled. Projects: `desktop` (1280×800),
  `tablet` (820×1180, touch), `phone` (Pixel 7) and `screenshots` (only on request).

## License gate (`tools/check-licenses.mjs`)

Only permissive licenses (CLAUDE.md). The script reads `pnpm -r licenses list --json`:

- Shipped dependencies (`--prod`): MIT, MIT-0, ISC, BSD-2/3-Clause, 0BSD, Apache-2.0, BlueOak-1.0.0,
  CC0-1.0, Unlicense, Zlib, Python-2.0, OFL-1.1 (fonts).
- Development dependencies may also use MPL-2.0 (lightningcss) and CC-BY-4.0 (caniuse-lite data); they
  never reach a student's device.
- Anything else fails, including GPL, AGPL, LGPL and packages without license metadata. A package with
  wrong metadata can be listed in `REVIEWED` with the reason.
- The picture set (`packages/pictures`, assets in the repository rather than a dependency): each
  picture's licence must be permissive, every entry needs its file and every file an entry, and no SVG
  may contain scripts, event handlers, embedded documents or images, or references outside itself
  ([pictures.md](pictures.md)).

On 2026-12-04: 16 shipped packages, 468 in total, all allowed.

## CI (`.github/workflows/ci.yml`)

On every push to `main` and every pull request: install with the frozen lockfile, then lint, formatting,
types, unit tests, pack validation, simulator targets, licenses, build and Playwright. Playwright traces are uploaded when a step fails.

## Deployment (`.github/workflows/pages.yml`)

Every push to `main` builds the app with `BASE_PATH=/OpenMathesis/` and publishes `apps/app/dist` to
GitHub Pages: https://graphoflife.github.io/OpenMathesis/. `BASE_PATH` sets Vite's `base` and the PWA
manifest's `id`, `start_url` and `scope`; locally and in the tests it is `/`. Hash routing means Pages
needs no rewrite rules. The CSP meta tag applies on Pages as everywhere.

## App icons

`apps/app/scripts/render-icons.mjs` renders the PNG icons (192, 512, maskable 512, Apple touch icon) from
`public/icons/icon.svg` with the installed Chrome. Run it after changing the logo.
