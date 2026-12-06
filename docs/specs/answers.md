# Answers

What a generator declares as correct, what an input sends, and how the trusted checker decides.
Source: [packages/core/src/answer.ts](../../packages/core/src/answer.ts) and
[notation.ts](../../packages/core/src/notation.ts). Background: PLAN.md section 7.4.

**Status:** phase 1, plus `point`, `compound` and units on answer boxes for the coordinate and quantity
topics (sections 1a–1c), and picture options, `sort` and `order` for NMG years 1–2 (sections 1d–1f,
[nmg.md](../architecture/nmg.md)), and `text` and `tiles` for language packs (sections 1g–1h,
[dutch.md](../architecture/dutch.md)). PLAN.md 7.4 lists the kinds still to come (solution sets,
matching, widget states).

## 1. Answer kinds

| `AnswerSpec.kind` | Fields | Fitting input | Example |
|---|---|---|---|
| `number` | `value: Rational`, `places?` (exact decimals, money: 2), `tolerance?` (largest accepted distance, for values rounded along the way; phase 11) | `number` | 8 + 5 = 13; 3.45 + 1.2 = 4.65; c = 12 · sin 35° ≈ 6.88 (± 0.01) |
| `fraction` | `value`, `reduced?`, `mixed?: allow \| require \| forbid` | `fraction` (or text) | 1/4 + 1/6 = 5/12 |
| `expression` | `value: Expr`, `collected?`, `factored?`, `onePower?`, `scientific?`, `positiveExponents?`, `antiderivative?` | `expression` | 3x + 5 − x = 2x + 5 |
| `choice` | `count`, `correct` (index) | `choice` | which is larger? |
| `quotientRemainder` | `divisor`, `quotient`, `remainder` | `quotientRemainder` | 47 : 5 = 9 R 2 |
| `point` | `x`, `y` (integers or decimals, plain numbers) | `point` (or text) | A = (3 \| −2.5) |
| `compound` | `parts: { value, unit }[]`, 2 or 3 parts | `compound` (or text) | 3 m 45 cm; 2 h 15 min |
| `sort` | `groups: number[]`, the group index per item | `sort` | carrots, apples → in the ground / on a tree |
| `order` | `order: number[]`, item indices in the right sequence | `order` | egg, chick, hen |
| `text` | `accept: string[]`, `article?: { article, word, articles?, tag }` | `text` | «der Hund» → *de hond* |
| `tiles` | `tiles: string[]`, `accept: string[][]` (accepted word sequences) | `tiles` | *Ik heet Anna* from Ik · heet · Anna · Ich |

Equations are answered with their solution as a `number` input labelled `x =`.

The `AnswerValue` of a point is `{ kind: 'point', x, y }`, of a compound answer
`{ kind: 'compound', values }` (3 m 45 cm → `[3, 45]`), of a sort `{ kind: 'sort', groups }` and of an
order `{ kind: 'order', order }` (the same shapes as the specs), of a text `{ kind: 'text', text }` and
of tiles `{ kind: 'tiles', words }` (the words, not tile indices); bug answers use these shapes.

### 1a. Points (coordinate system)

- Input: two boxes shown as `( x | y )`, named x-Koordinate / y-Koordinate (coordonnée x, coordinata x,
  x-coordinate, coordinata x). Keypad: digits, minus, the locale's decimal separator.
- Typed text (pen fallback, tests): `parsePoint(text)` reads `(3|5)`, `3|5`, `(3;5)`,
  `( -2 | 4,5 )`. The separator is `|` or `;`, **never a comma**: the comma is the decimal comma in
  fr-CH and it-CH. Brackets are optional but come in pairs. Each coordinate is read like a number
  (section 3).
- Check: both coordinates exactly equal. No form issues. Bugs are point values matched exactly; the
  classic one, the swapped pair (5 | 3) for (3 | 5), is supplied by the generator as a bug answer.
- Exam/PDF: two small boxes between `(`, `|` and `)`; the key prints $(3 \mid 5)$.
- The pen reads signed decimals in the two boxes (ink grammar `signedDecimal`, phase 11).

### 1b. Compound quantities

