---
topic: fn.concept
title: What a function is
title_de: Der Funktionsbegriff
area: MA.3
years: [10, 10]
lp21: []
skills: [fn.notation, fn.domain, fn.inverse, fn.compose]
status: draft
---

## 1. The mathematics

A **function** (Funktion) f assigns to every element x of a set D exactly one value f(x). D is the
**domain** (Definitionsmenge, Definitionsbereich); the set of all values taken is the **range**
(Wertemenge, Wertebereich) W. Swiss Gymnasium notation: f: x ↦ 2x + 1 (Zuordnungsvorschrift) or
f(x) = 2x + 1 (Funktionsgleichung); y = f(x) for the graph.

- **Function values (Funktionswerte).** f(a) means: replace every x in the rule by a, in brackets.
  f(−3) for f(x) = x² − 2x gives (−3)² − 2 · (−3) = 15. The input may itself be a term: f(a + 1) =
  (a + 1)² − 2(a + 1). The bracket is the whole idea; f(2x) is not 2 · f(x) in general.
- **Exactly one value.** A graph belongs to a function when no vertical line meets it twice (a circle
  does not). Different x may share a value (x² at ±2): that is allowed.
- **Natural domain.** In school the domain is the largest set of real numbers where the rule makes
  sense: no division by 0, no square root of a negative number (later: no log of a number ≤ 0).
  1/(x − 2) has D = ℝ \ {2}; √(x − 3) has D = {x ∈ ℝ | x ≥ 3}; √(2x − 6) also x ≥ 3, because
  2x − 6 ≥ 0 ⇔ x ≥ 3. Contexts restrict further (a length cannot be negative).
- **Range.** Read from the form of the rule: (x − h)² + k ≥ k, so W = [k, ∞); √(x − a) + b ≥ b;
  1/x never takes the value 0.
- **Inverse function (Umkehrfunktion) f⁻¹.** If f is one-to-one (umkehrbar, injective) on D, f⁻¹ maps
  each value back to its input: f⁻¹(f(x)) = x. To find it, solve y = f(x) for x and swap the names:
  y = 3x − 6 ⇒ x = (y + 6)/3 ⇒ f⁻¹(x) = (x + 6)/3. The graph of f⁻¹ is the reflection of the graph of f
  in the line y = x; domain and range swap. f(x) = x² is not invertible on ℝ, but it is on x ≥ 0, with
  inverse √x. Why it works: reflecting in y = x swaps the coordinates of every point (a | b) ↦ (b | a).
- **Undo in reverse order.** f(x) = 3x − 6 means "times 3, then minus 6"; the inverse is "plus 6, then
  divided by 3". This is the same as solving the equation.
- **f⁻¹ is not 1/f.** The exponent −1 here means "inverse", not "reciprocal". 1/f(x) = 1/(3x − 6) is a
  different function.
- **Composition (Verkettung).** (f ∘ g)(x) = f(g(x)), read "f nach g" (f after g): first g, then f.
  With f(x) = 2x + 1 and g(x) = x²: f(g(3)) = f(9) = 19, g(f(3)) = g(7) = 49. In general
  f ∘ g ≠ g ∘ f. As a term: f(g(x)) = 2x² + 1, g(f(x)) = (2x + 1)² = 4x² + 4x + 1. Decomposing:
  h(x) = √(x² + 1) is f(g(x)) with inner g(x) = x² + 1 (innere Funktion) and outer f(x) = √x (äussere
  Funktion); this is what the chain rule needs in year 12.
- f ∘ f⁻¹ and f⁻¹ ∘ f give the identity x (on the right domains): a check for an inverse.

## 2. Place in the curriculum

- **RLP 2024:** Grundlagenfach, Lerngebiet 2 Analysis, Teilgebiet **2.1 Funktionen**: concept and
  representations (BfKA), and "inverse" among the transformations. Composition is not named
  explicitly; it is needed for the chain rule in 2.2 Differenzialrechnung, so it is extended here.
- **Before:** linear functions and their equations (`fn.equation`, year 9.0), evaluating terms
  (`term.evaluate`, 7.5), square roots (`root.square`, 8.1), solving linear equations (`eq.linear`,
  7.8), expanding brackets (`term.expand`, 8.2).
