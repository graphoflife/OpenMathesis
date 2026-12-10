# Content packs: `@openmathesis/subjects`, `@openmathesis/pack-math-ch` and `@openmathesis/pack-math-ch-sek2`

The app is an engine; all content comes from packs (PLAN.md sections 7 and 13). Phase 0 has two
first-party packs that only carry metadata. The pack format, the pack SDK and loading at runtime arrive
in phases 1 and 8.

**Status:** phase 0. Verified by `packs/subjects/src/subjects.test.ts`.

The NMG pack `@openmathesis/pack-nmg-ch` (`packs/nmg-ch`, first version) has one area (`nature`,
NMG.2) and one topic, `nmg.farm-animals` (year 1): a deck of 8 farm-animal cards served by the skill
`nmg.farm-animals.names` ([decks.md](../specs/decks.md)) and the skill `nmg.farm-animals.products`
("which animal gives milk?", picture options). Theory note in
`packs/nmg-ch/topics/nmg-farm-animals/theory.md`; design: [nmg.md](nmg.md). Romansh texts are
unreviewed.

The Dutch sample pack `@openmathesis/pack-nl-de` (`packs/nl-de`, subject `nl`, written in German only:
`locales: ['de-CH']`, `language: { lang: 'nl-NL', autoSpeak: true }`) has one area (`vocabulary`,
NL.W) and one topic, `nl.greetings` (A1): a deck of 8 nouns with their article
(`nl.greetings.cards`), typing the noun with its article from the German gloss
(`nl.greetings.words.translate`, answer `text`) and four set phrases built from word tiles
(`nl.greetings.sentences.build`, answer `tiles`). It exercises the engine pieces for language courses;
the A1–B1 course follows [dutch.md](dutch.md). Theory note in
`packs/nl-de/topics/nl-greetings/theory.md`. The Dutch is unreviewed.

A further first-party pack, `@openmathesis/pack-themes-default` (`packs/themes-default`, phase 7), holds
the built-in themes, the sticker set, the sound sets and the avatar parts:
[personal-space.md](personal-space.md).

## `@openmathesis/subjects` (`packs/subjects`)

The 18 subjects of Lehrplan 21 (and their equivalents in the French- and Italian-speaking cantons), plus `nl` (Niederländisch), shown
as tiles: `SUBJECTS: readonly SubjectDef[]` and `subjectById(id)`.

- Names in all five locales, Lehrplan 21 codes (D, F, I, R, E, MA, NMG, NT, RZG, WAH, ERG, BG, TTG, MU,
  BS, MI, L, BO), icon ids, groups (`language`, `mathematics`, `nature-society`, `arts`, `sport`,
  `media`, `career`) and the school years each subject is taught in.
