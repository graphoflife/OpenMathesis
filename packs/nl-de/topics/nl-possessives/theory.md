---
topic: nl.possessives
title: Possessive and object pronouns
title_de: mijn, jouw, zijn: Possessiv- und Objektpronomen
area: NL.grammar
years: [6, 6]
lp21: []
skills: [nl.possessives.possessive, nl.possessives.object]
status: draft
---

## 1. The language

Netherlands Dutch (Standaardnederlands), CEFR A2. Two small tables that every sentence with a person
and an object needs. Dutch has no cases, so each table is short: one form per person for "my, your,
…", one form per person for "me, you, …" (German has *mein/meinen/meinem/meiner* and *mich/mir*).

**`nl.possessives.possessive`: possessive pronouns.** They stand in front of the noun and replace the
article (*mijn huis*, never *het mijn huis*).

| Person | Dutch (stressed / unstressed) | German | Example |
|---|---|---|---|
| ik | mijn / m'n | mein | mijn huis, mijn fiets |
| jij, je | jouw / je | dein | jouw boek, je boek |
| u | uw | Ihr | uw paspoort (Ihr Pass) |
| hij, het | zijn / z'n | sein | zijn broer |
| zij, ze (sg.) | haar | ihr | haar zus |
| wij, we | ons / onze | unser | ons huis, onze fiets |
| jullie | jullie | euer | jullie kinderen |
| zij, ze (pl.) | hun | ihr | hun auto |

Facts:

- The stressed form is for emphasis or contrast (*Is dat jouw boek of zijn boek?*); in speech and in
  normal writing the unstressed *je*, *m'n*, *z'n* is common. The generator uses the full form
  (*mijn, jouw, zijn*) and accepts *je* for *jouw*; *m'n*, *z'n* are not taught at A2.
- **ons or onze depends on the noun:** *ons* before a singular *het*-word (*ons huis*, *ons kind*),
  *onze* before a singular *de*-word (*onze fiets*, *onze hond*) and before every plural (*onze
  kinderen*, *onze huizen*). This ties the skill to `nl.articles.dehet`.
- *Jullie* and *haar* never change. *Hun* is only "their" in the possessive (*hun huis*); as an
  object it is a different matter (see below).
- *Haar* is both "ihr" (sg., possessive) and "sie/ihr" (object): *Haar zus woont in Breda*, *Ik zie
  haar*. Context decides.
- The formal *uw* is used with a *u*-person (*Hoe heet uw hond?*).
- Possessor and thing are not agreed as in German; the Dutch form depends only on the possessor
  (*zijn zus* = seine Schwester, *haar broer* = ihr Bruder).

**`nl.possessives.object`: object pronouns.** The form after a verb or a preposition. Several have a
stressed and an unstressed form again.

| Person | Dutch (stressed / unstressed) | German | Example |
|---|---|---|---|
| 1 sg | mij / me | mich, mir | Hij ziet me. Ze belt mij. |
| 2 sg informal | jou / je | dich, dir | Ik zie je. Ik help jou. |
| 2 sg formal | u | Sie, Ihnen | Ik help u. |
| 3 sg masc. | hem | ihn, ihm | Ik ken hem. |
| 3 sg fem. | haar | sie, ihr | Ik ken haar. |
| 3 sg neuter | het | es, ihm | Ik zie het. |
| 1 pl | ons | uns | Hij belt ons. |
| 2 pl | jullie | euch | Ik zie jullie. |
| 3 pl | ze / hen | sie, ihnen | Ik ken ze. |

Facts:

- **One form for accusative and dative.** *Hij helpt me* = er hilft mir; *Hij ziet me* = er sieht mich.
  The learner never chooses between *mich* and *mir*: this is the big relief of the topic.
- *Me* and *je* are the normal forms without stress; *mij* and *jou* with stress, after a preposition
  or in a contrast (*Voor mij een koffie.*, *Ik bel jou, niet hem.*). The generator uses *me/je*
  in the object position and *mij/jou* after a preposition; both are accepted.
- For "sie" (pl.) the learner uses **ze** (*Ik ken ze*). The prescriptive *hen* (direct object or after a
  preposition, persons) and *hun* (indirect object) is a B1 matter; accept *ze* and *hen* *(check)*.
  *Hun* alone is never taught as an object at A2.
