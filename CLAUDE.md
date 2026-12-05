# OpenMathesis

Adaptive, fully offline learning app for Swiss schools (grades 1–9, mathematics first; other subjects are
placeholders). One TypeScript + React codebase: PWA first, then Tauri desktop, later Capacitor mobile.

**Read [PLAN.md](PLAN.md) before doing any work.** It holds the decisions, architecture, engine design and
the phase roadmap with acceptance criteria. Curriculum data is in
[docs/curriculum-notes.md](docs/curriculum-notes.md).

## Rules that always apply

- The app is an engine; all content is packs. The math pack uses only the public pack SDK.
- No network requests at runtime, no accounts, no telemetry.
- `packages/core`, `packages/engine`, `packages/pack-sdk`, `packages/exam` and pack code are pure TypeScript: no DOM, no
  React, no `Date.now()` or `Math.random()`; clock and RNG are injected.
- Generators: only `generate` uses the RNG; `render` and `explain` are pure functions of data and locale.
  Everything crossing the pack boundary is plain JSON.
- Every user-visible string exists in de-CH, fr-CH, it-CH, en and rm. Swiss German spelling: never ß.
- Only permissive licenses for dependencies, fonts, assets and training data (no GPL/AGPL, no non-commercial).
- No hard-coded colors, radii or fonts in components; use design tokens.
- Never show a countdown, a rank, or a penalty for a recognition error or for asking for help.

## Working method

- Work one roadmap phase at a time; tick its checkboxes in PLAN.md; log deviations in the decision log.
- Document as you go (PLAN.md section 15): add an entry to [docs/progress.md](docs/progress.md) every
  session; write or update the architecture page and specs in the same change as the code; keep
  [docs/README.md](docs/README.md) as the index. A phase is not done until its docs are.
- Theory first: before writing a topic's generators and lessons, write its `theory.md` using
  [docs/authoring/theory-template.md](docs/authoring/theory-template.md), then build against it.
- Students must be able to see where they stand: every skill and topic appears on the overview pages
  through `summarizeProgress` (PLAN.md section 12).
- Check current library docs before using an API. Versions in the plan date from 2026-12-04.
- A generator is only done when `omp validate` passes for it; the scheduler is only done when the
  simulator targets pass.
- Stop at the gates named in the plan (G0–G7): they need the user's devices, accounts, a teacher or a
  taste decision.
- Commit after each finished step and push (the user's standing instruction since phase 0).

## Commands

Node 24 is not on the default `PATH` of the dev machine. Start every shell command with:

```bash
export PATH="$HOME/.local/share/node-24/bin:$PATH"
```

- `pnpm install`: dependencies. `pnpm dev`: app dev server on port 5173.
- `pnpm lint`, `pnpm format`, `pnpm typecheck`, `pnpm test`: checks and unit tests.
- `pnpm build`, then `pnpm e2e`: production build and Playwright on three viewports (installed Chrome).
- `pnpm screenshots`: key screens for design review into `docs/screenshots/` (not committed).
- `pnpm check-licenses`: license gate. `pnpm run ci`: everything in CI order
  (plain `pnpm ci` is pnpm's own clean install since pnpm 12).
- Git: commit after each finished step and push to `origin` (user's decision, 2026-12-04).
- `pnpm omp validate packs/math-ch` (500 seeds per level, five locales), `pnpm omp sample packs/math-ch
  <generator> --locale all`: pack validator and sampler. `pnpm sim`: scheduler simulator.
- `pnpm review-sheets`: review sheets for the native reviewers (G4) into `docs/review-sheets/`.

Details: [docs/architecture/tooling.md](docs/architecture/tooling.md).
