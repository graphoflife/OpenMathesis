# Review: widgets, ui, ink, tools/ink, pictures, world, world-ch, app/world

**Verdict: approve with changes.** The shared packages (widgets, ui, ink, pictures) are in good shape and need
only local fixes. The village is well contained at the module level, but shared code still knows about it in
about 15 places. Inside, it repeats machinery the codebase already has (generators, the quest flow, money
formatting, pictures). Restructure it before it is switched back on, not now.

Reviewed against the working tree, including the in-progress switch-off diff (vite.config, e2e helpers,
pages.yml). One stale leftover: the comment in `apps/app/src/prototypes.ts:1-6` still describes the old
`VITE_PUBLIC_SITE` rule.

---

## 1. The switched-off world still leaks into shared code and the CI gates (isolation judgement)

**Where:**
- `tools/sim/src/targets.ts:91-101`: two world targets, including "learning per minute ÷ feed ≥ 0.8".
- `package.json:27,32`: `validate:world` runs inside `ci`.
- `packages/ui/src/styles/themes.css:60-90, 141-171`: 60 `--world-*` tokens in the shared theme.
- `apps/app/src/data/model.ts:1,79-80`: `Profile.world?: WorldState`.
- `apps/app/src/router.ts:44,78-79,143,240`: the `world` route, and `'quests'` in `CODES_TABS` without
  any condition.
- `apps/app/src/screens/practice/ProblemView.tsx:85-88,169-174`: the `fill` prop.
- i18n JSON: 53 `world.*` keys plus the `codes.quest.*` and `join.quest*` keys, each in 5 locales.
- `packages/engine/src/codec/teacher.ts:110-134`: `QuestCode`.
- The `__PROTOTYPES__` / `PROTOTYPES` checks in `App.tsx:19,135`, `ClassCodes.tsx:34,80,94`,
  `StudentHome.tsx:105` and `TeacherCodeScreen.tsx:192`.

**What is wrong:** The seams that open the UI are good. They are lazy, the bundler folds the flag, and
there are only four of them. The cost sits elsewhere:
- A switched-off feature still gates every scheduler change through `pnpm sim`.
- The app's data model has a compile-time dependency on `@openmathesis/world`.
- `packages/ui`, which knows only design and not features, carries a whole world palette for light and dark.
- `ProblemView` has a prop that only the world uses.

**Why it costs:** Any change to the engine, the tokens or the messages keeps paying for a feature nobody
can see. The sim target means a scheduler change can fail CI only because of the village.

**Shape of the fix:**
- `Profile.world?: unknown`, an opaque blob. `loadWorldState` already validates it with `isWorldState`,
  so the static type adds nothing; this removes the world import from `data/model.ts`.
- Move the `--world-*` tokens to `apps/app/src/world/world-tokens.css`, imported by the lazy chunk.
- Move the `world.*` messages into a world message file that `worldToolkit` merges in. `content.ts`
  already merges `worldPack.messages`.
- `CODES_TABS` gets its `'quests'` entry from the same flag.
- Make one module, `apps/app/src/world/feature.ts`, the only place that checks the flag:
  `export const WORLD_FEATURE = __PROTOTYPES__ ? { Screen: lazy(…), QuestCodes: lazy(…), join: () => import('./join.ts') } : undefined`.
  Call sites then test `WORLD_FEATURE?.X`.
- Run the world sim targets and `validate:world` only under `VITE_PROTOTYPES=1` (or `pnpm sim --world`).
  Keep `typecheck` and unit tests on, so the code does not rot.
- Leave the `Q` codec kind in the engine. It is a wire format, and reserving the letter is right.

Effort **M**.

## 2. The quest flow is implemented twice, and `BoundTask` flattens `Choice` into strings (presumptive blocker before re-enabling)

**Where:**
- `apps/app/src/world/WorldScreen.tsx`: `startTask`, `settled`, `taskNext` and `afterStep` (399-537).
- `tools/sim/src/world.ts:93-198`: the same flow as a loop.
- `packages/world/src/state.ts:13-24`: `BoundTask`.
- The same casts twice: `WorldScreen.tsx:390-397` and `tools/sim/src/world.ts:63-70`
  (`slot as Slot`, `reason as ChoiceReason`).

