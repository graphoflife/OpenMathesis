# @openmathesis/pack-nmg-ch

The first-party pack for Natur, Mensch, Gesellschaft (NMG, Lehrplan 21, years 1–6). A skeleton so
far: one year 1 topic, farm animals, with its deck of cards (Lernkarten) and one skill with a
generator. The year 1 content comes through the content pipeline
([docs/authoring/content-pipeline.md](../../docs/authoring/content-pipeline.md)).

- `src/curriculum.ts`: areas, topics, skills (skill indexes from 2001).
- `topics/<topic>/`: theory note, deck, generators, messages.
- `src/outline.ts` and `src/outline-generators.ts`: what the app needs to start (`pnpm outline`).

Documentation: [docs/architecture/nmg.md](../../docs/architecture/nmg.md),
[docs/specs/decks.md](../../docs/specs/decks.md).