- The full table of names and colors is in
  [curriculum-notes.md, section 4](../curriculum-notes.md#4-subjects-names-and-colors).
- Tests: unique ids and codes; every name present in every locale, no ß, typographic apostrophes; tile
  text contrast at least 4.5:1; year ranges inside 1–9; exactly one language subject per locale.
- `CEFR_LEVELS` (A1 = years 3–5, A2 = 6–7, B1 = 8–9) for subjects whose levels are CEFR; the subject
  `nl` (Niederländisch, group `language`) declares them, so its topics show "A1" instead of a school
  year (topic cards, topic page, summary, Lernlandkarte columns; `SubjectDef.levels`).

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
| `src/lib.ts` | The pack's shared messages (`common.*`) and, in math-ch, `fractionResult`. Everything else comes from the SDK and core |
| `src/index.ts` | `mathPack`: the SDK's `packFromTopics(frame, contents, COMMON_MESSAGES)` collects every topic folder's generators, lessons, summary, uses, deck and messages (the same call in every pack, so no pack drops a field); `MATH_PACK` for the home and subject screens |
| `topics/<folder>/theory.md` | The topic's theory note (PLAN.md 7.8), written before its generators |
| `topics/<folder>/generators.ts` | Generators: levels, problem data, rendering, mistakes (bug tags), hints, feedback, explanation steps. A topic with several generators keeps one file per generator (`of.ts`, `rate.ts`, …), helpers shared by several in `common.ts`, and `generators.ts` re-exporting them; no file over about 1000 lines |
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

**Content (phase 4).** Every topic has its generators, lessons (two for the key skill of a topic), a
printable summary and "Wozu?" cards, built in eleven parallel batches by skill cluster from one brief
([topic-content.md](../authoring/topic-content.md)). Helper skills (bonds to 10, core times facts, place
value, …) exist so that a step of a harder skill can open into their explanation (PLAN.md 7.3).
Puzzle skills (`num.walls`, `num.triangles`, `num.operative`, `num.sequence`) carry `puzzle: true`.

| Topic | Years | Generators (levels) | Lessons | Summary | Uses cards |
|---|---|---|---|---|---|
| `num.numbers-20` | 1–1 | `num.count20.basic` (4), `num.order20.basic` (4), `num.compare20.basic` (4) | 4 | yes | 4 |
| `num.add-sub-20` | 1–2 | `num.addsub10.basic` (4), `num.bonds10.basic` (3), `num.doubles20.basic` (3), `num.add20.nocross.basic` (3), `num.sub20.nocross.basic` (3), `num.halves20.basic` (3), `num.add20.cross.basic` (4), `num.sub20.cross.basic` (4), `num.missing20.basic` (5) | 10 | yes | 5 |
| `num.patterns` | 1–3 | `num.walls.basic` (6), `num.sequence.basic` (5), `num.triangles.basic` (5), `num.operative.basic` (5) | 5 | yes | 5 |
| `num.numbers-100` | 2–2 | `num.place100.basic` (4), `num.order100.basic` (4), `num.compare100.basic` (3) | 4 | yes | 4 |
| `num.add-sub-100` | 2–3 | `num.addsub100.tens.basic` (4), `num.add100.nocross.basic` (3), `num.sub100.nocross.basic` (3), `num.add100.cross.basic` (4), `num.sub100.cross.basic` (4), `num.missing100.basic` (5) | 7 | yes | 4 |
| `num.times-tables` | 2–3 | `num.mul.idea.basic` (4), `num.mul.core.basic` (4), `num.mul.facts.basic` (4), `num.div.idea.basic` (4), `num.div.facts.basic` (4), `num.mul.tens.basic` (4) | 7 | yes | 5 |
| `num.numbers-1000` | 3–3 | `num.place1000.basic` (4), `num.order1000.basic` (4) | 3 | yes | 4 |
| `num.add-sub-1000` | 3–4 | `num.addsub1000.mental.basic` (4), `num.add1000.semi.basic` (4), `num.sub1000.semi.basic` (4) | 4 | yes | 5 |
| `num.round-estimate` | 3–5 | `num.round.basic` (4), `num.round.large.basic` (4), `num.estimate.basic` (5), `dec.round.basic` (6) | 5 | yes | 4 |
| `num.written-add-sub` | 3–4 | `num.add.written.basic` (5), `num.sub.written.basic` (5) | 3 | yes | 4 |
| `num.div-1digit` | 3–4 | `num.div.place.basic` (4), `num.div1.semi.basic` (5), `num.div1.remainder.basic` (3) | 4 | yes | 5 |
| `num.mul-semi` | 4–5 | `num.mul.place.basic` (5), `num.mul1.semi.basic` (4), `num.mul2.semi.basic` (3) | 4 | yes | 5 |
| `num.large-numbers` | 4–7 | `num.place1e6.basic` (4), `num.order1e6.basic` (4), `num.addsub.large.basic` (4), `num.place1e9.basic` (4) | 5 | yes | 5 |
| `frac.basics` | 4–5 | `frac.parts.basic` (4), `frac.of-quantity.basic` (5), `frac.number-line.basic` (4), `frac.mixed.basic` (4) | 5 | yes | 5 |
| `num.multiples-divisors` | 5–7 | `num.multiples.basic` (4), `num.divisors.basic` (4), `num.divisibility.basic` (4), `num.primes.basic` (4), `num.gcd.basic` (4), `num.lcm.basic` (4), `num.prime-factors.basic` (4) | 8 | yes | 5 |
| `dec.add-sub` | 5–6 | `dec.place-value.basic` (4), `dec.compare.basic` (3), `dec.addsub.basic` (4) | 4 | yes | 4 |
| `frac.equivalent` | 5–6 | `frac.expand.basic` (4), `frac.reduce.basic` (4), `frac.compare.basic` (4) | 3 | yes | 4 |
| `dec.mul-div` | 5–7 | `dec.pow10.basic` (4), `dec.mul.whole.basic` (4), `dec.div.whole.basic` (4), `dec.mul.basic` (4), `dec.div.basic` (4) | 6 | yes | 4 |
| `num.order-of-operations` | 5–6 | `num.ops.order.basic` (4), `num.ops.brackets.basic` (4), `num.ops.laws.basic` (4) | 4 | yes | 5 |
| `num.written-mul-div` | 5–6 | `num.mul.written.basic` (4), `num.div.written.basic` (4), `num.div2.basic` (4) | 4 | yes | 5 |
| `frac.add-sub` | 5–6 | `frac.add.like.basic` (3), `frac.sub.like.basic` (4), `frac.add.unlike.basic` (3), `frac.sub.unlike.basic` (3), `frac.addsub.mixed.basic` (4) | 6 | yes | 4 |
| `frac.convert` | 6–6 | `frac.to-dec.basic` (5), `dec.to-frac.basic` (4), `pct.idea.basic` (4) | 4 | yes | 4 |
| `frac.mul-div` | 6–7 | `frac.mul.whole.basic` (4), `frac.div.whole.basic` (4), `frac.mul.basic` (5), `frac.div.basic` (4) | 5 | yes | 5 |
| `int.add-sub` | 7–8 | `int.order.basic` (3), `int.addsub.basic` (5) | 3 | yes | 5 |
| `pct.calc` | 7–8 | `pct.of.basic` (4), `pct.rate.basic` (4), `pct.base.basic` (4), `pct.change.basic` (5), `pct.interest.basic` (5) | 6 | yes | 6 |
| `term.simplify` | 7–8 | `term.write.basic` (5), `term.evaluate.basic` (4), `term.collect.basic` (5), `term.mul.basic` (5) | 5 | yes | 5 |
| `eq.linear` | 6–8 | `eq.try.basic` (5), `eq.onestep.basic` (3), `eq.linear.basic` (5), `eq.brackets.basic` (4), `eq.word.basic` (5), `eq.fractions.basic` (4) | 7 | yes | 4 |
| `pow.basics` | 7–8 | `pow.eval.basic` (5), `pow.ten.basic` (4), `pow.sci.basic` (5) | 5 | yes | 4 |
| `int.mul-div` | 7–8 | `int.muldiv.basic` (4), `int.mixed.basic` (4), `rat.ops.basic` (4) | 4 | yes | 5 |
| `root.square` | 8–8 | `root.square.basic` (5), `root.estimate.basic` (4) | 3 | yes | 5 |
| `term.expand` | 8–9 | `term.expand.basic` (5), `term.factor.basic` (4), `term.binomial.basic` (3), `term.binomial-formulas.basic` (3), `term.factor.binomial.basic` (3) | 6 | yes | 6 |
| `pow.laws` | 9–9 | `pow.laws.basic` (5), `pow.negative.basic` (5) | 4 | yes | 4 |
| `eq.quadratic` | 9–9 | `eq.quadratic.pure.basic` (4), `eq.quadratic.factored.basic` (5) | 3 | yes | 4 |
| `eq.systems` | 9–9 | `eq.system.basic` (6) | 2 | yes | 4 |

**Shape, quantity, function and data strands (phase 9).** MA.2 "Form und Raum" and MA.3 "Grössen,
Funktionen, Daten und Zufall": 21 topics and 73 skills (indexes 128–200, `NEXT_SKILL_INDEX` is 201), each
with its theory note. They use the scene catalog v3 (clock, money, ruler, figure, solid, cubes, plane,
chart, table, chance) and the answer kinds added for them: `point` (3|5), `compound` (3 m 45 cm,
2 h 15 min) and a unit beside the box ("Fr. □", "□ cm"). LP21 codes are at competence level only (decision
log, 2026-12-05).

| Area | Topics |
|---|---|
| Form und Raum | `geo.plane-shapes`, `geo.symmetry`, `geo.solids`, `geo.perimeter-area`, `geo.angles`, `geo.coordinates`, `geo.volume`, `geo.circle`, `geo.pythagoras`, `geo.similarity` |
| Grössen | `qty.money`, `qty.time`, `qty.length`, `qty.mass-capacity`, `qty.area-volume-units`, `qty.proportion`, `qty.speed` |
| Funktionen, Daten, Zufall | `fn.linear`, `data.charts`, `data.statistics`, `prob.chance` |

Conventions: money is written "Fr. 3.50" / "Fr. 8.–" with the amount in the locale notation; π is 3.14,
stated in every prompt; Pythagoras uses Pythagorean triples only, so every root is exact. Each topic
folder splits its generators into one file per skill, with `generators.ts` collecting them.

**Status.** `pnpm validate` (500 seeds per level, five locales): 55 topics, 200 skills, all with
generators and lessons, 257 lessons, 55 summaries, 257 uses cards; 0 errors, 0 warnings. Fact skills and a few capped forms have small
problem pools (the validator lists them). Deviations from a theory note are written into that note's
section 10 ("as built"). The theory notes and all texts are AI-written: teacher review is gate G3,
native review of French, Italian and Romansh is gate G4 (review sheets: `pnpm review-sheets`).

**Known gaps.** No answer kind for several numbers (lists of factors or divisors, pairs, sets), so those
items are choices or ask for one field; no free estimates (choices or prescribed roundings); no typed
scientific notation with a decimal factor (the term keypad has no decimal point). Coins and notes,
the coordinate plane and value tables exist since the scene catalog v3; still missing are a bar model
and a 10×10 grid. Romansh place-value and tenths words
differ between topics ("dieschina"/"diescher", "decims"/"diesavel"/"dieschavels"); the native review
decides one set.

## `@openmathesis/pack-math-ch-sek2` (`packs/math-ch-sek2`, phase 11)

Mathematics of the Gymnasium (years 10–13) and the first university year (14–15), in a second pack
because the first would outgrow the 12 MB pack-file limit (decision log 2026-12-06). It `requires`
math-ch (package.json `openmathesis.requires`): its topics sit in math-ch's three areas, and its skills
name math-ch skills as prerequisites. Same layout as math-ch (`src/curriculum.ts`, `src/outline.ts`,
`src/lib.ts` as a copy, `topics/<folder>/`); skill indexes start at 1001. The app loads its outline at
start and the full pack with the practice screens; `pnpm validate` and `pnpm outline` cover both packs;
the simulator builds its curriculum from both.

| Area | Topics (batch 1, years 10–11) |
|---|---|
| Zahl und Variable | `alg.powers-logs`, `eq.quadratic-formula`, `eq.inequalities`, `eq.exp-log`, `seq.series` |
| Form und Raum | `geo.trig-right`, `geo.trig-general` |
| Funktionen, Daten, Zufall | `fn.concept`, `fn.quadratic`, `fn.exp-log`, `stoch.combinatorics` |

Answers with several solutions (quadratic equations, inequalities) are asked as one named solution
or as a choice of solution sets, because there is no set or interval answer kind yet. Results a
student works out with a calculator use a number answer with `tolerance` (one unit in the last place).
