---
topic: num.order-of-operations
title: Order of operations and laws of arithmetic
title_de: Rechenregeln
area: MA.1
years: [5, 6]
lp21: [MA.1.A.4.h, MA.1.A.4.f, MA.1.A.4.i, MA.1.A.1.h]
skills: [num.ops.order, num.ops.brackets, num.ops.laws]
status: draft
---

## 1. The mathematics

A term with several operations must have one value for everyone. The order of operations is an agreement
(Konvention) that makes this so.

- **Punkt vor Strich (`num.ops.order`).** Multiplication and division (the "dot" operations · and :) are
  done before addition and subtraction (the "dash" operations + and −). 3 + 4 · 5 = 3 + 20 = 23, not 35.
  The rule fits how sums of products arise: 3 tickets at Fr. 4 and 2 at Fr. 6 cost 3 · 4 + 2 · 6 = 24.
- **Same rank: left to right.** Among + and −, or among · and :, work from left to right:
  20 − 6 + 4 = 14 + 4 = 18, and 24 : 4 · 2 = 6 · 2 = 12. Reason: subtraction and division do not
  regroup freely; 20 − (6 + 4) = 10 is a different term.
- **Brackets first (`num.ops.brackets`).** A bracket (Klammer) is calculated before everything else:
  (3 + 4) · 5 = 7 · 5 = 35. Brackets are how one writes "this sum first". With nested brackets the
  innermost comes first: 2 · (10 − (3 + 4)) = 2 · (10 − 7) = 6. Inside a bracket the same rules apply.
- **Laws (`num.ops.laws`).** For + and · order and grouping do not matter:
  - commutative law (Vertauschungsgesetz): a + b = b + a, a · b = b · a;
  - associative law (Verbindungsgesetz): (a + b) + c = a + (b + c), (a · b) · c = a · (b · c);
  - distributive law (Verteilungsgesetz): a · (b + c) = a · b + a · c and a · (b − c) = a · b − a · c.
    A rectangle 7 by 13 is a rectangle 7 by 10 and one 7 by 3.
  They do not hold for − and : (20 − 6 − 4 = 10, but 20 − (6 − 4) = 18; 24 : 4 : 2 = 3, but
  24 : (4 : 2) = 12), and a product is not distributed over a product: 4 · (25 · 7) is 100 · 7, not
  100 · 28.
- **Calculating cleverly (geschickt rechnen).** The laws allow reordering to reach easy numbers:
  25 · 7 · 4 = (25 · 4) · 7 = 700; 38 + 47 + 62 = (38 + 62) + 47 = 147; 99 · 6 = 100 · 6 − 1 · 6 = 594;
  8 · 25 + 2 · 25 = 10 · 25 = 250. Every way gives the same value; the app checks only the value.
- **Later.** Powers come before dot operations ("Potenz vor Punkt vor Strich", note pow-basics); brackets
  with variables (`term.write`, `term.expand`).

## 2. Place in the curriculum

- **Before:** the four operations with small numbers: `num.mul.facts`, `num.div.facts`,
  `num.add100.cross`; splitting a factor in semi-written multiplication (`num.mul1.semi`, note num-mul-semi),
  which is the distributive law at work; the swap rule for products (`num.mul.core`).
- **After:** solving equations by trying (`eq.try`), writing terms (`term.write`), expanding brackets
  (`term.expand`), mixed calculations with integers (`int.mixed`), powers in terms (`pow.eval`),
  calculators and spreadsheets.
- **School year:** LP21 places order of operations and brackets in MA.1.A.4.h, at the change from cycle 2
  to 3; the graph sets `num.ops.order` 5.5, `num.ops.brackets` 5.8, `num.ops.laws` 6.2. MA.1.A.1.h names
  the word "bracket". The associative law for + and · is in MA.1.A.4.f (cycle 2, orientation point year 4);
  the distributive law is named only in MA.1.A.4.i (cycle 3).
- **Tier:** basic. Nested brackets and the distributive law by name are the top levels.

## 3. How understanding develops

1. Two operations, one dot and one dash: 3 + 4 · 5, 20 − 12 : 4, 5 · 6 − 8.
2. Three or four operations, several dot parts: 6 · 4 + 3 · 5 = 39, 30 − 4 · 5 + 2 = 12, 48 : 6 + 7 · 3 = 29.
3. Only dash or only dot operations, left to right: 20 − 6 + 4 = 18, 24 : 4 · 2 = 12, 50 − 15 − 5 = 30.
4. Long mixed terms (up to five operations); missing number (3 + □ · 4 = 23); write the term for a story.
5. One bracket that changes the result, next to the same term without: (3 + 4) · 5 and 3 + 4 · 5.
6. Brackets plus Punkt vor Strich outside: (8 − 2) + 3 · 4 = 18, 48 : (2 + 6) − 3 = 3.
7. Two brackets: (12 − 4) · (3 + 2) = 40, (20 − 5) : (7 − 2) = 3.
8. Nested brackets: 2 · (10 − (3 + 4)) = 6, 100 − (36 − (12 + 8)) = 84; placing brackets to reach a target
   (3 + 4 · 5 = 35).
