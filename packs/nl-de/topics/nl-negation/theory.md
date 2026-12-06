---
topic: nl.negation
title: niet and geen
title_de: niet und geen
area: NL.G
years: [5, 5]
lp21: []
skills: [nl.negation.choice, nl.negation.position]
status: draft
---

## 1. The language

Netherlands Dutch, CEFR A1, for a German speaker.
Dutch has two negations, as German has two: *niet* (nicht) and *geen* (kein). The rule is the same
as in German, and German helps.

**geen** negates a noun that has **no article or the indefinite article *een*** (a noun that is
indefinite): *Ik heb een auto* → *Ik heb **geen** auto* (not *geen een auto*); *Ik eet brood* → *Ik
eet **geen** brood*; *Ik heb tijd* → *Ik heb **geen** tijd*; *Hij is leraar* → *Hij is **geen** leraar*;
plural: *Ik heb kinderen* → *Ik heb **geen** kinderen*. *geen* never changes (kein, keine, keinen, keinem
all become *geen*).

**niet** negates everything else: the verb (*Ik werk niet*), an adjective (*Het is niet groot*), an
adverb or place phrase (*Ik woon niet in Utrecht*), and a noun that has a **definite** article or a
possessive or a name (*Ik ken de man niet*, *Ik heb het boek niet*, *Ik ken Anna niet*).

Test: put *een* or nothing before the noun. If that makes sense, *geen*. If the noun has *de, het,
dit, mijn, ...*, *niet*. So *Ik eet geen brood* but *Ik eet het brood niet*.

**Position of *niet*.** Compare German *nicht*, which behaves much the same.

1. If *niet* negates the **verb or the whole sentence**, it stands at the end of the middle field,
   after the objects and the time adverb: *Ik werk niet. Ik ken hem niet. Ik ken de man niet. Ik ga
   morgen niet.*
2. *niet* stands **before** the part it negates when that is a predicate adjective, a place phrase or
   a preposition phrase, or a direction: *Ik ben niet moe. Het is niet groot. Ik woon niet in Utrecht. Ik ga
   niet naar school.*
3. In fronted order (V2) the same: *Morgen werk ik niet.*
4. *niet* + *geen* is not combined: *Ik heb geen tijd* (never *niet geen*).

Related words: *nooit* (nie), *niets* (nichts), *niemand* (niemand), *nog niet* (noch nicht), *niet meer*
(nicht mehr), *ook niet* (auch nicht); the last two are named but not drilled at A1.

The answer words: *nee* (nein), *ja*; *Nee, ik werk niet.*, *Nee, ik heb geen auto.*

## 2. Place in the curriculum

Prerequisites: `nl.articles.dehet` (for `choice`: definite/indefinite), `nl.present.endings`; `position`
also `nl.word-order.v2`. Skills: `nl.negation.choice` (year 5.0), `nl.negation.position` (5.3). Used
for every conversation after A1; in A2 with modals and the perfect (*Ik kan niet komen*, *Ik heb het
niet gezien*), where *niet* moves before the participle only for certain phrases; those are not here.
All basic.

## 3. How understanding develops

1. Choose between *niet* and *geen* in a gap, with simple sentences (*Ik heb ___ tijd*, *Ik werk ___*).
2. Same, with definite articles and adjectives (*Ik ken ___ man*, *Hij is ___ moe*).
3. Write the negative sentence from the positive one (typed): the learner decides *niet/geen* and
   position.
4. Place *niet* in a sentence with time and place (tiles): *Ik ga morgen niet naar school.*

## 4. Models and representations

- **Test card:** "Can I put *een* or nothing before the noun?" → yes: *geen*; no (*de, het, mijn*):
  *niet*. The same test as German *kein/nicht*.
- **Position strip:** sentence in boxes (subject | verb | object | time | place); *niet* at the end of
  the middle field or before a place/adjective.
- **Choice** (two options *niet / geen*), **text** (negative sentence), **tiles** (position).
- No pictures; Dutch marked for speech.

