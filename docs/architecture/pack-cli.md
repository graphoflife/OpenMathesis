# `@openmathesis/pack-cli`

The `omp` command and its library: `init`, `validate`, `sample`, `review-sheet`, `scaffold`, `pack build`,
`pack check` and `theme` (PLAN.md section 13). The MCP server ([mcp.md](mcp.md)) wraps the same functions.

**Status:** phase 8. Verified by unit tests on fixture packs (`validate.test.ts`), the build and the
sandbox (`build.test.ts`), the MCP server test (which drives `init`, `scaffold`, `validate` and
`pack build` on the example pack) and `pnpm validate:sandbox` in CI (the math pack inside the sandbox).

## Usage

```bash
pnpm omp validate packs/math-ch                      # 500 seeds per level, all five locales
pnpm omp validate packs/math-ch --generator frac.add.unlike.basic --seeds 100 --locale de-CH
pnpm omp sample packs/math-ch frac.add.unlike.basic --level 1 --count 2 --locale all
pnpm omp validate packs/math-ch --topic num.add-sub-20 --seeds 50  # one topic's generators
pnpm omp validate packs/math-ch packs/nl-de --seeds 50 # several packs, one report each
pnpm outline                                         # omp outline for the four packs, then prettier
pnpm omp scaffold packs/math-ch geo.angles             # skeleton of a new topic folder
pnpm omp review-sheet packs/math-ch --locale rm --out rm.html
pnpm review-sheets                                   # all five, with the app's texts, into docs/review-sheets/
pnpm omp init my-pack --id zeitspannen --name Zeitspannen --extends math-ch   # a new pack folder
pnpm omp pack build docs/examples/pack-zeitspannen     # → zeitspannen-0.1.0.ompack
pnpm omp pack build my-pack --pregen 50 --no-code      # pre-generated instances only
pnpm omp pack check zeitspannen-0.1.0.ompack           # structure, then every generator in the sandbox
pnpm omp validate packs/math-ch --sandbox --seeds 20   # build, then validate the sandboxed generators
pnpm validate:sandbox                                # the same for CI (two locales)
pnpm omp theme validate docs/examples/theme-tennis     # a theme pack folder or built file
pnpm omp theme build docs/examples/theme-tennis --out tennis.theme.json
pnpm omp world validate packs/world-ch --seeds 200      # a world pack against math-ch (CI: validate:world)
pnpm omp world coverage packs/world-ch                  # every skill: native situation, generic frame or board
```

`world` (phase W1, `src/world.ts`): loads a world pack folder, validates it with
`@openmathesis/world`'s `validateWorld` against the subject packs (`--packs math-ch`) and validates its
situations like generators through a synthetic content pack (`--seeds`, `--locale`, `--json`).
`coverage` lists each skill of the subject packs with how the world can ask it. Spec:
[specs/world-pack.md](../specs/world-pack.md).

`theme` (phase 7, `src/theme.ts`): reads a theme folder (`theme.json` and the pictures it names) into
one pack, runs the pack SDK's `validateTheme` and, for `build`, writes the cleaned single file the app
imports. Exits with 1 on errors. Spec: [specs/theme-pack.md](../specs/theme-pack.md).

**Init, build, check (phase 8).** `init` writes a pack folder that loads, validates and builds at once:
`package.json` (licence, author, `openmathesis.requires`), `src/pack.json` (the curriculum as JSON, so
the MCP tools edit it without touching code), `src/index.ts`, `src/topics.ts` (written by `omp` from
the topic folders; `scaffold` rewrites it) and a README. A pack outside the workspace gets
`node_modules/@openmathesis/{core,pack-sdk}` linked to this repository (`ensureSdk`). `pack build`
bundles the entry module with the SDK's guest dispatcher (rolldown, one minified IIFE), renders
lessons, summaries and "Wozu?" cards for every locale, adds the theory notes and writes one file
([pack-format.md](../specs/pack-format.md)). Packs named in `requires` are loaded as the base for
references: `math-ch` from this repository, others from their `path`. `validate --sandbox` builds the
file and validates the generators as served by `@openmathesis/pack-host`, so the time budget and the
missing `Math.random` and `Date` are tested as on a device.

