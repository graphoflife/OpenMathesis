---
topic: frac.add-sub
title: Adding and subtracting fractions
title_de: Brüche addieren und subtrahieren
area: MA.1
years: [5, 6]
lp21: [MA.1.A.3.f, MA.1.C.1.g]
skills: [frac.add.like, frac.sub.like, frac.add.unlike, frac.sub.unlike, frac.addsub.mixed]
status: draft
---

## 1. The mathematics

A fraction a/b means a parts, where b equal parts make one whole. The denominator (Nenner) names the size
of the parts; the numerator (Zähler) counts them.

- **Same denominator (gleichnamig).** The parts have the same size, so only the count changes:
  a/n + b/n = (a + b)/n and a/n − b/n = (a − b)/n. Example: 2/7 + 3/7 = 5/7.
- **Different denominators (ungleichnamig).** The parts have different sizes and cannot be counted
  together. Both fractions are first rewritten with the same denominator by expanding (erweitern):
  a/b = (a·k)/(b·k). Expanding cuts every part into k equal smaller parts, so the amount stays the same.
  Example: 1/4 + 1/6 = 3/12 + 2/12 = 5/12.
- **Which common denominator.** Any common multiple of the denominators works. The least common multiple
  (kgV) keeps the numbers small. The product of the denominators always works: a/b + c/d = (ad + bc)/(bd).
- **Result.** The result is reduced (gekürzt). If it is larger than 1 it can be written as a mixed number
  (gemischte Zahl): 7/4 = 1 3/4.
- **Mixed numbers.** Add wholes and fractions separately; if the fractions add to 1 or more, carry one
  whole. When subtracting and the first fraction is too small, exchange one whole for n/n:
  3 1/4 − 1 3/4 = 2 5/4 − 1 3/4 = 1 2/4 = 1 1/2.

Why denominators are never added: 1/2 + 1/3 cannot be 2/5, because 2/5 is less than 1/2, and adding
something positive to 1/2 must give more than 1/2. This size check works for every such error.

## 2. Place in the curriculum

- **Before:** meaning of a fraction; equivalent fractions, expanding and reducing (`frac.expand`,
  `frac.reduce`); comparing fractions; multiples and least common multiple (`num.lcm`); whole-number
  addition and subtraction; mixed numbers and improper fractions (`frac.mixed`, topic `frac.basics`,
  year 5.5), a prerequisite of `frac.addsub.mixed`: rewriting 3 1/4 as 2 5/4 (exchanging) and 2 6/4 as
  3 2/4 (carrying) are its steps, and converting to 13/4 is the fallback in section 5.
- **After:** multiplying and dividing fractions (topic `frac.mul-div`); rational numbers including
  negative fractions (`rat.ops`, which lists `frac.add.unlike`); equations with fractions
  (`eq.fractions`, likewise); fractions with variables; probabilities along a tree diagram; percent and
  proportional reasoning.
- **School year:** 5–6 with models and denominators up to 100; treated formally again in year 8. *(check
  the exact year with a teacher)*
- **LP21:** MA.1.A.3.f, the cycle 2 Grundanspruch step that names adding and subtracting fractions with a
  rectangle model; MA.1.C.1.g (cycle 2/3) for showing sums and differences of fractions in rectangles and
  circles, which is what stages 1–5 and section 4 do.
- **Tier:** basic. Larger denominators and three addends are extended.

## 3. How understanding develops

1. Same denominator, result below 1, with a picture.
2. Same denominator without a picture; results that can be reduced; subtraction.
3. One denominator is a multiple of the other (1/2 + 1/4, 2/3 − 1/6): only one fraction is expanded.
4. Unrelated small denominators (1/2 + 1/3, 3/4 − 2/5): both are expanded.
5. Denominators with a common factor (1/4 + 1/6, 5/6 − 3/8): the least common multiple is smaller than the
   product, and choosing it matters.
