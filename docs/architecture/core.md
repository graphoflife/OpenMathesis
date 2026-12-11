# `@openmathesis/core`

Pure TypeScript shared by every other package: languages, localized text, colors and contrast, the
subject model and school-year labels (phase 0); the seeded RNG, exact rationals, number notation per
locale, the expression tree with parser and equivalence, and the answer checker (phase 1).

**Status:** phase 1, plus `simplify.ts` (phase 4). Verified by unit and property tests (`packages/core/src/*.test.ts`, fast-check for
the parser round trip); no known gaps.

## Rules

- No DOM, no React, no `Date.now()`, `new Date()` or `Math.random()`. ESLint enforces this for every
  file under `packages/core`, `packages/engine`, `packages/pack-sdk` and `packs/` (see
  [tooling.md](tooling.md)). The TypeScript config `tsconfig.pure.json` has no DOM library, so DOM
  types do not even compile.
- Everything exported is plain data or a pure function.

## Public API

| Module | Exports | Notes |
|---|---|---|
| `locale.ts` | `LOCALES`, `Locale`, `DEFAULT_LOCALE`, `LOCALE_INFO`, `isLocale`, `negotiateLocale`, `pluralCategory` | Five locales: `de-CH`, `fr-CH`, `it-CH`, `en`, `rm`. `rm` is marked beta. `negotiateLocale` maps a browser language list by primary subtag (`fr-FR` → `fr-CH`, `gsw` → `de-CH`) and falls back to `de-CH`. |
| `text.ts` | `LocalizedText`, `localize`, `checkLocalizedText` | `LocalizedText` is a record with every locale. `checkLocalizedText` reports empty values and the letter ß in `de-CH` (Swiss spelling). |
| `typography.ts` | `frenchTypography` | French spacing, the rule of the app's catalogs: any space before ? ! ; becomes U+202F, any space before : U+00A0, and « » get U+202F inside (inserted where missing). Idempotent; it only replaces spaces before punctuation, never inserts one (so "n!" and "1:100" stay); inline math `$…$` and marked foreign words `⟦…⟧` are left alone. The pack toolkit applies it to French message output, the French scene descriptions use it, and the validator reports text that misses it. |
| `bytes.ts` | `encodeBase64`, `decodeBase64`, `utf8Encode`, `utf8Decode`, `utf8Length`, `truncateUtf8` | By hand, without `atob`, `Buffer` or `TextEncoder` (pure packages, QuickJS). `decodeBase64` and `utf8Decode` return undefined for input that is not base64 or UTF-8; ink (model weights), pack-sdk (theme pictures) and the engine's codec wrap them with their own errors. |
| `color.ts` | `parseHex`, `relativeLuminance`, `contrastRatio`, `textColorOn`, `ON_COLOR_LIGHT`, `ON_COLOR_DARK` | WCAG 2 formulas. `textColorOn(bg)` returns white if it reaches 4.5:1 on `bg`, otherwise the dark text color. Used by subject tiles and tested for every subject. |
| `subject.ts` | `SubjectDef`, `AreaDef`, `SubjectGroup`, `SchoolYear`, `FIRST_SCHOOL_YEAR`, `LAST_COMPULSORY_YEAR` (9), `LAST_GYMNASIUM_YEAR` (13), `LAST_SCHOOL_YEAR` (15), `SCHOOL_YEAR_CHOICES`, `subjectsForStudent` | A subject has an id, a Lehrplan 21 code, names, a color, an icon, a group and the school years it is taught in. Language subjects also carry `languageOf` and `foreignFromYear`. `levels?: SubjectLevel[]` (label and year range) replaces school years with level labels such as CEFR A1–B1; `subjectLevelOf(subject, year)` and `subjectYearsLabel(subject, years)` read them. |
| `rng.ts` | `Rng`, `createRng`, `seedOf`, `Seed` | sfc32 seeded by a cyrb128 string hash: 32-bit integer operations only, so every engine gives the same sequence (a pinned test guards it). `seedOf(...parts)` joins seed parts unambiguously. |
| `rational.ts` | namespace `R` (`add`, `sub`, `mul`, `div`, `pow`, `compare`, `toMixed`, `decimalPlaces`, `fromNumber`, …); `rat`, `gcd`, `lcm`, `Rational`, `ZERO`, `ONE` directly | `{ n, d }`, always normalized; throws `RangeError` instead of leaving the safe-integer range. `fromNumber` reads a float as its shortest decimal (4492.93, not 4492.930000000000291). |
| `notation.ts` | `NOTATION`, `Notation`, `formatNumber`, `parseNumber`, `MINUS` | Display notation per locale (table in [answers.md](../specs/answers.md)), exact rounding with `bigint`; lenient parsing of typed numbers. No `Intl`. |
| `units.ts` | `UNIT_IDS`, `UnitId`, `UnitWords`, `UNIT_SPACE`, `isUnitId`, `unitWords`, `unitSymbol`, `unitWord` | The units the packs use (lengths, areas, volumes, capacities, masses, times, km/h, m/s, francs `fr` and rappen `rp`) with symbol and spoken singular and plural per locale. Symbols are SI and the same everywhere except the day (d, j, g) and money ([curriculum-notes.md](../curriculum-notes.md) section 5). `unitWord(unit, locale, value)` picks the form with `pluralCategory` (fr-CH singular below 2). `UNIT_SPACE` is the no-break space between number and unit. |
| `money.ts` | `formatMoney`, `speakMoney`, `toRappen`, `francsAndRappen`, `MoneyFormatOptions`, `MoneySpeechOptions` | Amounts are whole rappen. Display "Fr. 3.50", "Fr. 8.–" (de-CH, rm), "Fr. 3,50" (fr-CH, it-CH), "CHF 3.50", "CHF 8" (en); `bare` gives only the number. Spoken "3 Franken 50", "8 Franken", below one franc "80 Rappen" (`spokenFrancs`: "0 Franken 80"). `toRappen` throws for an amount that is not a whole number of rappen. |
| `expr.ts` | namespace `E` (builders `num`, `v`, `add`, `sub`, `mul`, `frac`, `divide`, `pow`, `group`, `mixed`, `eq`, `fn`, `PI`, `EULER`, `INF`, `root`, `log`, `apply`, `deg`, `integral`, `limit`, `evalAt`, `set`, `rel`, `chain`, `BOX`, `dotted`, `sum`, `term`); `toLatex`, `toText`, `variablesOf`, `childrenOf`, `mapChildren`, `fractionExpr`, `mixedExpr`, `FN_NAMES`, `REL_OPS`, `Expr`, `Equation`, `FnName`, `ConstName`, `RelOp` | JSON expression trees that keep the written structure (brackets, `:` vs fraction bar, mixed numbers). LaTeX for KaTeX, Unicode text with `−` and superscripts. Phase 11 adds `fn` nodes (sin, cos, tan, arcsin, arccos, arctan, ln, log base 10, √, absolute value) and the constants π and e: `\sin\left(2x\right)`, "2 sin(x)", "√(x + 1)", "\|x − 1\|". Phase 18 adds the notation of the Gymnasium (table below), so no topic writes LaTeX or speech by hand. `frac` takes numbers as literals: `E.frac(6, 8)` is 6/8 as written, `fractionExpr(rat(6, 8))` is 3/4. |
| `parse.ts` | `parseExpr`, `parseEquation`, `ParseResult`, `ParseOptions` | Reads plain text and the MathLive LaTeX subset. Function words (`sin x`, `sin(2x)`, `sin^2(x)`, `ln`, `lg`, `exp`, `sqrt`, `pi`), `\sin`, `\sqrt{…}`, `\sqrt[3]{…}`, `π`, `√`, `\|…\|`; without brackets a function takes the implicit product that follows (`sin 2x` = sin(2x)). The letter e is Euler's number only with `{ euler: true }`; `\mathrm{e}` always is. |
| `poly.ts` | `toPoly`, `evaluate`, `solveLinear`, `polyEquals`, `polyConstant`, `Poly` | Polynomial normal form with rational coefficients, and exact values. |
| `evaluate.ts` | `equivalent`, `equivalentNumerically`, `evaluateFloat`, `evaluateForDisplay`, `isRationalExpr` | `equivalent` compares polynomials exactly, other rational terms at eight rational points, and terms with functions, constants or a letter or fraction in an exponent in floating point at twelve points (relative 1e-9; undefined points skipped, six must remain; when the near points leave fewer, points from −40 to 40 are tried, so ln(x − 7) works). Terms are never evaluated at whole points only, so (−2)^(n−1) cannot be checked. `evaluateForDisplay` is exact where it can be and falls back to floating point, for "Wozu?" sliders (1.02³⁰). |
| `form.ts` | `isCollected`, `isFactored`, `hasPowerForm`, `isScientific`, `hasNegativeExponent` | The form checks `checkAnswer` asks once a term's value is right. |
| `calculus.ts` | `derivative`, `tidy`, `isAntiderivative`, `expOf` | Phase 11 computer algebra: derivatives by sum, product, quotient and chain rule for every `fn`, powers with a letter in base, exponent or both; `tidy` makes a result readable (polynomials collected, zeros, ones and double minus removed, numbers multiplied into one factor); an antiderivative is checked by differentiating it, so "+ C" passes. Own code, not a CAS library (decision log 2026-12-06). |
| `upoly.ts` | namespace `UP` (`of`, `fromHighest`, `toHighest`, `trim`, `degree`, `coefficient`, `at`, `add`, `sub`, `scale`, `mul`, `diff`, `anti`, `integrate`, `fromRoots`, `toExpr`, `atExpr`, `fromExpr`, `xPow`), `UPoly` | Polynomials in one variable as dense coefficient lists, **lowest power first** (`p[i]` is the coefficient of xⁱ, `UP.of(−4, 0, 1)` is x² − 4), the one convention for every topic; data stored highest power first goes through `fromHighest`. `toExpr` writes through `polyToExpr` (collected form, school order; a fraction coefficient as x²/2, or ½x² with `fractionFactor`), `fromExpr` reads through `toPoly`; `atExpr` shows a value in place of x before working it out (3 · 2² − 3, 2 · (−1)³). |
| `simplify.ts` | `polyToExpr`, `simplify`, `substitute`, `replaceVariable`, `substituteEquation`, `linearSolutions`, `CollectOptions`, `LinearSolution` | Collected forms for showing results (Rechenblatt, phase 4): a polynomial back as an expression in school order (higher degree first, letters alphabetically, the number last: `x² − 3x + 2`, `a² + 2ab + b²`), coefficients 1 and −1 without the digit, fractional coefficients as `x/2`, `3x/4` or, with `decimals`, as `0.75x`; letters replaced by known values; the solution set of an equation linear in one variable: one value, none, or every number. |
| `answer.ts` | `checkAnswer`, `AnswerSpec`, `AnswerValue`, `AnswerInput`, `Verdict`, `FormIssue`, `BugAnswer`, `CompoundPart`, `answerValueOf`, `sameAnswer`, `parsePoint`, `parseCompound`, `SORT_GROUPS_MAX` | The trusted checker ([answers.md](../specs/answers.md)): one `read` per kind gives the answer and its form issue, then right (`sameAnswer`, a tolerance, any accepted tiles, any constant for an antiderivative), a known bug (the same comparison) or wrong; text has its own check; kinds include `sort` and `order` (tap-only, form issue `incomplete`), `text` (typed words with accents note, article near miss and typo spot) and `tiles` (a sentence from word tiles). |
| `words.ts` | `normalizeWords`, `sameBaseLetters`, `findTypo`, `TypoSpot`, `TextArticle`, `TYPO_MIN_LETTERS` | Comparing words of a target language for `text` and `tiles` ([answers.md](../specs/answers.md) 1g–1h): case, spacing, apostrophes and final punctuation ignored; one letter off in a word of five or more letters is a typo. |
| `school-year.ts` | `schoolYearLabel`, `cycleOf` | Labels follow each region's habit: "3. Klasse", "5H" (HarmoS, year + 2), "3ª elementare" / "1ª media", "Year 3", "3. classa". Years 10–13: "10. Schuljahr", "1re gymnase", "1ª liceo"; 14–15: "Uni, 1. Semester" ([curriculum-notes.md](../curriculum-notes.md) section 7). `cycleOf` gives Lehrplan 21 cycle 1 (years 1–2), 2 (3–6) or 3 (7–9), none after year 9. |