`validate` takes one or more pack folders and prints one report each (`reportSummary`). Options:
`--seeds N`, `--locale a,b`, `--generator id,id`, `--topic id|folder`, `--third-party` (a missing
theory note is a warning instead of an error), `--strict` (warnings fail too), `--json` (one pack: its
report; several: the reports by folder). It exits with 1 if any pack has errors. Data a seed draws
that an earlier seed of the same level already drew is checked for determinism and `check` only (the
rest is a pure function of the data), so a small pool costs little; the issues found stay the same,
only their repeat counts drop. `outline` also takes one or more pack folders and writes each one's
`src/outline-generators.ts` (`--out file` for a single folder). `sample` options: `--level 0,2`, `--seed s`, `--count n`, `--locale de-CH|all`,
`--no-steps`. `review-sheet` options: `--locale l|all`, `--compare l` (default de-CH, en for de-CH),
`--seed s`, `--ui <dir>` (the app catalogs `<locale>.json`, for the appendix), `--out file|dir`.

**Review sheets (gate G4).** One self-contained HTML document per language for a native reviewer: per
topic and skill one sample problem per level (prompt, read-aloud text, picture description, options,
answer, hints, steps, the feedback on each typical mistake), then the lessons, the summary and the
"Wozu?" cards, each next to the comparison language, with an empty column for notes. An appendix lists
every pack message, and the app's texts with `--ui`, as templates. Math is MathML from KaTeX, so the
file needs no fonts, scripts or network and prints (one topic per page). The generated files are not
committed.

**Scaffold.** `omp scaffold <pack-dir> <topic-id>` writes the six files of a new topic folder
(generators, messages, lessons, summary, uses, content) as a skeleton that loads and validates. The
topic and its skills must be in the curriculum and `theory.md` must exist (theory first); it never
overwrites a file. Every placeholder text starts with "TODO", which `validate` reports as an error.
Process: [content-pipeline.md](../authoring/content-pipeline.md).

**Language packs.** A pack with `locales` is validated in those locales only (names, messages,
prompts, cards); `locales`, `language.lang`, `needs.voice`, `deck.lang` and the `lang` of text and tiles
inputs are checked. `text` answers: accepted answers distinct and non-empty, the first one equal to
article plus word when the answer has an `article` (whose tag must be documented in theory.md, checked
with the word alone as input). `tiles`: 2–16 tiles, each accepted sentence buildable from them, at most
three distractors, input tiles equal to the answer's ([answers.md](../specs/answers.md) 1g–1h).

**Young readers.** For skills with `year < 3`, hints and feedback longer than the limits of
[young-learners.md](../authoring/young-learners.md) (`readability.ts`: 9 words per sentence, 16 per
text, math counts as one word) are a warning, one per generator and locale.

Node runs the TypeScript sources directly; no build step.

## Modules

