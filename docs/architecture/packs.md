# Content packs: `@openmathesis/subjects` and `@openmathesis/pack-math-ch`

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
| `topics/<folder>/content.ts` | `content: TopicContent` (generators, lessons, summary, uses cards, messages) for `index.ts` |
| `test/pack.test.ts` | Validates the whole pack with 20 seeds while working; CI runs `pnpm validate` with 500 |

**Number strand (phase 4).** The full graph of MA.1 "Zahl und Variable": 34 topics and 127 skills
(18 extended), each topic with a theory note in `topics/<folder>/theory.md` (eleven headings; section 11
"Where it is used" feeds the "Wozu?" cards). Topics are listed by years; the app sorts them the same way.
Skill indexes are stable and never reused (`NEXT_SKILL_INDEX` is 128). Puzzle formats (`num.walls`,
`num.triangles`, `num.operative`) carry `puzzle: true` for the stretch slot. The choices behind the graph
are in the decision log (PLAN.md 17); the open questions for the teacher review are in
[curriculum-notes.md](../curriculum-notes.md) section 3.

| Topic | Years | Skills | Extended | LP21 |
|---|---|---|---|---|
| `num.numbers-20` | 1–1 | 3 |  | A.1.a, A.1.b, A.2.a, A.2.b, C.2.b |
| `num.add-sub-20` | 1–2 | 9 |  | A.3.a, A.3.b, A.4.b, A.4.c, C.1.b |
| `num.patterns` | 1–3 | 4 |  | B.1.b, B.1.c, B.1.d, A.2.c, C.2.f |
| `num.numbers-100` | 2–2 | 3 |  | A.1.c, A.2.c, A.2.d, C.2.c |
| `num.add-sub-100` | 2–3 | 6 |  | A.3.b, A.3.c, C.1.c |
| `num.times-tables` | 2–3 | 6 |  | A.1.c, A.1.d, A.3.c, A.3.d, A.4.d, A.4.e |
| `num.numbers-1000` | 3–3 | 2 |  | A.1.e, A.2.e, C.2.e |
| `num.add-sub-1000` | 3–4 | 3 |  | A.3.d, A.3.e, C.1.e |
| `num.written-add-sub` | 3–4 | 2 |  | A.3.d |
| `num.div-1digit` | 3–4 | 3 |  | A.3.e, A.4.e, B.2.e |
| `num.round-estimate` | 3–5 | 4 |  | A.1.g, A.2.g, A.2.h, A.4.f, A.4.g, B.2.f |
| `num.mul-semi` | 4–5 | 3 |  | A.3.e, A.4.f, B.2.f, C.1.e |
| `frac.basics` | 4–5 | 4 |  | A.1.g, A.2.g, B.1.i, C.2.g |
| `num.large-numbers` | 4–7 | 4 |  | A.1.f, A.1.i, A.2.f, A.3.e |
| `dec.add-sub` | 5–6 | 3 |  | A.1.g, A.2.g, A.2.h, A.3.f |
| `frac.equivalent` | 5–6 | 3 |  | A.2.g, A.3.f |
| `num.order-of-operations` | 5–6 | 3 |  | A.4.f, A.4.h, A.4.i |
| `num.written-mul-div` | 5–6 | 3 | 3 | A.3.e |
| `frac.add-sub` | 5–6 | 5 |  | A.3.f, C.1.g |
| `num.multiples-divisors` | 5–7 | 7 | 2 | A.1.g, A.1.h, A.3.h, A.4.g, A.4.h |
| `dec.mul-div` | 5–7 | 5 |  | A.2.i, A.3.g, A.3.i, B.2.h, C.1.f |
| `frac.convert` | 6–6 | 3 |  | A.1.g, A.1.h, A.3.g |
| `frac.mul-div` | 6–7 | 4 |  | A.3.g, A.3.i, C.1.g |
| `eq.linear` | 6–8 | 6 | 4 | A.4.h, A.4.j, B.2.i |
| `int.add-sub` | 7–8 | 2 |  | A.1.i, A.2.j, A.3.i |
| `pct.calc` | 7–8 | 5 |  | A.2.h, A.3.h |
| `term.simplify` | 7–8 | 4 |  | A.1.i, A.4.i, A.4.j, A.4.k, C.2.j |
| `pow.basics` | 7–8 | 3 |  | A.1.i, A.1.j, A.3.i, A.3.j, A.4.i |
| `int.mul-div` | 7–8 | 3 |  | A.1.k, A.3.i |
| `root.square` | 8–8 | 2 |  | A.1.i, A.3.i, C.1.i |
| `term.expand` | 8–9 | 5 | 4 | A.4.i, A.4.j, A.4.l, C.1.h |
| `pow.laws` | 9–9 | 2 | 2 | A.1.k, A.3.j, A.4.m |
| `eq.quadratic` | 9–9 | 2 | 2 | A.4.l |
| `eq.systems` | 9–9 | 1 | 1 | A.4.m |

Generators, lessons, summaries and uses cards for the new skills come in batches by topic (phase 4); a
topic with generators but without a summary or uses card gives a validator warning.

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
