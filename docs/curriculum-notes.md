# Curriculum notes

Reference data for content work. Researched 2026-12-04; entries marked *(unsure)* could not be confirmed
from a primary source and must be checked with a teacher or the textbooks before they shape the skill graph.
Do not copy Lehrplan 21 competence texts into the app; reference the codes and write our own descriptions.

## 1. Lehrplan 21 Mathematik

- Areas (Kompetenzbereiche): **MA.1** Zahl und Variable · **MA.2** Form und Raum · **MA.3** Grössen,
  Funktionen, Daten und Zufall.
- Aspects (Handlungsaspekte) in each area: **A** Operieren und Benennen · **B** Erforschen und
  Argumentieren · **C** Mathematisieren und Darstellen.
- Code scheme: `MA.1.A.3` = subject.area.aspect.competence; a step adds a letter (`MA.1.A.3.e`).
- Cycles: Zyklus 1 = Kindergarten + grades 1–2 · Zyklus 2 = grades 3–6 · Zyklus 3 = grades 7–9.
- Basic requirements (Grundansprüche) are defined at the end of grades 2 and 6, with an orientation point
  at the end of grade 4. "Erweiterung" marks extended content in cycle 3 → skill field `tier`.
- Written multiplication and written division are not required at any point; semi-written (halbschriftlich)
  strategies are. Offer the written algorithms as `extended` skills off the main path.
- Division is not part of the cycle 1 basic requirement; full mastery of the times tables is expected in cycle 2.

## 2. Topic placement by school year

| Topic | Year | Note |
|---|---|---|
| Numbers to 20 / 100 / 1000 / 1 million | 1 / 2 / 3 / 4 | Million could be 5 *(unsure)* |
| Add/subtract crossing ten | 1 (to 20), 2 (to 100) | |
| Times tables | 2: idea and core facts (×1, 2, 5, 10, squares) · 3: all rows automated, tens tables · 4: place-value tables | |
| Written addition/subtraction | 3–4 | *(unsure which)* |
| Semi-written multiplication/division | 4 | Division by one-digit divisors |
| Fractions: idea | 4–5 | *(unsure)* |
| Fractions: expand, reduce, add | 5–6 | Formal treatment again in 8 |
| Fractions: multiply | 6 (model), 8 (formal) | |
| Decimals | 5 *(unsure)*, multiplying in 6 | |
| Percent | 6 (idea), 7 (calculation) | |
| Negative numbers | 7 | Some textbooks: 8 |
| Powers / square roots | 7 / 8 | |
| Variables in simple equations | 6 | By substitution or inverse operation |
| Terms | 7 | |
| Linear equations (equivalence transformations) | 7 | `extended` |
| Binomial formulas | 8–9 | |
| Systems of equations, quadratic equations | 9 | `extended` *(grade unsure)* |
| Proportionality / rule of three | 6 (idea), 8 (systematic, incl. inverse) | |
| Linear functions, slope | 8–9 | *(unsure)* |
| Perimeter, area | 4–5 | *(unsure)* |
| Volume | 6 (cuboid), 7–8 (prisms, cylinders) | |
| Angles / angle sums | 5–6 / 7 | *(unsure)* |
| Coordinates | 7 (all quadrants) | First quadrant earlier |
| Pythagoras, circle (π, area) | 8 | |
| Similarity | 9 | |
| Mean / median | 6 (mean), 8 (mean, median, outliers) | |
| Probability | 4–5 (likely/unlikely), 7 (computed), 8 (trees) | |

Units by cycle:
- Cycle 1: Fr. and Rp. with coins and notes (to 20 Fr., then to 100 Fr.); m, cm; h, min.
- Cycle 2: km, dm, mm, kg, g, l, **dl**; then cl, ml, t, mg, s and the prefixes kilo/deci/centi/milli;
  then km² … mm² and d; then m³, dm³, cm³.
- Cycle 3: ha, a; km³ … mm³; CHF, €, $; km/h, m/s.

## 3. Number strand: skill clusters (starting point for the skill graph)

About 110–140 skills expected for MA.1. Each line is a cluster to be split into skills.