- **After:** every function family in years 10–12 (`fn.quad.vertex` uses `fn.notation`;
  `fn.log.graph` uses `fn.inverse` because log is the inverse of the exponential function); the chain
  rule and substitution use composition; limits and asymptotes use domains.
- **School year:** start of year 10 (first Gymnasium year after compulsory school). Notation 10.0,
  domain 10.3, inverse 10.8, composition 10.9.
- **Tier:** notation, domain and inverse of linear functions are basic; inverses of square-root and
  restricted quadratic functions and all of composition are extended.

## 3. How understanding develops

1. Function values of a given rule at whole numbers, including negatives (f(−2) with x²).
2. Rule as machine: the input can be anything, even a term (f(a + 1), f(2x)).
3. Reading the rule for what it forbids: a zero denominator, a negative radicand.
4. Range from the form of the rule: lowest point of a shifted parabola, start of a root graph.
5. Undoing: the inverse as "run the machine backwards", then as solving for x and swapping, then as
   reflection in y = x.
6. Chaining machines: values first, then terms, then recognising inner and outer parts.

## 4. Models and representations

| Model | Scene | Shows well | Breaks down |
|---|---|---|---|
| Machine (input → rule → output) | none (text) | One input, one output; f(a + 1) as "put a + 1 in" | Hides domain and graph |
| Arrow diagram between two sets (Pfeildiagramm) | none *(check catalog)* | "Exactly one arrow leaves each x"; one-to-one for the inverse | Only finite sets |
| Wertetabelle | `table` | Values, inverse as swapped rows | Does not show gaps in the domain |
| Graph | `plane` | Domain as the x-shadow, range as the y-shadow; inverse as mirror in y = x; vertical-line test | Asymptotes and open endpoints are hard to read exactly |
| Chain of two machines | none (text) | Order of composition | Notation f ∘ g reads right to left |

**Item families per skill** (L1 … L5 are difficulty levels; numbers are whole unless said).

- `fn.notation` (answer `number`; L4 `expression`): L1 f(a) for linear f(x) = mx + q, m, q in −9…9,
  a in −10…10; L2 quadratic f(x) = ax² + bx + c with a, b, c in −5…5 and negative inputs a in −6…6;
  L3 combined values f(2) + f(−1), or f(a) for rules with a fraction 12/(x + 1) and a root √(x + 5)
  where the value is whole; L4 f(a + 1), f(2x) or f(−x) as an `expression` in a or x (compared by
  value, so unexpanded forms pass); L5 solve f(x) = c: one solution for linear f (`number`), two for
  f(x) = x² + c (`compound`, smaller first), or read f(3) from a graph (`plane`) or table (`table`).
- `fn.domain` (no set input; three designs): **excluded value** (`number`) "Which x is not allowed?",
  **boundary** (`number`) "Smallest x in the domain" / "Largest x", **domain choice** (`choice` of
  four written sets, e.g. x ≥ 3, x > 3, x ≥ −3, all real numbers). L1 excluded value of
  a/(x − b), b in −9…9; L2 boundary of √(x − b) and √(b − x) (largest x); L3 boundary of √(mx − n)
  with m in 2…5 and n a multiple of m, excluded value of a/(mx − n); L4 domain `choice` for
  1/(x² − 9) (two exclusions), 1/√(x − 4) (strict) and √(x + 2)/(x − 5); two excluded values as
  `compound`, smaller first; L5 range: smallest value of (x − h)² + k or largest of −(x − h)² + k
  (`number`), smallest value of √(x − a) + b (`number`), or range `choice` for 1/x, x², √x + 2.
- `fn.inverse` (`expression`, input labelled "f⁻¹(x) ="; L4 `number`; L5 `choice`): L1 f(x) = x + a
  and f(x) = ax, a in 2…9; L2 f(x) = mx + q, m in −6…6 \ {0}, q in −12…12; L3 fractional or decimal
  m (f(x) = (2/3)x − 4, f(x) = 1.8x + 32) and f(x) = (x + a)/b; L4 value f⁻¹(c) without the formula
  (solve f(x) = c), also from a table; L5 (extended) inverse of √(x − a) on x ≥ a (answer x² + a) or
  of x² + a on x ≥ 0 (answer √(x − a)), plus `choice`: "Which graph is the inverse?" (`plane` with
  three candidate curves) or "On which domain is x² invertible?" (choices ℝ, x ≥ 0, x ≥ −1, none).
