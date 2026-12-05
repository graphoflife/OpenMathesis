---
topic: frac.mul-div
title: Multiplying and dividing fractions
title_de: Brüche multiplizieren und dividieren
area: MA.1
years: [6, 7]
lp21: [MA.1.A.3.g, MA.1.A.3.i, MA.1.C.1.g]
skills: [frac.mul.whole, frac.div.whole, frac.mul, frac.div]
status: draft
---

## 1. The mathematics

A fraction a/b counts a parts of size 1/b. Multiplying and dividing change either the count or the size of
the parts, and the rules follow from that.

- **Whole number times fraction.** n · a/b = (n·a)/b. 3 · 2/5 = 2/5 + 2/5 + 2/5 = 6/5: the count of fifths
  triples, the size of a fifth stays. The denominator names the unit and is not multiplied. a/b · n is the
  same product and reads "a/b of n": 3/4 · 12 = 3/4 of 12 = 9 (`frac.of-quantity`).
- **Fraction times fraction.** a/b · c/d = (a·c)/(b·d), read "a/b of c/d". In a unit square, shade c/d as
  c of d columns, then take a/b of that as a of b rows: the square has b·d cells, the overlap a·c cells.
  2/3 · 3/4 = 6/12 = 1/2. LP21 names this rectangle model (Rechteckmodell).
- **Reduce before multiplying (vor dem Ausrechnen kürzen).** (a·c)/(b·d) is one fraction, so any
  numerator may be reduced with any denominator: 3/4 · 2/9 → 3 with 9, 2 with 4 → 1/2 · 1/3 = 1/6.
- **Mixed numbers.** Convert to improper fractions first: 2 1/2 · 1 1/5 = 5/2 · 6/5 = 3. Wholes and parts
  cannot be multiplied separately: the rectangle of (2 + 1/2)·(1 + 1/5) has four parts,
  2·1 + 2·1/5 + 1/2·1 + 1/2·1/5 = 2 + 2/5 + 1/2 + 1/10 = 3.
- **Measuring: how many fit (Aufteilen).** n : 1/b = n·b, because every whole holds b parts of size 1/b.
  2 : 1/5 = 10 (LP21 MA.1.A.3.g asks exactly this).
- **Sharing (Verteilen).** a/b : n = a/(b·n). 6/7 : 3 = 2/7 (share the six sevenths). 3/4 : 2: re-cut each
  quarter into 2 pieces, 3/4 = 6/8, half of that is 3/8. Multiplying the denominator by n says the same.
- **Fraction divided by fraction.** a/b : c/d = a/b · d/c, multiply by the reciprocal (Kehrwert). Two
  reasons a student can follow: (1) common denominator: 3/4 : 1/8 = 6/8 : 1/8 = 6, because 6 eighths hold
  6 eighths; generally a/b : c/d = (a·d)/(b·d) : (b·c)/(b·d) = (a·d) : (b·c). (2) The quotient q satisfies
  q · c/d = a/b, and a/b · d/c does that.
- **Dividing straight across is correct.** (a : c)/(b : d) = (a·d)/(b·c): 8/9 : 2/3 = 4/3. It is neat only
  when c divides a and d divides b, but it is never wrong and must never be marked wrong.
- **Size.** Times a fraction below 1 gives less than the other factor (2/3 · 3/4 < 3/4); divided by a
  fraction below 1 gives more (3 : 3/4 = 4 > 3). Division by 0 does not exist; 0 has no reciprocal.

## 2. Place in the curriculum

- **Before:** fraction of a quantity (`frac.of-quantity`), expanding and reducing (`frac.expand`,
  `frac.reduce`), mixed numbers and improper fractions (`frac.mixed`), adding like fractions (repeated
  addition), times tables and division facts; `num.gcd` for reducing in one step.
- **Inside the topic:** `frac.mul.whole` → `frac.div.whole` and `frac.mul.whole` → `frac.mul` → `frac.div`.
- **Sub-skills in worked solutions:** reducing (`frac.reduce`), improper ↔ mixed (`frac.mixed`), expanding
  to a common denominator (`frac.expand`), multiplication and division facts.
- **After:** rational numbers (`rat.ops`), equations with fractions (`eq.fractions`), percent change as a
  factor (`pct.change`), probabilities along tree paths, scale and proportional reasoning, algebraic
  fractions (LP21 MA.1.A.3.i, Erweiterung), powers of fractions.
