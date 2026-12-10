# Structural review: pack SDK, pack CLI, pack host, MCP, exam, simulator

**Verdict: restructure first** for `scenes*.ts` and `validate.ts`, both past 1000 lines and organised by history rather than by concern. Approve with changes for the rest. Findings 3 and 4 are cheap and have already caused drift, so do them first.

Scope read whole: `packages/pack-sdk/src` (scenes.ts, scenes-v3.ts, scenes-v3-describe.ts, types.ts, theme.ts, packfile.ts, language.ts, instance.ts, outline.ts, index.ts), `packages/pack-cli/src` (validate.ts, cli.ts, theory.ts, scaffold.ts, sample.ts, load.ts, sandbox.ts, world.ts, plus skims of review/build/init), `packages/pack-host/src/index.ts`, `packages/mcp/src` (server.ts, jobs.ts, worker.ts), `packages/exam/src` (compose.ts, document.ts), `tools/sim/src` (run.ts, world.ts, student.ts).

---

## Findings (ranked by consequence)

### 1. `scenes.ts` (1777 lines) and `scenes-v3*.ts` are split by catalogue age, not by concern. **Presumptive blocker.** Effort: M–L

- **Where:**
  - `packages/pack-sdk/src/scenes.ts:364` (`checkScene`, 256 lines)
  - `:631–1500` (`Describe` type and the `DESCRIBE` tables: 780 lines of per-locale code)
  - `:1519` (`describeScene`, 258 lines)
  - `:617` and `:1775` (a `default:` branch hands off to the v3 files)
  - `scenes-v3.ts:280` (`SceneChecks`), `scenes-v3-describe.ts:8–96` and `:134`
- **What is wrong:** One file holds four concerns: 17 scene types, their checks, ~1300 lines of word tables in five locales, and the describer. Phase 9 split off "v3" rather than splitting by concern, and the seam shows:
  - **Helpers passed across files.** `checkScene` hands its local helpers to `checkSceneV3` through a `SceneChecks` object (`{ add, natural, whole, value, text, most }`). That interface exists only because the split runs between scene eras.
  - **Helpers copied.** `scenes-v3-describe.ts` re-declares `ASKED`, `join`, `count` (with a `french` flag replacing `countFr`), `Pair`, and the `n`/`field` closures.
  - **Word tables duplicated.** Both tables have their own `and/colon/semi/empty/asked` entries.
  - **Tone words in three places.** `cellTones` at `scenes.ts:791`, an inline copy inside the de-CH `dotField` at `:805`, and `deTone`/`enTone` in v3 with a fourth tone `d`.
  - **Exhaustiveness lost.** Neither switch is exhaustive at the type level: each falls through `default:` to the other file.
- **Why it costs later:** Nobody reads a 1777-line file; they grep it. Each new scene type means choosing which era file to extend. A native reviewer at gate G4 (rm, it, fr) has to hunt their locale's strings across two files and about 25 sentence-builders each. The next catalogue extension would create `scenes-v4`.
- **Fix shape:** Create a `pack-sdk/src/scenes/` folder, split by concern:
  - `types.ts`: all 27 interfaces, the `Scene` union and `SCENE_TYPES`
  - `check.ts`: one `checkScene` with module-level helpers. The `SceneChecks` interface goes away. Put geometry (figure, plane) in `check-geometry.ts` if it is still too long.
  - `describe.ts`: one `describeScene` with one exhaustive switch and shared `n`/`field`/`join`/`count`
  - `words/de-CH.ts`, `words/fr-CH.ts`, `words/it-CH.ts`, `words/en.ts`, `words/rm.ts`: each about 250 lines and each implementing one merged `SceneWords` interface (the v1 `Describe` plus the v3 `Words`), with the tone words defined once as `tones: Record<ChanceTone, string>`

  Optional further step: a per-type registry `SCENES: { [K in SceneType]: { check(s: Extract<Scene, {type: K}>), describe(...) } }`. `SCENE_TYPES` then becomes `Object.keys(SCENES)`, which deletes the hand-maintained list and the `default:` hand-offs, and the compiler enforces completeness. The words-per-locale split is worth doing even without the registry. The test at `scenes.test.ts:357` currently guards `SCENE_TYPES`; with the registry the compiler would do that job.

