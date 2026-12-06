# @openmathesis/pack-nl-de

The first-party pack Niederländisch für Deutschsprachige (subject `nl`, CEFR A1–B1). Written in
German only (`locales: ['de-CH']`); Dutch words are marked for the device's Dutch voice and spoken
once by themselves when new (`language: { lang: 'nl-NL', autoSpeak: true }`). A sample so far: one
A1 topic, greetings and first words, with a deck of eight picture cards, typed words with articles
(`text` answers) and sentences from word tiles (`tiles` answers). The real content comes through the
content pipeline ([docs/authoring/content-pipeline.md](../../docs/authoring/content-pipeline.md)).

- `src/curriculum.ts`: areas, topics, skills (skill indexes from 3001).
- `topics/<topic>/`: theory note, words, sentences, deck, generators, messages.
- `src/outline.ts` and `src/outline-generators.ts`: what the app needs to start (`pnpm outline`).

Documentation: [docs/architecture/dutch.md](../../docs/architecture/dutch.md),
[docs/specs/answers.md](../../docs/specs/answers.md) (text, tiles).
