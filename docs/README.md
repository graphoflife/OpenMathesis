# OpenMathesis documentation

Everything is Markdown, in English, and written in the same change as the code it describes.
Rules and the full table of what goes where: [PLAN.md](../PLAN.md), section 15.

## Start here

- [PLAN.md](../PLAN.md): decisions, architecture, engine design, roadmap.
- [progress.md](progress.md): what has been done, what is verified, what is open. Newest entry first.
- [curriculum-notes.md](curriculum-notes.md): Lehrplan 21 structure, topic placement by school year,
  subject names and colors, notation per region.
- [privacy.md](privacy.md): the privacy statement shown in the app, with the facts each part rests on.

## Architecture (one page per package)

- [tooling.md](architecture/tooling.md): workspace, commands, lint layering rules, tests, license gate, CI.
- [core.md](architecture/core.md): `@openmathesis/core`, locales, text, colors, subjects, school years,
  RNG, rationals, notation, expressions, parser, answer checker.
- [pack-sdk.md](architecture/pack-sdk.md): `@openmathesis/pack-sdk`, the pack contract, scenes,
  messages, spoken math, toolkit, instances.
- [pack-cli.md](architecture/pack-cli.md): `@openmathesis/pack-cli`, the `omp` command: init, validate, sample,
  scaffold, review sheets, pack build and check, themes.
- [mcp.md](architecture/mcp.md): the open platform: `@openmathesis/pack-host` (the QuickJS sandbox), imported
  packs in the app, `@openmathesis/mcp` (the MCP server for AI agents).
- [ui.md](architecture/ui.md): `@openmathesis/ui`, tokens, themes, fonts, primitives.
- [widgets.md](architecture/widgets.md): `@openmathesis/widgets`, scene renderers (SVG), tones, gallery.
- [app.md](architecture/app.md): `@openmathesis/app`, screens, routing, storage, languages, offline, the practice screen.
- [packs.md](architecture/packs.md): the subject list, the mathematics packs, the NMG pack and the Dutch sample pack `packs/nl-de` (layout, topics, generators, status).
- [engine.md](architecture/engine.md): `@openmathesis/engine`, the learning engine: modules, rules, how the app drives it.
- [exam.md](architecture/exam.md): `@openmathesis/exam` and the exam PDF: composer, variants, seed,
  PDF writer (jsPDF, svg2pdf, MathJax, Andika).
- [sim.md](architecture/sim.md): `tools/sim`, simulated students and the targets run by `pnpm sim`.
- [personal-space.md](architecture/personal-space.md): themes and theme packs, avatar, surprise
  stickers and the board, rewards and sound sets (phase 7).
- [world.md](architecture/world.md): the world above the subjects (W1 built: `packages/world`, the
  village pack, the world screen; W2–W5 concept): regions, places, situations, procedural quests,
  money and making, LP21 and Lehrmittel references, teacher QR.
- [dutch.md](architecture/dutch.md): Dutch for German speakers (`packs/nl-de`): principles, CEFR
  levels, content model, `text` and `tiles` answers, Dutch speech, order of work.
- [nmg.md](architecture/nmg.md): NMG as feed learning with cards (Lernkarten) and playful item forms,
  pictures by name (Noto Emoji placeholders), and how cards and topics become village districts, the
  production tree, the collection book, villagers and class goals.
- [pictures.md](architecture/pictures.md): `@openmathesis/pictures`, the picture set referenced by name
  (Noto Emoji placeholders, Apache 2.0), how names become URLs, the checks, replacing a picture.
- [accessibility.md](architecture/accessibility.md): what the app does for accessibility, the axe-core
  audit in e2e (WCAG 2.2 AA, light and dark) with its findings, and what still needs real devices.
- [ink.md](architecture/ink.md): `@openmathesis/ink` (handwriting) and `tools/ink` (`pnpm ink`: training
  and measuring the recognizer).
- [tools/voice](../tools/voice/README.md): recording the Dutch phrases with an offline voice
  (design: [dutch.md](architecture/dutch.md) section 5).

## Specs

- [specs/problem-contract.md](specs/problem-contract.md): generators, prompts, steps, messages, lessons.
- [specs/answers.md](specs/answers.md): answer kinds, verdicts, reading numbers, fractions and terms.
- [specs/decks.md](specs/decks.md): decks of cards (Lernkarten): data, how cards enter the feed as facts,
  when a card counts as collected, the Lernkarten view, validator checks.
- [specs/engine.md](specs/engine.md): the learning engine's algorithm and constants, and the simulator targets.
- [specs/export-codec.md](specs/export-codec.md): QR codes between student and teacher: frame, Base45,
  CRC, the export payload and its budget.
- [specs/pack-format.md](specs/pack-format.md): the content pack file (v1): fields, limits, the sandboxed
  code and its request protocol, pre-generated instances, what the reader checks.
- [specs/theme-pack.md](specs/theme-pack.md): the theme pack format, what the validator checks, how
  the app applies a theme.
- [specs/world-pack.md](specs/world-pack.md): the world pack: regions, places, maps (Tiled JSON), stations,
  people, items, recipes, situations, quest templates, what the validator checks.
- [specs/quests.md](specs/quests.md): the quest director: offers, binding a task with the scheduler, seeds,
  problems per step, money and things, the quest QR.
- [specs/ink.md](specs/ink.md): handwriting: capture, classifier, segmentation, Ink A and B, the confirm
  step, personal adaptation, the sample file format, training data and targets.

## Reviews and research

- [reviews/2026-12-10-codebase.md](reviews/2026-12-10-codebase.md): structural review of the whole
  codebase (verdict, ranked findings, what to keep), with the five part reports in `reviews/2026-12-10/`.
- [research/adaptive-learning.md](research/adaptive-learning.md): placement, knowledge tracing, cold
  start, spaced repetition, language sequencing, theory first by age, how well-known learning apps
  work, and ranked recommendations for OpenMathesis (source of PLAN.md phase 18).

## Authoring content

- [authoring/packs.md](authoring/packs.md): **writing a content pack (start here; for people and AI agents)**,
  with the MCP server or `omp`. Example made through the MCP tools: [examples/pack-zeitspannen](examples/pack-zeitspannen/).
- [authoring/theory-template.md](authoring/theory-template.md): the fixed format of a topic's theory note.
- [authoring/scene-catalog.md](authoring/scene-catalog.md): the pictures a pack can use, with examples.
- [authoring/content-pipeline.md](authoring/content-pipeline.md): building a topic in four short runs, with agent briefs and `omp scaffold`.
- [authoring/young-learners.md](authoring/young-learners.md): hints and feedback for years 1–2.
- [authoring/themes.md](authoring/themes.md): making a theme pack (with an AI), "in the style of", colours that pass.
  Example: [examples/theme-tennis](examples/theme-tennis/).
- [authoring/world.md](authoring/world.md): writing for the world: places, people, situations and quest
  templates; what makes a good situation.
- Example theory note: [packs/math-ch/topics/frac-add-sub/theory.md](../packs/math-ch/topics/frac-add-sub/theory.md).

## Guides

- [guides/teacher.md](guides/teacher.md): for teachers trying the app with a class; what works today.

## Design review

Screenshots of the key screens are generated with `pnpm screenshots` into `screenshots/<phase>/` (not
committed, several MB per phase).

## Not written yet

These folders are filled as the matching code is written (PLAN.md section 15):

- `decisions/`: decisions that need more than one line.
- `guides/`: student quick start.