6. Results above 1, written as mixed numbers (the conversion itself is `frac.mixed`).
7. Mixed numbers, including subtraction with exchanging.
8. Three terms, larger denominators, mixed addition and subtraction.

Stages 1–2 belong to `frac.add.like` and `frac.sub.like`, 3–6 to the `unlike` skills, 7 to
`frac.addsub.mixed`. Stage 8 is the top level of each.

**As built (phase 4).** Every item is a bare calculation with fraction boxes unless noted.

- `frac.sub.like.basic`: (1) a/n − b/n with n up to 10, result already fully reduced, a bar of a/n in
  the prompt; (2) n up to 12, result to reduce; (3) 1 − b/n, or the missing term b/n + □ = a/n;
  (4) extended: three terms a/n − b/n − c/n with n from 6 to 20. Items whose result equals the
  subtrahend (6/8 − 3/8) are left out, because they turn into halving.
- `frac.sub.unlike.basic`: (1) one denominator a multiple of the other, common denominator up to 12;
  (2) unrelated denominators up to 12, common denominator up to 36; (3) extended: one denominator
  above 12, up to 20, common denominator up to 60. The minuend is always the larger fraction (no
  negative results), both fractions proper and fully reduced. The worked solution has the same
  sub-problems as adding (`num.lcm`, `frac.expand`, then `frac.sub.like` and `frac.reduce`).
- `frac.addsub.mixed.basic`: (1) same denominators, no carrying or exchanging; (2) same denominators,
  adding with a carried whole or subtracting with an exchanged whole; (3) one denominator a multiple of
  the other, either; (4) extended: both fractions expanded (2 and 3, 3 and 4, 4 and 6, 6 and 8 …,
  common denominator up to 24). Wholes 1 to 9, fractional parts proper and fully reduced, the answer a
  fully reduced mixed number above 1 that is not whole (the mixed-number boxes cannot take a whole
  number). The worked solution writes the exchange as 3 1/4 = 2 5/4 and the carry as
  3 + 1 2/8 = 4 2/8, with `frac.mixed` as the sub-problem of the carry.
- Stage 8's "three addends" is built only for `frac.sub.like`; three-term items with unlike
  denominators and mixed addition and subtraction in one item are not built.

## 4. Models and representations

| Model | Scene | Shows well | Breaks down |
|---|---|---|---|
| Fraction bars of equal length, one under the other | `fractionBar` | Why a common denominator is needed: both bars are re-cut into the same small pieces, then pieces are counted | Large denominators become unreadable |
| Rectangle, rows for one denominator and columns for the other | `areaModel` | Why the product of the denominators always works: the grid has b·d cells | Does not suggest the *least* common denominator |
| Number line | `numberLine` | Fractions as numbers; adding as a jump; results above 1; estimating | Finding the common denominator is not visible |
| Circle ("pizza") | `fractionCircle` | Familiar; good for halves, quarters, eighths | Hard to re-cut for thirds with fifths; avoid beyond stage 2 |
| Clock face | `clock` | Twelfths and sixtieths: 1/4 h + 1/3 h = 15 min + 20 min = 35 min = 7/12 h | Only denominators dividing 60 |

Start with bars, show the rectangle as a second view, use the number line for size checks and mixed
numbers. Fade the picture as the student succeeds.

As built (phase 4): the scene catalog names these `fraction-bars` and `number-line` (with a fraction
scale); there is no rectangle grid, circle or clock scene yet. Lessons and steps use bars; the mixed
numbers lesson and two cards use the number line with jumps.

## 5. Strategies and procedures

- **Find a common denominator:** (a) see that one denominator is a multiple of the other; (b) list
  multiples of the larger denominator until one fits; (c) multiply the denominators. Teach in this order.
  (c) is the safe fallback and is followed by reducing.
- **Standard procedure:** common denominator → expand both → add or subtract numerators → reduce → convert
  to a mixed number if asked.