- Order in the sentence is the same as in German for these pronouns: *Ik zie hem*, *Gisteren zag ik hem*.
- **hem** is "ihn" and "ihm" (people); for a thing the Dutch use *het* (neuter) or *hem/ze* by
  gender (see `nl.pronouns`). At A2 the items only use persons and *het*.

Word lists for the generator.

Possessive: noun lists with article (all A1 words, so the learner knows them):

*het*-words (use *ons*): het huis (das Haus), het boek (das Buch), het kind (das Kind), het paard (das
Pferd), het bed (das Bett), het brood (das Brot), het water (das Wasser), het raam (das Fenster),
het geld (das Geld), het meisje (das Mädchen), het werk (die Arbeit), het eten (das Essen).

*de*-words (use *onze*): de fiets (das Velo), de auto (das Auto), de kat (die Katze), de hond (der
Hund), de school (die Schule), de moeder (die Mutter), de vader (der Vater), de zus (die
Schwester), de broer (der Bruder), de tafel (der Tisch), de stoel (der Stuhl), de tas (die Tasche).

Plurals (use *onze*, *hun*, *jullie* as usual): de kinderen, de huizen, de boeken, de katten.

Sentences with German translation (for tiles and for gap items):

| Dutch | German |
|---|---|
| Dit is mijn huis. | Das ist mein Haus. |
| Waar is jouw fiets? | Wo ist dein Velo? |
| Hoe heet uw hond? | Wie heisst Ihr Hund? |
| Zijn broer woont in Utrecht. | Sein Bruder wohnt in Utrecht. |
| Haar zus werkt in een winkel. | Ihre Schwester arbeitet in einem Laden. |
| Ons huis is klein. | Unser Haus ist klein. |
| Onze fiets staat buiten. | Unser Velo steht draussen. |
| Jullie kinderen spelen buiten. | Eure Kinder spielen draussen. |
| Hun auto is nieuw. | Ihr Auto ist neu. |
| Ik zie hem. | Ich sehe ihn. |
| Zij kent me. | Sie kennt mich. |
| Hij helpt haar. | Er hilft ihr. |
| Wij bellen jullie morgen. | Wir rufen euch morgen an. |
| Ze belt ons elke dag. | Sie ruft uns jeden Tag an. |
| Ik help je graag. | Ich helfe dir gern. |
| Dit cadeau is voor jou. | Dieses Geschenk ist für dich. |

Pairs that show the difference, as gap items: *Ons huis / Onze fiets*, *Ik zie hem / Ik help hem*.

## 2. Place in the curriculum

CEFR A2, year 6: `possessive` 6.1, `object` 6.4. Both need `nl.pronouns.subject` (the subject table
from the A1 note). `possessive` also draws on `nl.articles.dehet` through the *ons/onze* choice (the
nouns are the A1 words with their articles). Afterwards: `nl.perfect` (*Ik heb hem gezien*),
`nl.separable` (*Ik bel je op*), reflexive verbs at B1 (*zich*), `er` with prepositions. All basic.

## 3. How understanding develops

1. **Possessive, person by person.** First *mijn, jouw, zijn, haar* with one noun (same form for
   *het* and *de* nouns), then *uw*, then *jullie, hun*. Then the one exception that depends on the
   noun: *ons* (het) vs *onze* (de and plural).
2. **Possessive in sentences:** fill the gap from a pronoun and a noun (*Wij hebben een huis: ___
   huis*), then choose between *zijn* (his) and *haar* (her) by the possessor, not the thing.
3. **Object forms in single sentences:** *Ik zie ___* (him), then with a preposition (*voor ___*).
4. **Subject or object?** *Hij* / *hem*, *wij* / *ons*, *jij* / *je*, *zij* / *haar*: choose by the role
   in the sentence. Mixed with possessives (*zijn* possessive vs *hem* object).
5. **Free use:** build the sentence from tiles with both kinds of pronoun.

## 4. Models and representations

- **Person ring:** the pronoun table as a ring of eight people, each with its three forms (subject,
  possessive, object): *ik–mijn–me*, *jij–jouw–je*, … The learner reads the row, not a column.
- **Photo-family scene:** a picture of a family (picture names `family`, `mother`, `father`, `child`,
  `boy`, `girl`) with "Das ist ___ Mutter" gaps for *zijn / haar / hun*.