9. Laws for addition: reorder and group to full tens or hundreds: 38 + 47 + 62, 125 + 67 + 75.
10. Laws for multiplication: 25 · 7 · 4, 5 · 13 · 2, 4 · 17 · 25 = 1'700, 2 · 37 · 50 = 3'700.
11. Distributive law, splitting and gathering: 7 · 13 = 70 + 21, 8 · 23; 8 · 25 + 2 · 25 = 250,
    4 · 13 + 6 · 13 = 130.
12. Compensation: 99 · 6 = 594, 6 · 102 = 612, 49 · 8 = 392; "which law did we use?".

Stages 1–4 are the levels of `num.ops.order`, 5–8 of `num.ops.brackets`, 9–12 of `num.ops.laws`.

## 4. Models and representations

| Model | Scene | Shows well | Breaks down |
|---|---|---|---|
| Shopping receipt, one line per item | none (a table) | Why products come first: each line is a product, the total a sum | Only sums of products; no subtraction or division meaning |
| Calculation tree (Rechenbaum) | new scene needed (`term-tree`) | The order as a tree: numbers at the top, each operation joins two results, the last operation at the bottom; brackets change the tree | Takes space for long terms; must be read top-down |
| Underlining the dot parts | new scene or text marks | Dot parts as blocks that are done first, then the dash chain left to right | A marking habit, not a reason |
| Rectangle cut into pieces | `area-model` (planned) | Distributive law: 7 · 13 as 7 · 10 and 7 · 3; 99 · 6 as 100 · 6 minus one strip | Only for natural numbers and products |
| Dot field turned | `dot-array` (planned) | Commutative law of multiplication | Not for three factors |
| Jumps on a line | `number-line` | 20 − 6 + 4 left to right: back 6, forward 4 | Not for dot operations |

