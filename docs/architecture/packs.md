# Content packs in phase 0: `@openmathesis/subjects` and `@openmathesis/pack-math-ch`

The app is an engine; all content comes from packs (PLAN.md sections 7 and 13). Phase 0 has two
first-party packs that only carry metadata. The pack format, the pack SDK and loading at runtime arrive
in phases 1 and 8.

**Status:** phase 0. Verified by `packs/subjects/src/subjects.test.ts`.

## `@openmathesis/subjects` (`packs/subjects`)

The 18 subjects of Lehrplan 21 (and their equivalents in the French- and Italian-speaking cantons) shown
as tiles: `SUBJECTS: readonly SubjectDef[]` and `subjectById(id)`.

- Names in all five locales, Lehrplan 21 codes (D, F, I, R, E, MA, NMG, NT, RZG, WAH, ERG, BG, TTG, MU,
  BS, MI, L, BO), icon ids, groups (`language`, `mathematics`, `nature-society`, `arts`, `sport`,
  `media`, `career`) and the school years each subject is taught in.
- The full table of names and colors is in
  [curriculum-notes.md, section 4](../curriculum-notes.md#4-subjects-names-and-colors).
- Tests: unique ids and codes; every name present in every locale, no ß, typographic apostrophes; tile
  text contrast at least 4.5:1; year ranges inside 1–9; exactly one language subject per locale.

## `@openmathesis/pack-math-ch` (`packs/math-ch`)

`MATH_PACK` declares the subject (`math`) and the three Lehrplan 21 areas with codes, names in five
languages and icons:

| Area | Code | DE |
|---|---|---|
| `numbers` | MA.1 | Zahl und Variable |
| `shape` | MA.2 | Form und Raum |
| `quantities` | MA.3 | Grössen, Funktionen, Daten und Zufall |

**Layout.** The pack uses only the public pack SDK ([pack-sdk.md](pack-sdk.md)).

| Path | Content |
|---|---|
| `src/curriculum.ts` | Areas, topics and skills (ids, names in five languages, school years, prerequisites, LP21 codes) |
| `src/lib.ts` | Shared helpers and messages (`common.*`): results, mixed numbers, reduced fractions, no-break spaces |
| `src/index.ts` | `mathPack` (`definePack`) assembled from the topic folders; `MATH_PACK` for the home and subject screens |
| `topics/<folder>/theory.md` | The topic's theory note (PLAN.md 7.8), written before its generators |
| `topics/<folder>/generators.ts` | Generators: levels, problem data, rendering, mistakes (bug tags), hints, feedback, explanation steps |
| `topics/<folder>/messages.ts` | The topic's messages in de-CH, fr-CH, it-CH, en and rm |
| `topics/<folder>/lessons.ts` | Lessons: explain, example and practice cards |
| `topics/<folder>/content.ts` | `content: TopicContent` (generators, lessons, messages) for `index.ts` |
| `test/pack.test.ts` | Validates the whole pack with 20 seeds while working; CI runs `pnpm validate` with 500 |

**Spine (phase 1).** Thirteen topics have generators, from year 1 to year 9. Helper skills (bonds to 10,
core times facts, gcd, lcm, expand, reduce, add like fractions, one-step equations) exist so that a step
of a harder skill can open into their explanation (PLAN.md 7.3).

| Topic | Icon | Years | Generators (levels) | Lessons |
|---|---|---|---|---|
| `num.add-sub-20` | `tally` | 1–2 | `num.bonds10.basic` (3), `num.add20.cross.basic` (4) | 2 |
| `num.add-sub-100` | `plus-minus` | 2–3 | `num.sub100.cross.basic` (4) | 1 |
| `num.add-sub-1000` | `columns` | 3–4 | `num.add1000.semi.basic` (4) | 1 |
| `num.times-tables` | `grid` | 2–3 | `num.mul.core.basic` (4), `num.mul.facts.basic` (4) | 2 |
| `num.div-1digit` | `divide` | 3–4 | `num.div1.semi.basic` (5) | 1 |
| `num.multiples-divisors` | `hash` | 5–6 | `num.gcd.basic` (4), `num.lcm.basic` (4) | 2 |
| `frac.equivalent` | `pie` | 5–6 | `frac.expand.basic` (4), `frac.reduce.basic` (4) | 2 |
| `frac.add-sub` | `pizza` | 5–6 | `frac.add.like.basic` (3), `frac.add.unlike.basic` (3) | 2 |
| `dec.add-sub` | `coins` | 5–6 | `dec.addsub.basic` (4) | 1 |
| `int.add-sub` | `thermometer` | 7–8 | `int.addsub.basic` (5) | 1 |
| `pow.basics` | `superscript` | 7–8 | `pow.eval.basic` (5) | 1 |
| `term.simplify` | `variable` | 7–8 | `term.collect.basic` (5) | 1 |
| `eq.linear` | `scale` | 7–8 | `eq.onestep.basic` (3), `eq.linear.basic` (5) | 2 |

**Status.** `pnpm validate` (500 seeds per level, five locales): 0 errors, 0 warnings. Fact skills have
small problem pools by nature (the validator lists them). All problems are bare calculations: word
problems, missing-number and find-the-mistake forms from the theory notes come in phase 4. The theory
notes and all texts are AI-written: teacher review is gate G3, native review of French, Italian and
Romansh is gate G4.

**Known gaps.** In `frac.add.unlike`, step 3 opens into the explanation of adding like fractions, which
already reduces; step 4 then reduces again. `term.collect` and `eq.linear` reference `int.addsub` and
term expansion without a sub-step yet. Romansh uses "decims" (scenes), "diesavel" (speech) and
"dieschavel" (theory notes) for tenths; the native review decides.
