# Progress log

One entry per working session, newest first. Each entry says what was done, what is verified, and what
is open. Keep entries short; details belong in the documents they point to.

## 2026-12-04 — Phase 0: foundation and app shell

**Done**
- Gate G0: Node 24.23 (official tarball in `~/.local/share/node-24`), pnpm 12.26, git repository pushed
  to a private GitHub repository; commit after each finished step.
- Workspace: pnpm monorepo, TypeScript 6.0 strict, ESLint 10 with layering rules, Prettier, Vitest 5,
  Playwright, license gate, GitHub Actions CI ([tooling](architecture/tooling.md)).
- `@openmathesis/core`: locales, localized text, WCAG contrast, subject model, school-year labels per
  region ([core](architecture/core.md)).
- `@openmathesis/ui`: tokens, light and dark themes, OFL fonts bundled, primitives, reduced motion
  ([ui](architecture/ui.md)).
- Packs: 18 subjects with names in five languages and contrast-checked colors; the mathematics pack with
  its three areas ([packs](architecture/packs.md)). Curriculum notes now carry the final palette.
- `@openmathesis/app`: onboarding (language, role), profiles (several per device), student and teacher
  home, subject pages, settings, Dexie storage, five message catalogs, offline PWA with CSP and update
  prompt ([app](architecture/app.md)).
- Fixed during testing: creating a second profile from the profile picker left the empty form open.

**Verified**
- 153 unit tests (core, subjects, ui, catalogs, store, appearance, router), lint, types, formatting and
  licenses pass.
- Playwright, 46 tests on desktop, tablet and phone in Google Chrome: onboarding in all five languages,
  teacher path, profiles across reloads, settings persistence, profile deletion, no request to another
  origin, no console error or CSP violation, offline reload through the service worker (desktop).
- GitHub Actions: the full pipeline including Playwright passes on Ubuntu (first run 2 min 22 s).
- Production build: 435 KB JavaScript (136 KB gzip), 22 precached files (615 KB).
- Screenshots of all screens, light and dark, three viewports, reviewed by the model for layout faults
  (tablet area cards and teacher card grid fixed).

**Not verified**
- Installing the PWA on a real tablet or phone, Safari, Firefox, real screen readers.
- French, Italian and Romansh texts are AI-written; native review is gate G4.

**Open**
- Gate G1: the user approves the visual direction from the screenshots (`pnpm screenshots`).
- Then phase 1 (problem pipeline).

## 2026-12-04 — Planning

**Done**
- Master plan ([PLAN.md](../PLAN.md)), curriculum notes, CLAUDE.md.
- Plan extended at the user's request: documentation as you go, a theory note per topic, overview pages.
- Documentation skeleton: this log, the docs index, the theory-note template and one example note
  (adding and subtracting fractions).

**Verified**
- Nothing is built or tested yet; there is no code.
- Library versions and research claims in the plan were checked on this date by web research. Items
  marked *(unsure)* in the curriculum notes are not confirmed.
- The example theory note is AI-written and not yet reviewed by a teacher (`status: draft`).

**Open**
- Gate G0: the dev machine has Node 18 and no pnpm; phase 0 needs Node 24 LTS and pnpm.
- Then phase 0 (foundation and app shell).