- **School year.** MA.1.A.3.g (cycle 2/3 overlap) asks for multiplying fractions with the denominators 2, 3,
  4, 5, 6, 8, 10, 20, 50, 100 on the rectangle model and for "how often does a unit fraction fit into a
  whole number". MA.1.C.1.g asks to show products of fractions with a model. Dividing by a fraction falls
  under the four operations with rational numbers, MA.1.A.3.i (cycle 3, before the orientation point in the
  middle of year 8). Graph draft: `frac.mul.whole` 6.4, `frac.div.whole` 6.8, `frac.mul` 7.1, `frac.div`
  7.6. curriculum-notes says "multiply: 6 with a model, 8 formally" and "all four operations in year 8",
  so `frac.div` may belong in year 8 *(check)*.
- **Tier:** basic with the LP21 denominators. Three factors, denominators outside the list, double
  fractions (Doppelbrüche) and fractions with variables are extended.

## 3. How understanding develops

The order: whole times fraction as repeated addition (3 · 1/5, then 3 · 2/5 = 1 1/5), then how many unit
fractions fit into a whole (2 : 1/5 = 10), then sharing a fraction (6/7 : 3, then 3/4 : 2 = 3/8), then
fraction times fraction on the rectangle (1/2 · 1/3, 2/3 · 4/5), reducing first and mixed numbers, and last
fraction divided by fraction: "how many fit" (3/4 : 1/8 = 6), then the reciprocal (2/3 : 4/5 = 5/6).

Levels per skill:
- `frac.mul.whole`: (1) unit fractions with a picture; (2) results above 1 as mixed numbers (4 · 3/4 = 3);
  (3) reducing and the "of" form (6 · 5/8 = 3 3/4; 3/4 · 12 = 9); (4) mixed number times whole
  (3 · 2 1/4 = 6 3/4) and word problems.
- `frac.div.whole`: (1) n : 1/b with a picture; (2) a/b : n, numerator divisible; (3) a/b : n, not
  divisible; (4) mixed number : n (2 1/2 : 5 = 1/2) and word problems of both kinds.
- `frac.mul`: (1) unit fractions with the rectangle; (2) proper fractions, nothing to reduce; (3) reduce
  before multiplying; (4) mixed numbers and improper fractions; (5) estimate first, three factors, words.
- `frac.div`: (1) fraction : unit fraction by common denominator (3/4 : 1/8, 2 1/2 : 1/4 = 10); (2) whole
  results and whole : fraction (3/4 : 3/8 = 2; 3 : 3/4 = 4); (3) any fractions by the reciprocal;
  (4) mixed numbers and word problems.

**As built (phase 4).** Denominators come from 2, 3, 4, 5, 6, 8 and 10 (not 20, 50 or 100), every
fraction in a prompt is proper and fully reduced or a mixed number with such a part, and every answer is
asked fully reduced (mixed number or whole number where the prompt says so).

- `frac.mul.whole.basic`: (1) n · 1/b or 1/b of n with n ≤ b, bars of the n copies in the prompt;
  (2) n · a/b with a result above 1 (n up to 9), or a choice item: a person has worked out n · a/b
  (right, or with the numerator or the denominator multiplied), what is true?; (3) something to reduce: n · a/b with n up to 9, or a/b of n with n a multiple
  of b (3/4 of 12 = 9); (4) a mixed number times n (1–3 wholes, n up to 5) and word problems (juice
  glasses, laps, flour per loaf). Results above 1 are written as mixed numbers with the `frac.mixed`
  sub-step.
- `frac.div.whole.basic`: (1) n : 1/b, n from 2 to 6, at most 60 jumps, the number line in the prompt
  with the jumps concealed; (2) a/b : n with n from 2 to 4 dividing the numerator; (3) a/b : n with n
  from 2 to 6 not dividing it, re-cut into n · b parts on bars, with the `frac.expand` sub-step;
  (4) a mixed number : n, or word problems: glasses from a bottle and pieces of ribbon (measuring), a
  pie or juice shared (sharing).
- `frac.mul.basic`: (1) two unit fractions, bare or "1/2 of 1/3", the rectangle as the first step;
  (2) two proper fractions with nothing to reduce, bare, "of", the missing factor (□ · 1/2 = 3/8) or a
  "bigger or smaller than the first factor?" choice; (3) proper fractions to reduce crosswise first;
  (4) a mixed number or improper fraction (up to 3 wholes) times a fraction, or a size estimate with a
  mixed factor; (5) extended: three proper factors with something to reduce, or word problems (a recipe
  scaled, chocolate shared, a garden plot, a hike).
