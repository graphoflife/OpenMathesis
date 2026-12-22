# The world ("Mathesis-Welt") — concept and architecture

Status: **W1 built, 2026-12-05** (the village; gate GW, the look, is open). Phases W2–W5 are still
concept. This page is the design; the specs are [world-pack.md](../specs/world-pack.md) and
[quests.md](../specs/quests.md). Section 13 describes what W1 built.

## 1. The idea in one paragraph

Besides the feed, a student can step into a world with their own avatar: a village in years 1–2, a
town in years 3–6, a city and the regions and countries beyond in years 7–9. People in the world need
help: the shop needs a cashier who counts and gives change, the baker needs a recipe scaled and a
bowl big enough, the farmer needs 24 carrots in bunches of six, the carpenter needs beams cut for a
roof and wood bought by volume, a patient in a French hospital says "j'ai mal aux oreilles" and the
student finds the ear drops (labelled in German) and works out the dose for 82 kg. Helping earns
money (Swiss francs, simplified) and things; things are used to make other things; making things
helps more people and changes the world for the better. Every task is a skill of the curriculum,
chosen by the same learning engine that runs the feed, at the student's level, and every attempt
counts in the same learner model and on the same overview pages.

## 2. Is this compatible with what exists? Yes — the world is a new *frame*, not a new engine

What exists stays as it is and does the hard work:

| Already there | Role in the world |
| --- | --- |
| Skills with LP21 codes, prerequisites, years (`pack-sdk`) | What the world teaches. Every task names a skill. |
| Generators: `generate(level, rng)`, `answer`, `bugs`, `explain`, `hints` | The numbers and the checking behind every task; "Wie geht das?" works in the world too. |
| Learner model, mastery, review, FSRS facts (`engine`) | Every world attempt is a normal attempt (`context: 'world'`). |
| Scheduler `nextItem` (slots: review, frontier, stretch, goals) | The **quest director** asks it which skills are due *now* and builds the quest around them. |
| Calibration, challenge setting, traits | Level of every task; nothing new to calibrate. |
| `summarizeProgress`, overview pages, export, dashboard | Unchanged: the teacher sees skills, wherever they were practised. |
| Signed teacher codes, check animal, playlists, Wochenplan, goals | A teacher's quest is one more signed QR payload. |
| Avatar, stickers, board, themes, rewards (phase 7) | The avatar walks; stickers and collectibles are found in the world; the board becomes the student's own room. |
| Content types of 7.9 (`deck`, `course`, `world`, `reading`, `model`) | Other subjects' items appear in the world the same way generators do. |

So the feed remains the quickest way to practise ("10 Aufgaben"), the world is the playful way to
the same skills. Students and teachers choose; the learner model does not care which.

## 3. Building blocks

### 3.1 Map, places, regions

- **Region** (`region`): a map with tiles, paths and doors; e.g. *Dorf* (cycle 1), *Stadt* (cycle 2),
  *Grossstadt*, *Romandie*, *Ticino*, *Surselva*, *London*, *Amsterdam* (cycle 3, and the language
  regions as soon as the student learns that language). Regions are connected by a station: travelling
  costs a ticket (a task) and money.
- **Place** (`place`): a building or area with an inside map: home (kitchen, bathroom, own room),
  Laden, Bäckerei, Bauernhof, Schule, Spielplatz, Wald, Weiher, Markt, Post, Bahnhof, Bibliothek,
  Spital, Apotheke, Werkstatt, Baustelle, Bank, Gemeindehaus, Museum, Labor, Recyclinghof,
  Energiezentrale, Zeitungsredaktion, Reisebüro, and abroad: shop, hospital, station, café.
- **Station** (`station`): a spot inside a place where a kind of task happens: the till, the oven and
  the scales, the field, the shelf with medicines, the saw bench, the map table, the sink.
- **Actor** (`npc`): a person or animal with a name, a look (built with the avatar parts), a language
  (`de-CH`, `fr-CH`, `en`, …), and needs. NPCs are drawn with the same `AvatarFigure` as students.
- **Item** (`item`): a thing with a picture, names in all locales, a price, units (kg, l, pieces),
  properties (volume, length, mass, nutrition facts, material, recyclable), and where it is sold or
  found. Items also carry deck card ids (the English word "apple", the species "Buche").

Everything is data in **world packs** (section 6). The first-party world is `packs/world-ch`.