- `{ kind: 'compound', parts: [{ value: 3, unit: 'm' }, { value: 45, unit: 'cm' }] }` with the input
  `{ kind: 'compound', units: ['m', 'cm'] }` (units in the prompt's locale, same count as the parts).
- One number box per part, its unit after it; keypad: digits and the decimal separator.
- Check: exact per part, so 2 m 145 cm is `wrong` for 3 m 45 cm (a generator can list it as a bug,
  e.g. `{ kind: 'compound', values: [2, 145] }`). An empty box is `unreadable`.
- Typed text: `parseCompound(text, units)` reads `3 m 45 cm`, `3m45cm`; every unit written, in order.
- Exam/PDF: a small box followed by the unit, per part.
- Number boxes take `keypad: 'signedDecimal'` for negative decimals (minus and separator keys; phase 11).
- Keys from the answer (`inputFor`, pack-sdk, phase 11): `problemOf` gives a number box without a
  `keypad` the keys its answer needs (minus for a negative answer, separator for a decimal or a
  rounded one) and marks a compound with a negative part `signed`. The validator checks the result,
  so a keypad that cannot enter the answer is an error. Found by it: decimal answers in math-ch
  (cylinder, Pythagoras, area and volume units) had a keypad without a separator.
- Column vectors (phase 11): the input `{ kind: 'compound', units: ['x', 'y', 'z'], layout: 'vector' }`
  stacks the boxes in a column between round brackets; the units only name the coordinates (screen
  readers, typed text) and are not shown. Its keypad has a minus key, since coordinates can be
  negative. A point in space uses the same input. The exam PDF still draws boxes in a row.

### 1c. Units on an answer box

`number` and `fraction` inputs take `unit?: { text, before? }`: plain text in the prompt's locale ("cm",
"m²", "min", "Fr."), set by `render`, which knows the locale (a unit that differs between languages
comes from the pack's messages like any other text). It is shown after the box, or before it when
`before` is set (money: "Fr. □"). The unit belongs to the input, not to the answer: `checkAnswer` and
answer values are unchanged, and a student never types it. It is part of the box's accessible name
("Antwort, cm"; the visible unit is hidden from screen readers), the pen boxes, the exam answer space
and key ("45 cm"), the choice options made from the input (`asChoice`) and `omp sample`. The validator
rejects an empty unit or one with `$` or a line break. `before` / `after` stay for labels such as
`$x =$`. A `point` has no unit.

### 1d. Picture options (choice)

`{ kind: 'choice', options, pictures? }`: `pictures` are names from the picture set
([pictures.md](../architecture/pictures.md)), parallel to `options`. Each option is a large tile with
its picture above its label; the label stays the option's accessible name and what is read aloud (the
picture is `alt=""`). The answer is an ordinary `choice`. The validator checks that `pictures` has one
name per option and that every name is in the set. Paper (exam PDF) shows the labels only.

