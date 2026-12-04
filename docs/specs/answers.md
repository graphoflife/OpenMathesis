# Answers

What a generator declares as correct, what an input sends, and how the trusted checker decides.
Source: [packages/core/src/answer.ts](../../packages/core/src/answer.ts) and
[notation.ts](../../packages/core/src/notation.ts). Background: PLAN.md section 7.4.

**Status:** phase 1. The kinds below cover the spine; PLAN.md 7.4 lists the kinds added later (units,
solution sets, ordering, matching, widget states, short text).

## 1. Answer kinds

| `AnswerSpec.kind` | Fields | Fitting input | Example |
|---|---|---|---|
| `number` | `value: Rational`, `places?` (exact decimals, money: 2) | `number` | 8 + 5 = 13; 3.45 + 1.2 = 4.65 |
| `fraction` | `value`, `reduced?`, `mixed?: allow \| require \| forbid` | `fraction` (or text) | 1/4 + 1/6 = 5/12 |
| `expression` | `value: Expr`, `collected?` | `expression` | 3x + 5 − x = 2x + 5 |
| `choice` | `count`, `correct` (index) | `choice` | which is larger? |
| `quotientRemainder` | `divisor`, `quotient`, `remainder` | `quotientRemainder` | 47 : 5 = 9 R 2 |

Equations are answered with their solution as a `number` input labelled `x =`.

## 2. Verdicts

| Verdict | Meaning | Counts as a mistake? |
|---|---|---|
| `correct` | | no |
| `wrongForm(issue)` | Right value, wrong form. The student is asked to fix it. | no |
| `bug(tag)` | Matches a known wrong answer of the generator. Specific feedback; the tag is counted. | yes |
| `wrong` | | yes |
| `unreadable` | Not an answer of this kind (empty, "3 +", letters in a number). The student is asked to check the input. | no |

Form issues: `notReduced`, `notMixed`, `mixedNotAllowed`, `notCollected`, `places`, `notSimplified` (a
calculation such as "7/2" typed where a number is expected), `fractionExpected` (0.75 for 3/4),
`remainderTooLarge` (47 : 5 = 8 R 7).

Order of checks: read the input; if the value is right, check the form; otherwise compare with the bug
answers in order (first match wins); otherwise `wrong`.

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
  equal; terms with a variable in a denominator are compared at eight rational points.
- "Collected" means a sum of monomials with one numeric coefficient each, every monomial once, no
  brackets and no zero terms. Order does not matter.

## 5. Notation per locale (display)

| Locale | Decimal | Thousands (from 5 digits) | Times | Divide |
|---|---|---|---|---|
| de-CH, rm | `.` | `’` (10’000) | `·` | `:` |
| fr-CH | `,` | narrow no-break space | `·` | `:` |
| it-CH | `,` | `’` | `·` | `:` |
| en | `.` | narrow no-break space | `×` | `÷` |

Numbers with four digits are not grouped (1000). All of this becomes a setting later
(PLAN.md section 11).
