# Structural review: content packs

Scope: packs/math-ch, packs/math-ch-sek2, packs/nl-de, packs/nmg-ch, packs/subjects, packs/themes-default.

**Verdict: approve with changes.** The topic-folder shape is sound, but there are no shared homes for math notation, polynomials, quantities, sampling or Dutch word machinery, so each agent-written topic rebuilt them. Findings 1–4 should be fixed before more topics copy the pattern. The comment in eq-exp-log/notation.ts, "pattern of alg-powers-logs/notation.ts", shows the copying is already happening.

## Findings (ranked by consequence)

### 1. Core cannot write the Gymnasium math, so 9 topics each have their own LaTeX and speech renderer. **Presumptive blocker.** Effort L

Where:
- math-ch-sek2/topics/alg-powers-logs/notation.ts:12
- math-ch-sek2/topics/eq-exp-log/notation.ts
- math-ch-sek2/topics/fn-exp-log/notation.ts
- math-ch-sek2/topics/calc-derivative/notation.ts
- math-ch-sek2/topics/calc-integral/notation.ts (486 lines)
- math-ch-sek2/topics/calc-limits/shared.ts:98
- math-ch-sek2/topics/geo-trig-right/trig.ts:107
- math-ch/topics/root-square/generators.ts:34
- math-ch/topics/geo-pythagoras/generators.ts:87

What is wrong:
- Each file defines its own `M = { tex, sp }` type. It keeps LaTeX and spoken text as two strings, builds them by hand alongside each other, and has its own `said(m)`, `join`, `bracket` and `root`/`lg`.
- To learn how core speaks an operator, three files parse core's own output: `between(t.speak(E.add(2, 3)), '2', '3')` in alg-powers-logs/notation.ts:39 and eq-exp-log/notation.ts, and `.split('q')` in pow-laws/rows.ts:27.
- This duplicates `toLatex` and `speakMath` in core in parallel.
- Two of the copies are already stale. root-square says "Core has no root node", but `FN_NAMES` in core now has `sqrt` (packages/core/src/expr.ts:31). Yet root-square and geo-pythagoras still write `\sqrt{…}` by hand.

Why it costs later:
- Every new sek2 topic (vectors, matrices, statistics) will copy a `notation.ts` again.
- Any fix to how math is spoken (Romansh after review, a11y) must be made N times, and the copies drift. The string-splitting tricks break silently when core rewords an operator.
- The display text and the spoken text are built separately, so they can differ, and nothing checks that they match.

Shape of the fix: add the missing nodes to core's `Expr`, render them in `toLatex`/`speakMath`, and delete every `M`.
- `{ t: 'root', n, arg }`
- `{ t: 'log', base, arg }`
- `{ t: 'apply', name, primes, args }` for f(x) and f'(x)
- `{ t: 'deg', arg }`
- `{ t: 'integral', lo?, hi?, body, var }`
- `{ t: 'limit', var, to, body }`
- `{ t: 'eval', body, lo, hi }` for the bracket [F(x)] from a to b
- `{ t: 'set', items }`

Messages then take Expr arguments (`t.say(key, { f: E.log(2, x) })`) instead of pre-joined `sp` strings. The `*.sp.*` message keys go away too (alg-powers-logs.sp.log, fn-exp-log.sp.log, …).

### 2. Polynomial and term builders copied across 9+ files, with conflicting conventions. Effort M

Where:
- `term(k, base)`: fn-poly/poly.ts:31, fn-quadratic/quad.ts:46, vec-lines/common.ts:81 (`termE`), calc-curves/curve.ts:37 (`termOf`), calc-derivative/functions.ts:127 and power.ts:126 (`termExpr`, twice in one topic), eq-inequalities/quadratic.ts:227.
- `sum(parts)`: 7 near-identical copies (fn-poly, fn-quadratic, calc-curves, calc-derivative, calc-integral, fn-concept, eq-exp-log).
- Coefficient-list polynomials: fn-poly/poly.ts:50, calc-curves/curve.ts:28, calc-integral/notation.ts:416–459, calc-limits/shared.ts, fn-concept/shared.ts:53.

What is wrong:
- The coefficient order differs between copies. fn-poly's `polyExpr(c)` is "highest power first", while calc-curves and calc-integral index by power (`p[i]` is the coefficient of xⁱ).
- `polyAt` exists 3× with three signatures.
- Core already has a sparse `Poly` and `polyToExpr` (packages/core/src/simplify.ts:86), which none of these use.