- **Typed answer** (`text`, `lang: nl-NL`) for fill the gap; **choice** for *ons/onze*; **tiles**
  for sentences with a German distractor tile.
- **Sound:** Dutch text is marked so the voice reads it; *mijn* /mɛin/ with the *ij* sound, not "mein".

## 5. Strategies and procedures

- **Ask whose it is,** then take the form of the owner (*ik → mijn*), never of the thing.
- **For *wij*: look at the noun.** *het*-word singular → *ons*; anything else → *onze*. The same test
  decides *dit/deze* (`nl.articles.demonstratives`).
- **For the object: one form for "mich" and "mir".** Say *Hij ziet me*, *Hij helpt me*, *Hij geeft
  me een boek*: the same word.
- **Stress:** use the short forms *je, me* when there is no contrast; *jou, mij* after a preposition.
- **Subject or object?** Find the verb; the one who does it is the subject (*hij, zij, wij*); the one
  affected is the object (*hem, haar, ons*).

## 6. Typical mistakes

| Tag | Example | Thinking behind it | What helps |
|---|---|---|---|
| `nl.possessives.possessive.german-word` | *mein huis*, *sein huis* typed *seine*, tile *unser* | German possessive | Name the German word; ring table |
| `nl.possessives.possessive.ons-for-de` | *ons fiets* | *ons* with a *de*-word | Check the article: *de* → *onze* |
| `nl.possessives.possessive.onze-for-het` | *onze huis* | *onze* with a *het*-word | *het huis* → *ons huis* |
| `nl.possessives.possessive.onze-for-plural` | *ons kinderen* | Singular rule on a plural | Plural is always *onze* |
| `nl.possessives.possessive.zijn-haar` | *haar broer* for "his brother" | Followed the thing's gender, as in German *seine/ihre* | Ask whose: the owner decides |
| `nl.possessives.possessive.article-added` | *het mijn huis*, *de onze fiets* | Article kept as in some German dialects | Possessive replaces the article |
| `nl.possessives.possessive.jouw-for-u` | *jouw* to a stranger | Informal for formal | Context: *u* → *uw* |
| `nl.possessives.possessive.hun-for-haar` | *hun zus* for one person's sister | Plural form for a singular owner | Count the owners |
| `nl.possessives.object.subject-form` | *Ik zie hij*, *Hij kent zij* | Subject pronoun as object | Who does the verb? |
| `nl.possessives.object.possessive-form` | *Ik zie zijn* | Possessive for the object | *zijn* is followed by a noun |
| `nl.possessives.object.german-case` | tile *ihn* or *dich* in *Ik zie ihn* | German *ihn/ihm* or *dich/dir* | One form for both; Dutch *hem*, *je* |
| `nl.possessives.object.hem-haar` | *Ik zie haar* for a man | Gender mixed | Whom: man → *hem*, woman → *haar* |
| `nl.possessives.object.ons-wij` | *Hij ziet wij* | Subject for object | *wij* does, *ons* receives |

Rules for the wrong answer from the item (pronoun `p` of the person, noun `n` with article `a`):

- `possessive.german-word`: the German possessive of the same person (*mein, dein, Ihr, sein, ihr,
  unser, euer, ihr*) as a distractor; for typed answers compared as a string.
- `ons-for-de`: with *wij* and a *de*-word or a plural, the item answer *onze* replaced by *ons*;
  `onze-for-het`: with a *het*-word, *ons* replaced by *onze*; `onze-for-plural`: a plural noun with
  *ons* (kinderen, huizen).
