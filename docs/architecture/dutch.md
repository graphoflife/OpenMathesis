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

Dutch text is marked with its language (`nl-NL`) so the device voice reads it. In this pack a new word
or sentence is spoken once automatically when it first appears (user, 2026-12-06), with a replay
button; everywhere else read-aloud stays a button. Without an installed Dutch voice nothing plays,
listening items are left out, and the settings say how to install a voice. No recorded audio for now.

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
   topics media, nature and society share one builder, `packs/nl-de/src/vocab.ts`.