- **Estimate first:** compare each fraction with 0, 1/2 and 1 to predict the size of the result.
- **Mixed numbers:** wholes and fractions separately (fewer large numbers), or convert to improper
  fractions first (more steps, fewer special cases). Teach the first; offer the second as the fallback.

## 6. Typical mistakes

| Tag | Example | Thinking behind it | What helps |
|---|---|---|---|
| `frac.add.unlike.num-and-den` | 1/2 + 1/3 = 2/5 | Treats a fraction as two separate whole numbers | Size check (2/5 < 1/2); bars |
| `frac.add.like.den-added` | 2/7 + 3/7 = 5/14 | Same idea even with equal denominators | Say it in words: 2 sevenths + 3 sevenths = 5 sevenths |
| `frac.expand.den-only` | 1/2 + 1/3 = 1/6 + 1/6 = 2/6 | Changes the denominator, forgets the numerator | Bars: one half is three sixths, not one |
| `frac.expand.wrong-factor` | 1/4 + 1/6 = 3/12 + 3/12 | Uses the same factor for both fractions | Ask "times what gives 12?" for each denominator |
| `frac.addsub.mixed.smaller-from-larger` | 3 1/4 − 1 3/4 = 2 2/4 | Subtracts the smaller fraction from the larger whichever comes first | Number line; exchange one whole for 4/4 |
| `frac.addsub.mixed.drop-carry` | 1 3/4 + 2 3/4 = 3 2/4 | Fractions add to 6/4, the extra whole is lost | Write 3 6/4 first, then convert |
| `frac.sub.like.added` | 3/8 + □ = 7/8, answer 10/8 | Sees two numbers and a plus sign and adds them | Read it aloud: "3 eighths plus how much makes 7 eighths?"; bars |
| `frac.sub.unlike.num-and-den` | 5/6 − 1/4 = 4/2 | The same idea as for adding, now with minus | Size check: the result must be less than 5/6 |

As built, the bug rules (data: a/b − c/d or the mixed numbers x ± y, D the least common denominator,
n1/D and n2/D the expanded fractional parts):

- `frac.sub.like.added`: missing-term items only, (a + b)/n.
- `frac.sub.unlike.num-and-den`: (a − c)/(b − d) when a > c and b > d. Then it is always larger than
  a/b, which the feedback says.
- `frac.expand.den-only` and `frac.expand.wrong-factor` in subtraction: (a − c)/D and k·(a − c)/D with
  k = D : b, when a > c; the same rules as for adding with minus.
- `frac.addsub.mixed.drop-carry`: adding with a carry, the correct value minus 1.
- `frac.addsub.mixed.smaller-from-larger`: subtracting with an exchange, (x.w − y.w) + (n2 − n1)/D.
- A bug whose value equals the correct value or an earlier bug's value is dropped.

A correct but unreduced result (3/6 instead of 1/2), or an improper fraction where a mixed number was
asked, is not a mistake of this kind. The checker treats it as "right value, wrong form".

## 7. Good problems

- **Numbers.** Early stages use denominators from 2, 3, 4, 5, 6, 8, 10, 12. Later up to 20 or 24, with the
  common denominator at most 60. Keep numerators small enough that the work is in the fractions, not in
  whole-number arithmetic.
- **Build from the result.** Choose the common denominator and the result first, then split it. At middle
  stages make about half of the results reducible (1/6 + 1/3 = 3/6 = 1/2), because noticing that is
  satisfying. Let some results land on a whole number or on 1/2.
- **Avoid.** Two identical fractions (it becomes doubling); a result of exactly 1 too often; a result of 0;
  negative results before year 7; denominators that make the common denominator larger than 60.
- **Surface forms.** Bare calculation; missing term (1/2 + □ = 5/6); picture to number sentence and back;
  estimate ("Is 3/8 + 2/5 more or less than 1?"); word problem.
- **Contexts.** Parts of a cake, pizza or Wähe; measuring jugs (1/2 l + 1/4 l; decilitres are familiar);
  parts of an hour; stretches of a hiking trail; note values in music; shares of a class.

