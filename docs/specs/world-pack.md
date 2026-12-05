# World packs

A world pack adds a part of the world: regions with maps, places, stations, people, things, recipes,
situations and quest templates. Design: [architecture/world.md](../architecture/world.md). Types:
`packages/world/src/types.ts`; validator: `validateWorld` in the same package, run by
`omp world validate`. The first-party world is `packs/world-ch` (the village).

Everything is plain JSON apart from the situations, which are generators
([problem-contract.md](problem-contract.md)) with a little more. A world pack only adds: ids are
namespaced by convention (`village.bakery`, `village.bakery.table`), and two packs never define the
same id.

## The pack

```ts
defineWorld({
  kind: 'world',
  id: 'world-ch', version: '0.1.0',
  names: LocalizedText,
  tiles: TileDef[],        // what the maps are made of
  regions: RegionDef[],    // outdoor maps
  places: PlaceDef[],      // buildings and areas with an inside map
  stations: StationDef[],  // spots where tasks happen
  npcs: NpcDef[],          // people and animals
  items: ItemDef[],        // things
  recipes: RecipeDef[],    // things made from things
  situations: SituationDef[],
  quests: QuestTemplate[],
  messages: Messages,      // all texts, five locales (keys used by the definitions)
})
```

Texts in definitions are message keys (`MsgRef`: `{ key, args? }`) or `LocalizedText` for names.

## Tiles

`TileDef = { id, walkable, look }`. `look` names one of the renderer's drawn tile styles
(`grass`, `path`, `water`, `sand`, `floor-wood`, `floor-tile`, `wall`, `roof-red`, `roof-blue`,
`roof-green`, `tree`, `hedge`, `flowers`, `fence`, `field`, `counter`, `door`, `rug`): the renderer draws
them with the design tokens, so a world follows the theme and needs no picture files. Packs may later
add SVG tiles (sanitized as in theme packs).

## Maps (Tiled JSON)

Every region and every place has a map in the JSON format of the Tiled map editor (`.tmj`), the subset
below. Authors may draw maps in Tiled or write them as text with `asciiMap` (pack SDK of the world),
which produces the same JSON.

```ts
TiledMap = {
  type: 'map', orientation: 'orthogonal', infinite: false,
  width, height,               // in tiles
  tilewidth: 32, tileheight: 32,
  tilesets: [{ firstgid: 1, name: 'omp-tiles' }],   // gid = firstgid + index in the pack's tiles
  layers: [
    { type: 'tilelayer', name: 'ground', width, height, data: number[] },  // row by row, 0 = empty
    { type: 'tilelayer', name: 'things', … },        // optional: trees, counters, drawn above ground
    { type: 'objectgroup', name: 'objects', objects: TiledObject[] },
  ],
}
TiledObject = { id, name, type, x, y, width: 32, height: 32, properties?: [{ name, type: 'string', value }] }
```

A cell is walkable when every tile on it is walkable. Object types (`x`, `y` in pixels, the top-left
corner of a tile):

| `type` | Meaning | Properties |
|---|---|---|
| `spawn` | Where a student appears in a region | |
| `door` | Entrance of a place (on a region map) | `place` |
| `exit` | Way out of a place (on its map) | |
| `station` | A station's spot | `station` |
| `npc` | Where a person stands | `npc` |

## Regions, places, stations

```ts
RegionDef  = { id, names, years: [from, to], map: TiledMap }
PlaceDef   = { id, region, names, icon, map: TiledMap, lp21?: string[] }
StationDef = { id, place, names, npc?: string, tags: string[] }
```

`tags` say what happens at a station (`till`, `scales`, `oven`, `field`, `shelf`, `board`, `sink`): the
quest templates and the generic frames use them. Every place has at least one station; the school has
a station with the tag `board`, where any skill can be asked (generic frame).

## People and things

```ts
NpcDef  = { id, names, look?: AvatarSpec, locale?: Locale, greeting: MsgRef }
ItemDef = { id, names, icon, price: number /* rappen */, unit?: 'piece' | 'kg' | 'g' | 'l' | 'dl',
            tags: string[], sold?: string[] /* places */, edible?: boolean, decor?: boolean }
RecipeDef = { id, station, inputs: { item, count }[], output: { item, count } }
```