- `frac.div.basic`: (1) a fraction or mixed number (up to 2 wholes) : a unit fraction whose denominator
  is a multiple of the dividend's ("how many fit", 3/4 : 1/8 = 6); (2) whole-number results: a proper
  fraction : a proper fraction (6/8 : 3/8), or a whole number from 2 to 10 : a proper fraction
  (3 : 3/4 = 4), common denominator up to 24; (3) by the reciprocal, results not whole, the dividend a
  proper fraction or a whole number from 2 to 5; (4) mixed numbers (up to 4 wholes), size estimates
  and word problems (glasses from a bottle, ribbon pieces, flour per portion). Items with a whole result
  are worked by the common denominator (`frac.expand`, then the numerators divided with a
  multiplication fact); all others by the reciprocal.

## 4. Models and representations

| Model | Scene | Shows well | Breaks down |
|---|---|---|---|
| Bars of fifths, one per summand | `fraction-bars` | 3 · 2/5 as three bars with 2 fifths each, regrouped into 6/5 = 1 1/5; re-cutting for 3/4 : 2 | Only whole · fraction; at most 60 parts per bar |
| Jumps on a number line | `number-line` | n · a/b as n equal jumps; n : 1/b as counting jumps of 1/b from 0 to n; size checks | Thirds cannot be written as exact JSON decimals *(check that the scene takes fractional ticks and labels)* |
| Unit square, columns for one factor, rows for the other | `area-model` (new scene, planned in PLAN 7.5) | a/b · c/d as the overlap of a·c of b·d cells; reducing; four parts of a mixed product | Division is hard to see; more than 10 rows or columns are unreadable |
| Measuring jug, glasses, music bars | words or a future scene | 1 1/2 l : 1/4 l = 6 glasses; 3/4 : 1/8 = 6 eighth notes in a 3/4 bar | Only measuring division |

Use bars and the number line for `frac.mul.whole` and `frac.div.whole`, the rectangle for `frac.mul`, and
"how many fit" on the number line before the reciprocal rule. The `area-model` scene needs: rows and
columns (each 1–10), a shaded column count, a shaded row count and the overlap in a third tone.

As built (phase 4): catalog v1 has `area-model`, but as a rectangle with labelled side parts, not a grid
with a shaded overlap. `frac.mul` therefore shows the product as an `area-model` of the unit square
(sides x and 1 − x, y and 1 − y, the top left part labelled with the product) and, when b · d ≤ 24, a
`fraction-shape` rectangle of b · d cells with the a · c product cells shaded. `frac.mul.whole` uses
`fraction-bars` (one bar per copy, at most 12 bars); `frac.div.whole` uses `fraction-bars` for
re-cutting and `number-line` with fractional labels (`fractions: { den }`) for counting jumps;
`frac.div` uses the number line for "how many fit". The number line takes fractional ticks and labels,
so that check is closed.

## 5. Strategies and procedures

- **Whole times fraction:** multiply the numerator, keep the denominator, reduce, convert to a mixed number
  if asked. Reducing the whole number with the denominator first keeps numbers small: 4 · 3/8 → 1 · 3/2.
- **Fraction of a quantity:** divide by the denominator, multiply by the numerator: 3/4 of 12 = 12 : 4 · 3.
- **Fraction times fraction:** numerator times numerator over denominator times denominator; reduce
  crosswise first. Teach the rectangle, then the rule, then reducing first as the shortcut.
- **Mixed numbers:** convert to improper fractions, compute, convert back. Never wholes and parts apart.
- **Fraction divided by a whole number:** if n divides the numerator, divide it (6/7 : 3 = 2/7); else
  multiply the denominator (3/4 : 2 = 3/8), which is re-cutting.
- **Dividing by a fraction:** (a) common denominator, then divide the numerators: good for "how many fit"
  and small denominators; (b) multiply by the reciprocal: always works, the standard from `frac.div`
  level 3; (c) straight across when it divides evenly: accept, do not teach as the main method.
- **Estimate first:** times a fraction below 1 gets smaller, divided by one gets larger; 2 1/2 · 1 1/5 lies
  between 2 · 1 = 2 and 3 · 2 = 6.

## 6. Typical mistakes