## 5. Strategies and procedures

- **Choose:** is the noun indefinite? → *geen*. Anything else → *niet*.
- **Position:** find what is negated. If the verb or the whole action: end of the middle field.
  If an adjective, place phrase or direction: before it.
- Tell the learner: German *nicht* and *kein* work the same; **only** the form of *geen* is simpler.
- Check with German: *Ich habe keine Zeit* → *Ik heb geen tijd*; *Ich kenne den Mann nicht* → *Ik ken de
  man niet*.

## 6. Typical mistakes

| Tag | Example | Thinking behind it | What helps |
|---|---|---|---|
| `nl.negation.choice.niet-for-geen` | *Ik heb niet tijd* for *Ik heb geen tijd* | *niet* as the all-purpose negation | The noun has no article: *geen* |
| `nl.negation.choice.geen-for-niet` | *Ik werk geen*; *Ik ben geen moe* | *geen* where there is no noun | *geen* needs an indefinite noun |
| `nl.negation.choice.geen-with-definite` | *Ik ken geen de man*; *Ik heb geen het boek* | *geen* with the definite article | After *de/het/mijn*: *niet* |
| `nl.negation.choice.geen-een` | *Ik heb geen een auto* | Kept *een* | *geen* replaces *een* |
| `nl.negation.choice.niet-een` | *Ik heb niet een auto* | German *nicht ein*? | *geen* replaces *een* *(check)*: *niet één auto* exists, with stress |
| `nl.negation.choice.german-kein` | *Ik heb keine tijd* | German *kein* | *geen*, never changes |
| `nl.negation.position.niet-before-verb` | *Ik niet werk* | *niet* placed early (English "not" before the verb) | *niet* after the verb |
| `nl.negation.position.niet-after-place` | *Ik ga naar school niet*; *Ik woon in Utrecht niet* | *niet* put at the very end | Before a place or direction phrase |
| `nl.negation.position.niet-after-adjective` | *Ik ben moe niet* | *niet* put at the end | Before the adjective |
| `nl.negation.position.niet-before-object` | *Ik ken niet de man*; *Ik zie niet hem* | *niet* before the definite object | After the definite object or pronoun |
| `nl.negation.position.niet-before-time` | *Ik ga niet morgen naar school* | *niet* before the time word | After the time word *(check)* |