- **Year 1:** count, read and order to 20 · compare (<, >, =) · number bonds to 10 · add and subtract to 10 ·
  add and subtract to 20 without and with crossing ten · doubles and halves · missing addend.
- **Year 2:** numbers to 100 (tens and ones, hundred chart, number line) · add and subtract to 100 (tens;
  without crossing; with crossing) · multiplication as repeated addition and arrays · core facts
  (×1, 2, 5, 10, squares) · sharing and grouping (`extended` in cycle 1).
- **Year 3:** numbers to 1000 · semi-written addition and subtraction to 1000 · all multiplication facts
  (kind `fact`) · division facts · tens tables · rounding and estimating.
- **Year 4:** numbers to 1 million · written addition and subtraction · semi-written multiplication and
  division · order of operations · first fractions (unit fractions, parts of a whole).
- **Year 5:** large numbers · decimals (place value, compare, add, subtract) · fractions (equivalent,
  expand, reduce, compare) · divisors, multiples, divisibility rules · brackets.
- **Year 6:** add and subtract fractions (like, unlike) · fraction of a quantity · multiply and divide
  decimals · percent idea · fraction ↔ decimal ↔ percent · primes, gcd, lcm · simple equations by
  substitution or inverse operation.
- **Year 7:** negative numbers (order, four operations) · powers and powers of ten · percent calculation ·
  terms (collect like terms) · linear equations (`extended`).
- **Year 8:** all four operations with fractions · square roots · expand brackets · products of binomials.
- **Year 9:** binomial formulas, factoring · power laws · systems of linear equations (`extended`) ·
  quadratic equations (`extended`) · interest.

Swiss practice formats to include as puzzle generators: Zahlenmauern, Rechendreiecke, Malkreuz,
operative Päckchen ("schöne Päckchen"), Zahlenfolgen.

**The graph (phase 4).** 34 topics and 127 skills in `packs/math-ch/src/curriculum.ts`, one theory note
per topic in `packs/math-ch/topics/*/theory.md`. Tiers follow LP21: `extended` is an Erweiterung, a step
after the cycle's Grundanspruch in A.4 and B, or a method LP21 does not name (written multiplication and
division). The quadratic formula is not part of MA.1 and is left out.

**Questions for the teacher review (gate G3).** The theory notes mark each one *(check)*.
- Years: < and > in year 1 or 2 · 100 at the start of year 2 or end of year 1 · the million in year 4 or 5
  · `num.round` at 3.6 or in year 4 · `num.mul2.semi` at 5.2 or 4.8 (A.3.e "up to four digits") ·
  `frac.of-quantity` at 5.1 or in year 6 · `frac.div` at 7.6 or in year 8 · `pct.interest` at 8.8 or in
  year 9 · `pow.laws` and `pow.negative` in year 8 for the higher Sek levels · `rat.ops` in year 8 or with
  the integers · `term.write` (7.2) before `term.evaluate` (7.5) · `eq.word` (8.6) almost a year after
  `eq.linear`.
- Tiers: sharing and grouping (`num.div.idea`, basic at 3.0) · the distributive law as a basic tool at 6.2
  (LP21 names it in cycle 3) · `term.expand` with a letter factor or two brackets (extended levels) ·
  percent above 100 % and below 1 % · rounding to 5 Rappen · Knobel puzzles (walls and triangles where the
  missing number must be reasoned out) · negative powers of ten as basic.
- Methods: written subtraction by Ergänzen (Entbündeln as lesson variant) and the methods in Romandie
  and Ticino · the German-Swiss layout of written multiplication and division and whether they are still
  taught · square brackets in years 5–6 · factoring x² + bx + c into two brackets in year 9 at all ·
  special cases of systems (no or infinitely many solutions) · square roots of 9/4 and 0.36 · common
  denominators up to 24 or 60 in equations · the notation of pairs and sets in fr-CH and it-CH.
- Not yet skills: calculating in scientific notation (A.3.j, a level of `pow.negative` for now), the
  cube root (A.1.k), root laws (A.4.m), irrational numbers (A.1.l), dividing monomials, estimating
  decimal sums (A.2.h, a level of `dec.round`).