| Tag | Example | Thinking behind it | What helps |
|---|---|---|---|
| `frac.mul.whole.both-multiplied` | 3 · 2/5 = 6/15 | Mixes multiplying with expanding: "do the same above and below" | Repeated addition: 2/5 + 2/5 + 2/5 are 6 fifths; 6/15 = 2/5 did not grow |
| `frac.mul.whole.den-multiplied` | 3 · 2/5 = 2/15 | "Multiply the bottom": makes the pieces smaller instead of taking more | Bars: three times two fifths is more, not less |
| `frac.mul.whole.whole-part-only` | 3 · 2 1/4 = 6 1/4 | Multiplies the whole part and copies the fraction | Write 2 1/4 + 2 1/4 + 2 1/4; or 9/4 · 3 |
| `frac.div.whole.multiplied` | 2 : 1/5 = 2/5; 3/4 : 2 = 6/4 | "Division makes smaller", so the product is given | "How many fifths fit into 2?" Count jumps on the number line |
| `frac.div.whole.both-divided` | 6/8 : 2 = 3/4 | Divides straight across by the whole number, as in reducing | Size check: 3/4 is as much as 6/8, nothing was shared |
| `frac.div.whole.swapped` | 2 : 1/5 = 1/10 | Computes 1/5 : 2, the division it knows | Read it aloud: "2 wholes, how many fifths?" |
| `frac.mul.common-den-kept` | 1/2 · 3/4 = 2/4 · 3/4 = 6/4; 2/5 · 3/5 = 6/5 | Transfers the addition rule: same denominator first, then keep it | Rectangle: half of three quarters is three eighths |
| `frac.mul.inverted` | 2/3 · 3/4 = 2/3 · 4/3 = 8/9 | Uses the division rule for a product | Estimate: the product is less than 3/4; "of" means times |
| `frac.mul.mixed-separately` | 2 1/2 · 1 1/3 = 2 1/6; 2 1/2 · 1/3 = 2 1/6 | Multiplies wholes with wholes and parts with parts | Rectangle with four parts; convert to 5/2 · 4/3 |
| `frac.div.no-invert` | 3/4 : 1/2 = 3/8; 3 : 3/4 = 9/4 | Multiplies straight across without the reciprocal | "How many halves fit into 3/4?" More than one, so 3/8 is impossible |
| `frac.div.dividend-inverted` | 3/4 : 1/2 = 4/3 · 1/2 = 2/3 | Knows "flip one", flips the first | "Divide by 1/2 means times 2"; only the divisor is flipped |
| `frac.div.mixed-separately` | 4 1/2 : 1 1/2 = 4 : 1 + 1/2 : 1/2 = 5 | Divides wholes and parts apart | Convert: 9/2 : 3/2 = 3; check 3 · 1 1/2 = 4 1/2 |
| `frac.mul.makes-bigger` | "2/3 · 3/4 is more than 3/4" | "Multiplying makes bigger", from whole numbers | "Two thirds of it": less than all of it; the rectangle |
| `frac.div.makes-smaller` | "3 : 3/4 is less than 3" | "Dividing makes smaller", from whole numbers | "How many 3/4 fit into 3?" More than 3 |

Rules for `bugs`. Data: n a whole number, a/b and c/d proper fractions, w, w₁, w₂ whole parts of mixed
numbers. Fractions are compared by value; a bug whose value equals the correct value is dropped.
- `frac.mul.whole.both-multiplied`: (n·a)/(n·b), value a/b. The checker matches by value, so 6/15 and a
  plain 2/5 both hit the tag.
- `frac.mul.whole.den-multiplied`: a/(n·b).
- `frac.mul.whole.whole-part-only`: n · w a/b → (n·w) + a/b.
- `frac.div.whole.multiplied`: a/b : n → (a·n)/b; n : 1/b → n/b.
- `frac.div.whole.both-divided`: a/b : n → value a/b (only items where n divides a and b).
- `frac.div.whole.swapped`: n : 1/b → 1/(n·b).
- `frac.mul.common-den-kept`: L = kgV(b, d); (a·L/b)·(c·L/d)/L.
- `frac.mul.inverted`: (a·d)/(b·c).
- `frac.mul.mixed-separately`: both mixed → w₁·w₂ + (a·c)/(b·d); only the first mixed → w₁ + (a·c)/(b·d);
  as built also only the second mixed (a proper first factor) → w₂ + (a·c)/(b·d).
- `frac.div.no-invert`: (a·c)/(b·d); for a whole dividend n : c/d → (n·c)/d.
- `frac.div.dividend-inverted`: (b·c)/(a·d), the reciprocal of the correct quotient.
- `frac.div.mixed-separately`: divisor mixed (w₂ divides w₁) → w₁ : w₂ + (a·d)/(b·c); divisor a proper
  fraction → w₁ + (a·d)/(b·c).
