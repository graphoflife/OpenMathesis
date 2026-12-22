# Dutch for German speakers

Design for the first language pack, `packs/nl-de` (Niederländisch für Deutschsprachige), after the user's
decisions of 2026-12-06 (PLAN.md decision log): for the user personally, not for a school; levels A1–B1;
typing, choices and sentences built from word tiles; Dutch spoken automatically when new; Netherlands
Dutch only; instructions in German only.

## 1. Principles

- **The autopilot is the course.** There is no separate path screen: the pack is a normal content pack
  (areas, topics, skills, generators, decks, lessons), and the endless session chooses what is next,
  shows a topic's theory when a skill is new and repeats words with FSRS. Topics in the overview are
  the "units" (PLAN.md 7.9 `course`, reduced to what the feed needs).
- **Find the level fast.** The class-free profile starts with the calibration over the pack's areas
  (PLAN.md 8.5) with a wide prior, so someone who already knows some Dutch skips A1 within minutes.
- **Contrast with German** is the main teaching tool: cognates that help (*Haus* → *huis*), false friends
  (*bellen* = anrufen, *durven* = sich trauen, *raar* = seltsam), sounds and spellings (*ui*, *ij*, *g*,
  *oe*), grammar that works differently (two articles *de/het* instead of three genders, no cases,
  *er*, the perfect with *hebben/zijn*, word order mostly as in German).
- **Pictures for concrete words** (the picture set, Noto Emoji placeholders), German glosses for the rest.

## 2. Levels

CEFR replaces school years for this subject. Internally the engine keeps its year scale; the pack maps
A1 to years 3–5, A2 to years 6–7 and B1 to years 8–9 (PLAN.md 11), and the subject shows "A1", "A2",
"B1" wherever other subjects show a school year. The profile's school year plays no part (user,
2026-12-07): the app builds the curriculum with Dutch as a subject with its own levels, so its areas
are not `anchored` and `expectedYear` gives no year for them; they behave as for a profile without a
school year (wide prior, no "later", no brake above the year), and the
overview has no year filter.

## 3. Content model