- Words: "wissenschaftliche Schreibweise" or "Exponentialschreibweise"; "Störenfried" or "Ausreisser";
  the LP21 code for "fraction of a quantity" and mixed numbers (MA.3.A?).
- Older generators that overlap new skills (missing numbers in `num.add20.cross`, `num.sub100.cross`;
  240 : 6 in `num.mul.tens` and `num.div1.semi`): keep the items for variety or move them.

Clusters for later phases:
- **MA.2 Form und Raum:** shapes and solids · symmetry and reflections · paths on a grid · right angles,
  parallel and perpendicular · angle measure and angle theorems · perimeter and area (rectangle, triangle,
  parallelogram, circle) · cube nets and cube buildings · volume and surface (cuboid, prism, cylinder,
  pyramid, cone, sphere) · coordinates · scale · constructions · Pythagoras · similarity and enlargement.
- **MA.3 Grössen, Funktionen, Daten und Zufall:** money · clock and time spans · unit conversion (length,
  mass, capacity, time, area, volume) · word problems · tables and charts · mean and median ·
  proportionality and rule of three · speed and other rates · linear functions (table ↔ graph ↔ equation) ·
  combinatorics · probability (words, fractions, tree diagrams).

## 4. Subjects, names and colors

Only blue for mathematics, red for German, green for nature subjects and (weaker) yellow for English are
real conventions. The rest was chosen in phase 0 so that every tile keeps white (or, for yellow and lime,
dark) text at a contrast of at least 4.5:1, which `packs/subjects/src/subjects.test.ts` checks. Colors are
data in [packs/subjects/src/subjects.ts](../packs/subjects/src/subjects.ts); this table is generated from
it and must be regenerated when it changes. The French, Italian and Romansh names are not yet reviewed by
native speakers (gate G4); the least certain ones are FR WAH, IT ERG and RM Latin.

| Subject (DE, code) | FR | IT | RM | EN | Color | Text | Years |
|---|---|---|---|---|---|---|---|
| Deutsch (D) | Allemand | Tedesco | Tudestg | German | `#d13438` | white | 1–9 |
| Französisch (F) | Français | Francese | Franzos | French | `#6e56cf` | white | 1–9 |
| Italienisch (I) | Italien | Italiano | Talian | Italian | `#d6336c` | white | 1–9 |
| Rumantsch (R) | Romanche | Romancio | Rumantsch | Romansh | `#9b3faa` | white | 1–9 |
| Englisch (E) | Anglais | Inglese | Englais | English | `#f5b700` | dark | 1–9 |
| Mathematik (MA) | Mathématiques | Matematica | Matematica | Mathematics | `#3e63dd` | white | 1–9 |
| Natur, Mensch, Gesellschaft (NMG) | Connaissance de l’environnement | Studio d’ambiente | Natira, uman e societad | Nature, people, society | `#218358` | white | 1–6 |
| Natur und Technik (NT) | Sciences de la nature | Scienze naturali | Natira e tecnica | Science and technology | `#0b7d70` | white | 7–9 |
| Räume, Zeiten, Gesellschaften (RZG) | Géographie, Histoire | Geografia, Storia | Spazis, temps e societads | Geography and history | `#8f6541` | white | 7–9 |
| Wirtschaft, Arbeit, Haushalt (WAH) | Économie familiale | Educazione alimentare | Economia, lavur e tegnairchasa | Economy, work, household | `#7cb518` | dark | 7–9 |
| Ethik, Religionen, Gemeinschaft (ERG) | Éthique et cultures religieuses | Etica, religioni, comunità | Etica, religiuns, cuminanza | Ethics and religions | `#7a6a50` | white | 7–9 |
| Bildnerisches Gestalten (BG) | Arts visuels | Educazione visiva | Art figurativ | Visual arts | `#a1309b` | white | 1–9 |
| Textiles und Technisches Gestalten (TTG) | Activités créatrices et manuelles | Educazione alle arti plastiche | Art textil e tecnic | Textile and technical design | `#946800` | white | 1–9 |
| Musik (MU) | Musique | Educazione musicale | Chant e musica | Music | `#c2510c` | white | 1–9 |
| Bewegung und Sport (BS) | Éducation physique | Educazione fisica | Moviment e sport | Physical education | `#0277b5` | white | 1–9 |
| Medien und Informatik (MI) | Éducation numérique | Tecnologie e media | Medias ed informatica | Media and computer science | `#56657a` | white | 5–9 |
| Latein (L) | Latin | Latino | Latin | Latin | `#8a6a5c` | white | 7–9 |
| Berufliche Orientierung (BO) | Orientation professionnelle | Orientamento professionale | Orientaziun professiunala | Career orientation | `#6e707a` | white | 7–9 |

