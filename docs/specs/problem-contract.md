# Problem contract

How a content pack describes problems, explanations and lessons, and what the app does with them.
Source of truth for the types: [packages/pack-sdk/src/types.ts](../../packages/pack-sdk/src/types.ts).
Background and rationale: PLAN.md sections 7.3–7.7. Answers: [answers.md](answers.md). Pictures:
[scene-catalog.md](../authoring/scene-catalog.md).

**Status:** phase 1, contract version 1. Not frozen until phase 8 (open platform); until then changes
are logged in PLAN.md section 17.

## 1. Lifecycle of a problem

```
(generator, level, seed) ──generate──▶ data (JSON)
data ──answer──▶ AnswerSpec          data ──bugs──▶ BugDef[]
data + toolkit(locale) ──render──▶ Prompt (text, spoken, scenes, input)
data + toolkit(locale) ──explain──▶ Step[] (each may carry a sub-problem)
data + toolkit(locale) ──hints──▶ Said[]          tag + data + toolkit ──feedback──▶ Said
```

1. The app picks a generator and a level (the engine does this from phase 2 on) and a seed.
2. `generateInstance(gen, level, seed)` seeds the RNG with `seedOf(gen.id, level, seed)`, calls
   `generate`, and passes the result through JSON. The `Instance` `{ generator, level, seed, data }`
   is all that is stored; it shows the same problem on any device, in any language and on paper.
3. `problemOf(gen, instance, t)` renders the prompt for the student's locale and gets the answer
   spec and bug answers.
4. The trusted checker in core (`checkAnswer`) decides the verdict. Packs never judge answers
   themselves; they only declare what is correct and which wrong answers are known.
5. On "How does this work?" the app shows `hints` first, then the `explain` steps one by one. A step
   with `sub` can be expanded with the sub-generator's own `explain` (`expandStep`).

## 2. Rules

- **Only `generate` uses randomness.** Every other function is a pure function of the data (and the
  toolkit). Packs never call `Math.random()` or read the clock; ESLint and the validator enforce it.
- **Data is plain JSON**: no `undefined`, `Map`, class instances, functions, `NaN` or `-0`. Rationals
  are `{ n, d }`, expressions are core `Expr` trees. It must be language-neutral: numbers, choices,
  names of people, never words.
- **Result first.** Pick the answer and build the problem from it, so numbers stay friendly
  (PLAN.md 7.7).
- **Levels** are 3–6 per generator, easiest first. `b` is the difficulty offset in logits relative to
  the skill; `names` says in five languages what a teacher would call the level ("with crossing ten").
  A level may carry any extra parameters the generator reads (`max`, `maxDen`, …).
- **`check(data, level)`** (optional) returns problems with generated data: numbers outside the level's
  range, degenerate cases. The validator runs it for every seed.
- **Never draw.** Pictures are declarative scenes from the catalog.

## 3. Text: rich, spoken, messages

Every visible text has a spoken form: `Said = { text: Rich, spoken: string }`.

- **Rich text** is plain text with inline LaTeX between dollar signs: `Berechne $\frac{1}{4} + \frac{1}{6}$.`
  A literal dollar is `\$`. The app renders math with KaTeX; the validator parses every math part.
- **Spoken text** has no LaTeX. It is what a read-aloud voice says: digits stay digits, operators
  become words ("plus", "mal", "fois"), fractions become words ("3 Viertel", "trois quarts").
- **Messages.** All words come from the pack's catalog (`PackDef.messages`, one record per locale),
  through the toolkit. Never concatenate words in code. Messages use ICU-lite:
  - `{name}`: an argument.
  - `{n, plural, =0 {…} one {# Murmel} other {# Murmeln}}`: plural; `#` is the number. French puts 0
    and 1 in `one`.
  - `{gender, select, f {sie} m {er} other {…}}`: choice by a string.
  - `other` is required. Apostrophes are plain text (unlike ICU). Messages never contain `$`; math
    arrives as an argument.
  - A key `<key>.spoken` overrides the spoken form of `<key>`.