- **Lexicon** (pack data, keyed by meaning id): Dutch lemma, article (`de`/`het`, nouns), plural,
  verb forms (present stem, past singular/plural, participle, auxiliary *hebben*/*zijn*, separable
  prefix), German gloss(es), picture name if concrete, CEFR level, theme tags, false-friend note. Written
  once; every generator draws from it.
- **Decks by theme** (Lernkarten): greetings, family, body, food and drink, house, clothes, town,
  travel, time and weather, work, hobbies, feelings. A card: picture or gloss front, Dutch back with
  article, spoken.
- **Grammar topics** with a theory note each (template), skills and generators.
- **Sentences** for tiles and translation: per topic, built by generators from patterns and the
  lexicon, or a curated list where natural phrasing matters (greetings, set phrases).

## 4. Exercise forms

| Form | Input | Example |
|---|---|---|
| Picture → Dutch word | `text` | picture of a house → *het huis* |
| German → Dutch | `text` | "der Apfel" → *de appel* |
| Dutch → German | `choice` | *bellen* → anrufen / bellen / klingeln |
| *de* or *het*? | `choice` (2) | ___ meisje → *het* |
| Plural, verb form | `text` | *ik werk*, *hij werkt*; *het kind* → *de kinderen* |
| Build the sentence | `tiles` (new) | "Ich wohne in Utrecht." → [Ik] [woon] [in] [Utrecht] (+ distractors) |
| Fill the gap | `text` or `choice` | *Ik heb gisteren ___ (werken)* → *gewerkt* |
| Listen and choose | `choice` with audio | *Hoor je "huis" of "huus"?* (only when a Dutch voice exists) |
| Read a short dialogue | `reading` later | — |

### The `text` answer

Typed Dutch, checked leniently but honestly:

- case, surrounding spaces and final punctuation do not count; several accepted answers per item;
- a missing or wrong article (*huis* for *het huis*) is a near miss with its own feedback ("Artikel:
  *het* huis") and counts as a miss for the article skill only where the item asks for it;
- missing diacritics (*een* for *één*, *ideeen*) are accepted with a note;
- one letter off in a word of five letters or more is a typo: the student sees where and tries again,
  like a known slip; it is never silently accepted.

### The `tiles` answer

Word tiles in a random order plus one to three distractors (wrong form, German word, false friend);
tapping builds the sentence, tapping a placed tile returns it. Several orders may be accepted (*Morgen ga
ik* / *Ik ga morgen*). Checked as the token sequence against the accepted sentences.

## 5. Sound

Dutch text is marked with its language (`nl-NL`). A new word or sentence is spoken once automatically
when it first appears (user, 2026-12-06), with a replay button; everywhere else read-aloud stays a
button. After every answer the feedback has a Dutch-only speaker ("Aussprache anhören", user
2026-12-14): it reads the right answer, with the prompt's gap filled («___ school» with «de» is
«de school»), or the prompt's Dutch words when the answer is not Dutch; after a wrong first try only
the prompt's words, so the answer is not given away.

**Own voice** (user 2026-12-22). The pack brings recordings, so Dutch is heard on any device:
`voice/nl-NL/` holds about 12 100 clips (Ogg Opus, 14 kbit/s) in parts of 1 MB and an `index.json`
(`RecordingIndex`, pack-sdk `recordings.ts`). They are made by [tools/voice](../../tools/voice/README.md)
with the Piper voice "Ronnie" (chosen by the user from seven samples, 2026-12-22; CC0; Piper itself is GPL and stays on the developer's machine).

- What is recorded: every marked Dutch phrase of prompts, hints, steps, answers, lessons, summaries,
  uses and decks, found by sampling the generators. `phraseKey` ignores case and the final full stop.
- One exercise builds about 5000 sentences like "Een dikke jas | is erg oud": its halves are recorded
  and joined (`joins`).
- A phrase with a gap ("Ik … kaas.") is not recorded; its speaker needs a device voice. The completed
  sentence is recorded.
- `packs/nl-de/test/voice.test.ts` fails when the texts have moved away from the recordings: record again.
- The device's voice is the fallback for what is not recorded. When the recordings could not be fetched
  (first time without a connection) and there is no device voice, a note above the first item says so.
- Not checked by ear (TODO.md).

**Writing follows recognising** (user 2026-12-14, like a flash-card app). Each vocabulary topic has
a picture deck (`nl.X.cards`, choose the picture) and a typing skill (`nl.X.words`, write the word
with its article) that names the deck as a prerequisite and `follows` it (`SkillDef.follows`). The
typing skill opens as soon as one card of the deck is known, not only when the whole deck is secure,
and a new word is asked to be written only once its picture card is known (a fact about the word,
its article or plural, waits for the word's card); words without a card are free. The writing
generators list their words in order (`factOrder`), so the engine can name the word.

## 6. Topics A1–B1

See [curriculum-notes.md](../curriculum-notes.md) section 9.

## 7. Order of work

1. Engine: pack locales (a pack may declare only `de-CH`), `text` and `tiles` answers, target-language
   speech with auto-play, CEFR labels for the subject, the subject `nl` with its colour and icon.
   **Built** (2026-12-06), with the sample pack `packs/nl-de` (one topic, `nl.greetings`;
   [packs.md](packs.md)). Specs: [answers.md](../specs/answers.md) 1g–1h,
   [pack-format.md](../specs/pack-format.md) "Pack locales and language", [app.md](app.md)
   "Read-aloud". Differences from sections 4–5: the article near miss is a known-mistake tag of the
   item's own skill (the answer's `article.tag`), so it counts as a mistake there, with built-in
   feedback naming the article; there is no separate article skill yet. Listening items are not built;
   the mechanism for them is (`needs: { voice }`).
2. Curriculum notes and theory notes for A1, then the lexicon and generators for A1, through the content
   pipeline; samples read by the orchestrator.
3. A2 (**built** 2026-12-06: ten topics, three picture decks), then B1. A native speaker reviews
   samples (gate in PLAN.md phase 15). Not built in A2: the mini dialogues the theory notes suggest
   for the top level of town, travel and work. B1 **built** 2026-12-07: twelve topics, four picture
   decks (health, feelings, media, nature) and society as words without pictures. The vocabulary
   topics share one builder, `packs/nl-de/src/vocab.ts` (section 8).

## 8. Code: the Dutch basics and the vocabulary builder

**`packs/nl-de/src/dutch.ts`** holds what every topic shares, once: the voice `NL` (`nl-NL`),
`ARTICLES` and `Article`, `otherArticle`, `germanArticle` (the article the German one suggests),
the vocabulary `Word` (noun with article, or a bare word without one), `withArticle`,
`germanMain`, `markDutch` (`*…*` in German text marked for the Dutch voice), `quoteDutch` (the same
in guillemets for card facts), `capital`, `capitalFirst`, `asSentence`, `text` (a typed answer),
`words` (split on spaces) and `byId`. Topics import these; they keep no copies.

- **Long vowels.** `shortVowel(word, rule)` writes the first doubled vowel of the rule single. The
  rule is data (`VowelRule`): the pairs with their single form and the spellings that stay. The
  default is `LONG_VOWELS` (*aa*, *ee*, *oo*, *uu*); a topic adds what its theory note names: *oe*
  (food, town, body), *oe* and *ie* (work), *oe* and *ei* with *ee* before *uw* left alone (travel:
  *sneeuw*), *oe* and *eu* → *u* (house).
- **Compared as the checker compares.** `asChecked` is core's `normalizeWords` without accents (the
  checker accepts a missing accent). `distinctTexts` drops repeated accepted answers;
  `distinctTextBugs` drops typed bugs that equal an accepted answer or an earlier bug that way. The
  SDK's `distinctBugs` stays for tiles; for typed text it would keep a bug that differs from an
  accepted answer only in an accent, which the student can never reach.

**`packs/nl-de/src/vocab.ts`** builds the generators of a vocabulary topic from configuration. A
topic's `generators.ts` lists the generators with its levels; what is not the same everywhere is a
field of the configuration or a rule function of the topic, not a copy of a generator.

- **`VocabConfig`** (words): `topic`, `words`, the `slips` its theory note names, and as needed
  `enForS` (*-en* as the plural slip of an *-s* plural), `vowels` (the `VowelRule`), `ijAsEi`
  (*ij* written *ei* as a `vowel-length` slip, health), `confusable` (the tag of
  `Word.confusable`, travel's `lake-sea`), `levels` (the translate levels as `{ b, name, when }`;
  default `wordLevels()`: look-alikes, other common words, rarer words, *het* words and traps, with
  `wordLevels([b1, b2, b3, b4])` for other difficulties), `set` (a word's tight set; body's colours)
  and `bare` (how words without article are asked: prompt, second hint and first step keys, the
  `color-article` slip, whether the picture shows). A word's own slips are its fields:
  `germanGender`, `spelling`, `falseFriend`, `confusable`, `split`, `pluralOnly`, `noVowelSlip`.
- **Words generators**: `translateGenerator` (every word its own fact, `factOrder` in list order),
  `articleGenerator` (*de* or *het*?, levels as `WordLevelSpec`), `pluralGenerator`,
  `meaningGenerator` (false friends with a German look-alike), and `vocabDeck` / `pictureDeck` for
  the deck, `chooseCardGenerator` for picture → one of three or four Dutch words (the third level's
  near words by spelling, `look-alike`, or by meaning pairs, `near-meaning`).
- **`PhraseConfig`** (sentences): `topic`, `sentences`, and as needed `mistakes` (the topic's rules
  as `{ tag, words }`; default `basicMistakes`: the German word, the first two words swapped and the
  sentence's own `slips`), `typed` (`typedWithoutCommas`, the default, or `typedAsWritten`, or the
  topic's own: feelings adds the comma before *omdat*), `feedbackKey` and `feedbackArgs` (town names
  *dichtgaan* or *afslaan*, travel the modal order, work the auxiliary and participle), and `built`
  (the solution of a built sentence as laid, the default, or as written, health). Rule helpers:
  `germanWordIn`, `firstTwoSwapped`, `ownSlips`, `replaceAt`, `swapWord`, `moveWord`. A topic adds
  its own fields to `Sentence` (travel's `stem`, work's `perfect`, feelings' `clause`).
- **Phrases generators**: `chooseGenerator` (a German sentence, the right Dutch one and two made by
  the rules; only sentences with two distinct mistakes), `buildGenerator` (tiles) and
  `writeGenerator` (typed), levels as `{ b, name, stages?, when?, others? }`. Every phrases generator
  uses the same filtered mistakes: not accepted, one per distinct sentence as the checker compares.
- **Messages** stay each topic's own (`messages.ts`); media, nature and society take the common
  ones from `vocabMessages`.

Topics on the builder: food, town, travel, work, health, body, media, nature, society (all
generators), feelings (cards and phrases; its words items stay in the topic: feelings are
adjectives asked bare and in a noun phrase, and its false friends carry their own German meaning).
House, family and greetings keep their stage-based word items (notes with `{…}` marks, German
words as a list) and use the basics of `dutch.ts`.