`look` is the avatar description of phase 7 (`AvatarSpec` of `pack-themes-default`; default: made
from the npc's id with `avatarFromSeed`), so people are drawn with the same figure as students. `icon` is one of the world's item icons (`apple`, `carrot`, `egg`, `flour`, `bread`, `cake`,
`coin`, `bowl`, `jug`, `milk`, `cheese`, `toothbrush`, `book`, `ball`, `flower`, `chair`, `lamp`,
`plant`, `poster`, `sticker`, `ticket`, `box`). Decor items can be placed in the student's room; edible
ones can be eaten (a short animation, never a need).

## Situations

A situation is a generator for one skill of an installed subject pack, framed for a station:

```ts
defineSituation({
  id: 'village.till.change',
  skill: 'num.sub100.cross',          // a skill of a subject pack
  station: 'village.shop.till',
  interaction: 'pay',                  // how the world asks, see below
  levels: [{ b: -0.4, … }, …],         // as a generator's levels: b in logits relative to the skill
  generate(level, rng), answer, bugs?, render, explain, hints?, feedback?,  // the generator contract
})
```

It follows the generator contract fully (plain JSON data, pure `render` and `explain`, every text in
five locales) and is validated like a generator. The `b` of its levels says how hard each level is,
so the world can match it to the level the learning engine chose (see [quests.md](quests.md)).

**Interactions.** The answer is always checked by the normal answer checker; the interaction is the
world's way of entering it, next to the usual input (keyboard, keypad), which stays:

| `interaction` | Answer kind | Shown |
|---|---|---|
| `type` | any | Only the usual input (default). |
| `pick` | number | Things to tap into a basket; the count goes into the answer box. |
| `pay` | number (francs) | Coins and notes to tap; the sum goes into the answer box. |
| `weigh`, `pour`, `measure` | number | A scale, a jug or a ruler with − / + buttons; the value goes into the box. |
| `choose` | choice | The options as pictures of the things (containers, offers). |

`order` and `match` (steps of brushing teeth, waste into bins) are **activities** of quest templates
(not graded, no skill) until a subject has a skill for them.

## Quest templates

```ts
QuestTemplate = {
  id, years: [from, to], giver: npcId,
  title: MsgRef, intro: MsgRef, thanks: MsgRef,
  steps: QuestStep[],                       // 2–6
  reward: { money: number /* rappen */, items?: { item, count }[] },
}
QuestStep =
  | { kind: 'task', station, say: MsgRef, gives?: { item, count } }    // a learning task
  | { kind: 'activity', station, say: MsgRef, activity: Activity }     // order / match, not graded
  | { kind: 'make', recipe, say: MsgRef }                              // needs the recipe's inputs
  | { kind: 'give', npc, item, count, say: MsgRef }                   // bring a thing to a person
Activity = { type: 'order', items: MsgRef[] /* in the right order */ }
         | { type: 'match', pairs: { left: MsgRef, right: MsgRef }[] }
```

The skill of a `task` is not written in the template: the quest director binds it when the step is
reached ([quests.md](quests.md)). A template only says where and in which story.

## What `validateWorld` checks

Errors:

- ids unique across the pack and namespaced (contain a dot, lowercase); every reference resolves
  (place → region, station → place, npc of a station, items of recipes, steps and rewards, recipes of
  steps, givers);
- maps: the Tiled subset above, data length `width × height`, gids in range; every region has a spawn;
  every place has a door on its region's map and an exit on its own map; every station and npc of the
  place has an object on the place's map; **every station is reachable on foot** from the exit (and
  every door from the spawn);
- every template: 2–6 steps, every `make` step's inputs are given by earlier steps, every `give`
  step's item too; years within 1–9;
- texts: every message key used exists in all five locales, no "ß", no "TODO";
- situations: their skill exists in an installed subject pack and their station exists; then the
  generator checks of `omp validate` (seeds, determinism, answers, bugs, steps, five locales);
- sizes: at most 200 × 200 tiles per map, 2000 objects of each kind.

Warnings: a template whose stations have no situation and no `board` (every task is a generic frame);
a place without `lp21` codes.

**Coverage report** (`omp world coverage`): for every skill of the installed subject packs, the native
situations that teach it, or "generic" (reachable through a generic frame only). Every practicable
skill is reachable: the school's board takes any skill.