**What is wrong:**
- The UI and the simulator each rebuild the rules: when a step is over, when to attach `gives`, when the
  quest is done, and how to build `quest-done` (reward, items, `templatePlaces`). They already differ:
  - "last problem": the UI uses `solved + 1 >= stepProblems`, the sim uses `n === problems - 1`.
  - Visit steps are handled in different places.
- The simulator therefore checks its own copy of the flow, not the app's.
- `BoundTask` stores `slot` and `reason` as `string`, so both callers cast them back.
- `situation?` and `situationLevel?` are two optionals that are only ever set together, which forces
  `?? 0` at `WorldScreen.tsx:620`.

**Shape of the fix (code judo):**
- Let the reducer own the quest rules: `reduceWorld(world: WorldIndex, s, a)`.
  - `task-done` works out by itself whether it was the step's last problem and adds the step's `gives`.
  - `step-done` past the last step pays the reward and finishes the quest.
- `quest-done` stops being an action that callers build. This deletes `afterStep`, the `quest-done` block
  in the sim, both `last` computations and the `gives` plumbing.
- `BoundTask = { choice: Choice; n: number; frame?: { situation: string; level: number } }`. This deletes
  `asChoice` and `choiceOf`.

Effort **M**.

## 3. `WorldScreen.tsx` is 1229 lines with five responsibilities (presumptive blocker: over 1000)

**Where:** `apps/app/src/world/WorldScreen.tsx`.

**What is wrong:** One file holds:
- the walker animation loop (188-349);
- map and target geometry (105-165, 817-841);
- quest and task orchestration (375-537);
- attempt recording, which copies existing code: `attemptFor` (454-473) re-does `attemptOf`, and the
  `ExplainContextValue` (594-603) copies `SessionScreen.tsx:324-337`;
- five panels (843-1229).

**Why it costs:** Nobody reads a 1.2k-line screen. They grep it. The copied explain and attempt code will
drift from the feed's.

**Shape of the fix:**
- A `useWalker(map, tiles, onArrive)` hook.
- A pure `targets.ts`: `stepTarget`, `isStepTarget`, `targetCell`, `targetsNear`, `freeRoomCell`, which
  could also live in `packages/world/map.ts`.
- `panels/{Offers,Inventory,Thanks,Talk,List}.tsx`.
- A `useExplainValue(curriculum, learner, save)` hook shared with `SessionScreen`.
- `attemptOf(instance, skill, result, ctx, { generator, level })`, so situations need no second path.

After finding 2, the screen is roughly 350 lines. Effort **M**.

## 4. Situations re-implement the math generators (missed code judo)

**Where:** `packs/world-ch/src/situations/*.ts`: 22 situations, about 4,100 lines (bakery 958, shop 781,
farm 698, money 620, till 589, …). Supporting code: `packages/world/src/director.ts:205-215`
(`nearestLevel`), `WorldScreen.tsx:82-85` (`EXPLAIN_GENERATORS`) and `content.ts:59-65` (`generatorOf`).

**What is wrong:** Each situation is a complete second generator for a skill math-ch already covers:
- its own level ladder, with `b` copied by hand ("Levels and b follow the math generators", `bakery.ts:1-4`);
- the same bug tags (`num.doubles20.added-two`, `num.count20.teen-digits-reversed`);
- its own explain, hints and feedback.

`nearestLevel`, `situationLevel`, the situation branch of `attemptFor` and the merged generator map all
exist only to bridge two ladders for one skill. Nothing ties a situation to its twin. If math-ch changes a
level's `b` or renames a bug tag, the village silently drifts.

**Shape of the fix:** Make a situation a frame on an existing generator:
`defineSituation({ id, station, interaction, generator: 'num.doubles20.basic', story: (data, t) => Said })`.
It reuses that generator's `generate`, `answer`, `bugs`, `explain` and levels, and replaces only the
prompt's story line. Keep the full-generator form as an escape hatch for data the subject generator does
not have, such as money in rappen at the till.