Catalog v1 has none of the main pictures. The Rechenbaum would be the central scene of this topic; until
it exists, steps rewrite the term line by line, underlining the part done next in text ("3 + 4 · 5 =
3 + 20 = 23").

## 5. Strategies and procedures

- **Procedure:** brackets (innermost first) → dot operations left to right → dash operations left to right.
  Rewrite the whole term after each step; one equals sign per line.
- **Mark first:** underline every bracket and every dot part before calculating anything.
- **Read the term as a sum:** 30 − 4 · 5 + 2 is "30, minus 4 · 5, plus 2"; the dash signs cut the term
  into parts.
- **Clever calculation:** look for pairs that make 10, 100, 1'000 (25 · 4, 2 · 50, 38 + 62); for factors
  near a full ten or hundred, compensate (99 · 6 = 600 − 6); gather a common factor (4 · 13 + 6 · 13 =
  10 · 13).
- **Choose the way:** the clever way is offered, not required. The value counts.

**Worked solution for `num.ops.order`** (30 − 4 · 5 + 2): (1) underline the dot part 4 · 5; (2) 4 · 5 = 20
— `sub` → `num.mul.core`; (3) rewrite: 30 − 20 + 2; (4) left to right: 30 − 20 = 10, 10 + 2 = 12.
**Hints**, graded: "Which part is a dot operation?" → "Calculate 4 · 5 first and write the term again."
→ "Now go from left to right: 30 − 20, then + 2."

## 6. Typical mistakes

| Tag | Example | Thinking behind it | What helps |
|---|---|---|---|
| `num.ops.order.left-to-right` | 3 + 4 · 5 = 35 | Reads the term like a sentence, as a simple calculator does | Receipt: 3 francs and 4 items at 5 francs; underline the dot part |
| `num.ops.order.plus-before-minus` | 20 − 6 + 4 = 10 | Thinks addition comes before subtraction | Number line: back 6, then forward 4; same rank means left to right |
| `num.ops.order.times-before-divide` | 24 : 4 · 2 = 3 | Thinks multiplication comes before division | 24 : 4 first: 6 groups, then double: 12 |
| `num.ops.brackets.ignored` | (3 + 4) · 5 = 23 | Overlooks the bracket and uses Punkt vor Strich | Say it: "the sum of 3 and 4, times 5"; Rechenbaum |
| `num.ops.brackets.then-left-to-right` | (8 − 2) + 3 · 4 = 36 | After the bracket, forgets Punkt vor Strich | Rewrite after each step: 6 + 3 · 4, then underline |
| `num.ops.brackets.inner-ignored` | 2 · (10 − (3 + 4)) = 22 | Drops the inner bracket and calculates 10 − 3 + 4 | Innermost first: circle (3 + 4) |
| `num.ops.laws.first-term-only` | 99 · 6 = 599; 7 · 13 = 73 | Multiplies only the first part of the split | Rectangle: the strip 1 · 6 is six units, not one |
| `num.ops.laws.compensate-wrong-way` | 99 · 6 = 606 | Took 100 sixes and adds the extra six instead of taking it away | "100 sixes are one six too many" |
| `num.ops.laws.distributed-over-product` | 4 · (25 · 7) = 2'800 | Distributes the 4 over both factors as over a sum | Count: 4 bags with 25 boxes of 7 pens; regroup, don't double-use the 4 |

Rules for the generator (values from the data; drop a bug equal to the correct answer or an earlier bug;
drop a bug that is negative or not whole):
- `num.ops.order.left-to-right`: evaluate the term strictly from left to right.
- `num.ops.order.plus-before-minus`: after the dot parts, do all additions of the dash chain first, then
  the subtractions from left to right (20 − 6 + 4 → 20 − 10).
- `num.ops.order.times-before-divide`: in a chain of · and :, do all multiplications first, then the
  divisions (24 : 4 · 2 → 24 : 8).
- `num.ops.brackets.ignored`: remove all brackets and evaluate with the correct rules.
- `num.ops.brackets.then-left-to-right`: evaluate the brackets correctly, then the rest strictly left to
  right.
- `num.ops.brackets.inner-ignored`: only for nested terms: remove the inner brackets, keep the outer ones,
  evaluate correctly (100 − (36 − (12 + 8)) → 100 − (36 − 12 + 8) = 68).
- `num.ops.laws.first-term-only`: the item stores its split k · (a ± b) (7 · 13 as 7 · (10 + 3); 99 · 6 as
  (100 − 1) · 6): k · a ± b.
- `num.ops.laws.compensate-wrong-way`: only compensation items k · (a ± b): k · a ∓ k · b.
- `num.ops.laws.distributed-over-product`: only items written a · (b · c): (a · b) · (a · c).

Not tagged: a wrong fact inside a step; a correct value reached by a long way in a "calculate cleverly"
item (it is right); a term rewritten with an equals-sign chain (feedback, not a tag).

## 7. Good problems

- **Numbers.** All intermediate results natural numbers ≤ 1'000, divisions exact, factors from the times
  tables or tens facts. The work is in the order, not in hard arithmetic.
- **Make the order matter.** Every item at levels 1–4, and every bracket item except the deliberate
  redundant ones below, must give a different value under its level's main bug: 3 + 4 · 5 (23 vs 35), not
  3 · 4 + 5 (17 either way). Mix items where the dot part comes first and last.
  Level 3 needs a − b + c with b, c ≠ 0, and a : b · c with c ≠ 1.
- **Brackets.** Level 5: show the pair (with and without) together; about a third of later items have a
  bracket that does not change the value ((3 · 4) + 5), to teach that brackets may also be redundant.
  Square brackets [ ] for the outer pair only if Swiss textbooks use them *(check)*.
- **Laws.** Numbers that invite the law: pairs to 100 or 1'000 (25 · 4, 125 · 8, 2 · 50, 38 + 62), factors
  1 or 2 below a full ten or hundred (99, 98, 49, 19), common factors (4 · 13 + 6 · 13).
- **Avoid.** Negative intermediate results (before year 7); division with remainder; more than five
  operations; terms that look like puzzles with no meaning; scores, points or rankings as context.
- **Surface forms.** Bare; "What is calculated first?" (choose the part); Rechenbaum with gaps; place the
  brackets to reach a value; choose the term that fits a story (3 · 4 + 2 · 6 or (3 + 2) · (4 + 6));
  true or false; missing number; find the mistake with a bug answer; "calculate cleverly" (value only).
- **Contexts.** Tickets for the Hallenbad (3 children at Fr. 4, 2 adults at Fr. 6); the Klassenlager
  (4 groups of 6 pupils plus 2 teachers); Schoggi (3 bars of 24 pieces, 10 eaten); stamps; eggs in boxes
  of 6 and 10; a Velotour of 3 days at 45 km and 1 day at 30 km. Names from the pool.
- **Notation.** · and : in every locale except en (× and ÷). Read-aloud must keep (3 + 4) · 5 and
  3 + 4 · 5 apart ("the sum of 3 and 4, times 5").

## 8. Ways to explain it

**A. The receipt (first choice).** "3 + 4 · 5 can be a receipt: an entrance for 3 francs and 4 snacks at
5 francs. First each line: 4 · 5 = 20. Then the total: 3 + 20 = 23. That is why dot comes before dash."

**B. Dot parts stick together.** "· and : hold their numbers tight. Underline every dot part and work it
out. What is left is a chain of + and −: go from left to right, just as you read."

**C. The Rechenbaum.** "Write the numbers on top. 4 and 5 meet first, at the ·: 20. Then 3 and 20 meet at
the +: 23. A bracket moves a meeting point up: in (3 + 4) · 5, 3 and 4 meet first."

**D. Make it easy (laws).** "25 · 7 · 4: you may swap and group factors. 25 · 4 = 100, and 100 · 7 = 700."
And: "99 · 6 is 100 sixes minus one six: 600 − 6 = 594. The rectangle 100 by 6 is one strip too long."

## 9. Vocabulary

| EN | DE | FR | IT | RM *(check all)* |
|---|---|---|---|---|
| order of operations | Rechenregeln, Reihenfolge der Rechenoperationen | priorité des opérations | ordine delle operazioni, precedenza | urden da las operaziuns |
| dot before dash | Punkt vor Strich | multiplication et division d'abord *(check)* | prima moltiplicazioni e divisioni *(check)* | punct avant strich *(check)* |
| bracket | Klammer, runde Klammer | parenthèse | parentesi (tonda) | parantesa |
| square bracket | eckige Klammer | crochet | parentesi quadra | parantesa quadra *(check)* |
| term (numerical expression) | Term | expression (numérique) | espressione | term |
| commutative law | Vertauschungsgesetz, Kommutativgesetz | commutativité | proprietà commutativa | lescha commutativa |
| associative law | Verbindungsgesetz, Assoziativgesetz | associativité | proprietà associativa | lescha associativa |
| distributive law | Verteilungsgesetz, Distributivgesetz | distributivité | proprietà distributiva | lescha distributiva |
| calculate cleverly | geschickt rechnen, vorteilhaft rechnen | calculer astucieusement *(check)* | calcolare in modo furbo *(check)* | quintar cun giudizi *(check)* |
| calculation tree | Rechenbaum | arbre de calcul | albero delle operazioni *(check)* | planta da quint *(check)* |
| left to right | von links nach rechts | de gauche à droite | da sinistra a destra | da sanestra a dretga |
| convention | Abmachung, Konvention | convention | convenzione | cunvenziun |

## 10. Open questions and sources

- **LP21.** From the project's MA.1 map (zh.lehrplan.ch, read 2026-12-04): MA.1.A.4.h (order of operations
  and brackets, at the cycle 2/3 change; its Erweiterung bullet concerns divisibility, not brackets
  *(check)*), MA.1.A.4.f (associative law, cycle 2), MA.1.A.4.i (distributive law, cycle 3), MA.1.A.1.h
  (the word bracket).