- `fn.compose` (`number` for L1–L2, `expression` for L3–L4, `choice` for L5): L1 f(g(a)) with two
  linear functions, coefficients in −5…5, a in −5…5; L2 g(f(a)) and f(f(a)), one function quadratic;
  L3 f(g(x)) as a term, both linear (answer linear); L4 one of them x² or √x: f(g(x)) and g(f(x)) as
  terms ((x + 3)², √(2x + 1)); L5 decomposition: given h(x) = (3x − 1)⁴ or √(x² + 1), choose the inner
  function among four.

## 5. Strategies and procedures

- **Substitute with brackets.** Write f(□) = □² − 2□ and fill every box with the input in brackets.
- **Domain:** list the dangers (denominator, radicand); set denominator = 0 and exclude its solutions;
  set radicand ≥ 0 and solve the inequality. A root in the denominator needs > 0.
- **Range:** bring the rule into a form that shows its smallest or largest value (Scheitelform, root
  plus constant); check with the graph.
- **Inverse:** (1) write y = f(x); (2) solve for x; (3) swap x and y; (4) check f(f⁻¹(x)) = x with one
  number. Machines-backwards for linear rules: reverse the operations and their order.
- **Composition:** work from the inside out; for terms, replace x in the outer rule by the whole inner
  term in brackets. To decompose, ask "what is computed last?": that is the outer function.

## 6. Typical mistakes

| Tag | Example | Thinking behind it | What helps |
|---|---|---|---|
| `fn.notation.neg-square` | f(x) = x² − 2x, f(−3) → −3 | Writes −3² = −9 | Always brackets: (−3)² = 9 |
| `fn.notation.shift-outside` | f(x) = x², f(a + 1) → a² + 1 | Adds 1 to the value, not to the input | The machine gets a + 1 as input |
| `fn.notation.scale-outside` | f(x) = x² + 1, f(2x) → 2x² + 2 | Doubles the value instead of the input | Box method: (2x)² + 1 |
| `fn.domain.sign-flipped` | √(x − 3) → smallest x = −3; 1/(x + 2) → 2 excluded | Reads the number in the rule with its sign | Solve x − 3 = 0 (or ≥ 0) |
| `fn.domain.coefficient-ignored` | √(2x − 6) → smallest x = 6 | Takes the constant without dividing by m | 2x − 6 ≥ 0 ⇔ x ≥ 3 |
| `fn.domain.strict-weak` | 1/√(x − 4) → "x ≥ 4" | Forgets that the root is also a denominator | At x = 4 the denominator is 0 |
| `fn.domain.vertex-x-as-range` | (x − 2)² + 3, smallest value → 2 | Gives the x of the vertex | The value is the y-coordinate |
| `fn.inverse.reciprocal` | f(x) = 3x − 6 → 1/(3x − 6) | Reads f⁻¹ as a power | f⁻¹ undoes f; 1/f is something else |
| `fn.inverse.order-not-reversed` | f(x) = 3x − 6 → x/3 + 6 | Reverses the operations but not their order | Plus 6 first, then divide; check f(f⁻¹(1)) |
| `fn.inverse.value-not-inverse` | f(x) = 2x + 1, f⁻¹(7) → 15 | Computes f(7) | f⁻¹(7) asks "which x gives 7?" |
| `fn.compose.order-swapped` | f(x) = 2x + 1, g(x) = x², f(g(3)) → 49 | Applies f first | Inside out: g first |
| `fn.compose.product` | Same, f(g(3)) → 63 | Multiplies f(3) · g(3) | ∘ is not a multiplication |
| `fn.compose.square-termwise` | f(x) = x², g(x) = x + 3, f(g(x)) → x² + 9 | Squares each summand | (x + 3)² = x² + 6x + 9 |