### 3.2 Tasks: the bridge from a skill to the world

A **task** is one problem in the world. It always resolves to `(skill, generator, level, seed)` like a
feed item, plus a **frame** that says how it looks and is answered there.

1. **Native situations** (best): a world pack defines a situation for a skill, e.g.
   `cashier.change` for `num.sub.100` and `money.change`, `bakery.scale-recipe` for `prop.scale`,
   `carpenter.cut-beams` for `geo.length.sum`, `pharmacy.dose` for `prop.per-unit` plus a French
   phrase card. A situation is a generator in the normal contract with one extra input: the **world
   context** (the items, prices, containers and NPC at hand):

   ```ts
   defineSituation({
     id: 'bakery.bowl',
     skills: ['measure.volume.l-dl', 'num.add.1000'],
     station: 'bakery.table',
     levels: [{ b: -0.5, units: ['l'] }, { b: 0.5, units: ['l', 'dl', 'ml'] }],
     needs: { items: { tag: 'ingredient', min: 3 }, containers: { min: 3 } },
     generate(level, rng, ctx) { /* pick ingredients from ctx, a sum, bowls around it */ },
     answer(data), bugs(data), render(data, t), explain(data, t), hints(data, t),
     interaction: 'choose-container',   // how the world asks (3.3)
   })
   ```

   `omp validate` runs situations with sample contexts like any generator (500 seeds per level, five
   locales), and also with every context the world pack can produce.
2. **Generic frames** (always available): any skill without a native situation can still appear —
   a person asks the problem in a speech bubble ("Kannst du mir helfen? 3/4 + 1/6 = ?"), the school
   has a puzzle board, the library a quiz shelf. This guarantees that **every skill of every subject
   is reachable in the world from the first day of W1**, and the coverage report (section 7) shows
   which skills still use a generic frame, so authors know where to add native situations.

### 3.3 Interactions (how a task is answered in the world)

The existing inputs (keypad, MathLive field, choice, pen) appear in a dialog when a number or a term is
asked. On top come **world interactions**, which are widget answers of 7.4 (`widget state`):

| Interaction | Example | Answer kind |
| --- | --- | --- |
| `pick` | put 24 carrots in the basket, five apples in the bag | count / set |
| `pay` / `give-change` | drag coins and notes (the CHF scene) | money amount |
| `pour` / `weigh` | fill a jug to 3 dl, put 750 g on the scales | quantity with unit |
| `choose-container` | the bowl that is big enough but not too big | choice with reason |
| `cut` / `measure` | saw a beam at 2.4 m, measure a room | length |
| `place` | put the shelf on the plan, find a place on the map | point / position |
| `match` / `sort` | waste into bins, medicines to complaints, words to body parts | matching |
| `order` | the steps of brushing teeth, of a recipe, of a timeline | ordering |
| `talk` | answer a person in the target language (tiles, choice or typing) | course exercise |
| `explore` | find three beeches in the forest, look with the magnifier | find (deck/world) |

Every interaction has a keyboard path, a screen-reader text and a large-target touch version; years
1–2 get spoken instructions and pictures instead of text (authoring/young-learners.md).

### 3.4 Quests: procedural, adaptive, short

A **quest** is a little story of 2–6 tasks with a goal, e.g. "Bake a birthday cake for Lina":

```
need cake ─ recipe (bakery) ─┬─ flour, sugar (Laden: pick + pay)
                             ├─ eggs (Bauernhof: count, pack in sixes)
                             ├─ scale recipe 4 → 10 people (proportion)
                             └─ choose a bowl (volume) ─ bake ─ bring it to Lina (map)
```

- **Templates** (`questTemplate`) are data: a goal, a chain of steps that *require* or *produce* items,
  each step bound to a station and to situations by tag. Many small templates combine.
- **The quest director** (pure TypeScript, `packages/world`) builds a quest instance:
  1. asks the scheduler for the skills it would pick now (`nextItem` candidates, with slots and goals);
  2. finds templates and stations whose situations cover them, preferring the student's region and
     places not visited lately, and mixing subjects the student learns;
  3. chains backwards from a need (an NPC wants X → recipe → ingredients → where they come from),
     binding each step to a due skill; levels come from the learner model as in the feed;
  4. keeps the quest to the session length (default about 15 minutes) and breaks it into steps that
     can be left and resumed at any time.