### Notation nodes (phase 18)

Written and spoken through `toLatex`/`toText` here and `speakMath` in the pack SDK, in all five
locales (words taken from the topics that first spoke them). They are notation: `evaluate`, `toPoly`
and `derivative` reject them (roots and logarithms to a base are evaluated and differentiated).

| Node | Builder | LaTeX | Spoken (de-CH) |
|---|---|---|---|
| `root` | `E.root(3, x)`; `E.root(2, x)` is `fn` sqrt | `\sqrt[3]{x}` | dritte Wurzel aus x |
| `log` | `E.log(2, x)`, `E.log(10, x)`, `E.log(EULER, x)` | `\log_{2} x`, `\log x`, `\ln x`; a compound argument bracketed | Logarithmus zur Basis 2 von x |
| `apply` | `E.apply('f', x, { primes: 1 })`, `{ inverse: true }`; a name of `FN_NAMES` is an operator | `f'(x)`, `f^{-1}(x)`, `\sin^{-1}(0.5)` | f Strich von x, Arkussinus von 0 Komma 5 |
| `deg` | `E.deg(35)`; `fn` of it has no brackets | `\sin 35^\circ` | Sinus von 35 Grad |
| `var`, Greek | `E.v('α')` (α β γ δ ε φ); `fn` of one letter has no brackets in LaTeX | `\alpha`, `\sin \alpha`, `\ln x` | Sinus von Alpha |
| `var` with index | `E.v('β_1')`, `E.v('A_1')`, `E.v('a_{20}')`: the index after `_` | `\beta_1`, `A_1`, `a_{20}` | Beta 1, A 1, a 20 |
| `integral` | `E.integral(body, 'x', lo, hi)`, without bounds indefinite | `\int_{0}^{2} \left(x + 1\right) \, \mathrm{d}x` | Integral von 0 bis 2 über x plus 1 dx |
| `limit` | `E.limit(body, 'x', to, 'left')`, `to` may be `INF` or `neg(INF)` | `\lim_{x \to 2^{-}} …` | Limes von links für x gegen 2 von … |
| `eval` | `E.evalAt(F, lo, hi)` | `\left[ F \right]_{lo}^{hi}` | F in den Grenzen von lo bis hi |
| `set` | `E.set(a, b)`, `E.set()` | `\{a;\ b\}`, `\{\,\}` | Menge mit a und b, leere Menge |
| `rel` | `E.rel(a, '=', b, '≈', c)`, `E.chain('=', a, b, c)` | `a = b \approx c`; `<`, `>`, `\le`, `\ge`, `\neq` | a gleich b ungefähr gleich c |
| `box` | `E.BOX` | `\square` | Kästchen |
| `mul` with `dots` | `E.dotted(a, b)` | `a^{3} \cdot a^{4}`, `u \cdot v` | a hoch 3 mal a hoch 4 |