- **Arguments** (`MessageArg`): a string (inserted as is), a number or rational (in the locale's
  notation; a non-decimal rational as a fraction), an `Expr` or `Equation` (inline math in the text,
  words in the spoken form), or a `Said` (its text or spoken form).
- **Mistake tag convention**: `<skill id>.<kebab-case description>`, e.g. `frac.add.unlike.num-and-den`,
  each listed in the topic's theory note with the rule that computes the wrong answer.

### The toolkit `t`

| Member | Returns | Use |
|---|---|---|
| `t.say(key, args)` | `Said` | Prompts, steps, hints, feedback. |
| `t.msg(key, args)` | `Rich` | Display-only texts: choice options, labels. |
| `t.math(expr)` | `Rich` | `$…$` for a math expression. |
| `t.latex(expr)` | `string` | LaTeX without dollars, for `Step.math`. |
| `t.plain(expr)` | `string` | Unicode text: `x² − 3`, `12 : 4`. |
| `t.speak(x)` | `string` | Spoken form of an expression or number. |
| `t.num(value, options)` | `string` | A number for running text: `1’250`, `3,5`. |
| `t.pick(localizedText)`, `t.has(key)`, `t.locale`, `t.notation` | | |

## 4. What a generator returns

### Prompt (`render`)

`{ text, spoken, scenes?, input }`. `input` selects the answer widget:

| `input.kind` | Widget | Options |
|---|---|---|
| `number` | digit keypad | `keypad`: `digits`, `decimal` or `signed`; `before`/`after` labels ("x ="); `unit` ("cm", or "Fr." with `before: true`) |
| `fraction` | fraction boxes | `mixed`: adds a whole-number box; `before`; `unit` |
| `expression` | MathLive field with a reduced keyboard | `variables` shown on the keyboard; `before` |
| `choice` | buttons | `options`: rich texts; the answer is the index |
| `quotientRemainder` | two boxes: quotient and remainder | |
| `point` | two boxes ( x \| y ) | |
| `compound` | one box per part, each followed by its unit | `units`: e.g. `['m', 'cm']`, one per answer part |

The input kind must fit the answer kind ([answers.md](answers.md) section 1).

### Steps (`explain`)

A worked solution as a list of steps; each step is a `Said` plus:

- `math`: a displayed formula for the step (LaTeX without dollars).
- `scene`: a picture for the step.
- `uses`: the skill this step exercises.
- `sub: { skill, generator, data }`: an expandable sub-solution. `data` is valid data for that
  generator; the app expands it with that generator's `explain` when the student's mastery of `skill`
  is low or the student taps it (PLAN.md 7.3). Compose sub-skill explainers this way instead of
  re-explaining arithmetic inline.

The last step states the answer. The validator checks that the answer appears in it.

### Bugs, hints, feedback

- `bugs(data)`: known wrong answers `{ tag, answer }`, each an `AnswerValue` of the same kind as the
  answer. A bug answer must differ from the correct answer and from every other bug answer of the same
  instance (the validator drops none silently: duplicates are errors).
- `hints(data, t)`: graded, strategic nudge first, concrete last. Hints never give the answer.
- `feedback(tag, data, t)`: specific feedback for a tagged wrong answer; `undefined` falls back to the
  generic message.

## 5. Lessons

`LessonDef { id, skill, names, cards(t) }`. Cards:

- `explain`: a `Said` with an optional scene.
- `example`: a worked example, the steps of a generated instance (`generator`, `level`, `seed`), revealed
  one by one, with an optional intro. Fixed `data` replaces the seed for a classic example (1/4 + 1/6).
- `practice`: hand-over to practice with a generator and level.

Phase 1 has one lesson per spine skill; later lessons add guided and faded examples (PLAN.md 7.6).

## 5a. Summaries (phase 4)