## 8. Ways to explain it

**A. Bars (first choice).** "Halves and thirds are pieces of different size, so we cannot just count them.
Cut both bars into sixths. One half is three sixths, one third is two sixths. Now the pieces match:
three sixths and two sixths are five sixths."

**B. Denominators as units.** "You cannot add 2 dl and 3 cl before changing them to the same unit.
A denominator is like a unit. In words it is obvious: one quarter plus two quarters is three quarters,
just as one apple plus two apples is three apples. So first make the units equal."

**C. Rectangle.** "Cut the rectangle into 4 rows for quarters and 6 columns for sixths. Every small cell
is one twenty-fourth. Count the cells of each fraction and add them." Follow with "can we do it with
fewer, larger pieces?" to reach twelfths.

**D. Steps (for older or confident students).** The standard procedure from section 5, written line by
line, ending with the size check.

## 9. Vocabulary

| EN | DE | FR | IT | RM *(check all)* |
|---|---|---|---|---|
| fraction | Bruch | fraction | frazione | fracziun |
| numerator | Zähler | numérateur | numeratore | dumbrader |
| denominator | Nenner | dénominateur | denominatore | numnader |
| same denominator | gleichnamig | de même dénominateur | con lo stesso denominatore | cun il medem numnader |
| common denominator | gemeinsamer Nenner | dénominateur commun | denominatore comune | numnader cuminaivel |
| to expand | erweitern | amplifier | amplificare *(check)* | extender |
| to reduce | kürzen | simplifier | semplificare | scursanir |
| mixed number | gemischte Zahl | nombre mixte *(check)* | numero misto | dumber maschadà |
| least common multiple | kleinstes gemeinsames Vielfaches (kgV) | plus petit multiple commun (ppmc) | minimo comune multiplo (mcm) | pli pitschen multipel cuminaivel |

## 10. Open questions and sources

- Is this topic started in year 5 or year 6 in the common Swiss textbooks? The plan's research found 5–6.
- Is the LP21 code MA.1.A.3.f the right reference for adding fractions? *(check on lehrplan21.ch)*
  Matched on 2026-12-04 against the project's own-words map of LP21 MA.1 (built from v-fe.lehrplan.ch
  and zh.lehrplan.ch); MA.1.C.1.g added from the same map. Does A.3.f cover unlike denominators for all
  students, or only like ones? *(check)*
- Skill graph: stage 6 (results above 1 as mixed numbers) uses `frac.mixed`, which is a prerequisite of
  `frac.addsub.mixed` only. Either add `frac.mixed` to `frac.add.unlike` (6.2 > 5.5, so the order allows
  it) or keep accepting an improper fraction there as "right value, wrong form".
- Romansh terms and the Italian and French terms marked above need a native speaker.
- Scene names refer to the planned scene catalog; see the as-built note in section 4.
- Found while building (phase 4): the mixed-number input cannot take a whole number, so
  `frac.addsub.mixed` avoids whole results (1 3/4 + 2 1/4 = 4 is a good item that is missing); the
  band row has no card because the uses fields have no music; the tablets, estate and band rows of
  section 11 have no card yet (four cards: afternoon, Gastronorm, work report, resistors).
- `frac.add.unlike.basic` now names the fraction that really needs expanding in the den-only feedback
  (before, 1/4 + 1/2 could say "1/4 = 1/4").
- Section 11: Gastronorm sizes and fits checked by hand from the standard container dimensions
  (GN 1/1 = 530 × 325 mm, 1/2 = 325 × 265, 1/3 = 325 × 176, 1/4 = 265 × 162, 1/6 = 176 × 162)
  *(check against EN 631)*; the inheritance shares follow ZGB Art. 457 and 462 as remembered, not read
  today *(check on fedlex.admin.ch)*; the tablet and work-report rows need a person from the trade.