### 2. `validate.ts` (1482 lines): `validatePack` is one 830-line function. **Presumptive blocker.** Effort: M

- **Where:** `packages/pack-cli/src/validate.ts:650–1482`. The per-seed loop body alone is `:937–1138`.
- **What is wrong:**
  - **One closure for everything.** Curriculum, generators (seeds × locales × prompt/bugs/steps/hints), lessons, summaries, uses, decks, coverage and theory notes are sections of one closure. They share about 15 captured locals: `c`, `skills`, `topics`, `generators`, `toolkits`, `locales`, `declared`, `only`, `codeTags`, `usedMessages`, `instances`, and others.
  - **Two identity-shaped tables.** `INPUT_FOR_ANSWER` (`:311`) maps every answer kind to the input kind of the same name. `COMPATIBLE` (`:297`) is the identity apart from number/fraction.
  - **Regex copied.** `DOTTED_ID` is declared at `:131` but written inline again at `:706` and `:1258`.
- **Why it costs later:** Every new content type (decks arrived in the Dutch phase, summaries and uses before that) lands as another 100-line section in the same function, with access to every local. Nobody can test the deck checks without building a whole pack.
- **Fix shape:** Create `pack-cli/src/validate/` with:
  - `context.ts`: `interface Ctx { c; skills; topics; generators; toolkits; locales; declared; only; tags; usedMessages }`, built once
  - `curriculum.ts`, `generator.ts`, `content.ts` (lessons, summaries, uses), `decks.ts`, `theory.ts`: each `check*(ctx, …)`. Split `generator.ts` into `checkInstanceAnswer`, `checkPrompt`, `checkSolution` and `checkHints` per locale.
  - `answers.ts`: `checkSpec`, `inputFor`, `answerForms`, `checkInputUnits`, `checkPictureInput`
  - `index.ts`: `validatePack` as about 40 lines of orchestration

  Delete `INPUT_FOR_ANSWER` and compare `input.kind !== spec.kind`. Shrink `COMPATIBLE` to a one-line `numeric = (k) => k === 'number' || k === 'fraction'`.

### 3. Pack naming and format rules have no home and have already drifted. Effort: S

- **Where:**
  - `packfile.ts:564` checks ids against `/^[a-z][a-z0-9-]{1,39}$/` (2–40 characters)
  - `validate.ts:670` checks ids against `/^[a-z][a-z0-9-]*$/` (any length)
  - `validate.ts:131`, `:706`, `:1258` hold the dotted id regex, plus `mcp/src/server.ts:298` and `:333`
  - `server.ts:232`, `:273` (pack and area ids), `:236` (licence enum `['CC0-1.0','CC-BY-4.0','MIT','Apache-2.0']`, 4 of the 9 `PACK_LICENSES`), `:337–338` (tier/kind enums copied from the `Tier` and `SkillKind` types)
  - `theme.ts:377`: version `x.y(.z)?`, while packs require `x.y.z`
- **What is wrong:** The same rules are written four times in three packages. The copies already disagree:
  - A pack id of `a`, or one of 60 characters, passes `omp validate` and then fails `omp pack build`, because `checkPackFile` runs there.
  - MCP `add_topic` rejects topic ids that `validatePack` never checks; `validatePack` validates neither topic nor area ids.
