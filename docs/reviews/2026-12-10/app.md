# Structural review: apps/app/src (without world/)

**Verdict: approve with changes.** The shell is well layered (outline vs. content, injected store deps, typed i18n), but the app still thinks "subject = math" in a dozen shared places, the practice loop exists three times, and the prototype flag has no single home. Findings 1–3 are presumptive blockers for the next subject or the next flow.

---

## 1. [Presumptive blocker] "math" is hard-coded as a subject id across shared screens, and one site shows wrong numbers

**Where**
- `screens/StudentHome.tsx:33-36`: `progress = { math: { value: summary.progress, … } }`. `summary.progress` comes from `summarizeProgress` over the **whole** curriculum: math, sek2 and NMG (and Dutch for a profile without a school year). So the maths tile's ring shows a mix of subjects. The comment "every subject gets its own once it has a pack" is out of date: NMG and NL have packs now.
- `screens/SettingsScreen.tsx:162-167` (`FindLevelAgain`): resets the areas of **every** subject, then sends the student to `learn/math` only.
- `screens/SubjectScreen.tsx:84,87,115,159`: the tagline, the Rechenblatt link and "to maths" on the coming-soon band.
- `screens/overview/SubjectOverview.tsx:156`: the "uses" link is shown only when `subject === 'math'`, not when the subject has uses.
- `screens/practice/SessionScreen.tsx:345-347`: the Rechenblatt is offered only when `subjectOfTopic(...) !== 'math'` is false.
- `screens/HowILearnScreen.tsx:41`: back always goes to `subject/math`.
- `components/PlaylistEditor.tsx:65`, `teacher/TopicPicker.tsx:28`, `teacher/ClassCodes.tsx:153`: `subjectContent('math')`.
- `packs/PacksScreen.tsx:99,102`: only `math-ch` is protected as a built-in id. Imported packs named `math-ch-sek2`, `nmg-ch` or `nl-de` are not refused.

**Why it costs.** Each new pack or subject means another hunt through these sites, and none of them fails when you forget one. The NMG and Dutch packs already show it: the wrong ring, the reset that touches every subject, and the missing protection for built-in ids are all things that quietly went wrong. A capability that belongs to the subject (or pack) is instead stored as a string comparison in the screen.

**Shape of the fix.**
- Give the subject (or its pack) declared capabilities: `SubjectDef.tools?: readonly ('rechenblatt')[]`, and `SubjectDef.tagline?: LocalizedText` (or a message key). Screens ask `hasTool(subject, 'rechenblatt')`. SessionScreen asks it about the item's subject.
- "Has uses" comes from the content (`subjectUses(subject).length`, or a `uses` count in the outline), not from the id.
- Per-subject progress: `subjectProgress(summary, subject)`, which takes the mean over `summary.areas` restricted to `subjectAreas(subject)`. StudentHome builds `progress` for every available subject in one `Object.fromEntries`.
- `FindLevelAgain` either resets the areas of one subject (and is offered per subject), or sends the student to `learn/all`.
- Teacher pickers take a `subject` prop. Until teacher mode is multi-subject, one named constant `TEACHER_SUBJECT` makes the restriction explicit instead of spreading it over three files.
- The PacksScreen check uses the built-in pack ids (see finding 8).

**Effort:** M.

## 2. [Presumptive blocker] The practice loop exists three times, and SessionScreen carries a second mode inside its own

**Where**
- **Serving a problem.** `screens/practice/SessionScreen.tsx:123-151` (`serve`) and `screens/practice/CalibrationFlow.tsx:50-71` (`step`) both do the same chain: pick → `usableChoice(picked, lang => platform.speech.canSpeak(lang))` → `instanceFor` → push onto the recent window. Calibration hard-codes `slice(-3)` where Session uses `NO_REPEAT`.
- **Settling a problem.** `attemptOf` → record → `save` appears in `SessionScreen.tsx:257-263`, `CalibrationFlow.tsx:107-116` and `world/WorldScreen.tsx:460-479`.
- **The playlist "script" mode.** It runs through `serve` (`script ? … : nextItem`), `teach` (`!script`), `again` (`script ? {} : { onAgain }`) and a separate `scripted()` helper. That helper invents engine data (`p: 0.7, reason: 'slot'`, `SessionScreen.tsx:108-120`) so a scripted item looks like a scheduler choice.
- `next()` (`:245-255`) and `skipProblem()` (`:298-310`) repeat the same "serve, or finish when empty" logic.
- `engineContext(schoolYear)` is rebuilt in seven places in one component.

