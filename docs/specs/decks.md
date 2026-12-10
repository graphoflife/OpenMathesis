# Decks and cards (Lernkarten)

The `deck` content type of PLAN.md 7.9, first version: a topic's deck of cards, each with a picture, a
name and one short fact, learned in the feed through "name the picture" items and scheduled as facts
(FSRS, PLAN.md 8.2). Design background: [nmg.md](../architecture/nmg.md) section 2. Source:
[packages/pack-sdk/src/deck.ts](../../packages/pack-sdk/src/deck.ts).

## 1. Data

A deck is plain JSON in the pack (`PackDef.decks`, one per topic at most):

```ts
defineDeck({
  id: 'nmg.farm-animals.deck',
  topic: 'nmg.farm-animals',
  skill: 'nmg.farm-animals.names',      // a skill of the topic, kind 'fact'
  cards: [
    {
      id: 'nmg.card.cow',               // unique in the pack, stable: it keys the review card
      picture: 'cow',                   // a name from the picture set
      names: localized('Kuh', 'vache', 'mucca', 'cow', 'vatga'),
      fact: localized('Die Kuh gibt Milch.', 'La vache donne du lait.', …),
      village: { item: 'village.item.milk', place: 'farm.barn' },   // optional, for later
      tags: ['gives-food'],             // optional, kebab-case
    },
    …
  ],
})
```

`CardDef`: `id`, `picture`, `names` (five locales), `fact` (five locales, one short sentence),
optional `village: { item?, place? }` (the link to the village, [world.md](../architecture/world.md);
the feed ignores it) and optional `tags`. `DeckDef`: `id`, `topic`, `skill`, `cards`.

## 2. How the cards enter the feed

With no new scheduling machinery: a deck is served by an ordinary generator.

- The pack defines a skill of kind `fact` in the deck's topic and adds `deckGenerator(deck)` to its
  generators (id `<skill>.cards`). The validator checks the pair.
- Each instance asks one card; `fact(data)` is the card id, so every card has its own ts-fsrs card
  under `factKey(skill, card)` in `LearnerState.facts`.
- The scheduler treats the deck skill like any skill of the topic: topic practice and the subject's
  feed mix it with the topic's other skills (slots, blocks, format rule, interleaving). Inside the
  skill the engine names the card (`Choice.fact`, [engine.md](engine.md) "Words inside a session"):
  a due card first, else the next new one in the deck's order within the budget, shown before it is
  asked; a missed card comes
  back after about three items. A fact skill with due cards is due for review (`isReviewDue`).
- Mastery of the deck skill follows the rule for facts (8.1), and in addition 90 % of the deck's cards
  must have an FSRS stability of at least 21 days (`cardCoverage`).

Why this way: facts already had one review card per fact and a picker for the weakest one; a deck
only needed a generator. The overview, export and teacher dashboard see the deck skill like any
other skill.

### Item forms and levels

| Level | b | Form | Options |
|---|---|---|---|
| 1 Bild benennen | −1.2 | name: the card's picture (concealed label), "Was ist das?", names to choose | 3 |
| 2 Bild finden | −0.4 | picture: "Welches Bild ist «Kuh»?", pictures to choose, names hidden | 3 |
| 3 Aus vier wählen | 0.4 | either form | 4 (3 in a deck of three) |

- The wrong options are other cards of the same deck, drawn with the generator's RNG (deterministic
  for a seed); options are shuffled.
- **name**: the prompt's spoken form reads the options ("Was ist das? Kuh, Schaf oder Ziege?"), so a
  child who does not read hears them on the read-aloud button. The options are words only.
- **picture**: `choice` with `pictures` and `pictureOnly: true`: the names are not shown (they would
  give the answer away to a child who reads) but stay the options' accessible names.
- The worked solution is the card: its picture with the name, then its fact.
- `printable: false`: decks stay out of exams and worksheets.
- The prompt texts are part of the pack SDK in five languages (French spacing, Swiss quotation
  marks), so every deck works the same in every pack.

## 3. Collected

A card is **collected** once it was recognised right at the first try with real evidence: typed, or
chosen from options on a later day than the card was first met (a choice on the first day can be a
guess). `FactState.known` (ms) is set by `recordAttempt` the first such time, and is never
removed, so forgetting a card later does not take it back (a lapse only shortens its review
interval). `cardCollected(learner, skill, card)` and `collectedCards(learner, deck)` read it.

`summarizeProgress` adds `cards: { collected, total }` to every topic with a deck and to every area
with such topics; a subject sums its areas. Shown on the subject overview ("Lernkarten: 3 von 8"),
on each topic card and on the topic page. Plain counts, never a ranking or a percentage.

## 4. The Lernkarten view

Route `#/topic/<id>/cards` (`DeckScreen`), linked from the topic page:

- the deck as a grid; collected cards in colour, the others as soft outlines (dashed border, picture
  greyed, name still readable); never "missing" or "failed";
- a tap turns a card over to its fact (a button with `aria-pressed`; the hidden side is
  `aria-hidden`); each card has the read-aloud button (name and fact);
- the screen reader hears "Kuh, gesammelt" or "Kuh, noch nicht gesammelt";
- the turn is a CSS transition, off with reduced motion;
- browsing is not scored; a button leads to topic practice while cards are left to collect.

## 5. Outline and pack file

- `PackOutline.decks`: `DeckOutline { id, topic, skill, cards: card ids }`, so the app knows the card
  counts without loading the pack (`omp outline` writes `DECK_OUTLINE` beside `GENERATOR_OUTLINE`).
  `buildCurriculum` keeps a deck only when its skill is in its topic (`Curriculum.decks`).
- The pack file carries `decks` as they are (plain JSON); the generator runs in the sandbox like any
  other ([pack-format.md](pack-format.md)).

## 6. What `omp validate` checks

- deck: id dotted lowercase, unique; topic known and with at most one deck; skill known, of kind
  `fact`, in the deck's topic; a generator `<skill>.cards` for the skill; at least 3 cards
  (`DECK_MIN_CARDS`, for the wrong options); plain JSON;
- card: id dotted lowercase and unique in the pack; picture in the picture set; no two cards of a
  deck with the same picture or the same name in a locale (case-insensitive); names and fact in five
  locales, no ß; the fact one sentence ending in `.`, `!` or `?`, at most 9 words in topics starting
  in years 1–2 (young readers, [young-learners.md](../authoring/young-learners.md)), else at most 20;
  a warning for a name longer than three words; `village` only `item` and `place`; tags kebab-case;
- the deck generator itself like every generator: 500 seeds per level, five locales, plain JSON,
  determinism, answer and options.