- **Graph.** `num.ops.laws` (6.2, basic) uses the distributive law, which LP21 names only in cycle 3.
  Either keep it at 6 with the distributive law as an informal tool (as in semi-written multiplication),
  or move level 3–4 (stages 11–12) to year 7 *(check with a teacher)*. Commutative and associative parts
  fit year 5. `num.ops.order` lists `num.mul.facts` and `num.add100.cross`; it also needs
  `num.div.facts` (items with :). Suggest adding it.
- The notes pow-basics and term-simplify refer to `num.order-ops`, which does not exist; the topic is
  `num.order-of-operations` and the skills are `num.ops.order` and `num.ops.brackets`.
- Do Swiss textbooks use square brackets for nesting in years 5–6, or only round brackets? *(check)*
- Is "Punkt vor Strich" taught under that name in fr-CH and it-CH, or only as "priorité"? *(check)*
- Simple four-function calculators work from left to right (3 + 4 · 5 → 35); phone calculators in
  scientific mode and spreadsheets follow the rules. True of the common models, but check the devices
  pupils use before making a card of it *(check)*.
- Scene names follow the planned catalog; `term-tree` is a new scene, `area-model` and `dot-array` are
  planned. Romansh terms and the marked French and Italian terms need a native speaker.
- Sources read on 2026-12-04: the project's LP21 MA.1 map and curriculum notes; the pow-basics and
  term-simplify notes of this pack. Otherwise written from general knowledge of mathematics teaching. Not
  yet reviewed by a teacher.