- Written from general knowledge of mathematics teaching, not from a specific textbook. Not yet reviewed
  by a teacher.

## 11. Where it is used

At work in Switzerland most quantities are decimals in metric units, so adding fractions is rarer than
textbooks suggest. It is real where something is cut into equal parts that keep their names as parts:
hours, bars of music, tablets, kitchen containers, shares of an estate, and formulas with reciprocals.
Cards use only these and say so honestly; no card pretends a cook adds 1/3 l and 1/4 l.

| Years | Who | Situation | Numbers | Source |
|---|---|---|---|---|
| 5–6 | Everyday: a student planning the afternoon | Piano practice, then homework: how much time is gone before football training? | 3/4 h + 1/2 h = 1 1/4 h = 75 min | common knowledge |
| 5–7 | Everyday: a student who plays in a Jugendmusik or a school band | Checks that a bar of a march in 6/8 time is full before pencilling in the missing note | 1/4 + 1/8 + 1/4 = 5/8, so 1/8 is missing; a Ländler bar in 3/4: 1/2 + 1/4 = 3/4 | common knowledge (note values) |
| 6–9 | Trade: Köchin EFZ or Koch EFZ | Fills a buffet frame of size GN 1/1 with smaller Gastronorm containers and checks that they fill it | 1/3 + 1/3 + 1/6 + 1/6 = 1; 1/2 + 1/4 + 1/4 = 1; 1/2 + 1/3 + 1/6 is also 1 but does not fit, so a sum of 1 is needed, not enough | Gastronorm sizes, EN 631 *(check)* |
| 7–9 | Trade: Fachmann Gesundheit EFZ in a care home | Prepares (richtet) the week's medication for a resident who takes half a tablet in the morning and a quarter in the evening | 1/2 + 1/4 = 3/4 tablet a day; the scored tablet is broken into quarters | common knowledge *(check with a FaGe)* |
| 7–9 | Trade: Sanitärinstallateurin EFZ | Adds up the times on her work report (Arbeitsrapport), written in quarter hours, before the customer signs it | 1 1/2 h + 3/4 h + 1/4 h = 2 1/2 h | common knowledge *(check: many firms write 0.25 h steps)* |
| 8–9 | Trade: Elektronikerin EFZ | Two resistors in parallel: their reciprocals add, 1/R = 1/R₁ + 1/R₂ | 20 Ω and 30 Ω: 1/20 + 1/30 = 3/60 + 2/60 = 5/60 = 1/12, so R = 12 Ω | physics formula, common knowledge |
| 8–9 | Profession after further schooling: Notarin or Notar | Divides an estate by law: the spouse gets half, three children share the other half equally; the shares must add up to 1 | 1/2 + 1/6 + 1/6 + 1/6 = 1; with four children 1/2 + 4 · 1/8 = 1 | ZGB Art. 457 and 462 *(check)* |

- **Which skill each row trains.** Clock, tablets and band: one denominator is a multiple of the other
  (stage 3). Gastronorm and resistors: denominators with a common factor, where the least common
  denominator matters (stage 5). Work report: mixed numbers (stage 7). Band and estate: three or more
  terms checked against a whole (stage 8). The checks "does it make one whole bar, one frame, the whole
  estate?" are the size check of section 1 in real dress.
- **Something to play with.** Drag Gastronorm containers into a 1/1 frame (sum and fit both shown); fill
  a weekly pill organiser with halves and quarters; complete a bar with note values. Each needs a new
  scene; `fraction-bars` can stand in until then.
- **Avoid.** Recipes in cups and lengths in inches (not Swiss practice); pizza as the only picture; the
  resistor row before parallel circuits are met in Natur und Technik *(check the year)*.
- **Later mathematics.** Equations with fractions (`eq.fractions`), rational numbers (`rat.ops`),
  adding probabilities along a tree diagram (MA.3), algebraic fractions (MA.1.A.3.i, Erweiterung).