- **Why it costs later:** Each new rule (an id length, a licence) has to be found and edited in four places. Missing one is invisible until an author hits the error at build time.
- **Fix shape:** Add `pack-sdk/src/ids.ts` exporting `PACK_ID`, `DOTTED_ID`, `AREA_ID`, `VERSION`, `SKILL_KINDS = [...] as const`, `TIERS = [...] as const`, with `SkillKind`/`Tier` derived from them. Then:
  - `validatePack` and `checkPackFile` both import these.
  - MCP uses `z.string().regex(PACK_ID)`, `z.enum(PACK_LICENSES)` and `z.enum(SKILL_KINDS)`.
  - Follow-up: `checkPackFile`'s curriculum reference checks (`packfile.ts:585–633`) repeat `validatePack`'s (`validate.ts:687–759`). Extract a pure `checkCurriculum(areas, topics, skills, base)` in pack-sdk that both call.

### 4. The command pipelines are written twice (CLI and MCP), and the copies already disagree. Effort: M

- **Where:**
  - Validate: `pack-cli/src/cli.ts:109–145` and `mcp/src/jobs.ts:74–89`
  - Build-and-check (`buildPackFile → checkPackFile → hostPack → validatePack(5 seeds) → write`): `cli.ts:258–300` and `jobs.ts:126–153`
  - Issue-line formatting (`ERROR`/`warn `): `cli.ts:86, 277, 290, 296, 348`, `jobs.ts:41, 134`, `server.ts:545`
  - Report printers: `printReport` (cli) and `reportText` (jobs)
  - `world.ts:65–71` filters issues with a regex over the message text
- **What is wrong:** The MCP server was supposed to be a "thin wrapper over the same library" (PLAN.md 13), but it re-implements the orchestration. Concrete drift: `cli.ts:132` passes `unusedMessages: !hosted`, but `jobs.validate` does not. MCP `validate_pack` with `sandbox: true` therefore warns that every message key is unused, which is exactly the case the option exists for. In both copies `hosted.dispose()` is not in a `finally`. `Issue` has no code, unlike `ThemeIssue`, so `validateWorldPack` drops issues by matching `/unused|never used|no lesson|…/` against English message text. Rewording a message silently changes what world validation reports.
- **Fix shape:**
  - pack-cli exports operations that return data: `runValidate(dir, { sandbox, seeds, topic, locales }): Promise<Report>` (owning the base-pack loading, the sandbox and `unusedMessages`, with `dispose` in `finally`), `runBuild(dir, { pregen, noCode }): Promise<{ file, issues, sandboxIssues }>`, and `formatIssues(issues): string[]`.
  - `cli.ts` becomes a `COMMANDS: Record<string, (args) => Promise<number>>` table of argument adapters. `jobs.ts` becomes about 60 lines.
  - Give `Issue` a `code` (or at least `kind: 'coverage' | 'content'`) so `validateWorldPack` filters by code instead of by regex.

### 5. `PackDef` ↔ `PackFile` is copied field by field, and the generator method table is written four times. Effort: M