- Phase 4 build (2026-12-05), where the generators differ from the text above:
  - The Rechenbaum is the catalog's `tree` scene (kind `calc`), not a new `term-tree`. The worked
    solution does one operation per step, rewrites the whole term each time and shows the tree on the last
    step; a step with a times-table or division fact can open that fact. Underlining is not drawn.
  - An answer is one number or one choice: the value; "what is calculated first?" (levels 1–2, one option
    per operation, only terms with one dot part); the term that fits a story (level 4, four terms: the
    bill and three bracket or order slips); where the brackets go (brackets level 4, three or four
    placements); which law (laws levels 3–4, three options). True/false and "find the mistake" are not
    built.
  - `num.ops.order`: level 1 two operations (dot part first or last), level 2 three or four with one or
    two dot parts, level 3 only dash or only dot operations, level 4 four or five operations, the missing
    number a ± □ · c = r (read aloud with a separate message) and the stories (Hallenbad, eggs in boxes of 6
    and 10, Klassenlager, Velotour, Schoggi; no names). Section 7's "different value under the main bug"
    also counts a mistaken order that gives a negative or broken value; such items simply have no tag for
    it. Level 3 is stricter: the same-rank mistake must give a natural value.
  - `num.ops.brackets`: level 1 one bracket that changes the value, a third of the items as the pair of
    section 7 (the term without brackets shown with its value); level 2 a bracket plus Punkt vor Strich
    outside (both `ignored` and `then-left-to-right` change the value); level 3 two brackets joined by ·,
    :, − or with a factor; level 4 nested brackets (`inner-ignored` changes the value) and, in about three
    items in ten, placing brackets in a chain of four different numbers. Levels 2 and 3 have a redundant
    bracket in about one item in three, explained in a step; (8 − 2) + 3 · 4 of section 3 is one of them.
  - `num.ops.laws`: values up to 10'000, not 1'000 (8 · 7 · 125 = 7'000; section 7's bound is kept for
    order and brackets). Level 1 pairs to 100, 200 or 1'000 in three or four terms; level 2 round products
    (2 · 5, 4 · 25, 2 · 50, 5 · 20, 8 · 25, 8 · 125) and a · (b · c); level 3 splitting k · m (m 11–49),
    gathering a · m + b · m with a + b = 10, and the law; level 4 compensation with a factor 1 or 2 away from 20,
    50, 100 or 200 (99 · 6, 6 · 102, 48 · 7), and the law. Items without a section 6 mistake carry no tag.
  - Wording: "Punkt vor Strich" in de-CH and rm; fr-CH, it-CH and en say "multiplication and division
    first" (open question above). Textbook names for the three laws are used; the question about
    keeping the distributive law in year 6 stays open.
  - Lessons: two for `num.ops.order` (receipt, section 8 A; Rechenbaum and same rank, 8 C), one each for
    brackets and laws. Uses: the Hallenbad bill and the four trade cards of section 11; the calculator
    card waits for the device check above. No study card: section 11 has none.

## 11. Where it is used

The rules matter mostly as the grammar of all later mathematics (terms, equations, formulas); the uses
below are where people meet them directly.

| Years | Who | Situation | Numbers | Source |
|---|---|---|---|---|
| 5–6 | Everyday: a family | The bill for the Hallenbad written as one calculation | 3 · Fr. 4 + 2 · Fr. 6 = Fr. 24 | common knowledge |
| 5–7 | Everyday: calculators | A simple calculator gives 35 for 3 + 4 · 5, a phone in scientific mode gives 23: knowing the rule tells which is right | 3 + 4 · 5 = 23 | common knowledge *(check per device)* |
| 6–8 | Köchin EFZ | She costs a menu for a group: 12 main courses at Fr. 8 and 12 desserts at Fr. 3 | 12 · 8 + 12 · 3 = 12 · 11 = Fr. 132 | common knowledge |
| 7–9 | Kaufmann EFZ | He writes a spreadsheet formula for an invoice: items times price plus shipping | =3*45+2*85+12 gives Fr. 317; brackets in the wrong place give another total | common knowledge |
| 7–9 | Informatikerin EFZ | She programs an average: (a + b) / 2, not a + b / 2 | (80 + 60) : 2 = 70, but 80 + 60 : 2 = 110 | common knowledge |
| 7–9 | Elektroinstallateur EFZ | He adds the power of a room's devices | 8 · 12 W + 2'000 W = 2'096 W | common knowledge |