- **Reproducible**: an instance is `(worldPack, version, template, seed, bindings)`, nothing else
  needs storing (principle 3). Same RNG rules as generators.
- **The quest board** in each place shows two or three people who need help ("Wer braucht Hilfe?"),
  never a list of failures or deadlines. A student can always pick another quest.
- **Cross-subject quests** bind steps of different subjects: the French doctor quest is a `talk` step
  (fr-CH phrase for ear ache → course/deck skill), a `match` step (German labels with pictures →
  German reading skill) and a dose step (proportion skill, with the realistic but simplified formula
  "0.2 ml per 10 kg"). Medical, food and chemistry facts in tasks are simplified but never wrong; a
  note in the theory says what real life adds.

### 3.5 Money, things and making

- **Money is Swiss francs and rappen**, so the till, the bank and prices are real mathematics. Amounts
  are simplified at low levels (whole francs) and realistic later (5-rappen rounding, VAT in year 9).
- **Earning**: helping pays wages and gifts; the pay follows *effort*, like the collectibles of phase 7
  (an attempt, persistence, a mastered skill), not speed and not only correctness. A wrong answer
  never costs money, and nothing is ever taken away.
- **Spending**: food and drinks for a small animation and a favourite dish (no hunger meter, no
  "your avatar is weak": no loss framing), clothes and accessories for the avatar, furniture and
  stickers for the student's room, tools that open new kinds of task (a saw for the workshop, a
  magnifier for the forest), train tickets to other regions, materials for building.
- **Making** (`recipe`): items combine into other items at a station (dough + oven → bread; beams +
  nails + plan → a shed; seeds + water + time → carrots). Recipes are where tasks of several subjects
  meet. Larger builds (a tree house, a playground, a solar roof for the school) are long-term projects
  made of many quests.
- **No shop for real money, no loot boxes, no random paid draws, no trading between students.**

### 3.6 The student's own place

The phase-7 board becomes the first wall of the student's **room** in the home of the village;
stickers, furniture and things they made go there. Later a house, a garden, a workshop. Visitors: in
a class session the teacher may show a "gallery" of rooms (opt-in, no ranking, no likes).

### 3.7 A world that gets better: sustainable development (BNE)

The village and town have a **state** that improves through quests: a repair café opens, the stream is
cleaned, the school gets a vegetable garden and solar panels, the bus runs more often. Quests about
waste, energy, water, food miles and fair trade come from the BNE themes of LP21 and run through all
subjects (calculating savings, reading labels, comparing options, discussing dilemmas in ERG). The
state only grows; nothing decays while the student is away.

## 4. All subjects, all years: where things are learned

The world map is a curriculum map. Each place lists the competences it hosts (LP21 codes), and the
coverage report checks that every skill of every installed subject pack has at least one place.

| Place | Cycle 1 (years 1–2) | Cycle 2 (3–6) | Cycle 3 (7–9) |
| --- | --- | --- | --- |
| Home: kitchen, bathroom, own room | brushing teeth (order steps, body words), setting the table (counting, one-to-one), tidy up (sorting) | cooking (fractions, units), household budget | energy at home (kWh, cost), nutrition labels |
| Laden / Markt | count, pay with coins to 20 | change to 100, weights and prices, best offer | percentages, discounts, VAT, currency abroad |
| Bäckerei | shapes of cookies, double a recipe | scale recipes, volume, time on the clock | proportion, cost calculation, a small business |
| Bauernhof / Garten | count animals, groups of 2, 5, 10 | fields as rectangles (area), harvest tables, seasons (NMG) | yields, ecology, food chains, growth functions |
| Wald / Weiher | find and name trees, animals (NMG) | field guide, food webs, measuring heights | ecosystems, sampling, statistics |
| Werkstatt / Baustelle | lengths with a ruler | perimeter, area, scale drawings | cut beams (geometry), wood volume and price, plans, Pythagoras |
| Spital / Apotheke | body parts, healthy habits | body and health (NMG), reading labels | doses per kg, units, the body (NT), foreign-language patients |
| Schule / Bibliothek | letters, reading first words, number puzzles | reading stories (German), quiz shelves | research, sources, media literacy |
| Bahnhof / Reisebüro | clock times | timetables, durations, map reading | speed, distance, tickets abroad, other language regions |
| Bank / Gemeindehaus | coins and notes | saving, simple budgets | interest, democracy and votes (RZG), rules (ERG) |
| Museum / Zeitreise | past and present (NMG) | timelines, epochs | history worlds with sources (RZG) |
| Labor / Energiezentrale | floating and sinking | experiments as models (NMG) | physics, chemistry, biology models (NT) |
| Redaktion / Computerraum | — | first algorithms as puzzles | Medien und Informatik: fakes, data, programming |
| Firmen and workplaces | jobs people do | a day in a job | Berufliche Orientierung: try tasks of real trades |
| Romandie, Ticino, Surselva, London, Amsterdam | — | French or English shops and people at A1 | courses at A2–B1, all cross-subject quests in the language |

