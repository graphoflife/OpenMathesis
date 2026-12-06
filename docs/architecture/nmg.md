# NMG: feed learning first, the village later

Design for Natur, Mensch, Gesellschaft (LP21, years 1–6), PLAN.md phases 12–13 and the user's
decisions of 2026-12-06 (decision log). NMG is built first as feed learning ("TikTok learning"):
short, playful items one after another, plus flashcards. Every piece of content carries what the
village needs later, so that the same cards and skills become quests, items and collection entries
without rewriting them.

## 1. The pack

`packs/nmg-ch` is a content pack like `math-ch`: subject `nmg`, topics, skills, generators, lessons,
summaries, theory notes, "Wozu?" cards. Its areas follow the LP21 competence areas of NMG, grouped
for the overview pages (curriculum notes: [curriculum-notes.md](../curriculum-notes.md) section 8).
The engine needs nothing new for this: a skill is a skill, an attempt is an attempt.

What is new is what an NMG item looks like:

| Item form | Example (year 1) | Answer | Scored as |
|---|---|---|---|
| Picture choice | "Which animal gives milk?" four animal pictures | `choice` with picture options | skill attempt |
| Name the picture | a carrot picture: "What is this?" three words, read aloud | `choice` | fact (the card) |
| Sort | carrots, apples, potatoes, cherries into "grows in the ground" / "grows on a tree" | `sort` (new) | skill attempt |
| Order | seed, sprout, plant, flower, fruit | `order` (new) | skill attempt |
| Yes / no | "Do you need to wash your hands before eating?" | `choice` (2) | skill attempt |
| Count and match | how many legs has a hen? | `number` | skill attempt |

Years 1–2 work almost without reading (PLAN.md phase 13): every prompt has a picture, every option is
a picture or a short word that is read aloud on the read-aloud button, and options are large tap
targets. The young-learner rules of [young-learners.md](../authoring/young-learners.md) apply.

## 2. Cards (Lernkarten)

Each topic has a deck: cards with a picture, a name in five languages, and one short fact ("The cow
gives milk."). Cards are what the student collects: in the feed a card is learned through "name the
picture" items and reviewed with the engine's fact scheduling (FSRS, PLAN.md 8.2); a card counts as
collected once it was recognised once. The topic page gets a "Lernkarten" view: the deck as a grid of
cards (collected ones in colour, the others as outlines), each card flips to its fact and has a
read-aloud button. Browsing cards is not scored.

A card is plain JSON in the pack:

```ts
{ id: 'nmg.card.cow', picture: 'cow',
  names: { 'de-CH': 'Kuh', … }, fact: { 'de-CH': 'Die Kuh gibt Milch.', … },
  village: { item: 'village.item.milk', place: 'farm.barn' } }
```

The cards sit in a deck (`defineDeck`), which names the topic and a skill of kind `fact`; the card
itself has no `topic` field. The `village` field is the link for later (section 4); the feed ignores it.

Built (first version): the deck is served by an ordinary generator (`deckGenerator`, "what is this?"
and "which picture is …?"), each card a fact with its own review card, so the scheduler needed no new
machinery; "collected" is `FactState.known`. Spec: [decks.md](../specs/decks.md). Sample:
`packs/nmg-ch`, topic `nmg.farm-animals` (8 cards).

## 3. Pictures

Placeholders now, own SVGs later (user, 2026-12-06): pictures are referenced by name (`cow`,
`carrot`), never by file. A picture set maps names to SVG files with author, source and license; the
first set is a subset of Noto Emoji (Apache 2.0), checked into a pictures package with its license.
Replacing it with generated SVGs later changes the set, not the content. The validator checks that
every picture name in a pack exists in the set.

## 4. How the content becomes the village

The village (`packs/world-ch`, [world.md](world.md)) grows into districts by theme. Each NMG topic
names the district and place where it lives; each card may name the item it becomes.

| District | NMG topics there (year 1 first) | Other subjects there |
|---|---|---|
| Farm and fields | farm animals, vegetables and fruit, from seed to plant | counting, weighing (mathematics) |
| Forest and pond | animals and plants of the forest, seasons | — |
| Market and shops | where our food comes from, money | money, prices (mathematics) |
| School and library | my body, the senses, feelings and rules | languages, reading |
| Workshop | materials, tools | geometry, measuring |
| Station and roads | the way to school, traffic | time, timetables |

### Production tree

Things in the village form a tree like a small Factorio, without grinding across school years: every
raw thing can be got directly at any level, and a chain is short (two or three steps). What you learn
is what you do: on the carrot field you pull, count and bundle carrots; in the barn you learn which
animal gives what and collect it.

```
wheat ──mill──▶ flour ──bakery──▶ bread, Zopf
milk ──dairy──▶ cheese, butter          cream ──▶ whipped cream
eggs, flour, sugar ──bakery──▶ cake
carrots, potatoes ──kitchen──▶ soup
apples ──press──▶ apple juice           apples, sugar ──▶ apple pie
wool ──spinning──▶ yarn ──knitting──▶ scarf
wood ──workshop──▶ planks ──▶ birdhouse, bench
seeds ──field──▶ vegetables (grows over real days, watering is a quest)
```

The existing items and recipes (`items.ts`: flour, eggs, sugar, the bakery) are the start of the
tree. NMG adds the raw side (animals, fields, trees) and the knowledge of where things come from;
mathematics adds the numbers (how many, how heavy, how much it costs); languages add the words.

### Collecting and the social side

- **Collection book:** the decks of all topics, filled as cards are recognised (the same cards as in
  the feed).
- **Stickers:** one per finished quest and per topic with all cards collected; never a ranking.
- **Own house:** things made in the village (birdhouse, bench, a plant) can be placed in one's own
  house or garden.
- **Villagers:** people with names and wishes; helping them grows a friendship (shown as hearts,
  never lost). Living together, feelings and rules (NMG.10, NMG.11) appear in their wishes.
- **Class goals:** a class shares a goal on one device or by quest codes (already built for quests):
  "our class builds the bridge", every child's contributions count. No internet, no accounts.

## 5. Order of work

1. Content engine pieces NMG needs: picture options, `sort` and `order` answers, cards (deck) with the
   Lernkarten view, pictures with license metadata, the read-aloud button on every screen.
2. NMG curriculum notes (section 8 of curriculum-notes.md), year 1 topics, theory notes, generators,
   cards, lessons in five languages, through the content pipeline.
3. The village: districts, brighter colours, the production tree, the collection book, stickers, the
   own house, villagers' wishes, quests that bring every topic of every subject to its place.
