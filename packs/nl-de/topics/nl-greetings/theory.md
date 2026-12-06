---
topic: nl.greetings
title: Greetings and first words
title_de: Begrüssung und erste Wörter
area: NL.W
years: [3, 3]
lp21: []
skills: [nl.greetings.cards, nl.greetings.words, nl.greetings.sentences]
status: draft
---

## 1. The mathematics

*(For a language this section is the language.)* Netherlands Dutch (Standaardnederlands as spoken in
the Netherlands), CEFR A1, for an adult or teenager whose first language is German. A sample topic:
it exercises the engine pieces (typed words, word tiles, Dutch speech, CEFR labels); the real A1
course comes through the content pipeline (docs/architecture/dutch.md section 7).

What the learner should know at the end of the topic:

- eight everyday nouns with their article: *het huis*, *de appel*, *de school*, *de melk*,
  *de hond*, *de kat*, *het brood*, *de fiets*;
- that Dutch has two articles for nouns: *de* (common gender: most nouns, all plurals) and *het*
  (neuter: a minority, among them all diminutives in *-je*). German *der* and *die* both become *de*;
  German *das* often, but not always, becomes *het* (*das Haus* → *het huis*, *das Brot* → *het
  brood*, but *das Velo* → *de fiets*). The article has to be learnt with the word;
- four set phrases: *Ik heet Anna.* (Ich heisse Anna.), *Tot ziens!* (Auf Wiedersehen!), *Hoe gaat
  het (met je)?* (Wie geht es dir?), *Ik woon in Utrecht.* (Ich wohne in Utrecht.);
- word order in a main clause as in German: the verb comes second (*In Utrecht woon ik.*).

## 2. Place in the curriculum

CEFR A1, the first topic of the course; on the engine's year scale A1 is years 3–5, so the topic
sits at year 3 and the app shows "A1" instead of a school year (`SubjectDef.levels`). No
prerequisites. Afterwards: personal pronouns and *zijn*/*hebben*, numbers, family, food and drink
(docs/curriculum-notes.md section 9). All three skills are basic.

## 3. How understanding develops

1. Recognise a word: hear and see it with a picture, choose among three (deck level 1), then find the
   picture for a word (level 2), then either among four (level 3).
2. Produce the word in writing, with its article. Look-alike words first (*huis*, *appel*,
   *school*, *melk*), then the less obvious ones (*hond*, *kat*, *brood*, *fiets*), then all mixed.
3. Build a short sentence from given words (tiles): first two short phrases with one distractor,
   then all four with more distractors.

## 4. Models and representations

- **Cards (Lernkarten):** picture, Dutch name with article (spoken by the Dutch voice), one German
  sentence about spelling or sound. Noto Emoji placeholders from the picture set.
- **Typed answer** (`text` input with `lang: nl-NL`): one field, no autocorrect, keys for *ë é ï ö*.
- **Word tiles** (`tiles` input): the Dutch words in random order plus a German distractor and up to
  two others (a verb form, a preposition).
- **Sound:** every Dutch word in a prompt, option or solution is marked (`t.foreign`), so the device's
  Dutch voice reads it; new words are spoken once by themselves (`language.autoSpeak`).

## 5. Strategies and procedures

- **Use German as a bridge:** most first words are related (*Haus* → *huis*, *Hund* → *hond*,
  *Milch* → *melk*). Sound shifts to notice: German *u* often *o* (*Hund*/*hond*), German *au* often
  *ui* (*Haus*/*huis*), German *i* sometimes *e* (*Milch*/*melk*), double vowels for long vowels
  (*brood*).
- **Learn the article with the noun**, always as a pair: "het huis", never "huis".
- **Sentences:** start with the subject and the verb, as in German; after *ik* the verb is the stem
  (*wonen* → *ik woon*, *heten* → *ik heet*).

## 6. Typical mistakes

| Tag | Example | Thinking behind it | What helps |
|---|---|---|---|
| `nl.greetings.words.article` | *huis* or *de huis* for *het huis* | The noun without its article, or *de* by default | Learn noun and article as a pair; feedback names the article |
| `nl.greetings.words.german-word` | *der Hund* for *de hond* | Typed the German word back instead of translating | Point at the related Dutch word |
| `nl.greetings.sentences.german-word` | *Ich heet Anna* for *Ik heet Anna* | Took the German distractor tile | Name the German word; which Dutch one belongs there? |

Rules: `article` is the near miss of the `text` answer (the answer's `article`): the input is the
noun alone or *de*/*het* + noun with the wrong article. `german-word` (words) is the German gloss
with its article (`Word.german`), compared without case and final punctuation. `german-word`
(sentences) is the first accepted sentence with the German distractor tile in place of the word it
replaces (`Sentence.germanWord`).

A typo (one letter off in a word of five letters or more, *de fietz*) is not a mistake tag: the
student sees where and corrects it. Missing accents do not occur in these eight words.

## 7. Good problems

- Prompts: "Wie heisst «der Hund» auf Niederländisch? Schreib den Artikel dazu." The German gloss
  with its article, so the learner sees the German gender beside the Dutch one.
- German glosses as a Swiss speaker says them: *das Velo* for *de fiets*.
- Sentences curated (set phrases), not generated; at most three distractors; the German distractor
  is always one of them, so the known mistake can be recognised.
- Avoid: words whose article differs by region or meaning, and Belgian Dutch forms (*gij*, *goeiedag*
  as a greeting).

## 8. Ways to explain it

- **Two articles:** "Niederländisch hat nur zwei Artikel: *de* für die meisten Wörter, *het* für
  einige andere." Then the word with its article, spoken.
- **Sound bridges:** *Haus* → *huis*, *Hund* → *hond*: say both aloud.
- **Sentence:** the German sentence and the Dutch one word by word: *Ich wohne in Utrecht* → *Ik woon
  in Utrecht*.

## 9. Vocabulary

| EN | DE | NL |
|---|---|---|
| house | das Haus | het huis |
| apple | der Apfel | de appel |
| school | die Schule | de school |
| milk | die Milch | de melk |
| dog | der Hund | de hond |
| cat | die Katze | de kat |
| bread | das Brot | het brood |
| bicycle | das Velo | de fiets |
| article | der Artikel | het lidwoord |

The pack is written in German only; the other app languages show it in German.

## 10. Open questions and sources

- Native review of every Dutch word and sentence *(check, gate in PLAN.md phase 15)*.
- Is *Hoe gaat het?* enough as an answer to "Wie geht es dir?", or should only *Hoe gaat het met
  je?* count? Both are accepted for now.
- Sources: own knowledge; Taalunie (woordenlijst.org) for spelling and articles *(check)*.

## 11. Where it is used

| Years | Who | Situation | Numbers | Source |
|---|---|---|---|---|
| A1 | everyday | Greeting a neighbour and saying where you live after moving to Utrecht. | none | own |
| A1 | trade: Detailhandelsfachfrau EFZ | Greeting a Dutch customer and saying goodbye. | none | own *(check)* |

No "Wozu?" cards in the app yet.