- `frac.mul.makes-bigger` (added in phase 4): the size-check choice "Is x · y more or less than y?" with x
  below 1; the bug is the option "more than y".
- `frac.div.makes-smaller` (added in phase 4): the size-check choice "Is x : y more or less than x?" with y
  below 1; the bug is the option "less than x".
- `frac.mul.whole.both-multiplied` and `frac.mul.whole.den-multiplied` in the find-the-mistake item ("A
  pupil wrote 3 · 2/5 = 6/15. What is true?"): the options "That is right" and "Wrong, only the
  denominator is multiplied".

Not mistakes of this kind: an unreduced result (6/8 for 3/4), an improper fraction where a mixed number
was asked, or the reverse; the checker returns `wrongForm`. Straight-across division (8/9 : 2/3 = 4/3) is
correct. Reducing one fraction wrongly inside a product is `frac.reduce.one-part-only` (frac-equivalent).

## 7. Good problems

- **Numbers.** Denominators from the LP21 list (2, 3, 4, 5, 6, 8, 10, 20, 50, 100). `frac.mul.whole`:
  n 2–9, results up to 10. `frac.div.whole`: n : 1/b with n 2–6 and b 2–10; a/b : n with n 2–6.
  Rectangle items: b·d ≤ 60 (at most 10 rows or columns). Mixed numbers with wholes 1–4.
- **Build from the result.** Choose the result first, then the factors. From `frac.mul` level 3 make at
  least half of the products reducible crosswise (3/4 · 2/9), because noticing it is satisfying. Let some
  results land on 1, on 1/2 or on a whole number (4 · 3/4 = 3; 1 1/2 · 2/3 = 1).
- **Avoid.** Factor or divisor 1; numerator 0; dividing a fraction by itself; reciprocal pairs (3/4 · 4/3)
  except as a deliberate item; c = d (then `frac.mul.inverted` equals the correct answer); division by 0;
  products whose reduced denominator exceeds 100; whole-number arithmetic above the times tables.
- **Surface forms.** Bare; "of" form (2/3 of 3/4); missing factor (□ · 3/4 = 3/2); rectangle → number
  sentence and back (shade the product); estimate ("Is 2/3 · 3/4 more or less than 3/4?"); find the
  mistake ("A pupil wrote 3 · 2/5 = 6/15. What went wrong?"); word problem.
- **Contexts.** Halving or scaling a recipe (3/4 l milk for 4 people, for 2 people 3/8 l = 3.75 dl); a
  Schoggitafel (2/3 of 3/4 of a bar); glasses of 1/4 l from a 1 1/2-l bottle; a 3/4 bar in music holds 6
  eighth notes; pieces of ribbon of 3/8 m from 3 m in TTG; a hike of 2 1/2 h, a third of it uphill; a garden
  bed 3/4 m by 2/3 m (area in m²). Names come from the generator's pool.
- **Notation.** Products and quotients use · and : in de-CH, fr-CH, it-CH and rm, × and ÷ in en. Mixed
  numbers are shown stacked with the whole in front. "of": de "2/3 von 3/4", fr "les 2/3 de 3/4", it "i 2/3
  di 3/4", rm "2/3 da 3/4" *(check)*, en "2/3 of 3/4".

## 8. Ways to explain it

**A. Count the parts (for `frac.mul.whole`).** "Three times two fifths: two fifths, and two fifths, and two
fifths. Fifths stay fifths. Count them: six fifths, that is one whole and one fifth."

**B. Rectangle (first choice for `frac.mul`).** "Shade three quarters of the square: three of four columns.
Now take two thirds of the shaded part: two of three rows. Twelve small cells in all, six are in both. Two
thirds of three quarters are six twelfths, one half. Top times top counts the cells we took, bottom times
bottom counts all cells."

**C. How many fit (for division).** "How many fifths fit into 2? Each whole has 5 fifths, two wholes have
10. Now 3/4 : 1/8: write 3/4 as 6/8. Six eighths hold six eighths: the answer is 6. Dividing by 1/8 gives
the same as multiplying by 8. Dividing by 3/8 is a third of that: multiply by 8, divide by 3, that is,
multiply by 8/3."

**D. Share by re-cutting (for `frac.div.whole`).** "Share 3/4 of a Wähe between two people. Three pieces
do not split into two equal heaps, so cut every quarter in half: 6 eighths. Each person gets 3 eighths."

## 9. Vocabulary

| EN | DE | FR | IT | RM *(check all)* |
|---|---|---|---|---|
| to multiply | multiplizieren | multiplier | moltiplicare | multiplitgar |
| to divide | dividieren, teilen | diviser | dividere | divider |
| product | Produkt | produit | prodotto | product |
| quotient | Quotient | quotient | quoziente | quozient |
| unit fraction | Stammbruch | fraction unitaire | frazione unitaria | fracziun unitara |
| improper fraction | unechter Bruch | fraction impropre *(check)* | frazione impropria | fracziun nunpropria |
| mixed number | gemischte Zahl | nombre mixte *(check)* | numero misto | dumber maschadà |
| reciprocal | Kehrwert | inverse | reciproco | valur inversa |
| rectangle model | Rechteckmodell | modèle du rectangle *(check)* | modello del rettangolo *(check)* | model dal rectangul |
| to reduce (cancel) | kürzen | simplifier | semplificare | scursanir |
| "of" (2/3 of 3/4) | von | de | di | da |
| to share out / to measure out | verteilen / aufteilen | partager / grouper *(check)* | distribuire / raggruppare *(check)* | distribuir / gruppar |

## 10. Open questions and sources

- LP21 steps read on v-fe.lehrplan.ch (template) on 2026-12-04 from the saved page text: MA.1.A.3.g
  (multiply fractions with the listed denominators on the rectangle model; how many times a unit fraction
  fits into a whole number), MA.1.A.3.i (four operations with rational numbers), MA.1.C.1.g (show products
  of fractions with a model). The PER and the Ticino plan are not mapped.
- Year of `frac.div`: 7.6 in the graph draft, year 8 in curriculum-notes. *(check)*
- Graph: `frac.mul.whole` uses mixed numbers at its top level; suggest adding `frac.mixed` to its
  prerequisites. The unit-fraction half of `frac.div.whole` (2 : 1/5) needs only the meaning of a unit
  fraction and could come before `frac.mul.whole`; kept as its first level here.
- Is `frac.div.whole.both-divided` frequent enough to keep? Is the reciprocal taught in year 7 or only
  after "how many fit" in year 8? Do Swiss textbooks say "kreuzweise kürzen"?
- The rectangle with shaded columns, shaded rows and the overlap in a third tone is not in catalog v1;
  built with `area-model` and a `fraction-shape` grid instead (section 4). A real overlap scene would
  make the rectangle lesson clearer (G3, taste decision).
- French, Italian and all Romansh terms and texts need a native speaker (G4), in particular "partager /
  grouper", "ripartire / raggruppare" and the Romansh word for the reciprocal.
- Small problem pools by design (distinct items in 500 seeds, phase 4): `frac.div.whole` level 2 about
  20, `frac.mul.whole` and `frac.div.whole` level 1 about 35, `frac.div` level 2 about 60. Raising the
  denominators to 12 would widen them; kept small for now because LP21 lists only these denominators.
- Written from general knowledge of mathematics teaching and the literature on fraction operations
  ("multiplication makes bigger"; transfer of the addition rule), not from a specific textbook. Not yet
  reviewed by a teacher.

## 11. Where it is used

| Years | Who | Situation | Numbers | Source |
|---|---|---|---|---|
| 6–7 | Everyday life | Halving a recipe for four that needs 3/4 l of milk | 3/4 : 2 = 3/8 l = 3.75 dl | common knowledge |
| 6–7 | Everyday life | How many 1/4-l glasses a 1 1/2-l bottle fills | 1 1/2 : 1/4 = 6 | common knowledge |
| 6–8 | Music lessons, band | How many eighth notes fill one bar in 3/4 time | 3/4 : 1/8 = 6 | common knowledge (time signatures) |
| 7–9 | Fachfrau Gesundheit EFZ | A patient takes half a tablet three times a day for 5 days; how many tablets to set out | 15 · 1/2 = 7 1/2 tablets | common knowledge *(check with a nurse)* |
| 7–9 | Koch EFZ | Scaling a recipe by 2/3 when only 20 of 30 guests come: 3/4 kg butter becomes | 2/3 · 3/4 = 1/2 kg | common knowledge |
| 8–9 | Later mathematics | Probabilities along a path of a tree diagram are multiplied | 1/2 · 1/3 = 1/6 | MA.3 (probability) |

Most trades in Switzerland measure in decimals and metric units, so fraction multiplication matters
mainly as a step to probability, algebraic fractions and proportional reasoning. The cards should say so.
