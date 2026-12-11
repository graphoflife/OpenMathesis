# Writing a topic's content

How to build the content of one topic folder in `packs/math-ch/topics/<folder>/`: generators, mistakes,
explanations, lessons, the summary and the "Wozu?" cards, in five languages. The theory note
(`theory.md`) comes first and is the specification; this page says how to turn it into code.

Read first: [CLAUDE.md](../../CLAUDE.md), PLAN.md section 7 (pack contract, 7.3 explanations, 7.5
scenes, 7.8 theory notes) and section 12 (summary, "Wozu?"), the
[problem contract](../specs/problem-contract.md), the [scene catalog](scene-catalog.md) and the topic's
`theory.md`. Then read one finished folder end to end:

| Folder | Shows |
|---|---|
| `frac-equivalent` | Number and fraction answers, bugs with exact rules, steps that open a prerequisite's explanation (`sub`) |
| `num-add-sub-20` | Young learners: scenes, short sentences, missing-number forms, two lessons |
| `eq-linear` | Expression answers, form checks, longer step lists |

Start a new folder with `pnpm omp scaffold packs/math-ch <topic-id>` and follow the
[content pipeline](content-pipeline.md); for years 1–2 also [young-learners.md](young-learners.md).

## Files

| File | Exports |
|---|---|
| `generators.ts` | One generator per skill (more when the theory note asks for clearly different item families). Several generators: one file each (as in `data-charts/`), helpers shared by several in `common.ts`, `generators.ts` lists or re-exports them |
| `messages.ts` | `messages: Messages`, every key in de-CH, fr-CH, it-CH, en and rm |
| `lessons.ts` | `lessons`: at least one per skill; two variants (different approach, not just other numbers) for the topic's key skill |
| `summary.ts` | `summary = defineSummary({ topic, blocks })` |
| `uses.ts` | `uses = [defineUse({ … }), …]` |
| `content.ts` | `content: TopicContent` with all of the above |

`src/index.ts` already imports every folder's `content.ts`. Helpers come from the SDK
(`distinctBugs`, `numberValue`, `fractionValue`, `moneyAnswer`, `moneyArgs`, `NBSP`, `NNBSP`,
`mergeMessages`, `TopicContent`) and from core (`E.frac(3, 4)` as written, `E.fractionExpr(rat(6, 8))`
reduced). The pack's own `src/lib.ts` keeps only its `COMMON_MESSAGES` (and, in math-ch,
`fractionResult`); a helper only one topic needs stays in the folder.

## Generators

- **Id** `<skill>.basic` (or `<skill>.<family>` for a second family). The skill id is in `curriculum.ts`.
- **Levels** 3–6, easiest first, from the theory note's stages (section 4). `b` is the difficulty in
  logits relative to the skill, typically from about −1.2 (first level) to about 1.3 (top core level).
  A level beyond the Grundanspruch is `extended: true` (the note says which). Each level has `names` in
  five languages (short: "Bis 20", "Mit Zehnerübergang").
- **`generate(level, rng)`** is the only place that uses the RNG and returns plain JSON data. Constraints
  of the note (no carry, result below 100, friendly numbers) are built in, not filtered with retries
  where that can be avoided. Problem pools should not be tiny: the validator lists levels with fewer
  distinct problems than seeds.
- **Sampling.** Where drawing and filtering is simplest, write `candidate(level, rng)`, `check` and
  `fallback(level)` instead of `generate`: the SDK draws up to `SAMPLE_ATTEMPTS` (200, or `attempts`)
  candidates and keeps the first that `check` passes, else the fallback. The fallback is a fixed
  problem per stage, without the RNG; `omp validate` runs `check` on it for every level. Do not write
  the loop by hand.
- **Item forms.** Use the forms the note names (section 4 and 7): plain calculation, missing number,
  compare, choose the right one, find the mistake, short word problems. Vary them across levels so a
  skill is not one kind of item only.
- **Answers** (`answer(data)`): `number` (with `places` for money: `moneyAnswer(rappen)`), `fraction` (`reduced`, `mixed`),
  `expression` (`collected`, `factored`), `choice`, `quotientRemainder`, `point` (coordinates, with the
  swapped pair as a bug), `compound` (3 m 45 cm; with `layout: 'vector'` a column vector). Units go on the input
  (`unitInput(t, 'cm')`, money `moneyInput(t)`).