- **Where:**
  - `packfile.ts:100–148` (`PackFile` restates `PackDef`), `:179` (`packFileOf`), `:288` (`packFromFile`), `:543` (`checkPackFile`)
  - Methods: `:69` (`OPTIONAL_METHODS`/`RemoteMethod`), `:251` (`remoteGenerator`'s `has.has(...)` spreads), `:369` (`guestDispatch` switch), `:429` (`pregenerate` view builder), `:504` (`pregenRuntime` switch)
- **What is wrong:** Each plain-data field of a pack (`locales`, `language`, `decks`, the `years`/`perspective`/`field` of uses) is copied by hand in both directions. If someone adds a field to `PackDef` and forgets `packFileOf`, imported packs silently lose it. No error, no test: `build.test.ts` checks behaviour, not a round trip of the header. Likewise, adding an optional generator method means editing five places with no compile-time link between them.
- **Fix shape:**
  - Fields: `type PackData = Omit<PackDef, 'generators'|'lessons'|'summaries'|'uses'>` and `PackFile = PackData & { format…, generators: GeneratorMeta[], lessons: Rendered<…>, … }`. In `packFileOf`, `const { generators, lessons, summaries, uses, ...data } = pack; return { ...header, ...json(data), generators: …, … }`, and the reverse in `packFromFile`, so new plain fields flow through by default. Add a test that `packFromFile(packFileOf(p))` keeps every data field of `p`.
  - Methods: one descriptor table, `METHODS = { answer: { localized: false }, render: { localized: true }, …, feedback: { localized: true, arg: 'tag' }, check: { arg: 'level' } } as const`, driving `remoteGenerator`, `guestDispatch` and the pregen view/serve code.
  - Also: `packFromFile` falls back to de-CH (`:292`) and `pregenRuntime` to de-CH then en (`:494`), while everything else uses `packLocale`. One fallback rule is enough.

### 6. Two answer-to-text renderers (exam key, CLI sample/review sheet) that already disagree. Effort: S–M

- **Where:** `packages/exam/src/document.ts:218` (`answerRich`) and `packages/pack-cli/src/sample.ts:35` (`valueText`, also used by `review.ts:122,141`). The neighbouring `inputFor` (`validate.ts:231`, which builds what a student would type for a value) is the inverse of core's readers in `core/src/answer.ts`.
- **What is wrong:** Both renderers switch over all 11 answer kinds to produce "the answer in this locale, with its unit, sort groups and order". They already differ:
  - `valueText` ignores `places` (Fr. 3.5 instead of 3.50).
  - Choice reads "option 2" in one and "B: …" in the other.
  - Sort and order are formatted differently.

  The review sheet that native reviewers sign off therefore does not show what the printed key shows. Separately, `inputFor` is only meaningful next to `checkAnswer`, and it lives in the CLI.
- **Fix shape:** Move one `answerRich(spec, input, locale): Rich` into pack-sdk (`instance.ts`, beside `problemOf`). Exam and review use it, and `sample` prints its plain form. Move `inputFor` into core next to `checkAnswer`, with a property test that `checkAnswer(spec, inputFor(answerValueOf(spec), spec, l))` is correct for every kind and locale. That is a test of core, not of the validator.

### 7. pack-sdk is three packages behind one barrel, and the host leaks into the authoring contract. Effort: M

- **Where:**
  - `pack-sdk/src/index.ts` exports the authoring contract together with host-side code (`packfile.ts`: `packFromFile`, `pregenerate`, `pregenRuntime`, `checkPackFile`) and theme packs (`theme.ts` with `BASE_TOKENS` and `validateTheme`, `svg.ts`).
  - `types.ts:338`: `seeded?` on `GeneratorDef`, documented "Hosts only … Packs never set it". `instance.ts:48` and `validate.ts:951` branch on it.
- **What is wrong:** The pack-facing contract ("the math pack uses only the public pack SDK") also contains the host's runtime and a design-token validator. The `seeded` field means every pack author's type exposes a field they must never use. PLAN.md section 6 already reserves `pack-runtime` for "pack loading, validation, in-process host and QuickJS sandbox host", and `pack-host` is only 206 lines.
- **Fix shape:**
  - Move `packFromFile`, `pregenerate`, `pregenRuntime` and `checkPackFile` into `pack-host`. Keep `guestDispatch`, the format types and `stableKey` in pack-sdk, because the bundled pack script needs them.
  - Expose themes via a subpath export, `@openmathesis/pack-sdk/theme` (theme.ts, svg.ts).
  - Replace `GeneratorDef.seeded` with `HostedGenerator = AnyGenerator & { seeded(level, seed) }`, produced only by `remoteGenerator`. `generateInstance` checks `'seeded' in gen`, and authors no longer see the field.

### 8. `AnyGenerator = GeneratorDef<any, any>` forces 10 `as readonly LevelDef[]` casts. Effort: S

- **Where:** `types.ts:367`. Casts at `packfile.ts:202, 387, 467`, `language.ts:40, 74`, `instance.ts:48`, `outline.ts`, `validate.ts:920`, `review.ts` and `world/director.ts`.
- **What is wrong:** Erasing the level type to `any` makes `levels` `any[]`, so every reader casts it back. The invariant ("every level is at least a `LevelDef`") is true but not stated.
- **Fix shape:** `type AnyGenerator = GeneratorDef<any, LevelDef>`. `generate`, `check` and the rest are declared with method syntax, so parameter bivariance keeps specific `Level` subtypes assignable. Confirm with `pnpm typecheck`, then delete all 10 casts.

### Below the cut (real but small)

- **Simulator:** `run.ts:session` and `world.ts:worldDay` duplicate the per-item step (answer → `recordAttempt` → `afterAttempt` → push to the feed) and `ITEM_MS`. `world.ts:63–70` casts `t.slot as Slot` and `t.reason as ChoiceReason`, because world's `BoundTask` does not use the engine's types. Fix: extract a `practise(run, session, choice, ctx)` helper, and type `BoundTask` as `extends Choice`. Effort: S.
- **Duplicated helpers:** `theoryFolder` (`theory.ts:85`) and `topicFolder` (`scaffold.ts:11`) are the same function. `scaffold.ts:16` keeps its own `LOCALES` list. `cli.ts:250` re-implements `untranslated()`.
- **Pass-throughs and bypassed helpers:** `explainInstance` and `checkProblem` (`instance.ts`) are one-line pass-throughs. `createToolkit(packLocale(pack, l), pack.messages)` is written out in `packfile.ts` (three times) and `outline.ts` instead of using the existing `packToolkit`.

---

## Size facts (non-test source in scope)

| File | Lines |
|---|---|
| **Over 1000** | |
| `packages/pack-sdk/src/scenes.ts` | 1777 |
| `packages/pack-cli/src/validate.ts` | 1482 |
| **Over 600** | |
| `packages/pack-sdk/src/scenes-v3-describe.ts` | 907 |
| `packages/pack-sdk/src/theme.ts` | 662 |
| `packages/pack-sdk/src/packfile.ts` | 649 |
| `packages/mcp/src/server.ts` | 618 |
| `packages/pack-sdk/src/types.ts` | 608 |

- Tests over 600: `validate.test.ts` (780), `scenes.test.ts` (604).
- Taken together, the scene module is 3198 lines (`scenes.ts` + `scenes-v3.ts` + `scenes-v3-describe.ts`).
- Longest functions:

| Function | Lines | Note |
|---|---|---|
| `validatePack` | ~830 | |
| `validateTheme` | ~270 | acceptable: linear, one gate |
| `describeScene` | ~258 | |
| `checkScene` | ~256 | |
| `checkSceneV3` | ~221 | |
| `describeSceneV3` | ~195 | |
| `cli.ts` `main` | ~330 | if-chain |

- `types.ts` (608) is long but well shaped: documented data contracts, no logic.

## What is well shaped and should be kept

- **The pack contract.** `types.ts` is plain JSON with RNG only in `generate`, and the scene model (tones not colours; `null` empty, `"?"` asked; `conceal`). Together they make pregen, the sandbox and print possible without special cases.
- **`pack-host`.** Small and single-purpose. One JSON string in, one out; the prelude disables `Math.random`/`Date`; limits are injected; the clock is injected. Keep that shape when it takes over the pack-file runtime (finding 7).
- **`validateTheme`.** One explicit gate that returns the cleaned pack, with typed `ThemeIssueCode`s. `Issue` in the pack validator should copy this (finding 4).
- **The exam composer.** `compose.ts` is pure and seed-reproducible behind a small `ExamCatalog` port. The MCP server's `inRoot` path guard and its worker-per-job isolation are simple and correct.

## Effort summary

| # | Finding | Effort |
|---|---|---|
| 1 | Split scenes by concern, words per locale | M–L |
| 2 | Decompose `validatePack` | M |
| 3 | Shared ids, enums and curriculum checks | S |
| 4 | One command pipeline for CLI and MCP; issue codes | M |
| 5 | PackDef ↔ PackFile derived; method table | M |
| 6 | One `answerRich`; `inputFor` into core | S–M |
| 7 | Separate host and theme from the authoring SDK; `seeded` | M |
| 8 | `AnyGenerator` level type | S |
