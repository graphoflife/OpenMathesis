# Theory note template

Every topic has one theory note at `packs/<pack>/topics/<topic>/theory.md`. It is not shown to students.
It is the written background that problem generators and lessons are built from, and that a later author
(human or AI) reads to improve them. Background and rules: [PLAN.md](../../PLAN.md), section 7.8.
Worked example: [frac-add-sub/theory.md](../../packs/math-ch/topics/frac-add-sub/theory.md).

## Rules

- Write the note before the topic's generators and lessons.
- Keep the front matter and the headings exactly as below; tools read them. Section 11 is new (phase 2
  plan): `omp validate` requires it from phase 4; add it to a note whenever the note is touched.
- English text; give the Swiss school term in German where one exists.
- Own words only. Do not copy textbook or Lehrplan text.
- Be concrete: real numbers, real wrong answers, real sentences. A note a generator author cannot act on
  is not finished.
- Aim for one to three screens. Split a topic that needs more.
- Mistake tags are `<skill id>.<kebab-case description>`, e.g. `frac.add.unlike.num-and-den`. The skill
  may belong to another topic (`frac.expand.den-only` in the note on adding fractions). For each tag, say
  how the wrong answer is computed from the problem, so a generator can produce it exactly.
- Mark anything you are not sure of with *(check)*. The note stays `status: draft` until a teacher has
  reviewed it.

## Template

```markdown
---
topic: <topic id, e.g. frac.add-sub>
title: <English title>
title_de: <German title>
area: <MA.1 | MA.2 | MA.3>
years: [<first school year>, <last school year>]
lp21: [<codes>]
skills: [<skill ids in this topic>]
status: draft            # draft | reviewed
---

## 1. The mathematics (or "## 1. The language" in a language pack)
What is true and why. Definitions, rules, and a short justification of each rule that a student could follow.

## 2. Place in the curriculum
What must be known before (prerequisite skills), what this topic makes possible later, school year, and
which parts are basic or extended.

## 3. How understanding develops
The stages a learner passes through, from first idea to fluent use. These become the difficulty levels.

## 4. Models and representations
Which pictures and manipulatives fit, what each one shows well, and where each one breaks down.
Name the scene from the scene catalog where one exists.

## 5. Strategies and procedures
The ways to solve it, which to teach first, and when each is the better choice.

## 6. Typical mistakes
A table: tag, example wrong answer, the thinking behind it, what helps. Tags become `bugs` in generators;
below the table, the rule that computes each wrong answer.

## 7. Good problems
Number ranges per stage, what makes a result satisfying, surface forms (bare, missing number, picture,
word problem), contexts that fit Swiss school life, and what to avoid.

## 8. Ways to explain it
Two or three different explanation approaches, each with its key sentences. These become lesson variants.

## 9. Vocabulary
Key terms in EN, DE, FR, IT, RM. This is the translation glossary for the topic.

## 10. Open questions and sources
What is unsure, what a teacher should check, and where the content was checked.

## 11. Where it is used
Real uses, for the "Wozu?" cards (PLAN.md section 12). A table: school years the situation suits, who
(everyday life, a trade with its Swiss training, or a profession after further schooling), the
situation in one sentence, the numbers it involves, and a source. At least one everyday use and one
trade use; people of every gender in every kind of job. Realistic Swiss numbers (CHF, metric units).
If the topic matters mainly as a step to later mathematics, say which, and do not invent a use.
```