- `zijn-haar`: for a male owner and a female thing (or reverse), the form of the thing's natural
  gender: owner male + *zus* → *haar zus*; owner female + *broer* → *zijn broer* (swap *zijn*/*haar*).
  Pick items where the owner and the noun have different genders (*zijn zus*, *haar broer*).
- `article-added`: the correct form preceded by *het* or *de* (the article of the noun).
- `jouw-for-u`: for *u* items, *jouw* instead of *uw*. `hun-for-haar`: *hun* in place of *haar* for a
  singular owner (and the reverse for plural owners).
- `object.subject-form`: the nominative of the same person (*me → ik*, *hem → hij*, *haar → zij*, *ons →
  wij*, *je → jij*). `possessive-form`: the possessive of the same person (*hem → zijn*, *haar → haar*
  is the same word, so use only when different, *me → mijn*, *je → jouw*, *ons → ons/onze*).
- `object.german-case`: the German accusative or dative of the same person, as a tile
  (*mich, mir, dich, dir, ihn, ihm, sie, ihr, uns, euch*).
- `hem-haar`: for a male object *haar*, for a female object *hem*.
- `ons-wij`: the subject form of the same person (as `subject-form`, tag chosen when the person is plural).

A typo (*jouuw*) is not a mistake tag. Accepted without mistake: *je* for *jouw*, *me* for *mij*, *ze*
or *hen* for "sie" (pl.).

## 7. Good problems

- Level 1 (`possessive`): *mijn, jouw, zijn, haar* with one noun, a choice of four; picture of the
  owner. Typed gap: *Dit is ___ huis (ik).* → *mijn*.
- Level 2: add *uw, ons/onze*, *jullie*, *hun*. The pair *ons huis* / *onze fiets* as a choice
  of two, then typed.
- Level 3: sentences with tiles, German distractor (*mein*) and one wrong Dutch form. Mix
  singular and plural nouns.
- `object` level 1: choose between subject and object form (*Ik zie ___: hij / hem*); level 2: typed
  *Ik help ___ (hij).* → *hem*; level 3: after a preposition (*voor ___*) with *mij/jou*; level 4:
  tiles with *Ik bel je morgen*.
- Nouns only the A1 words; 12 *het* and 12 *de* nouns above, plus the four plurals. Possessors:
  *ik, jij, u, hij, zij, wij, jullie, zij (pl.)*; for the plural *zij* the item gives the context
  "De buren ... " so the number is clear.
- Avoid: *hen/hun* contrasts, *zich* (reflexive), informal short forms *m'n, z'n, d'r*, and nouns whose
  article is uncertain.

## 8. Ways to explain it

- **Parallels with German:** "*mijn* ist *mein*, *jouw* ist *dein*, *zijn* ist *sein*, *haar* ist *ihr*,
  *uw* ist *Ihr*. Aber nur eine Form: kein *meinen, meinem, meiner*."
- **Ons oder onze:** "Wie bei *dit/deze*: das *het*-Wort bekommt *ons*, alles andere *onze*: *ons
  huis*, *onze fiets*, *onze huizen*."
- **Ein Wort für mich und mir:** "Im Deutschen wechselst du zwischen *mich* und *mir*. Im Niederländischen
  gibt es nur *me* (oder *mij*): *Hij ziet me. Hij helpt me.*"

## 9. Vocabulary

| EN | DE | NL |
|---|---|---|
| my / your / his / her | mein / dein / sein / ihr | mijn / jouw (je) / zijn / haar |
| your (formal) | Ihr | uw |
| our | unser | ons (het), onze (de, plural) |
| your (pl.) / their | euer / ihr | jullie / hun |
| me / you / him / her | mich, mir / dich, dir / ihn, ihm / sie, ihr | me (mij) / je (jou) / hem / haar |
| it / us / you (pl.) / them | es / uns / euch / sie, ihnen | het / ons / jullie / ze (hen) |
| possessive pronoun | das Possessivpronomen | het bezittelijk voornaamwoord |
| object | das Objekt | het voorwerp |

The pack is written in German only.

## 10. Open questions and sources

- Accept *hen* alongside *ze* as the object of "sie" (pl.)? Yes at A2; the *hen/hun* rule is B1 *(check)*.
- Teach *je/me* or *jouw/mijn* as the primary form? Items use the full forms, accept the short ones *(check)*.
- Is *zijn/z'n* in writing acceptable? Not taught; accept *z'n* only if typed *(check)*.
- *Haar zus* for a female owner and *haar* as object are the same word; keep the items unambiguous.
- Sources: own knowledge; Taalunie (woordenlijst.org, *Algemene Nederlandse Spraakkunst*) *(check)*.

## 11. Where it is used

| Years | Who | Situation | Numbers | Source |
|---|---|---|---|---|
| A2 | everyday | Introducing family to the neighbours in Utrecht: *Dit is mijn zus, haar man en hun kinderen.* | none | own |
| A2 | everyday | Asking a stranger whose bag it is: *Is dit uw tas?* | none | own |
| A2 | trade: Detailhandelsfachfrau EFZ | Telling a Dutch customer *Ik help u graag* and *Wij bellen u terug*. | none | own *(check)* |

No "Wozu?" cards in the app yet.