Rules (computed from the item's correct sentence):

- `choice.niet-for-geen`: the gap filled with *niet* in items whose answer is *geen* (indefinite
  noun). `geen-for-niet`: *geen* in items whose answer is *niet* (verb, adjective, place).
  `geen-with-definite`: *geen* in items with *de/het/mijn/proper name* + noun. `geen-een`: *geen*
  followed by *een* (text items: the positive sentence with *een* kept). `niet-een`: *niet* +
  *een* + noun. `german-kein`: *keine/kein/keinen* + noun in the German form (text items).
- `position.niet-before-verb`: subject, *niet*, verb, rest; `niet-after-place`: *niet* at the very
  end (only for place/direction items); `niet-after-adjective`: *niet* after the adjective;
  `niet-before-object`: *niet* directly before the definite object/pronoun; `niet-before-time`:
  *niet* before the time word.

## 7. Good problems

- **choice** (`choice`, two options): "Ik heb ___ tijd. (niet / geen)" → *geen*. Level 1 only clear
  cases (*geen* + bare noun, *niet* + verb); level 2 adjectives and definite objects; level 3
  *een*-nouns and professions, and nouns with an article that look like *geen* cases (*Ik heb de
  auto niet*).
- **text** (negative sentence): "Mach negativ: *Ik heb een auto.*" → *Ik heb geen auto.* Accepted: only
  the one answer per item; typos as usual.
- **tiles** (position): "Ich gehe morgen nicht zur Schule." → [Ik] [ga] [morgen] [niet] [naar] [school]
  + distractors [geen] [Ich] [nicht]. Accepted orders listed per item (*Morgen ga ik niet naar school*).
- The German sentence is always shown.
- Avoid: *niet* in subordinate clauses, with modals, the perfect, *niet te*, *niet ... maar*,
  *niet alleen*.
- Choose items with a clear answer: avoid the contrast *Ik heb niet veel tijd* / *Ik heb geen tijd*
  (both fine), avoid *Ik eet geen brood / Ik eet niet het brood* (the latter is rare).

### Items (for `choice`, 30 sentences: *geen* unless noted)

*geen:* *Ik heb geen tijd.* (Ich habe keine Zeit.) · *Ik heb geen honger.* · *Ik heb geen auto.* ·
*Hij heeft geen fiets.* · *Zij heeft geen kinderen.* · *Wij hebben geen huis.* · *Ik eet geen brood.* ·
*Ik drink geen melk.* · *Ik drink geen koffie.* · *Ik spreek geen Frans.* · *Dit is geen hond.* · *Hij
is geen leraar.* · *Zij is geen dokter.* · *Er is geen melk.* (*er* only in this frame) · *Ik heb geen
zin.* (keine Lust)

*niet:* *Ik werk niet.* · *Hij woont niet in Utrecht.* · *Wij zijn niet moe.* · *Het is niet groot.* ·
*Ik ken de man niet.* · *Ik heb het boek niet.* · *Ik eet de appel niet.* · *Ik ken Anna niet.* · *Ik
zie de bus niet.* · *Zij komt niet uit Duitsland.* · *Dat is niet mijn fiets.* · *Ik ga niet naar
school.* · *Jij bent niet laat.* · *Ik ga morgen niet naar school.* · *Het regent niet.*

### Tiles items (for `position`)

*Ik werk niet.* · *Ik ken hem niet.* · *Ik ken de man niet.* · *Wij zijn niet moe.* · *Ik woon niet in
Utrecht.* · *Hij gaat niet naar school.* · *Morgen werk ik niet.* · *Ik ga morgen niet naar huis.* ·
*Zij is niet thuis.* · *Het is niet duur.* · *Ik heb de fiets niet.* · *Jij bent niet moe.*

## 8. Ways to explain it

- **Same as German:** "*geen* ist *kein*: für Nomen ohne Artikel oder mit *ein*; *niet* ist *nicht*: für
  alles andere. *geen* hat keine Endungen."
- **Test:** "Kannst du *ein* oder nichts vor das Nomen setzen? Dann *geen*."
- **Position:** "*niet* steht meist hinten (*Ik werk niet*), aber vor Adjektiv und Ortsangabe
  (*Ik ben niet moe, Ik woon niet in Utrecht*)."

## 9. Vocabulary

| EN | DE | NL |
|---|---|---|
| not | nicht | niet |
| no (not any) | kein | geen |
| no (answer) | nein | nee |
| never | nie | nooit |
| nothing | nichts | niets |
| nobody | niemand | niemand |
| not yet | noch nicht | nog niet |
| not any more | nicht mehr | niet meer |
| also not | auch nicht | ook niet |
| negation | die Verneinung | de ontkenning |
| indefinite | unbestimmt | onbepaald |
| definite | bestimmt | bepaald |

## 10. Open questions and sources

- Native review *(check, gate in PLAN.md phase 15)*.
- *Ik spreek geen Frans* vs *Ik spreek geen goed Frans*: only the first is used.
- Whether to teach *niet één* (not one) as an exception *(check)*; left out.
- Position of *niet* before time words in a long sentence varies in speech *(check)*; items use the
  clear cases only.
- Sources: own knowledge; ANS on *ontkenning* *(check)*; Taalunie "niet of geen" guidance *(check)*.

## 11. Where it is used

| Years | Who | Situation | Numbers | Source |
|---|---|---|---|---|
| A1 | everyday | Saying politely that you do not understand or do not have something: *Ik spreek geen Nederlands. Ik heb geen tijd.* | none | own |
| A1 | trade: Fachfrau Gesundheit EFZ | A patient says *Ik heb geen pijn* or *Het doet niet meer pijn.* | none | own *(check)* |
