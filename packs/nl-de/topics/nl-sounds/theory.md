---
topic: nl.sounds
title: Sounds and spelling
title_de: Laute und Schreibung
area: NL.sounds
years: [3, 3]
lp21: []
skills: [nl.sounds.letters, nl.sounds.length]
status: draft
---

## 1. The language


Netherlands Dutch (Standaardnederlands), CEFR A1, for a German speaker. Dutch spelling is regular once
a handful of letter groups and one rule about vowel length are known. German helps with most
consonants and fails on the vowel groups below.

**Digraphs (`nl.sounds.letters`).** Sound is given as the nearest German sound; the voice used in the
app is the Netherlands one.

| Spelling | Sound | Nearest German | Examples (German gloss) |
|---|---|---|---|
| `ui` | [œy], rounded, between *eu* and *ö* | none; not German *au* | huis (Haus), tuin (Garten), uit (aus), bruin (braun), muis (Maus), buiten (draussen) |
| `ij` | [ɛi] | German *ei* | wijn (Wein), tijd (Zeit), mijn (mein), prijs (Preis), vijf (fünf), ijs (Eis), kijken (schauen) |
| `ei` | [ɛi], same sound as `ij` | German *ei* | ei (Ei), klein (klein), trein (Zug), reis (Reise), meisje (Mädchen), eigen (eigen) |
| `oe` | [u] | German *u* | boek (Buch), goed (gut), moe (müde), voet (Fuss), stoel (Stuhl), doen (tun) |
| `eu` | [ø:] | German *ö* in *schön* | neus (Nase), deur (Tür), leuk (nett, toll), kleur (Farbe), keuken (Küche) |
| `ou` / `au` | [ʌu], same sound, word-specific spelling | German *au* | koud (kalt), oud (alt), vrouw (Frau), blauw (blau), auto (Auto) |
| `g` / `ch` | [ɣ] or [x]: a scraped throat sound, softer than Swiss *ch* | German *ch* in *Bach* | goed, gaan, lachen, nacht, acht |
| `sch` | [sx] (*s* + *ch*) | not German *sch* [ʃ] | school (Schule), schrijven (schreiben), schaap (Schaf) |
| `j` | [j] | German *j* | ja, jaar (Jahr), jong (jung) |
| `w` | [ʋ], between *w* and *v* | German *w* | water, wij |
| `v` | [v] or [f] | German *w* in *Wasser* | van, veel (viel), vijf |

Two facts that matter most for German speakers:

- `ij` and `ei` are one sound with two spellings; a dictionary files `ij` between *i* and *j* but
  treats it as one letter (capital *IJsland*, *IJs*). Only memory (or a word list) says which. German
  *ei* is very often Dutch `ij` (*mein* → *mijn*, *Wein* → *wijn*, *Zeit* → *tijd*, *Preis* → *prijs*),
  but Dutch `ei` also exists (*klein*, *trein*, *reis*, *ei*).
- Dutch `ui` is not German *au*, and Dutch `au`/`ou` is the German *au* sound: *Haus* sounds like
  Dutch *huis* only to the eye.

**Vowel length (`nl.sounds.length`).** Dutch marks length by how a vowel is written, not by *h* or
doubled consonants as German does.

1. In a **closed syllable** (ends in a consonant) a long vowel is written double: *aa, ee, oo, uu*
   (*maan*, *been*, *boom*, *vuur*); a short vowel is written single (*man*, *ben*, *bom*, *bus*).
2. In an **open syllable** (ends in a vowel) a long vowel is written single: *ma-nen*, *be-nen*, *bo-men*,
   *vu-ren*.
3. A **short** vowel must stay in a closed syllable, so the consonant is doubled when a vowel ending is
   added: *man → man-nen*, *bom → bom-men*, *bus → bus-sen*.
4. A long vowel at the end of a word is written double (*zee*, *twee*; small words like *zo*, *de*, *je* are single
   letters); a diaeresis keeps two vowels apart in the plural (*zee → zeeën*).

So the pair *maan* (Mond) and *man* (Mann) differ in length, and the plurals *manen* (Monde) and
*mannen* (Männer) show it again (see nl.plural). This is the reverse of the German habit
(*Mond*, *Mann*, *Männer* with the same letter; doubling after short vowel only).

## 2. Place in the curriculum

CEFR A1, year 3 on the engine's scale (`nl.sounds.letters` 3.1, `nl.sounds.length` 3.3). Both skills are
basic. `nl.sounds.letters` has no prerequisites; `nl.sounds.length` needs `nl.sounds.letters`. The topic
makes possible `nl.plural.en` (vowel doubling and consonant doubling in plurals) and `nl.present.stem`
(*lopen → loop*, *zetten → zet*), both of which require `nl.sounds.length`.