`SummaryDef { topic, blocks(t) }`: the topic's theory to look at (PLAN.md section 12), one per topic,
written with its theory note. The app shows it from the topic page (`#/topic/<id>/summary`) and prints
it as a sheet for the folder. Blocks:

- `heading`, `text`: a `Said`.
- `rule`: a key rule or idea in a box, with optional displayed `math` (LaTeX) below the text.
- `picture`: a scene with an optional caption.
- `example`: a worked example, the same `ExampleRef` as a lesson's example card (`generator`, `level`,
  `seed`, optional fixed `data` and `intro`), shown with all its steps.
- `words`: the topic's words and what they mean, at the student's language level.

Keep it to one printed page or two: the key ideas, the notation, one or two examples, the words.

## 5b. Uses: "Wozu?" cards (phase 4)

`UseDef { id, topic, years, perspective, field, card(t) }`: one real situation where the topic matters
(PLAN.md section 12), researched in section 11 of the theory note.

- `id`: dotted lowercase words, conventionally `<topic id>.<situation>` (`frac.add-sub.recipe`).
- `years`: the school years the situation suits; the topic page shows the cards for the student's year
  (all of them when none fits, or for a teacher).
- `perspective`: `everyday`, `trade` (a vocational training, EFZ/EBA) or `study` (a profession after
  further schooling).
- `field`: one of `USE_FIELDS` (home, money, sport, games, travel, nature, construction, wood-metal, food,
  health, retail, farming, technical, beauty, office, computing, science, design), for the browse view
  "Where maths is used" (`#/uses/<subject>/<field>`).
- `card(t)` returns `{ who, said, scene?, model? }`: who (a role, never a fixed name), the situation in one
  or two sentences with real Swiss numbers, an optional picture and an optional `model` to play with.
- `UseModel { variable, label, min, max, step, start, lines }`: one slider for a one-letter variable and
  lines `{ label, expr, unit?, suffix?, digits? }`; `expr` is a term in the variable, parsed by core and
  evaluated exactly (`500 * n` grams of flour for `n` loaves). Values are rounded to `digits` places, or
  shown exactly up to two places. `unit` is a core `UnitId`: `fr` is shown as money in the Swiss form
  (core's `formatMoney`: "Fr. 12.50", "Fr. 8.–", "CHF 8" in English; whole francs with `digits: 0`),
  any other unit as its symbol after a no-break space ("500 g", "12 m²"). `suffix` is plain text for a
  sign outside the unit table ("%", "°C", "Ω", "Fr. pro kg"), also after a no-break space.

Every topic with generators has at least one `everyday` and one `trade` card. Where a topic matters
mainly as a step to later mathematics, a card says so honestly instead of inventing a use.

## 6. Curriculum definitions

- `TopicDef { id, area, names, icon, years, skills, lp21? }`: `area` is the id of one of the pack's
  `areas`; `icon` is a name from `TOPIC_ICONS` (about fifty pictograms such as `pie`, `scale`,
  `thermometer`, `grid`), drawn by the app with its icon set and shown on the overview pages.
- `SkillDef { id, index, topic, names, year, tier, kind, prerequisites, lp21? }`: `index` is stable
  forever (exports use it); `year` is the expected school year (6.2 = early in year 6).
- `PackDef { id, version, kind: 'content', subject, names, areas, topics, skills, generators, lessons,
  summaries?, uses?, messages }`.

## 7. Validation

`omp validate` (phase 1, step 6) checks every generator for every level with 500 seeds in all five
locales: data is plain JSON and deterministic; `check` passes; the canonical answer is accepted as
`correct`; every bug answer gets its own tag and none equals the correct answer; rich text parses and
its math renders with KaTeX; every message exists in every locale; spoken texts are non-empty and free
of LaTeX; scenes pass `checkScene`; sub-steps name existing generators with valid data; duplicate
rate is low. It also cross-checks skills and mistake tags against the theory notes (PLAN.md 7.8), and
checks summaries and uses cards in every locale, their slider models, and the mix of uses per topic.