`E.sum(parts)` adds the parts that are there (undefined left out, 0 for none) and `E.term(k, base)` writes
k · base as school does (base, −base, −3x, ½x² or x²/2 with `over`, a product base joined into one
product; undefined for k = 0), so polynomial and line terms are built the same way everywhere. A
negative number as exponent is read without brackets ("10 hoch minus 3").

## Design decisions

- **Subject order on the home screen.** `subjectsForStudent(subjects, locale, year)` puts the school
  language of the locale first, then mathematics, then the rest in data order. Subjects outside the
  student's school years are hidden, and foreign languages appear from `foreignFromYear` (year 3 for
  the second national language and English in most cantons; the exact year varies by canton and is a
  simplification). Without a school year (the teacher view) every subject is shown.
- **Year labels by locale, not by canton.** The app does not ask for the canton. French uses HarmoS
  numbering, Italian the Ticino split into elementare and media. A canton setting can come later if
  teachers ask for it.
- **Parser rules.** Point and comma are decimal separators, never thousands separators. Implicit
  multiplication before a letter, bracket or fraction (`2x`, `3(x+1)`). An integer directly followed by
  a numeric `\frac` is a mixed number (`2\frac{3}{4}`). Unary minus binds weaker than powers
  (`−3² = −9`), as taught in school. Variables are single letters.
- **Equivalence is a proof for polynomials.** Every school term up to year 9 without a variable in a
  denominator is a polynomial with rational coefficients, so comparing normal forms decides equality
  exactly. Anything else is compared by exact evaluation at eight fixed rational points (at least five
  must be defined), never by floating point.
- **Structure is kept.** `(−3)²` and `−3²`, `2·3a` and `6a`, `12 : 4` and `12/4` are different trees
  with the same value; form checks (`isCollected`, mixed numbers) need the difference.
- **Namespaces for arithmetic.** `R.add` and `E.add` would clash as plain names, so rationals and
  expression builders are exported as namespaces; the most common names are also exported directly.
- **A collected form is the normal form.** `simplify` goes through `toPoly`, so what the Rechenblatt
  shows as "= 2x + 7" is the polynomial normal form written back, and a property test checks that the
  written form has the same normal form and passes `isCollected`. It returns undefined rather than
  guessing for anything that is not a polynomial.
- **Contrast is data-checked.** Colors are configuration, so the rule "text on a tile is readable" is a
  test on the data instead of a review step.

## How to test

```bash
pnpm test --project pure
```