## 3. How understanding develops

1. Hear and see a word, match sound and spelling for one group at a time: `ui` with *huis*, then `oe`.
2. Choose the right spelling among variants for a German gloss, within one confusable pair first
   (`ij`/`ei`), then across all groups.
3. Notice length: single versus double vowel in short words (*man/maan*).
4. Apply the open/closed syllable rule to build a form by hand (*boom → bomen*, *man → mannen*) and to
   spell the stem of a verb.
5. Spell fluently from German with Dutch word shape (typed answer).

## 4. Models and representations

- **Sound-bridge table** (section 1), shown in the lesson, always with the spoken word.
- **Syllable slicing:** write *bo-men* and *bom-men*, mark open versus closed. A dot or hyphen in the
  prompt, never in the accepted answer.
- **Pictures** (existing names): house → *het huis*, tree → *de boom*, cat, apple, egg.
- **Tiles** are not a good fit here; the skill is about letters. Typed answer and choice only.

## 5. Strategies and procedures

- **Digraph via German:** *ei* in German → try `ij`; if the German word has *au* → try `ui` or `ou`/`au`;
  German *u* → `oe` (*Buch* → *boek*, *gut* → *goed*, *Fuss* → *voet*, *Schuh* → *schoen*, *Blut* →
  *bloed*, *Kuh* → *koe*, *Mutter* → *moeder*).
- **Syllable test for length:** split the word into syllables; if the vowel stands alone at the end of a
  syllable it is single, if it is closed by a consonant it is double (if long) or single (if short).
- **To make the short vowel stay short, double the consonant:** *man + en → mannen*.
- Say the word aloud (Dutch voice): *maan* has a long [aː], *man* a short [ɑ].

## 6. Typical mistakes

| Tag | Example | Thinking behind it | What helps |
|---|---|---|---|
| `nl.sounds.letters.ij-ei` | *wein* for *wijn*; *trijn* for *trein* | Both spell [ɛi]; German reflex or a swapped choice | Word list; German *ei* is often `ij` but not always |
| `nl.sounds.letters.ui-au` | *haus* for *huis* | Typed the German spelling | `ui` is rounded; *au* is another sound |
| `nl.sounds.letters.oe-u` | *buk* for *boek* | German *u* for [u] | Dutch writes [u] as `oe` |
| `nl.sounds.letters.eu-ui` | *duir* for *deur*; *nuis* for *neus* | Rounded vowels confused | Say both; `eu` is the long *ö* |
| `nl.sounds.letters.ou-au` | *kaud* for *koud* | Both spell [ʌu]; word-specific | Learn the word; most are `ou`, `au` in *auto*, *blauw*, *pauze* |
| `nl.sounds.length.vowel-single` | *bom* for *boom*; *man* for *maan* | Long vowel written single in a closed syllable | Closed syllable and long: double |
| `nl.sounds.length.vowel-double` | *maan* for *man*; *booms* | Double vowel for a short vowel | Short vowel: single in a closed syllable |
| `nl.sounds.length.consonant-single` | *manen* for *mannen* | Open syllable looks long | Short vowel needs a double consonant |
| `nl.sounds.length.consonant-double` | *mannen* for *manen* (Monde) | Doubled too eagerly | A long vowel stays long in an open syllable |

Rules (the wrong answer from the item `w` with the right spelling `r`):

- `ij-ei`: replace the first `ij` in `r` with `ei`, or the first `ei` with `ij`.
- `ui-au`: replace `ui` with `au`. `oe-u`: replace `oe` with `u`. `eu-ui`: replace `eu` with `ui`, or `ui`
  with `eu`. `ou-au`: replace `ou` with `au` or the reverse.
- `vowel-single`: replace a double vowel (`aa ee oo uu`) in the first closed syllable with the single
  letter (*maan → man*, *boom → bom*). `vowel-double`: replace a single vowel in a closed syllable
  with the double (*man → maan*). Only for items where the result is not a real word that the
  generator also uses as answer for another item (the *man/maan* pair is a choice item, so both are
  shown and the wrong one is simply the other).
- `consonant-single`: for a short-vowel plural or inflection, remove one of the doubled consonants
  (*mannen → manen*). `consonant-double`: where the vowel is long, double the consonant (*manen →
  mannen*, *bomen → bommen*).