`pictureOnly: true` hides the labels (they would give the answer away, as in a deck's "Welches Bild
ist «Kuh»?", [decks.md](decks.md)); they stay the accessible names, visually hidden. Such items are not
printable.

### 1e. Sort

- Input: `{ kind: 'sort', items: { label, picture? }[], groups: { label, picture? }[] }`, 3–8 items
  and 2–3 groups (`SORT_GROUPS_MAX` in core). Labels are short rich text; pictures are names from the
  set.
- Answer: `{ kind: 'sort', groups }`, the group index of each item (`[0, 1, 0, 1]`: items 0 and 2 in
  the first group).
- Draft (what the input sends): `{ kind: 'sort', groups: (number | null)[] }`, `null` for an item not
  placed yet. The check button is active once one card is placed.
- Check: a malformed draft (wrong length, an index outside 0–2) is `unreadable`; any unplaced item gives
  `wrongForm` with the issue **`incomplete`** (not a mistake: "place every card first"); all placed and
  all equal to the spec is `correct`; otherwise the bugs are compared exactly (same `groups` array),
  else `wrong`.
- On screen: tap a card (it is marked as selected), then a group (basket). A card in a group is tapped
  to take it back; it is selected again, so the next group tap moves it. No dragging; the keyboard works
  the same way (Tab, Enter or Space). No keypad and no pen.
- Paper: the groups lettered A, B, C, then each item with a box for its group's letter; the key reads
  "A (Gemüse): Karotte, Kartoffel; B (Obst): Apfel".

### 1f. Order

- Input: `{ kind: 'order', items: { label, picture? }[] }`, 3–8 items, shown in the given order: the
  generator shuffles them with its RNG (in `generate`), so the shown order is part of the data.
- Answer: `{ kind: 'order', order }`, the item indices in the right sequence (items shown as hen, egg,
  chick → `[1, 2, 0]`). The validator checks it is a permutation of the items.
- Draft: `{ kind: 'order', order: number[] }`, the items placed so far, slot by slot.
- Check: repeated or unknown indices are `unreadable`; fewer than all items give `wrongForm`
  `incomplete`; the full sequence equal to the spec is `correct`; otherwise the bugs (exact sequences,
  e.g. the reversed order), else `wrong`.
- On screen: numbered slots 1 … n above the cards; tapping a card puts it into the next free slot,
  tapping a card in a slot takes it back (the later ones move up). No keypad and no pen.
- Paper: each item with a box for its place; the key reads "1. Ei, 2. Küken, 3. Huhn".

### 1g. Text (words in a target language)

- Input: `{ kind: 'text', lang, before?, after? }`, one line, `lang` a BCP 47 tag (`nl-NL`). The box has
  `lang` set, no autocorrect, autocapitalisation or spell check, and a row of keys for the language's
  accented letters (`accentKeys`: Dutch *ë é ï ö*). No keypad and no pen.
- Answer: `{ kind: 'text', accept }`, the accepted answers, the usual one first. Draft: the core
  `{ kind: 'text', text }`.
- Comparison (`normalizeWords`, core `words.ts`): NFC, apostrophes unified, spaces collapsed, final
  punctuation dropped, case ignored. "De Hond." equals "de hond".
- Check, in order: an empty text is `unreadable`; equal to an accepted answer is `correct`; equal except
  for accents (*een* for *één*) is `correct` with `note: { kind: 'accents', expected }`, shown under the
  "Richtig" line; a bug answer is a `bug`; the article near miss (below); a typo is `wrongForm` with
  the issue **`typo`** and `typo: { typed, at }`, the letter that is off (the app marks it); otherwise
  `wrong`.
- Article (`article`): for nouns learnt with their article. The first accepted answer must be article
  plus word (the validator checks it). The noun alone, or another article from `articles` with the
  right noun (*de huis* for *het huis*), is `bug` with the `tag` and `article: { article, word }`, so
  the feedback can name the right article (`articleSaid`, pack-sdk).
- Typo (`findTypo`): one letter added, missing, replaced or two neighbours swapped, in a word of at
  least five letters (`TYPO_MIN_LETTERS`), against any accepted answer. Not a mistake: the student
  corrects it.
- Paper: one writing line; the key prints the first accepted answer.

### 1h. Tiles (a sentence from word tiles)

- Input: `{ kind: 'tiles', tiles, lang }`, the same tiles as the answer, in the order shown (shuffled
  in `generate`). The validator checks they are equal.
- Answer: `{ kind: 'tiles', tiles, accept }`: 2–16 tiles, each accepted sentence a list of words that
  can be laid with the tiles (each tile once), so word-order variants are listed separately
  (*Ik woon in Utrecht* and *In Utrecht woon ik*). At most three tiles more than the longest accepted
  sentence (distractors).
- Draft: `{ kind: 'tiles', order: number[] }`, tile indices as laid. Repeated or unknown indices are
  `unreadable`; an empty line is `wrongForm` **`noTiles`**.
- Check: the laid words compared word by word, case ignored (`normalizeWords`), with every accepted
  sentence; equal tiles are interchangeable. Then the bugs (word lists, compared the same way), else
  `wrong`. There is no "incomplete": a sentence with words left over may be right.
- On screen: the sentence line above, the tile pool below. Tapping a tile puts it at the end of the
  line; a used tile leaves a dashed placeholder, so the pool does not jump. Tapping a tile in the line
  takes it back. Keyboard: Tab, Enter or Space; focus moves to the neighbouring tile.
- Paper: the tiles printed above a writing line; the key prints the first accepted sentence.

## 2. Verdicts

| Verdict | Meaning | Counts as a mistake? |
|---|---|---|
| `correct` | | no |
| `wrongForm(issue)` | Right value, wrong form. The student is asked to fix it. | no |
| `bug(tag)` | Matches a known wrong answer of the generator. Specific feedback; the tag is counted. | yes |
| `wrong` | | yes |
| `unreadable` | Not an answer of this kind (empty, "3 +", letters in a number). The student is asked to check the input. | no |

Form issues: `notReduced`, `notMixed`, `mixedNotAllowed`, `notCollected`, `notFactored`, `notOnePower`,
`notScientific`, `negativeExponent` (section 4a), `places`, `notSimplified` (a calculation such as "7/2"
typed where a number is expected), `fractionExpected` (0.75 for 3/4), `remainderTooLarge` (47 : 5 = 8 R 7),
`incomplete` (sort and order: not every card placed; the only issue given whether or not the placed
cards are right), `typo` (text: one letter off, section 1g), `noTiles` (tiles: nothing laid).
The app shows `practice.form.<issue>` for each.

Order of checks: read the input; if the value is right, check the form; otherwise compare with the bug
answers in order (first match wins); otherwise `wrong`. The form checks of an expression run in this
order: `collected`, `factored`, `positiveExponents`, `onePower`, `scientific`; the first that fails
gives the issue.

`antiderivative: 'x'` turns an expression answer into an indefinite integral: the input passes when
its derivative with respect to x equals the derivative of `value` (`isAntiderivative`), so
x³/3 + 2x, (x³ + 6x + 7)/3 and x³/3 + 2x + C all pass for ∫(x² + 2) dx. Bugs are compared the
same way (up to a constant). The form checks do not apply (phase 11).

## 3. Reading numbers

- Both `.` and `,` are decimal separators. A comma is never a thousands separator.
- Thousands separators are ignored: apostrophe (`'` and `’`), space, no-break and narrow no-break space.
- Minus: `-`, `−` (U+2212) or `–`.
- "2,50" has two places (matters for `places`).

## 4. Reading fractions and terms

- Fraction boxes: numerator and denominator are natural numbers, the denominator is not 0; an optional
  whole box makes a mixed number (its sign applies to the whole number).
- Typed text: `3/4`, `-3/4`, `1 3/4`, `\frac{3}{4}`, `1\frac{3}{4}` (MathLive), or a decimal
  (accepted value, form `fractionExpected` when a non-integer fraction was asked for).
- Terms are parsed from plain text or MathLive LaTeX (PLAN.md 9; parser rules in
  [core.md](../architecture/core.md)). Two terms are equal when their polynomial normal forms are
  equal; terms with a variable in a denominator are compared at eight rational points; terms with
  functions (sin, ln, √, …), π, e or a letter in an exponent are compared in floating point at twelve
  points (phase 11, [../architecture/core.md](../architecture/core.md) `poly.ts`).
- "Collected" means a sum of monomials with one numeric coefficient each, every monomial once, no
  brackets and no zero terms. Order does not matter.
- Exponents typed as superscripts, as the app displays them (`2⁷`, `a⁻³`, `10¹²`), are read as `^{…}`.

## 4a. Form checks for powers (phase 4)

Three options of the `expression` kind for the topics `pow.basics` and `pow.laws`. Each gives
`wrongForm` with its own issue when the value is right but the form is not; none of them is a mistake.
Source: `hasPowerForm`, `isScientific`, `hasNegativeExponent` in
[poly.ts](../../packages/core/src/poly.ts).

| Option | Issue | Accepts | Asks again for |
|---|---|---|---|
| `onePower` | `notOnePower` | each term one number times one power per base, with the number, bases and exponents of `value`: `2^7`, `12a^5b`, `a^{-3}`, `a^3 + a^5` | 128 or `2^3·2^4` for 2⁷; `2·2^6`; `4^3` for 2⁶; `a^3·a^4` for a⁷; `2^3x^3` or `(2x)^3` for 8x³; `1/a^3` for a⁻³ and `a^{-3}` for 1/a³ |
| `scientific` | `notScientific` | m · 10^k with 1 ≤ m < 10 and an integer k, m first: `4.8·10^7`, `3.4·10^{-4}`, `10^5`; for k = 0 the plain m | `48000000`, `48·10^6`, `0.48·10^8`, `10^7·4.8` |
| `positiveExponents` | `negativeExponent` | no power with a negative exponent: `1/a^3`, `2/x^3` | `a^{-3}`, `2x^{-3}` |

- `onePower` compares with the form of `value`, so a generator writes `value` the way it wants the
  answer: `E.pow(E.num(2), 7)` for "as one power", `E.frac(E.num(1), E.pow(a, 3))` for "with a fraction
  bar". Exponent 0 counts as the number 1 (`10^0` for 1). A fraction bar is part of the form only when a
  power or letter stands below it (`3/4 a^2` is a number times a power). If `value` itself is not written
  with powers, any such form is accepted.
- `positiveExponents` and `onePower` together ask for one power per base below a fraction bar: `2/x^3`,
  not `2x^{-3}` (`negativeExponent`) and not `2x^2/x^5` (`notOnePower`).
- `scientific` is about the form only; the value is checked first, as always. The calculator form
  `4.8E7` is not read in a term.

## 5. Notation per locale (display)

| Locale | Decimal | Thousands (from 5 digits) | Times | Divide |
|---|---|---|---|---|
| de-CH, rm | `.` | `’` (10’000) | `·` | `:` |
| fr-CH | `,` | narrow no-break space | `·` | `:` |
| it-CH | `,` | `’` | `·` | `:` |
| en | `.` | narrow no-break space | `×` | `÷` |

Numbers with four digits are not grouped (1000). All of this becomes a setting later
(PLAN.md section 11).