| Module | Exports | Notes |
|---|---|---|
| `scaffold.ts` | `scaffoldTopic`, `topicGenerators`, `topicFolder` | Skeleton files as strings; the CLI writes them. |
| `readability.ts` | `youngReaderIssue`, `sentencesOf`, limits | The young-reader check. |
| `validate/index.ts` | `validatePack`, `Report`, `Issue`, `IssueLevel`, `LevelStats`, `ValidateOptions`, `inputFor`, `checkInputUnits`, `checkPictureInput`, `checkUseModel` | The checks below. Pure apart from injected LaTeX check and clock. `validatePack` only builds the context and runs the checks of the files below in order (the order of the issues in the report). `Issue.kind` is `coverage` for what a pack does not have or use yet (lesson, summary, theory note, a tag no note describes, an unused message) and `content` for the rest; a world's situation pack is checked for content only. Id and format rules come from pack-sdk `ids.ts` (`PACK_ID`, `AREA_ID`, `DOTTED_ID`, `PACK_VERSION`, `LANG_TAG`, `SKILL_KINDS`, `TIERS`, `PACK_LICENSES`), shared with `checkPackFile` and the MCP tools. |
| `validate/types.ts` | `Issue`, `IssueLevel`, `LevelStats`, `Report`, `ValidateOptions` | What `validatePack` takes and returns. |
| `validate/context.ts` | `Ctx`, `createContext`, `Collector`, `skillFromTag` | The shared state of one run: the collector (merges equal issues, caps 25 distinct issues per generator), skills, topics and generators with those of the base packs, checked locales and their toolkits (message reads are tracked), the tags the generators produce, level stats. |
| `validate/curriculum.ts` | `checkCurriculum` | Pack, areas, skills (prerequisite cycles), topics, message catalogs. |
| `validate/generator.ts` | `checkGeneratorIds`, `checkGenerators` | Per generator, level and seed: data, answer spec, article and bugs; per locale `checkInstanceAnswer`, `checkPrompt` (with `checkInput`), `checkSolution`, `checkHints`. Timing and pool size per level. |
| `validate/answers.ts` | `inputFor`, `checkSpec`, `fitsAnswer`, `checkPictureInput`, `answerForms`, `checkInputUnits` | Answers and inputs. An input fits an answer of the same kind; a bug's value may also be number for fraction and back. |
| `validate/said.ts` | `checkNames`, `checkSaid`, `checkRich`, `checkMath`, `checkSceneIn`, `checkSteps`, `checkExample` | What a student reads or hears, shared by generators and content. |
| `validate/content.ts` | `checkLessons`, `checkSummaries`, `checkUses`, `checkUseModel` | Lessons, topic summaries, uses cards. |
| `validate/decks.ts` | `checkDecks` | Decks and their cards. |
| `validate/coverage.ts` | `checkCoverage` | Lessons, summaries and uses cards a pack lacks; messages nothing reads. |
| `validate/notes.ts` | `checkTheoryNotes` | Theory notes against the topics, skills and the tags the generators produce (parsing is in `theory.ts`). |
| `theory.ts` | `parseTheoryNote`, `theoryFolder`, `THEORY_HEADINGS` | Front matter, the eleven headings, tags from the section 6 table. |
| `latex.ts` | `checkLatex` | KaTeX 0.19 (`throwOnError`, strict), cached. |
| `load.ts` | `loadPack`, `loadTheoryNotes` | The pack is the default export of the entry module, or its only named export that is a content pack. Notes: `topics/<folder>/theory.md`. |
| `sample.ts` | `sampleText` | Prompt, spoken form, scenes, input, answer and bugs (as the SDK's `answerRich`/`valueRich` write them, the same text as the answer key and the review sheets), bugs with feedback, hints, steps with expanded sub-steps. |
| `review.ts` | `reviewSheet`, `ReviewOptions` | The review sheet as an HTML string. |
| `init.ts` | `initPack`, `writeTopicIndex`, `readPackJson`, `writePackJson`, `isInitPack`, `ensureSdk`, `topicDir` | Packs made with `omp init`. |
| `build.ts` | `buildPackFile`, `bundleGenerators`, `readPackConfig`, `loadBasePacks` | The pack file. |
| `sandbox.ts` | `hostPack` | A pack file as a `PackDef` served by the sandbox (or its pre-generated instances). |
| `run.ts` | `runValidate`, `runBuild`, `runInit`, `checkHosted`, `formatIssue`, `reportSummary`, `SANDBOX_SEEDS` | The commands as operations that return data: base packs, sandbox, theory notes, `dispose` in `finally`. `omp` and the MCP server both call these, so they cannot drift: `reportSummary` is the validation report as text (issues, counts, small pools), `runInit` is `init` with `--extends <pack id>` resolved to the base pack's version. `runBuild` checks the file (`checkPackFile`) and runs it in the sandbox (5 seeds per level) before it may be written. |
| `cli.ts`, `commands/` | | One file per command (`Command`: usage line and `run`), listed in `COMMANDS`, from which the help follows. A command parses its arguments (`node:util` `parseArgs`) and prints. |

## What `validate` checks

**Errors**

- Pack: id, `x.y.z` version, names in five languages without ß.
- Areas, topics, skills: unique ids and skill indexes; a topic's area exists; a topic's icon is in
  `TOPIC_ICONS`; topic and skill lists agree; prerequisites exist and form no cycle; school years in range.
- Messages: present in every locale, ICU-lite syntax, no `$`, no ß.
- Generators: 1–6 levels with finite `b` and names; for every level, every seed and every locale:
  - `generate` does not throw, returns plain JSON, is deterministic; `check` reports nothing.
  - The answer spec is well formed (normalized rationals, number answers are terminating decimals,
    choice index in range, remainder below the divisor).
  - The canonical answer, typed as shown in the locale, is judged `correct`.
  - Every bug tag is `<known skill id>.<kebab-case>`; no bug gives the correct answer or the same
    answer as an earlier bug; each bug answer is judged `bug` with its own tag.
  - `render`, `explain`, `hints` and `feedback` do not throw; every text has a spoken form without
    LaTeX; rich text parses; all math renders with KaTeX; scenes pass `checkScene`; the input kind fits
    the answer kind and choice options match the count; `render` is deterministic.
  - Pictures (`checkPictureInput`, [pictures.md](pictures.md)): every picture name in scenes, choice
    `pictures`, sort and order items and groups is in the picture set; choice pictures parallel the
    options; sort has 3–8 items and 2–3 groups and its answer one valid group per item; order has 3–8
    items and its answer is a permutation of them. Sort and order answers are checked for shape too.
  - Steps: `uses` names a known skill; `sub` names a generator of the given skill with JSON data, and
    that generator's `explain` runs on it (recursively, depth 4).
- Lessons: cards render in every locale; example and practice cards name existing generators and levels.
- Summaries: one per topic at most, for a known topic; blocks render in every locale; examples name
  existing generators and levels and their steps pass the step checks.
- Uses cards: unique dotted ids, a known topic, years within 1–13 that do not end before the topic,
  a perspective from `USE_PERSPECTIVES` and a field from `USE_FIELDS`; `who` and `said` in every
  locale; plain JSON; a slider model with one letter, a whole number of positions (at most 200), a start
  on a position, and lines whose terms parse, use only the slider's letter and evaluate at min, max and
  start.
- Decks ([decks.md](../specs/decks.md) section 6): dotted unique ids, a known topic with at most one
  deck, a `fact` skill of that topic with a `<skill>.cards` generator, at least 3 cards; cards with
  unique ids, pictures from the set, distinct pictures and names, names and fact in five locales, a
  one-sentence fact (at most 9 words for years 1–2, else 20), `village` with `item` and `place` only,
  kebab-case tags. `omp outline` writes `DECK_OUTLINE` and `LESSON_SKILLS` beside `GENERATOR_OUTLINE`.
- Theory notes (first-party packs): one per topic, front matter `topic` and `status`, the eleven
  headings in order (section 11 "Where it is used" since phase 4), skills and mistake tags name known
  skills.

**Warnings**

- Fewer than 3 levels; levels not ordered by `b`; a prerequisite taught later than the skill.
- The last step does not show the answer.
- A bug without specific feedback; a skill with a generator but no lesson; an unused message.
- A mistake tag produced by code but not described in any theory note; a tag listed in a note for a
  skill that has generators but never produced.
- A card name longer than three words.
- French spacing: fr-CH text, spoken text, rich options and labels must equal core
  `frenchTypography` of themselves (one warning per generator or content item); `t.say` and `t.msg`
  apply it, so a miss is text put together outside the messages. Names (levels, lessons, skills, …),
  which no toolkit sets, are one counted warning per pack with the first name.
- A theory note folder without a topic; a skill missing from its note's front matter.
- A topic with generators but no summary, no uses card, or no `everyday` or no `trade` card.
- A summary whose first heading repeats the topic name (the page already shows it as the title).
- Average time per instance above the budget (20 ms for generate, render and explain in all locales).

Repeated problems are reported once with a count; at most 25 different problems per generator.
Pool sizes (distinct problems per level) are reported in the summary, not as warnings, because some
skills only have a few problems (bonds to 10).

## Design decisions

- **The validator types answers like a student.** It formats the canonical answer and every bug answer
  in the locale's notation and runs the real checker, so notation, parser and checker are tested
  together with the pack.
- **Message usage is tracked with a proxy** on the catalogs while generators and lessons render, so an
  unused message is found without static analysis.
- **The CLI is a Node tool**, not pure code: it reads files and measures time. The library takes both as
  injected options so its tests stay deterministic.