Rules (rule f, input a, inner g, outer f; root √(mx − n) boundary n/m; vertex (h | k)):

- `fn.notation.neg-square`: evaluate with every x² replaced by −(a²), only when a < 0.
  `fn.notation.shift-outside`: f(a) + 1 (generally f(x) + c for f(x + c)), as an expression.
  `fn.notation.scale-outside`: c · f(x) for f(cx).
- `fn.domain.sign-flipped`: −(correct boundary or excluded value), when it is not 0.
  `fn.domain.coefficient-ignored`: n instead of n/m, m ≠ 1. `fn.domain.strict-weak`: the `choice`
  with ≥ where > is right, or > where ≥ is right. `fn.domain.vertex-x-as-range`: h instead of k, h ≠ k.
- `fn.inverse.reciprocal`: 1/f(x). `fn.inverse.order-not-reversed`: for f(x) = mx + q, x/m − q
  (answered x/3 + 6 above, since −q = 6), q ≠ 0, m ≠ 1. `fn.inverse.value-not-inverse`: f(c) instead
  of f⁻¹(c).
- `fn.compose.order-swapped`: g(f(a)) for f(g(a)) (and the term g(f(x))), when the two differ.
  `fn.compose.product`: f(a) · g(a), or f(x) · g(x) as a term. `fn.compose.square-termwise`: for outer
  x² and inner px + r: p²x² + r².

## 7. Good problems

- **Numbers.** Inputs −10…10; coefficients −9…9; outputs below 1000. Choose roots and fractions so that
  values are whole at L1–L3 (√(x + 5) at x = 4, 11, 20). Domain boundaries in −12…12. Inverses of
  linear functions with m in {±1, ±2, ±3, ±4, ±5, ±1/2, ±2/3, 1.8}.
- **Satisfying.** The check f(f⁻¹(5)) = 5 working out; f(g(x)) ≠ g(f(x)) seen with one number; the
  domain boundary landing on a whole number after dividing.
- **Surface forms.** Bare rule; table to complete; graph with question point; machine story; "which
  set is the domain?" choice; inverse as "convert back".