A typo (one letter off, not covered above) is not a tag: the student sees where and corrects it.

## 7. Good problems

**`nl.sounds.letters`** (choice, then text). Words: ui (10): huis, tuin, uit, muis, bruin, buiten, fruit,
duif, kruis, ruim; ij (12): wijn, tijd, mijn, prijs, vijf, ijs, kijken, zijn, rijst, pijn, tijger, wijs;
ei (10): ei, klein, trein, reis, meisje, eigen, eind, veilig, plein, rein; oe (10): boek, goed, moe, voet, stoel,
doen, zoeken, groen, hoe, koe; eu (8): neus, deur, leuk, kleur, keuken, reus, beurs, steun; ou/au (10):
koud, oud, vrouw, blauw, auto, zout, hout, bouwen, pauze, saus.

- Level 1: audio + picture, three spellings, differing in one group (huis / haus / hous).
- Level 2: German gloss, three spellings, `ij`/`ei` and `ui`/`eu` confusions.
- Level 3: German gloss, typed.

**`nl.sounds.length`** (choice, then text). Minimal pairs (German glosses): man (Mann) / maan (Mond),
zon (Sonne) / zoon (Sohn), ben (bin) / been (Bein), tak (Ast) / taak (Aufgabe), lat (Latte) / laat (spät),
zak (Sack) / zaak (Sache), kop (Kopf; also *Tasse*) / koop (kaufe), bot (Knochen) / boot (Boot), pot (Topf) /
poot (Pfote), bos (Wald) / boos (böse), pen (Stift) / peen (Möhre, regional) *(check)*. Then inflection:
boom → bomen, maan → manen, man → mannen, bal → ballen, vis → vissen, raam → ramen, been → benen, jaar →
jaren, huis → huizen (letters), straat → straten, kat → katten, bus → bussen.

- Avoid homophones beyond the pairs above; avoid words with `ie` (a separate vowel, not taught here).
- Contexts: Swiss everyday words and words from the other topics of A1.
- Always spoken when a Dutch voice exists; the length contrast is in the sound.

## 8. Ways to explain it

- **Bridge from German:** "Deutsch: *Haus*, Niederländisch: *huis*. Der Laut ist rund wie in *Köln* und
  *Haus* zugleich; man schreibt `ui`." Then the table in section 1.
- **Silbenregel:** "Ein langer Vokal am Ende der Silbe schreibt sich einfach (*bo-men*), geschlossen durch
  einen Konsonanten doppelt (*boom*). Ein kurzer Vokal bleibt geschlossen, darum verdoppelt sich der
  Konsonant (*mannen*)."
- **Hörpaare:** *maan/man*, *boot/bot*: hear, choose, then spell.

## 9. Vocabulary

| EN | DE | FR | IT | RM | NL |
|---|---|---|---|---|---|
| vowel | der Vokal | la voyelle | la vocale | la vocala | de klinker |
| consonant | der Konsonant | la consonne | la consonante | la consonanta | de medeklinker |
| syllable | die Silbe | la syllabe | la sillaba | la sillaba | de lettergreep |
| long / short | lang / kurz | long / bref | lungo / breve | lung / curt | lang / kort |
| open syllable | offene Silbe | syllabe ouverte | sillaba aperta | silba averta | open lettergreep |
| closed syllable | geschlossene Silbe | syllabe fermée | sillaba chiusa | silba serrada | gesloten lettergreep |
| spelling | die Schreibung | l'orthographe | l'ortografia | l'ortografia | de spelling |

The pack is written in German only; the other languages show the German text. French, Italian and
Romansh terms are kept for the future *(check)*.

## 10. Open questions and sources

- `pen/peen`: *peen* (carrot) is a regional word, drop from the generator if the reviewer agrees
  *(check)*.
- Sound description of `ui`, `eu`, `g`: nearest German sound only; a native speaker confirms the
  German hints in the lesson *(check)*.
- The same word with long and short vowel must never be accepted for another: the answer check is
  exact.
- Sources: own knowledge; Taalunie spelling (woordenlijst.org) *(check)*.

## 11. Where it is used

| Years | Who | Situation | Numbers | Source |
|---|---|---|---|---|
| A1 | everyday | Reading street signs and shop names in the Netherlands (*Uitgang*, *Ingang*, *Koud*, *IJs*). | none | own |
| A1 | trade: Detailhandelsfachfrau EFZ | Reading a Dutch product label or writing a customer's name correctly. | none | own *(check)* |

No "Wozu?" cards in the app yet. Mainly a step to every later spelling skill.
