# Writing for the world

For people and AI agents adding to a world pack (the village is `packs/world-ch`). The format is in
[world-pack.md](../specs/world-pack.md), the rules of quests in [quests.md](../specs/quests.md), the
design in [world.md](../architecture/world.md). Check every change with:

```bash
pnpm omp world validate packs/world-ch --seeds 200
pnpm omp world coverage packs/world-ch
pnpm sim            # world targets: every quest finishes, learning per minute ≥ 0.8 of the feed
```

## What goes where

| You want | Write | File in the village |
|---|---|---|
| A new building | a place with its map (ASCII rows, `asciiMap`), a door on the region map | `village.ts` |
| Somewhere to help | a station: a marker letter in the place's map rows that `asciiMap` turns into a `station` object, plus its definition (optional person) | `village.ts` |
| A person | an NPC with names, a look (avatar layers) and a greeting | `village.ts`, `people.ts` |
| A thing | an item (icon, price in rappen, where it is sold, edible or decor) | `items.ts` |
| Making something | a recipe: inputs, output, station | `items.ts` |
| A task told by the world | a situation: a generator for one skill, at one station | `situations/` |
| A story | a quest template: giver, school years, steps, reward | `quests.ts` |

Every text is a message key with five locales in one row (`messages({key: [de, fr, it, en, rm]})`).
German without ß; French with a narrow no-break space before ? ! ; and inside « », a no-break space
before :.

## Situations

A situation asks a skill of a subject pack the way a person at a station would: Ruedi at the till
asks for the price of two things, Anna at the field asks for carrots in bunches. Rules:

- **Same skill, same difficulty.** Copy the number ranges and the `b` of each level from the skill's
  generator in the subject pack: the world picks the situation level whose `b` is nearest to the level
  the engine chose, and the attempt is recorded under the engine's generator.
- **The full generator contract:** `check`, typical mistakes with feedback, two or three hints and
  worked steps whose last step states the answer; facts also get `fact`. Reuse the subject pack's bug
  tags where one fits.
- **The interaction only helps typing.** `pay` shows coins and notes, `pick` a basket, `weigh`,
  `pour` and `measure` steppers. The answer is still typed or tapped into the normal box and checked
  by the normal checker; the keyboard always works.
- **Money** is counted in rappen in the data and shown as "Fr. 3.50" (or "Fr. 8.–") through
  messages; prices are multiples of 5 rappen.
- Keep pick counts small (a basket of 100 carrots is no fun); split bigger numbers into bunches.

## Quest templates

A quest is a short story of 2–6 steps for a range of school years. Steps:

- `task`: help at a station. The engine chooses what is practised; the step says only what happens
  ("Zuerst kommen die Packungen ins Regal."), never which numbers or which operation. A step asks
  `problems` problems (1–3, default 2) and may give things after the last one.
- `activity`: put steps in order or match pairs (hand washing, waste sorting). Not graded.
- `make`: a recipe at its station, with the things gathered before.
- `give`: hand things to a person.

The validator follows the things through the quest: every `make` and `give` needs them from an earlier
step or the start. Good templates:

- have a reason a child understands (Grosi's birthday, the class picnic, a flat bicycle tyre);
- use places of the whole village and more than one person;
- now and then are about sustainability (repair, local food, saving water, sorting waste, bees);
- never set a time limit, compare students or take anything away.

The reward is 100–400 rappen, sometimes with a thing for the room or to eat.