- **Contexts.** Temperature: F = 1.8C + 32, back to Celsius; currency: euros from francs and back
  (rate 0.95 *(check current rate)*, then inverse 1/0.95 only rounded to 2 decimals); price with
  8.1 % MWST then 10 % student discount as a composition (order does not matter here: a teaching
  point, since multiplications commute); the taxi rule from `fn.equation` inverted ("how far for
  Fr. 41?").
- **Avoid.** Domains that need inequalities of degree 2 at L1–L4 (that is `eq.ineq.quadratic`);
  composition of two roots; inverses that need the quadratic formula; open/closed interval notation
  as answers (no set input; use choices or boundaries). fr-CH writes ]3; +∞[ for open intervals,
  de-CH ]3, ∞[ or (3, ∞) *(check)*: choices should use inequalities like x > 3, which read the same
  in every locale.

## 8. Ways to explain it

**A. The machine (first choice).** "f is a machine. Whatever you put in, it replaces x. Put in −3: it
squares −3, not 3 with a minus in front. Put in a + 1: it squares a + 1. The inverse machine runs
backwards: the last step of f is undone first."

**B. Graph and mirror.** "The domain is all x where the graph exists: shine light from above, the
shadow on the x-axis. The inverse is the graph folded over the line y = x: the point (2 | 5) becomes
(5 | 2)."

**C. Equation.** "f⁻¹(7) asks: which x gives 7? Solve 2x + 1 = 7, so x = 3. Do it with y instead of 7
and you get the whole inverse: x = (y − 1)/2, and with the names swapped f⁻¹(x) = (x − 1)/2."

## 9. Vocabulary

| EN | DE | FR | IT | RM *(check all)* |
|---|---|---|---|---|
| function | Funktion | fonction | funzione | funcziun |
| function value | Funktionswert | image | valore della funzione (immagine) | valur da la funcziun |
| domain | Definitionsmenge, Definitionsbereich | ensemble de définition (domaine) | dominio (insieme di definizione) | champ da definiziun |
| range | Wertemenge, Wertebereich | ensemble image *(check)* | codominio / insieme immagine *(check)* | champ da valurs |
| assignment rule | Zuordnungsvorschrift | règle d’association *(check)* | legge (regola) della funzione | prescripziun d’attribuziun |
| inverse function | Umkehrfunktion | fonction réciproque | funzione inversa | funcziun inversa |
| one-to-one | umkehrbar (injektiv) | injective (bijective) | invertibile (iniettiva) | invertibel |
| composition | Verkettung | composition | composizione | concatenaziun |
| inner / outer function | innere / äussere Funktion | fonction intérieure / extérieure *(check)* | funzione interna / esterna | funcziun interna / externa |
| radicand | Radikand | radicande | radicando | radicand |

## 10. Open questions and sources

- `fn.inverse` and `fn.compose` list `eq.linear` and `term.expand`, which are extended skills in
  math-ch; at the Gymnasium every student has them. Is it fine that a basic Gym skill rests on an
  extended Sek skill? *(check)*
- Is composition taught in year 10 with functions, or first in year 12 with the chain rule? The plan
  places it at 10.9 *(check with a Gymnasium teacher)*.
- Range (`W`) questions are put into `fn.domain` L5; some schools treat range only with each function
  family *(check)*.
- Notation for the range in Romandie ("ensemble image" vs "image de f") and Ticino ("immagine" vs
  "codominio", which in Italian can mean the target set) needs the native reviewer (G4).
- Interval notation by locale in choices: the proposal avoids it; confirm with the reviewers.
- **Build deviations (phase 11 content run).** `fn.notation` L5: f(x) = x² + c asks for the larger
  solution (number), not both as `compound`; reading f(3) from a graph or table is left out (no
  plot scene to read from). `fn.domain` L4: two excluded values are asked through the domain
  `choice` of 1/(x² − s²), not as `compound`; L5 range choices use 1/x + k, x² + k and √x + k;
  `fn.domain.vertex-x-as-range` also covers the start x of √(x − h) + k. `fn.inverse` L5: "Which
  graph is the inverse?" is replaced by "Which point lies on the graph of f⁻¹?" (choice, with the
  reciprocal point as `fn.inverse.reciprocal`); x² + a on x ≥ 0 uses a < 0 and 1/√(x − a) is a bug
  only for a ≤ 1 (answers with roots are compared at points near 0); `order-not-reversed` also
  covers (x + a)/b → b(x − a), √(x − a) → (x + a)² and x² + a → √x − a. L3 decimals: 1.8x + 32,
  1.2x, 1.5x, 2.5x with an even q. `fn.compose` L4: √(px + r) with r > 0 for the same reason.
- Sources: RLP 2024 Grundlagenfach Mathematik (as summarised in docs/curriculum-notes.md section 7.2);
  general knowledge of Swiss Gymnasium textbooks. Not reviewed by a teacher.

## 11. Where it is used

| Years | Who | Situation | Numbers | Source |
|---|---|---|---|---|
| 10 | Everyday: travelling to Italy | Francs to euros and back are inverse functions | E = 0.95 F; F = E : 0.95 *(check rate)* | common knowledge |
| 10 | Everyday: reading a US recipe | Fahrenheit to Celsius is the inverse of C ↦ 1.8C + 32 | 350 °F ≈ 177 °C | common knowledge |
| 10 | Trade: Kaufmann EFZ (retail) | Price with 8.1 % MWST, then a 10 % discount: a composition of two functions | 100 · 1.081 · 0.9 = 97.29 | ESTV VAT rate since 2024 |
| 10 | Trade: Laborantin EFZ | A calibration line turns a measured signal into a concentration; reading back needs the inverse | signal = 0.2c + 0.05 | common knowledge *(check)* |
| 10–12 | Profession after further schooling: Informatiker (university) | Programs are built from composed functions; a decoder is the inverse of an encoder | f(g(x)) | common knowledge |

- **Later mathematics.** All function families of years 10–12, the logarithm as inverse of the
  exponential function (`fn.log.graph`), the chain rule, asymptotes and limits (domains).