- **Money and units come from core.** Write amounts with `t.money(rappen)` ("Fr. 3.50", spoken "3 Franken
  50") and quantities with `t.unit('kg', 2.5)` ("2.5 kg", spoken "2.5 Kilogramm"); a message takes them as an
  argument (`{price}`), never as "{n} Fr." or "{n} km". A fixed amount in a lesson or "Wozu?" text is a
  placeholder named by its rappen, `{fr1735}`, filled by `moneyArgs(t, [1735])`. Only a unit that is a word of the story ("Seiten",
  "Personen", "Wochen") is a topic message. Apart from points and compound quantities there is no answer with several
  numbers yet (decision log, phase 4): ask for one field, one variable or one named solution, or offer
  choices. Estimates and repeating decimals are choices, prescribed roundings or fractions. A puzzle
  item asks for one field of the wall or triangle.
- **Choices:** 3–4 options; the wrong ones are the note's typical mistakes, so a wrong choice can carry
  its bug tag. Order the options so the right one is not always in the same place (from the data, not
  from a second RNG).
- **Bugs** (`bugs(data)`): every tag of section 6 that applies to the item, computed by its exact rule,
  passed through `distinctBugs` (drops bugs equal to the answer or to an earlier bug). Tags are
  `<skill>.<kebab-case>` and must appear in the topic's note.
- **Render** (`render(d, t)`): the prompt from messages (`t.say`, `t.msg`) with math via `t.math` /
  `t.latex`, or a core expression passed as a message argument (shown and read aloud together). Build
  all math as core expressions (`E.*`, [core.md](../architecture/core.md)): roots, logarithms to a
  base, f(x) and f'(x), degrees, integrals, limits, sets, relation chains (a = b ≈ c) and the answer
  box are nodes, polynomials are `UP` coefficient lists (lowest power first) and terms are
  `E.term`/`E.sum`. Never write LaTeX and a spoken string side by side, and never split core's output
  to learn a word; a missing notation is added to core. A scene where the note's section 5 asks for
  one (catalog only); the input. Use
  `conceal: true` on a scene when the item asks how many things it shows, so read-aloud does not give
  the answer away. "?" marks the asked field in a scene.
- **Explain** (`explain(d, t)`): the worked solution as steps (section 7 of the note: the main method).
  A step that is a prerequisite skill carries `sub: { skill, generator, data }` so it can open into
  that skill's explanation. Steps are short sentences with the student's numbers.
- **Hints** (two, from general to specific) and **feedback** per bug tag (what went wrong, kindly,
  without blame; section 6's "what to say").
- **Fact skills** (`kind: 'fact'`) also define `fact(data)` (a stable key such as "7x8") so spaced
  recall works. A word list adds `factOrder(level)`: the level's facts in the order new ones are
  introduced, useful and look-alike words first (the validator checks that it names every fact the
  level asks; mastery then needs 90 % of them stable). Words easily mixed up (colours, left and
  right) get one set from `factSet(fact)`, so they are not asked one right after another.
- **`check(data, level)`** returns the level's constraints that the data breaks; the validator runs it
  on every generated problem. Write it from the note's level table.

## Messages

- ICU-lite: `{name}`, plurals, selects; one key per sentence. A `.spoken` key overrides the spoken form
  when the written form has math or symbols.
- Swiss rules: never ß; numbers through `t.num` (apostrophe groups, comma decimals in fr/it/rm);
  French U+202F before ? ! ; and U+00A0 before :, guillemets « » with U+202F inside (`t.say`,
  `t.msg` and `localized()` set these spaces, and the validator reports a miss); Italian and
  Romansh plain. Address the student with "du" / "tu" / "tu" / "you" / "ti".
- Short sentences, plain words, the vocabulary of section 9 of the note. Romansh is AI-written and goes
  to the native review (G4); keep it simple.

## Lessons

Cards: `explain` (a sentence and a scene or formula), `example` (a worked example from a generator,
`seed` or fixed `data`), `practice` (one item at an easy level). Three to six cards. A lesson teaches the
main method of section 7; the second variant of the key skill takes the alternative method or picture
of the note. Lesson ids are `<skill>.<approach>`.

## Summary

One per topic, the "theory to look at": what a student would glue into the folder. It must fit one
printed A4 page: about 8–14 blocks.

- `heading` for each part; `text` for an idea in one or two sentences; `rule` for a rule with its formula
  (`math` is LaTeX); `picture` for a scene with a caption; `example` for one or two worked examples
  (`generator` + `level` + `seed` or `data`); `words` for the topic's vocabulary (section 9).
- Cover every skill of the topic, in teaching order. No new content: the summary condenses the note
  and the lessons.

## "Wozu?" cards

From section 11 of the note. Each topic has at least one `everyday` and one `trade` card, plus a
`study` card where the note has one; usually three to five cards.

- `id` `<topic>.<short-name>`; `years` within reach of the topic (not before it is taught); `field` from
  `USE_FIELDS`.
- `who`: a person by role, never a real name or brand ("Eine Bäckerin", "Ein Polymechaniker in
  Ausbildung"). `said`: the situation in two or three sentences, concrete and honest. A topic that is
  mainly a step to later mathematics says so.
- `scene` where a picture helps; `model` when the situation has a formula worth playing with: one
  slider (`variable`, `min`, `max`, `step`, `start`) and up to three lines (`expr` in the variable,
  `unit`, `digits`). Core evaluates them exactly.
- Facts: only numbers you are sure of, rounded and generic ("etwa 8 %" only if it is right today). A
  number the note marks *(check)* is left out or made generic unless you verified it; data that
  changes (VAT rates, prices) is stated as an example, not as a fact.

## Done for a topic

1. `pnpm omp validate packs/math-ch --generator <ids>` while working, then the full
   `pnpm omp validate packs/math-ch`: 0 errors and no warnings for the topic.
2. Read samples: `pnpm omp sample packs/math-ch <generator> --level 0,2,4 --count 4 --locale all`
   for every generator. Read them as a student and as a teacher would: wording, numbers, the scene, the
   steps, French spaces. Fix what reads oddly.
3. `pnpm typecheck`, `pnpm lint`, `pnpm --filter @openmathesis/pack-math-ch exec vitest run`,
   `pnpm exec prettier --write` on the folder.
4. Update `theory.md` where the build deviates from it (section 10 for open points); `status` stays
   `draft` until the teacher review.

Node 24 is not on the default `PATH`: start every shell command with
`export PATH="$HOME/.local/share/node-24/bin:$PATH"`.
