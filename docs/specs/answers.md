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
| `expression` | `value: Expr`, `collected?`, `factored?`, `onePower?`, `scientific?`, `positiveExponents?` | `expression` | 3x + 5 − x = 2x + 5 |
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

Form issues: `notReduced`, `notMixed`, `mixedNotAllowed`, `notCollected`, `notFactored`, `notOnePower`,
`notScientific`, `negativeExponent` (section 4a), `places`, `notSimplified` (a calculation such as "7/2"
typed where a number is expected), `fractionExpected` (0.75 for 3/4), `remainderTooLarge` (47 : 5 = 8 R 7).
The app shows `practice.form.<issue>` for each.

Order of checks: read the input; if the value is right, check the form; otherwise compare with the bug
answers in order (first match wins); otherwise `wrong`. The form checks of an expression run in this
order: `collected`, `factored`, `positiveExponents`, `onePower`, `scientific`; the first that fails
gives the issue.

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