**Why it costs.** Changes to the loop must now be made in three places: a new device constraint (like the voice check), a new attempt field, or a change to the repeat window. Calibration has already drifted (`-3`). The script mode means every reader of the session screen has to keep the playlist case in mind. The made-up `Choice` fields also enter `afterAttempt` and the session state, where they look like real scheduler output.

**Shape of the fix.** Add a pure `learning/feed.ts`:

```ts
interface ProblemSource {
  pick(state: FeedState, ctx: EngineContext, rng: Rng): { skill; generator; level; seed? } | undefined
  readonly teaches: boolean      // theory before a new skill
  readonly repeatable: boolean   // "again" at the end
}
schedulerSource(plan), calibrationSource(cal), scriptSource(script)
serveProblem(pick, state, ctx): FeedState   // usableChoice + instance + recent window, once
settleProblem(state, result, ctx): { learner, attempt, … }
```

SessionScreen picks its source once and loses every `script ?` branch. CalibrationFlow keeps only its intro and done views. `next` and `skip` share one `advance(feedAfter)`. The world can use the same two functions later (that review covers it). Compute `ctx` once per handler.

**Effort:** M–L.

## 3. [Presumptive blocker] The prototype flag has four guards, two mechanisms and a stale doc, and world code ships in the published build

**Where**
- `App.tsx:19` and `teacher/ClassCodes.tsx:34` use the literal `__PROTOTYPES__`.
- `screens/StudentHome.tsx:105` and `screens/TeacherCodeScreen.tsx:192-196` use the imported `PROTOTYPES`.
- The TeacherCodeScreen site does a dynamic `import('../world/join.ts')`. `prototypes.ts` itself warns that this pattern does not drop the import.

**Verified (fixed on 2026-12-10: `TeacherCodeScreen` now checks the `__PROTOTYPES__` literal and the build has no world chunk).** I built without `VITE_PROTOTYPES` into a scratch folder. The output contains `assets/join-*.js` (188 KB of world code), and `sw.js` precaches it, so every published-site user downloads it. The branch itself was folded away, but the chunk is still emitted.

**Also:**
- The `prototypes.ts` doc says prototypes run "in local builds … the Pages build sets `VITE_PUBLIC_SITE=1`". `vite.config.ts:54-55` says they are off unless `VITE_PROTOTYPES=1`. One of the two is stale.
- `Route 'world'`, `CodesTab 'quests'` and `ProfilePatch.world` exist with or without the flag. In a published build, `#/world` falls through to StudentHome without any notice.

**Why it costs.** Every new prototype entry point needs the author to know the "literal, not the import" rule. One site already broke it, and the cost lands on every user's download and cache.

**Shape of the fix.** Put one feature handle in `prototypes.ts`, with the only `__PROTOTYPES__` literal in the app:

```ts
export const world = __PROTOTYPES__
  ? { Screen: lazy(() => import('./world/WorldScreen.tsx')),
      QuestCodes: lazy(() => import('./world/QuestCodes.tsx')),
      joinQuest: () => import('./world/join.ts') }
  : undefined
```

Consumers check `world?.…`. Then delete the `PROTOTYPES` boolean and fix the doc. The route parser can map `#/world` to home when `!world`.

**Effort:** S.

## 4. The app re-derives "a subject with its own levels" after the engine already took that rule over

**Where**
- `screens/overview/TopicCard.tsx:49`: `later && !subject?.levels`. This is redundant since e6c2ce3: the engine's `later` is already false for free areas (`packages/engine/src/progress.ts:157,208`).
- `learning/useProgress.ts:31-41` (`subjectCounts`) copies the engine's `expected` filter (`progress.ts:240-245`) almost line for line, to get counts the engine computes and then drops.
- `learning/engine.ts:101-113`: the `freeAreas` cache is keyed on installed pack ids, which cannot change without a restart.