This deletes `nearestLevel`, `situationLevel`, `EXPLAIN_GENERATORS`, the `generatorOf` branch and most of
the 4,100 lines. The validator then checks "the story renders for every level". Effort **L**. Not urgent
while the world is off, but it has to come before W2 adds more stations.

## 5. Parallel vocabularies for things the codebase already has (bespoke helpers)

**Pictures of things.** `packages/world/src/types.ts:114,135` defines closed `PLACE_ICONS` and
`ITEM_ICONS` lists. They are mapped to lucide icons in `apps/app/src/world/ItemIcon.tsx` and checked
again in `validate.ts`. The shared picture set already has 22 of the 34 names (apple, carrot, egg, bread,
cake, milk, cheese, toothbrush, house, school, …).

Fix: `ItemDef.picture` / `PlaceDef.picture`, checked with `isPicture` and drawn with `<Picture>`. This
deletes both enums, `ItemIcon.tsx` and two validator branches.

**Money.** There are four formatters plus hard-coded text:
- `chf()` at `WorldScreen.tsx:115` and an identical `francs()` at `TaskView.tsx:46`;
- `(world.earned / 100).toFixed(2)` at `WorldScreen.tsx:1052`, which ignores the locale;
- literal `'Fr.'` at `WorldScreen.tsx:615,650,1212` and `TaskView.tsx:84,89`. fr-CH writes "fr.", so this
  is wrong in three locales.

The pack meanwhile has `village.sit.common.money` (`situations/shared.ts:15`). Widgets have `CURRENCY`
(`scenes/labels.ts`), and pack-sdk `describeScene` has its own `currency` per locale.

Fix: one `formatMoney(rappen, locale)` (or `t.money`) in core or pack-sdk, used by scenes, descriptions,
situations and the world UI.

**Smaller copies:**
- `L(de, fr, it, en, rm)` is redefined in `packs/world-ch/src/items.ts:5` and `village.ts:17`; the
  canonical `localized` already exists (`pack-sdk/src/define.ts:19`).
- `packages/world/src/validate.ts:42-62,300-328` repeats the pack validator's id, version, ß, TODO and
  name checks, and has already drifted: ß is rejected in every locale here, but only in de-CH in
  `pack-cli/src/validate.ts:797`. Fix: export the text and name checks from pack-cli or pack-sdk and call
  them.

Effort **S–M**.

## 6. Widgets: the `InputSpec` kind is dispatched in seven places, two of them not exhaustive

**Where:**
- `packages/widgets/src/inputs/AnswerInput.tsx`: the early-return chain (85-150), then `let area: ReactNode`
  and `switch` (241-310), and `penSupports` (64-74).
- `ink/PenAnswer.tsx`: the `PenSpec` Exclude type (34) and `fieldsFor` (45-89).
- `inputs/draft.ts`: `emptyDraft` and `fieldsOf`.
- `inputs/keys.ts`: `keypadFor` (52) and `allowedChars` (118).

**What is wrong:** Each new input kind means editing about seven places, and two of them fail silently:
- `penSupports` is an if-list that returns `true` for any kind it does not name, so a new tap-only kind
  gets a pen switch.
- AnswerInput's `area` switch has no exhaustiveness check, so a kind missing from the early-return chain
  renders an empty answer area.

`fieldsFor` in PenAnswer and AnswerInput's box switch both encode "which boxes, with which labels and
sizes". That is the same idea in two places.

**Shape of the fix:**
- `const BOX_KINDS = ['number', 'fraction', 'quotientRemainder', 'point', 'compound', 'expression'] as const`
  and `type BoxSpec = Extract<InputSpec, { kind: BoxKind }>`.
- One `boxesOf(spec, labels): BoxDef[]` (name, label, size, number type), used by both the key layout and
  the pen layout.
- `penSupports` becomes `isBoxSpec(spec) && (spec.kind !== 'expression' || …)`.
- The tap kinds go through `const TAP_INPUTS = {…} satisfies Record<TapKind, Component>`.

Also replace `decimalComma: locale === 'fr-CH' || locale === 'it-CH'` (`PenAnswer.tsx:191`) with the
canonical `NOTATION[locale].decimal === ','`. Effort **M**.