Why it costs later: someone moves a helper from one topic to another and passes coefficients in the wrong order. The result is a wrong polynomial, not a type error. Bug fixes (−0, `1·x`, a fraction coefficient's sign) have to be found in 7 places.

Shape of the fix:
- Add `E.sum(parts: (Expr | undefined)[])` and `E.term(k: Rational | number, base: Expr)` to core.
- Add a dense univariate `UPoly = readonly Rational[]` module (lowest power first, one convention) with `at`, `add`, `mul`, `scale`, `diff`, `anti`, `toExpr`, and `atExpr`, which shows a value in place of x.
- The topic files keep only their own data and generators.

### 3. 112 of 245 generators hand-write the same rejection-sampling loop, and their fallbacks are never checked. Effort M

Where: 193 loops of the form `for (let i = 0; i < 200; i++)`. 112 of them are exactly the following, e.g. math-ch/topics/dec-add-sub/place.ts:341, dec-mul-div/div-whole.ts:334, pct-calc/generators.ts:606, fn-quadratic/vertex.ts:405, vec-basics/cross.ts:465.

```ts
generate(level, rng) {
  for (let i = 0; i < N; i++) {
    const d = candidate(level, rng)
    if (problems(d, level).length === 0) return d
  }
  return FALLBACK[level.stage]
}
```

What is wrong:
- About 70 hand-written `FALLBACK[stage]` tables have to stay in sync with the levels and pass `check`. Nothing verifies that: the validator only sees what `generate` returns, and the fallback is almost never reached.
- About 18 generators return an *unchecked* fresh candidate instead (`return generateStage(level.stage, rng)` in vec-basics/cross.ts:469, fn-quadratic/vertex.ts:409, eq-quadratic-formula/word.ts:455). That quietly hides the invariant "generate returns data that passes check".
- `GeneratorDef` already has `check` (packages/pack-sdk/src/types.ts), so the SDK has everything it needs to own the loop.

Shape of the fix:
- `GeneratorDef` takes `candidate(level, rng)` and `fallback(level): Data` (or `level.fallback`) in place of `generate`. The SDK derives `generate` as the loop, with one attempt budget.
- `omp validate` runs `check` on every fallback, so a bad fallback fails CI instead of shipping.
- The 112 loops go away, and the "unchecked fallback" kind of bug can no longer happen.

### 4. nl-de: vocab.ts exists, but 7 A1/A2 vocabulary topics carry their own copies of it, already drifting. Effort M–L

Where:
- packs/nl-de/src/vocab.ts serves only nl-media, nl-nature and nl-society. Their generators.ts files are about 40 lines of configuration.
- nl-food, nl-travel, nl-town and nl-work each have a generators.ts of about 420–490 lines. nl-health and nl-feelings have about 840 lines each. nl-body, nl-house, nl-family and nl-greetings are partly the same.
- Each of these topics has its own `XWord` interface in words.ts (`FoodWord`, `TownWord`, `HealthWord`, …) and its own deck.ts.

Copy counts across the pack:

| Copy | Count |
|---|---|
| `const NL = 'nl-NL'` | 34 |
| `ARTICLES` | 11 |
| `capital` | 13 |
| `text = (s): AnswerValue` | 18 |
| `markDutch` | 8 |
| `norm`, "compared as the checker does" | 7 identical copies plus 3 variants |

`shortVowel` exists 8× with **five different regexes**:
- vocab.ts: `aa|ee|oo|uu`
- food, town, body: `…|oe`
- work: `…|oe|ie`
- travel: `ee(?!uw)|…|ei`

The local `norm` duplicates core's canonical `normalizeWords`/`sameAnswer` (packages/core/src/words.ts:25) and already differs from it: it strips accents and handles apostrophes differently.

Why it costs later:
- A fix to a slip rule or to normalization lands in one topic and not in the others.
- The next A2/B1 vocabulary topic will copy whichever file the agent opened first.

Shape of the fix:
- Put the language primitives (NL, ARTICLES, Word, markDutch, capital, asSentence, shortVowel with its exceptions as data) in `nl-de/src/dutch.ts`.
- Extend `VocabConfig` with the extra slips these topics use: a confusable pair (`lake-sea`), `choose` generators, false friends.
- Port the 7 topics so that each generators.ts looks like nl-media/generators.ts.
- Replace `norm` and `uniqueTexts` with `distinctBugs` plus core's `normalizeWords`.

Expected result: about 3.5k lines deleted, with topics reduced to word and sentence data.

### 5. Quantities have no home: Swiss money and units are rebuilt per topic, each with its own five-locale messages. Effort M

Where, for money (`money(t, …)`, "Fr. 3.50 / Fr. 8.–", spoken "3 Franken 50"), at least 7 implementations:
- qty-money/common.ts:26
- pct-calc/generators.ts:69
- dec-add-sub/numbers.ts:104
- fn-linear/shared.ts:109
- qty-proportion/shared.ts:9
- eq-systems/word.ts:78
- term-simplify/write.ts:541

Each has its own `*.money` messages in 5 locales and slightly different rules. qty-money has a `spokenFrancs` mode and an 'only rappen' case. pct-calc has no 'only' case. fn-linear has a separate `money-whole` key.

Units: 13 topics define their own `*.unit.cm` / `.unit.m2.spoken` messages:

| Unit message | Topics defining it |
|---|---|
| cm | 10 |
| m | 8 |
| cm² | 6 |
| "Quadratzentimeter" as a spoken string | 5 |

Why it costs later: the money notation is a Swiss convention that should look and read the same everywhere (and in world-ch too). Today a student sees "Fr. 8.–" in one topic and a different form in the next, and a Romansh review has to correct the same unit word in 13 places.

Shape of the fix:
- Core (which PLAN.md section 6 says owns "units, number formatting per locale") gains a money notation and a small unit table: symbol plus spoken singular/plural per locale.
- The toolkit gains `t.money(rappen, { spokenFrancs? })` and `t.unit('cm2', value?)`.
- The SDK exports `moneyAnswer`, `moneyInput` and `unitInput`.
- The topic copies and their message keys are deleted.

### 6. Generators are form-unions that re-dispatch in every hook, and 16 generator files hold 2–6 generators each. Effort: split S–M; forms M–L (pilot first)

Where:
- 2,827 `switch (d.form)` / `d.form === '…'` sites across the packs.
- math-ch/topics/geo-perimeter-area/generators.ts:535–760 switches on `d.form` in `check`, `bugs`, `render`, `explain`, `hints` and `answer`: six dispatches on one discriminant.
- The largest files are logic, not data:

| File | Lines | Generators |
|---|---|---|
| pct-calc/generators.ts | 2197 | 5 |
| geo-perimeter-area/generators.ts | 2055 | 6 |
| geo-trig-right/generators.ts | 2121 | 3 |
| int-mul-div/generators.ts | 1648 | 3 |
| root-square, frac-convert, geo-pythagoras, qty-length, frac-basics, num-numbers-20 | 1300–1500 each | |

Why it costs later:
- Changing one form means reading its branch in seven hooks spread over 300 lines.
- Adding a form means editing every switch. A missed `if` chain (not a `switch`) is not caught by exhaustiveness checking.
- Files this size get grepped, not read.

Shape of the fix:
- (a) Now: split each multi-generator file along the seam it already has, one file per generator, the way data-charts does it (tally.ts, bar.ts, table.ts, line.ts, common.ts, generators.ts as a list).
- (b) Then pilot an SDK form table on pct-calc or geo-perimeter-area: `defineGenerator({ id, skill, levels, pick(level, rng) => form, forms: { count: { generate, answer, bugs, render, explain, hints, feedback }, most: {…} } })`. The SDK dispatches on `data.form` once, and each form becomes one cohesive object that can live in its own file.

### 7. Pack assembly and the `lib.ts` shims are copied, and math silently drops decks. Effort S

Where:
- math-ch/src/lib.ts:8 re-exports `distinctBugs`, `numberValue`, `mergeMessages`, `NO_MESSAGES` and `TopicContent` from the SDK. Topics now import the same symbols by two routes: data-charts/content.ts imports from the SDK, while tally.ts imports from `../../src/lib.ts`.
- math-ch-sek2/src/lib.ts is a declared copy ("packs share no code").
- `fracExpr`/`reducedExpr` duplicate core's `E.fractionExpr`, and 22 local re-implementations of "rational to Expr" exist in 12 files.
- The `definePack({ … CONTENT.flatMap(…) })` block is copied in 4 index.ts files. math-ch/src/index.ts:122 and math-ch-sek2/src/index.ts:58 omit `decks`, so a math topic that sets `deck` in its `TopicContent` (the type allows it) is dropped without an error.
- The topic list lives in curriculum.ts and again in the hand-maintained import list in index.ts.

Shape of the fix:
- SDK `packFromTopics(meta, { areas, topics, skills }, contents, ...commonMessages)` assembles every field in one place.
- Delete the re-exports in lib.ts.
- Move the fraction helpers to core (`E.fractionExpr(rat(n, d))`).
- Move `NBSP`/`NNBSP` and the `common.result` / `common.your-turn` messages into the SDK.
- "Packs share no code" then holds, because shared code lives in the SDK, as PLAN.md principle 1 already says.

### 8. Messages are data and acceptable, but math typed as text forces spoken twins. Effort M (incremental)

What is fine: the 34 messages files over 1,000 lines are real content. There are 45.7k entries, and cross-topic duplication is low: 78 of 8,880 de-CH entries are shared by three or more topics.

What is wrong:
- There are 1,768 `.spoken` twins, and 1,537 of them only spell out symbols written as literal text in the template. An example is fn-trig/messages.ts: 'Setze in b = r · α ein:' next to 'Setze in b = r mal Alpha ein:'.
- 1,199 French narrow no-break spaces (NNBSP) are placed by hand.
- Lessons: 431 of 432 end with a `practice` card that repeats the generator id, and in math the generator id is always `<skill>.basic` (1:1).

Shape of the fix:
- Pass formulas as Expr arguments (core speaks them), and the twin disappears.
- Let the fr-CH formatter put NNBSP before `? ! ;` in template text. Keep `:` explicit, because it is also the division sign.
- `defineLesson` adds the practice card for the lesson's skill by default.

## Size facts (scope only; world-ch excluded)

170 files are over 600 lines and 60 are over 1,000:

| Pack | Files over 600 | Files over 1000 | Messages files over 1000 |
|---|---|---|---|
| math-ch | 90 | 34 | 16 |
| math-ch-sek2 | 51 | 21 | 18 |
| nl-de | 29 | 5 | 0 |

Over 1,000 lines, judged as data and acceptable:
- Messages (34 files).
- curriculum.ts: math-ch 1221, nl-de 1205.
- nl-de data.ts: nl-subordinate 1384, nl-past 1291, nl-modals 1052.
- Generated outlines: math-ch/src/outline-generators.ts 5080, nl-de 3008, sek2 1942. These are generated and tested. Writing them as compact JSON would make them about 10× smaller; this is not structural.

Over 1,000 lines, judged as logic and to be split (finding 6):

| File | Lines |
|---|---|
| pct-calc/generators.ts | 2197 |
| geo-trig-right/generators.ts | 2121 |
| geo-perimeter-area/generators.ts | 2055 |
| int-mul-div/generators.ts | 1648 |
| root-square/generators.ts | 1487 |
| frac-convert/generators.ts | 1485 |
| geo-pythagoras/generators.ts | 1462 |
| qty-length/generators.ts | 1378 |
| frac-basics/generators.ts | 1353 |
| num-numbers-20/generators.ts | 1325 |
| frac-add-sub/generators.ts | 1157 |
| pow-laws/negative.ts | 1142 |
| pow-basics/ten.ts | 1136 |
| qty-mass-capacity/generators.ts | 1123 |
| qty-area-volume-units/generators.ts | 1108 |
| geo-coordinates/generators.ts | 1102 |
| eq-systems/generator.ts | 1025 |
| sek2 eq-inequalities/linear.ts | 1018 |

nmg-ch (578), subjects (385) and themes-default (1110 in total, largest file 375) have nothing over 600.

## What is well shaped (keep)

- **The topic-folder contract.** Each topic has `TopicContent`, theory.md, generators, lessons, messages, summary and uses, and the validator checks bug tags, feedback coverage and theory references. This holds up well across 110 topics.
- **The target shapes to copy.** data-charts splits into one file per generator plus a small `common.ts`. nl-de's `vocab.ts` + `VocabConfig` makes a topic pure data in a 40-line generators.ts. Spread those two patterns rather than inventing new ones.
- **Data stays in data files.** Messages, curriculum, nl-de data.ts, subjects and themes are plain data, and themes go through the same validator as imported theme packs.
- **Generated outlines.** They come with a drift test (test/outline.test.ts), the right answer to the "start without loading generators" requirement.