**Why it costs.** There are now two sources of truth for "expected by the school year". The next change to the rule (for example a third subject with levels, or a different cutoff) will update one and not the other, and the ring label will disagree with the ring value.

**Shape of the fix.**
- `summarizeProgress` returns `expected: { secure, total }` next to `progress` (or per area, which also serves finding 1). Delete `subjectCounts` and the TopicCard check.
- `freeAreas` becomes a module constant, computed once like `OUTLINES`.

**Effort:** S.

## 5. Playlist progress is a parallel array kept in step by hand at seven sites

**Where.** `PlaylistRecord.done: number[]` runs parallel to `entries` (`data/model.ts:250-263`). The sites that keep it in step:
- `screens/playlists/PlaylistsScreen.tsx:56`
- `screens/topic/AddToPlaylist.tsx:45,51`
- `screens/TeacherCodeScreen.tsx:183`
- `screens/playlists/PlaylistScreen.tsx:82,104,119`
- `components/PlaylistEditor.tsx:155`
- `learning/playlist.ts:markDone`

The whole record is built in three screens, each with its own `randomId()` / `Date.now()`, while the store already has injected `newId` / `now`.

**Why it costs.** Every new edit operation must remember the invariant `done.length === entries.length`, and forgetting it fails silently (`?? 0` everywhere hides it). Also, `PlaylistScreen.tsx:82` resets all progress on any edit, which is easy to miss because the rule is spread out.

**Shape of the fix.**
- **Cheap version.** Make `learning/playlist.ts` own every change: `newPlaylist(...)`, `addEntry(record, entry)`, `setEntries(record, entries)` (which keeps `done` for unchanged entries) and `resetProgress(record)`. Add a store `createPlaylist` that stamps the id and time. Screens no longer touch `done`.
- **Proper version (with a Dexie upgrade).** Store `done` on each entry, and the parallel array is gone.

**Effort:** S (operations only), M (with the migration).

## 6. The store is half state, half pass-through repository, so ten screens hand-roll async loading

**Where.** In `data/store.ts`, about 20 methods (sheets, playlists, classes, scans, packs, ink samples) only read or write Dexie and never touch store state. Consumers therefore each write their own loading effect with a `let live/alive/cancelled` flag:
- `PracticeScreen.tsx:177`
- `PlaylistsScreen.tsx:31`, `PlaylistScreen.tsx:27`
- `RechenblattScreens.tsx:49`, `rechenblatt/useSheet.ts:86`
- `InkSamplesScreen.tsx:61`
- `SettingsScreen.tsx:512`, `Backup.tsx:139`
- `teacher/useCode.ts:11`
- `teacher/useClass.ts`, with manual `reload()` calls after every change

Some screens also copy their writes into local state by hand (`RechenblattScreens.tsx` rename/destroy).

**Why it costs.** Each new list screen copies the pattern again. Data can go stale between screens: a playlist saved in one place is not seen elsewhere until a reload. The optimistic copy is a second write path that can drift from what the database actually holds.

**Shape of the fix.** Use one data hook:
- either `useLiveQuery` from `dexie-react-hooks` (Apache-2.0, same author as Dexie),
- or a 20-line `useQuery(key, load)` that store writes invalidate.

The repository methods stay as plain functions. The live flags, the `reload` callbacks and the optimistic copying all go away.

**Effort:** M.

## 7. A route is declared in four parallel places

**Where**
- The `Route` union (`router.ts:8-76`).
- `parseRoute` (`:102-192`).
- `routeToHash` (`:200-277`).
- `isTeacherRoute`, which repeats the `TeacherRoute` type's name list (`:86-100`).
- The screen dispatch in `App.tsx:89-208`, split over `Screens`, `studentScreen` and `learningScreen`, with the role rules mixed in.

`router.test.ts` round-trips the routes it lists, but nothing checks the dispatch. A route that App forgets renders StudentHome without any error.

**Why it costs.** Adding a screen means editing five places, and only two of them are checked. Who may see which route (student only, teacher only, before onboarding) is written as `if` order, not as data.