## 7. Hand-synced token lists in the world renderer, and `!` on every colour

**Where:** Four lists that must match:
- `TILE_LOOKS` (`packages/world/src/types.ts`);
- the `drawTile` switch and `WORLD_VARS` (`apps/app/src/world/renderer.ts:19-50`);
- `--world-*` in both theme blocks of `themes.css`.

**What is wrong:** `Palette` is `Record<string, string>`, so every use is `p['grass']!`. A token missing
from one theme reads as `''`, and the canvas silently keeps the previous fill.

**Shape of the fix:** `const WORLD_TOKENS = [...] as const; type Palette = Record<(typeof WORLD_TOKENS)[number], string>`,
read with `p.grass`. Add a test that every token is declared in both themes, the way `themes.test.ts` already
does for `BASE_TOKENS`. Do this together with moving the tokens out of `packages/ui` (finding 1).
Effort **S**.

## 8. `quests.ts` is 2198 lines, with two lists kept in sync by key strings (presumptive blocker: over 1000)

**Where:** `packs/world-ch/src/quests.ts`. Templates are on lines 1-750 and refer to their texts by key,
e.g. `m('village.q.cake.title')`. About 1,450 lines of `QUEST_MESSAGES` follow.

**What is wrong:** The validator catches a missing key. But `pack-cli/src/world.ts:53,69` explicitly
filters out "unused message", so a removed step leaves orphan texts in five languages, and nothing reports
them. The keys only exist to join two halves of the same file.

**Shape of the fix:** A builder with the rows inline:
`quest('cake', { giver, years, title: [de, fr, it, en, rm], steps: [task('village.shop.till', [..5], { gives })] })`.
It derives keys and messages, so orphans cannot exist. Split the quests into one file per giver or place
(each under 400 lines). Effort **M**.

---

## Size facts

| Over 1000 lines | Lines |
|---|---|
| `packs/world-ch/src/quests.ts` | 2198 |
| `apps/app/src/world/WorldScreen.tsx` | 1229 |

| 600 to 1000 lines | Lines |
|---|---|
| `packs/world-ch/src/situations/bakery.ts` | 958 |
| `packs/world-ch/src/situations/shop.ts` | 781 |
| `packages/ink/src/synth.ts` (training and tests only, shipped in the package) | 770 |
| `packs/world-ch/src/situations/farm.ts` | 698 |
| `packs/world-ch/src/situations/money.ts` | 620 |

Widgets, ui, pictures and tools/ink have no file over 600. The largest are `SceneView.test.tsx` (557) and
`AnswerInput.tsx` (510).

## What is well shaped and should be kept

- **One scene renderer for screen and print.** `SceneView` is reused by the exam PDF through
  `renderToStaticMarkup`. Scene examples are tested against `SCENE_TYPES`, and colour-free tones use
  patterns. This is the model the input dispatch (finding 6) should follow.
- **Ink.** It is pure, the recognizer is a lazy chunk, and the training network has a parity test against
  the shipped forward pass (`tools/ink/src/net.test.ts`) that reuses `conv` from the package. This is the
  right answer to a forced parallel implementation.
- **`packages/ui`.** Tiny primitives, and themes checked against pack-sdk `BASE_TOKENS` and the contrast
  rules in a test.
- **The world's core.** `packages/world` is pure, the "never take away" economy lives in one reducer, the
  UI is one lazy chunk behind a flag the bundler folds, and `ProblemView` exposes generic seams (`toolkit`,
  `before`) rather than world-specific ones. The isolation problem is the leftovers in finding 1, not the
  architecture.

## Effort summary

| # | Finding | Effort |
|---|---|---|
| 1 | World isolation | M |
| 2 | Quest flow in two places, flattened `BoundTask` | M |
| 3 | `WorldScreen` split | M |
| 4 | Situations as frames on generators | L |
| 5 | Parallel vocabularies | S–M |
| 6 | Input-kind dispatch | M |
| 7 | Token lists | S |
| 8 | `quests.ts` builder and split | M |