## 5. Adaptive and kind

- The director uses the learner model exactly like the feed: frontier skills, reviews when due,
  stretch tasks, goals and the teacher's Wochenplan first. Levels adapt task by task.
- Help is always there (hints, "Wie geht das?", sub-steps, the Rechenblatt); using it never costs
  money or progress.
- No countdowns (also not in the bathroom: brushing is a song that plays, not a timer), no rank, no
  "daily streak", no notifications. Break hints from the session settings apply in the world too.
- Grinding does not pay: the director decides which tasks a quest has, so repeating easy quests is not
  possible; pay follows effort.
- Years 1–2: spoken instructions, icons, big targets, no reading needed to play.

## 6. Extensible by packs

- **World packs** (`kind: 'world'`, pack format of phase 8) add regions, places, NPCs, items,
  recipes, situations and quest templates. A teacher (with an AI) can add "our village", a "Tennis
  club" (with the tennis theme), or a museum for a school trip. Packs only add; ids are namespaced.
- **Subject packs** stay as they are; a subject pack may ship situations for its own skills, so a new
  subject shows up in the world without touching the world pack.
- **Maps** are JSON in the format of the Tiled map editor (`.tmj`), so authors can use a free, widely
  used editor (the editor's own licence does not touch the maps). Pictures are SVG (sanitized as in
  theme packs) on a tile grid; a style guide keeps the look consistent.
- **The same validator** (`omp validate`) checks world packs: references resolve, every station is
  reachable on the map, every situation validates with sample contexts, every string in five locales,
  licences, sizes; plus the coverage report.
- **Authoring guide and MCP** (phase 8) get a world chapter: "add a place", "add a situation for a
  skill", "add a quest template".

## 7. Lehrplan 21 and teaching materials (Lehrmittel)

- Every skill already carries its LP21 code; places and quests inherit them. The teacher's coverage
  view lists the competences of a cycle and where in the world each is practised.