**Shape of the fix.** One table:

```ts
const ROUTES = {
  summary: { path: 'topic/:topic/summary', role: 'any', screen: SummaryRoute },
  …
} as const satisfies RouteTable
```

`parseRoute`, `routeToHash`, `TeacherRoute` and the dispatch are all derived from it. The role gate becomes one lookup. The `Route` type is inferred from `path`.

**Effort:** M.

## 8. Hand-maintained lists of built-in packs and of database tables

**Where**
- **Built-in packs.** `content.ts:52,67-71` lists the four built-in packs twice (outlines and metadata). `learning/packContent.ts:45-51` lists them a third time (full packs). `packs/PacksScreen.tsx:99-102` knows only one of them (finding 1).
- **Database tables.** `data/store.ts:270-280` (`deleteProfile`) and `data/backup.ts:63-74` each list the tables by hand. No test says which tables are per profile or included in the backup.

**Why it costs.** Two cases fail silently:
- A fifth built-in pack added to one list and not the others. It gets an outline without generators (skills shown but never served), or generators without an outline (never scheduled).
- A new per-profile table that is not added to `deleteProfile` keeps data after the profile is deleted. That conflicts with the privacy promise.

**Shape of the fix.**
- One registry: `BUILT_IN_PACKS = [{ outline: mathOutline, meta: MATH_PACK, load: () => import('@openmathesis/pack-math-ch') }, …]`. `content.ts`, `packContent.ts` and the PacksScreen id check all derive from it. (`packContent` can keep static imports if lazy loading per pack is not wanted, but it takes the order from the registry.)
- For the tables: `const TABLE_ROLES: Record<keyof AppTables, 'device' | 'perProfile' | 'teacher' | 'local'>`, checked by a test against `db.tables`. `deleteProfile` and `makeBackup` iterate over it.

**Effort:** S.

---

## Size facts (scope: apps/app/src without world/)

- **Over 1000 lines:** none. (`world/WorldScreen.tsx` has 1229, but it belongs to the other reviewer.)
- **Over 600 lines:**
  - `exam/pdf.ts`: 706. `answerBlock` alone is about 190 lines (`:414-606`), a switch over answer kinds. It could be split into one block builder per kind in `exam/answers.ts`.
  - The i18n catalogs, `i18n/messages/*.json`: 983 each (data, which is fine).
- **Close to 600:**
  - `screens/SettingsScreen.tsx`: 594. It is already split into sections, so it is a candidate to become a `settings/` folder when the next section is added.
  - `rechenblatt/SheetEditor.tsx`: 513.
  - `data/store.ts`: 489.
  - `screens/practice/SessionScreen.tsx`: 496. It would shrink with finding 2.

## What is well shaped (keep)

- `learning/engine.ts` (outlines, curriculum, clock) vs. `learning/packContent.ts` (generators and messages, loaded lazily) is a clean split with a clear reason, and the comments say why.
- The i18n setup: `MessageKey` is derived from `en.json`, there is one chunk per locale, and `I18nProvider` keeps the old language shown while a new one loads. Typed, small, no extra layers.
- The store has injected `now` / `newId` / `db`, and the selectors (`selectActiveProfile`, `selectSettings`) settle the "profile or device" question in one place. `SettingChoice<K extends keyof Settings>` is a good generic.
- `ProblemView` reports results in the engine's own terms (`ProblemResult`), so the engine boundary stays narrow. The `usableChoice` / `toolkitFor` / `languageOf` trio keeps Dutch-specific behaviour as data on the pack (`PackDef.language`), not as branches. That is the model finding 1 should copy.

## Effort summary

| # | Finding | Effort |
|---|---|---|
| 1 | Hard-coded `math` / per-subject progress | M |
| 2 | One practice loop (`ProblemSource`) | M–L |
| 3 | One prototype handle (fixes the 188 KB leak) | S |
| 4 | Engine owns "expected" / free areas | S |
| 5 | Playlist `done` operations / move into entries | S / M |
| 6 | One async data hook | M |
| 7 | Route table | M |
| 8 | Built-in pack and table registries | S |