Notes:
- The school language differs by region (Deutsch, Français, Italiano, Rumantsch). Order the language tiles
  by the profile's locale: school language first.
- NMG is the umbrella in cycles 1–2; in cycle 3 it splits into NT, WAH, RZG and ERG. Show tiles by the
  profile's school year.
- Planned additions (PLAN.md phases 11–17): Physik, Chemie and Biologie for the Gymnasium (years
  10–13), continuing NT; Niederländisch (Dutch), outside Lehrplan 21, learned from German or English,
  with levels for years 3–9 and for profiles without a school year. Names and colors are chosen when
  their tiles are added (phase 12).
- Each color needs a tonal ramp for light and dark themes and a tested text color on top (yellow needs dark text).

## 5. Notation by locale

| | de-CH | fr-CH | it-CH | rm | en |
|---|---|---|---|---|---|
| Decimal separator | point | comma | comma *(unsure)* | point *(assumed, follows LP21)* | point |
| Thousands | apostrophe (23'268) | space *(unsure)* | apostrophe *(unsure)* | apostrophe *(assumed)* | comma or space |
| Multiply / divide | · and : | · and : | · and : | · and : | × and ÷ |
| Money | Fr. 3.50, Rp.; CHF later | Fr. / CHF | Fr. / CHF | fr. / CHF | CHF |

All are settings with these defaults. Input accepts point and comma everywhere. German text never uses ß.

## 6. Grade labels by curriculum profile

Internal school years 1–9 are compulsory school; 10–15 follow in section 7.

| Internal | LP21 (DE, RM) | PER (FR) | Ticino (IT) |
|---|---|---|---|
| 1–2 | 1.–2. Klasse | 3H–4H | 1ª–2ª elementare |
| 3–5 | 3.–5. Klasse | 5H–7H | 3ª–5ª elementare |
| 6 | 6. Klasse | 8H | 1ª media |
| 7–9 | 7.–9. Klasse (1.–3. Sek/Oberstufe) | 9H–11H | 2ª–4ª media |

## 7. Gymnasium (years 10–13) and the first university year (14–15)

Phase 11. Sources: the EDK framework curriculum for gymnasiale Maturitätsschulen (Rahmenlehrplan, RLP),
adopted 20 June 2024, in force since 1 August 2024, replacing the RLP of 1994. Its subject plans are
reproduced word for word in the cantonal plans; read here in the Basel-Stadt plan for Gymnasien from
2027/28 (Grundlagenfach Mathematik pp. 39–43, Schwerpunktfach "Physik und Anwendungen der
Mathematik" pp. 120–124). The edudoc.ch copy of the RLP refused automated download.

### 7.1 Years

Gymnasium lengths differ by canton: a four-year Kurzgymnasium after year 8 (e.g. Zurich) or after
year 9, three years after year 9 plus a transition year, the Langzeitgymnasium from year 7, the
Romandie gymnase/collège after 11H (year 9), the Ticino liceo after the scuola media (year 9). The
Matura is reached after year 12 in most cantons and year 13 in some. Inside the app the years run on:
10–13 are the Gymnasium years after compulsory school, 14 and 15 the two semesters of a first
university year. A canton whose Gymnasium starts in year 9 simply has its first Gym year at internal
year 9; the content placement below follows the common four-year track ending at year 12 or 13.

Labels (planner's proposal, for the G3-like review by a Gymnasium teacher):

| Internal | de-CH, rm | fr-CH | it-CH | en |
|---|---|---|---|---|
| 10–13 | 10.–13. Schuljahr / 10.–13. onn da scola | 1re–4e gymnase | 1ª–4ª liceo | Year 10–13 |
| 14–15 | Uni, 1. / 2. Semester | Uni, 1er / 2e semestre | Uni, 1° / 2° semestre | University, semester 1 / 2 |

### 7.2 Grundlagenfach Mathematik (RLP 2024, section 4)

BfKA marks the basic competences for general study readiness ("basale fachliche Kompetenzen für
allgemeine Studierfähigkeit"); every Gymnasium student must reach these.

| Lerngebiet | Teilgebiet | Content (BfKA in bold where marked) |
|---|---|---|
| 1 Arithmetik und Algebra | 1.1 Zahlen | **N, Z, Q, R: properties and computing** |
| | 1.2 Terme | **formalising situations as terms; laws for powers, roots, logarithms** |
| | 1.3 Gleichungen | **equations and systems from situations; recognising equation types; quadratic, exponential, simple trigonometric equations, inequalities, systems** |
| 2 Analysis | 2.1 Funktionen | **concept and representations; power, polynomial, rational, simple trigonometric, exponential, logarithmic functions**; transformations (shift, stretch, reflect, inverse); modelling; asymptotic behaviour |
| | 2.2 Differenzialrechnung | **interpreting the derivative; product, quotient, chain rule; curve analysis; optimisation** |
| | 2.3 Integralrechnung | meaning of the definite integral; **antiderivatives of power, simple trigonometric, exponential functions**; fundamental theorem; applications |
| 3 Geometrie | 3.1 Elementargeometrie | **plane and solid geometry, relations between elements** |
| | 3.2 Trigonometrie | **ratios and relations; right and general triangles; applied problems** |
| | 3.3 Vektorgeometrie | **properties of vectors; graphical and computational use**; geometric computation; lines and planes, mutual position; geometry problems algebraically |
| 4 Stochastik | 4.1 Kombinatorik | **counting principles and formulas**; combinatorial problems |
| | 4.2 Wahrscheinlichkeit | concepts and rules, random experiments; binomial and normal distribution |
| | 4.3 Statistik | **measures of centre and spread; describing data with graphs and measures** |

The RLP names no years and no order. Basel-Stadt gives mathematics 14 annual week lessons over four
years. Typical order in Swiss Gymnasien (to be confirmed by the teacher review): year 10 algebra,
equations, functions (linear, quadratic, power), elementary geometry, trigonometry of the right
triangle; year 11 exponential and logarithm, general trigonometry and trigonometric functions,
sequences and series, combinatorics and probability; year 12 calculus (limits, derivative, curve
analysis, integral), vectors; year 13 (where it exists) integral applications, analytic geometry in
space, distributions, statistics.

Sequences and series are not a Teilgebiet of the RLP 2024 Grundlagenfach; they remain as
prerequisite skills for limits and as an optional topic.

### 7.3 Schwerpunktfach "Physik und Anwendungen der Mathematik" (mathematics part)

- Complex numbers: definition of i, operations, maps in the Gaussian plane.
- Linear algebra: matrix operations; determinant, eigenvalues and eigenvectors of 2×2 matrices,
  judged geometrically; systematic solution of linear systems.
- Approximation methods: Taylor expansion, root iteration (e.g. Newton), difference equations;
  convergence and error.

These are the app's "extended" levels for years 12–13 and the bridge to the university topics.

### 7.4 First university year (14–15)

Analysis I–II and Linear Algebra I–II as taught in the first year of Swiss universities (ETH, EPFL,
universities): rigorous sequences, limits and continuity, series, differentiation and integration,
Taylor; vector spaces, linear maps, matrices, determinants, eigenvalues. Exercise forms only where an
answer can be checked automatically (values, terms, matrices, choices), plus the proof exercises of
PLAN phase 11 (order the steps, fill the gap, find the error, choose the justification).

## 8. Natur, Mensch, Gesellschaft (NMG), years 1–6

NMG is one subject in cycles 1–2 (Kindergarten to year 6) with twelve competence areas; six of them are
shared across perspectives. Cycle 1 (two Kindergarten years and years 1–2) is taught by development
and across subjects, about five lessons a week. Codes follow the mathematics scheme (`NMG.2.1.a`: area,
competence, step). Design for the app: [architecture/nmg.md](architecture/nmg.md).

### 8.1 Competence areas

| Code | Area (our own short name) | Pack area | Village district |
|---|---|---|---|
| NMG.1 | Identity, body, health | `body` | School and library |
| NMG.2 | Animals, plants and habitats | `nature` | Farm and fields, forest and pond |
| NMG.3 | Materials, energy and motion | `matter` | Workshop |
| NMG.4 | Phenomena of nature (weather, seasons, light, sound, water) | `phenomena` | Forest and pond |
| NMG.5 | Technology (tools, simple machines, devices) | `matter` | Workshop |
| NMG.6 | Work, production and consumption | `work` | Market and shops, farm |
| NMG.7 | Ways of life of people here and elsewhere | `people` | Market and shops |
| NMG.8 | Space: orientation, maps, the way to school | `space` | Station and roads |
| NMG.9 | Time, duration and change (day, week, year, then and now) | `time` | Station and roads |
| NMG.10 | Community: living together, rules, taking part | `together` | School and library |
| NMG.11 | Basic experiences, values and norms (feelings, fairness) | `together` | School and library |
| NMG.12 | Religions and world views (festivals, customs) | `people` | Market and shops |

The area names are paraphrases, not Lehrplan 21 text. *(unsure)* The exact titles and the step letters per
year must be checked with a teacher (gate G3, TODO.md).

### 8.2 Year 1 topics

Chosen for six- and seven-year-olds who barely read: every item works with pictures and the read-aloud
button. Each topic has a deck of cards (Lernkarten, about 8–16) and two to four skills.

| Topic | Codes | Cards (examples) | Skills (examples) | Place in the village |
|---|---|---|---|---|
| Farm animals and what they give | NMG.2, NMG.6 | cow, hen, sheep, pig, goat, horse, bee | name the animal; which animal gives milk, eggs, wool, honey; animal and its young | farm: barn, hen house |
| Vegetables and fruit | NMG.2, NMG.6 | carrot, potato, apple, cherry, strawberry, lettuce | name it; grows in the ground, on a bush or on a tree (sort); fruit or vegetable (sort) | farm: carrot field, orchard |
| From seed to plant | NMG.2 | seed, seedling, flower, sunflower | what a plant needs (water, light, soil); order seed → sprout → plant → flower → fruit | garden beds |
| My body and my senses | NMG.1 | eye, ear, nose, tongue, hand | which sense: seeing, hearing, smelling, tasting, touching; body parts | school |
| Staying healthy | NMG.1 | toothbrush, soap, water, bed, apple | wash hands when; brush teeth; sleep, move, eat well (sort healthy everyday food / treats) | school, bathroom at home |
| Seasons and weather | NMG.4, NMG.9 | sun, rain, snow, wind, leaf, fallen leaf | name the weather; which season (order spring → summer → autumn → winter); what to wear | forest and pond |
| Day and week | NMG.9 | morning, noon, evening, night | order a day; days of the week | station clock |
| Forest animals | NMG.2 | fox, hedgehog, squirrel, deer, owl, snail | name the animal; where it lives; what it eats | forest |
| The way to school | NMG.8 | traffic light, crossing, bicycle, bus, car | red, green; stop, look, listen; safe or not safe | station and roads |
| Feelings and living together | NMG.10, NMG.11 | happy, sad, angry, scared | name a feeling from a face; what helps; class rules | school |
| Where our food comes from | NMG.6 | wheat, flour, bread, milk, cheese, egg | which raw thing becomes what (match, order wheat → flour → bread) | market, mill, bakery, dairy |

Kept for later years: materials (year 2), water and its states (year 2–3), maps of the village (year 2–3),
then and now (year 2–3), festivals and customs (with teacher input on how to show religions fairly).

## 9. Dutch for German speakers (A1–B1)

Not part of Lehrplan 21: a pack for self-learners (PLAN.md 11, decision log 2026-12-06). Levels follow
the CEFR (Common European Framework of Reference) and map to the engine's years: A1 = 3–5, A2 = 6–7,
B1 = 8–9. Netherlands Dutch only. Design: [architecture/dutch.md](architecture/dutch.md).

### 9.1 Areas

| Area | Content |
|---|---|
| `sounds` | Spelling and sounds: *ui, ij/ei, oe, eu, g/ch, sch*, long and short vowels (*man/maan*), open and closed syllables (*bomen*, *bommen*) |
| `words` | Vocabulary by theme (decks with pictures), cognates and false friends |
| `grammar` | Articles, plural, verbs and tenses, word order, pronouns, adjectives |
| `use` | Set phrases and short dialogues: greeting, shopping, asking the way, at work, on the phone |

### 9.2 Topics

| Level | Topic | What is learned |
|---|---|---|
| A1 | Greeting and first words | *hallo, dag, doei, goedemorgen, dank je wel, alsjeblieft, ja, nee*; introducing oneself (*Ik heet …, Ik kom uit …*) |
| A1 | Sounds and spelling | the sounds above; *ij* in dictionaries; doubling and single vowels in plurals |
| A1 | *de* and *het* | two articles; *het* for diminutives, most words in *-je*, languages, infinitives as nouns; *een*; *dit/dat, deze/die* |
| A1 | Plural | *-en* and *-s*, vowel doubling and consonant doubling (*boom/bomen, bal/ballen*), *f→v, s→z* |
| A1 | Personal pronouns and *zijn/hebben* | *ik, jij/je, u, hij, zij/ze, het, wij/we, jullie, zij/ze*; present of *zijn* and *hebben* |
| A1 | Present tense | stem rule, *-t* with *jij/hij* and inversion (*werk jij?*), spelling of the stem (*lopen → loop*, *zetten → zet*) |
| A1 | Word order and questions | verb second, inversion after a fronted word, yes/no and *wie, wat, waar, wanneer, hoe, waarom* questions |
| A1 | Negation | *niet* and *geen* (≈ *kein*), position of *niet* |
| A1 | Numbers, time and days | 0–1000, *half drie* (= halb drei), *kwart over/voor*, weekdays, months |
| A1 | Decks: family, body, food and drink, house, clothes, colours | picture cards with article |
| A2 | Modal verbs and *gaan* + infinitive | *kunnen, moeten, willen, mogen, zullen*; future with *gaan* |
| A2 | Perfect tense | *hebben/zijn* + participle, *ge-…-t/-d* ('t kofschip), strong participles, *zijn* with movement to a goal |
| A2 | Separable verbs | *opbellen → ik bel op, ik heb opgebeld*, *om … te* later |
| A2 | Possessives and object pronouns | *mijn, jouw/je, zijn, haar, ons/onze, jullie, hun*; *me, je, hem, haar, ons, ze/hen* |
| A2 | Adjectives | ending *-e* and the *het*-word exception (*een groot huis*, *het grote huis*) |
| A2 | Comparison | *groter, grootst, meer, meest, dan* (≠ *als*), *net zo … als* |
| A2 | Diminutives | *-je, -tje, -pje, -etje, -kje* |
| A2 | Decks: town, travel, time and weather, shopping, work, hobbies | |
| A2 | False friends | *bellen, durven, raar, kantoor, bekend, eng, slim, bril, hoofd* and more |
| B1 | Simple past | weak (*werkte, woonde*) and strong verbs (*ging, kwam, zag, was*) |
| B1 | Subordinate clauses | *dat, omdat, als, wanneer, toen, terwijl, of*; verb last, verb clusters (*dat ik moet werken*) |
| B1 | *Er* | the four uses: place, number (*ik heb er twee*), existential (*er is*), with prepositions (*erover, ermee*) |
| B1 | Relative clauses | *die/dat*, *waar* + preposition (*waarmee*), *wat* |
| B1 | Reflexive verbs | *zich vergissen, zich herinneren*, *me, je, zich, ons, je, zich* |
| B1 | *Om … te*, *te* + infinitive | *Ik probeer om te slapen*, *zitten te lezen* |
| B1 | Passive and *worden* | *wordt gemaakt, is gemaakt* |
| B1 | Decks: health, feelings, media, nature, society | |
| B1 | Short texts | reading with questions (later, `reading`) |

*(unsure)* The CEFR assignment of single topics varies between textbooks (for example the simple past is
often A2). A native speaker reviews samples (PLAN.md phase 15 gate).