- **References to Lehrmittel** are a small data pack (`kind: 'references'`): which skills, words and
  topics belong to which unit of which book (e.g. "Young World 3, Unit 4", "Schweizer Zahlenbuch 4,
  p. 52–55", "mathbuch 8, LU 12"). Only book, unit and page numbers and our own skill ids — no
  content of the book. The class QR carries the book and the current unit; the director then prefers
  those skills and words, and the topic page shows the reference. Vocabulary is written by us around
  the unit's theme. *(Check with the publishers whether they object to unit-level mappings: TODO.md.)*

## 8. Teachers and QR codes

- **Quest QR**: a signed teacher code (like goals and playlists) with a template or a list of steps
  bound to topics, a seed policy (everyone the same numbers, or each student their own) and an
  optional class goal ("Together we build the playground": each finished quest adds a plank; shown
  as a picture, never as a ranking of who did most).
- **Class session in the world**: the teacher shows the session QR; all students get the same quest
  at their own levels.
- **Export and dashboard**: unchanged skill data; plus a short count of quests done per topic.

## 9. Architecture

```
packages/world        pure TS: world pack types, map graph, quest director, economy, recipes,
                      world state (reducer), codec for the quest QR. No DOM, injected clock and RNG.
packages/pack-sdk     defineSituation, world pack schema and validator (next to generators)
packs/world-ch        the first-party world: regions, places, items, NPCs, situations, templates
apps/app/src/world    renderer and screens (lazy chunk): map view, place view, dialog, interactions,
                      inventory, quest board, travel; uses the engine like the feed
```

- **Renderer**: an own small Canvas 2D tile renderer (camera, layers, sprites from SVG rasterised once,
  y-sorting, simple tweened walking). No game framework for now (budget: the world is a lazy chunk of
  at most ~150 KB gzipped without art; the student shell stays as it is). Re-check PixiJS (MIT) if
  performance on old tablets needs WebGL.
- **Moving**: WASD and arrow keys, click or tap to walk (path finding on the tile grid), a game pad
  later; doors and stations are entered with Enter/Space or a tap. A **list view** of places and
  people gives the same world to keyboard-only and screen-reader users and to anyone who prefers it.
- **State**: `profile.world` = region, position, inventory, money, open quests (as seeds), finished
  quest count per template, place states, room. Small; migrated like the rest of the profile.
- **Purity**: the director, economy and recipes are pure and simulated: `pnpm sim` gets a world mode
  that checks the director keeps the feed's targets (mastery speed, review timing) and never builds a
  quest that cannot be finished.

## 10. Risks and how they are handled

- **Art volume.** A world needs many pictures. Own flat SVG style, a small palette from the tokens,
  reused parts (avatar parts for people); CC0 sets (for example Kenney's) only after a licence check.
  Gate: the user approves the look from a mock-up before W1's art is made.
- **Time in app over learning.** Quests are short, the director chooses tasks, break hints apply.
  The simulator measures learning per minute in the world against the feed; if the world is clearly
  slower for the same skills, it gets fewer frames and more tasks per step.
- **Factual care.** Medicines, food and chemistry are simplified, never wrong, and reviewed by
  teachers with the topic's gate.
- **Scope.** The world grows with the subjects: W1 starts with the village and mathematics, each
  later subject phase adds its places.

## 11. Phases (summary; details in PLAN.md section 14)

- **W1** world engine and the village: map, movement, list view, places, NPCs, dialog, generic frames
  for every skill, native situations for the number strand, quests and director, money and things,
  room, teacher quest QR, sim world mode, world pack format and validator.
- **W2** the town and building: situations for geometry, measures, data (phase 9 skills), making and
  long projects, BNE state, Lehrmittel references.
- **W3** nature and the body: NMG places with decks, models and the field guide (with phases 12–13).
- **W4** languages and travel: language regions and countries, `talk`, cross-subject quests (with
  phases 15–16).
- **W5** society, media, work: Gemeindehaus, Museum and time travel, Redaktion, workplaces (with
  phase 17).

## 13. What phase W1 built

| Part | Where | Notes |
|---|---|---|
| World types, maps, path finding | `packages/world/src/types.ts`, `map.ts` | Tiled JSON subset; maps written as text with `asciiMap`; BFS in four directions; stations on counters are reached from a free neighbour (`approachCells`). |
| Director | `packages/world/src/director.ts` | `offerQuests` (three offers a day, weighted by the skills the scheduler would choose next), `bindTask` (the feed's `nextItem`, then a native situation or a generic frame), seeds. |
| State and economy | `packages/world/src/state.ts` | One reducer for every action; money in rappen, pay by effort, never taken away; `TASK_PROBLEMS` problems per task step. |
| Validator | `packages/world/src/validate.ts`, `omp world validate|coverage` | References, reachability, item flow through a quest, five locales, no ß; situations are validated as generators through a synthetic content pack. CI runs 200 seeds. |
| Quest QR | `packages/engine/src/codec/teacher.ts` (kind `Q`) | Template id, 32-bit seed, policy same/own, class goal and picture. Teacher: tab "Quest" under the class codes; student: "Code from my teacher" starts the quest. |
| The village | `packs/world-ch` | Home, Laden, Bäckerei, Bauernhof, Schule, Spielplatz; 12 stations, 7 people, 26 items, 6 recipes, 16 native situations (number strand of years 1–6 and money), 28 quest templates, 5 of them with an activity and 8 about sustainability. |
| App | `apps/app/src/world/` (lazy chunk) | Canvas 2D renderer from `--world-*` tokens, WASD/arrows/click/tap, list view for keyboard and screen readers, task screen with the normal problem view, helpers (coins, basket, scales), activities, backpack, shop, the student's room. |
| Simulator | `tools/sim/src/world.ts` | Every template finishes for every school year it is for; learning per minute in the world ÷ feed ≥ 0.8 (0.70 since 2026-12-22, when twins already served stopped coming back; reported, not a gate, while the world is off). |

Not in W1 (moved on): the avatar as a walking sprite with animation frames (the figure is drawn from
the avatar layers), the class goal picture on the teacher device (the code carries it; the picture
comes with the dashboard work of W2), place pages for the overview, and the town (W2).
