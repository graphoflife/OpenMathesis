/**
 * world-ch: the first-party world (phase W1: the village). Design:
 * docs/architecture/world.md; format: docs/specs/world-pack.md.
 */
import { mergeMessages } from '@openmathesis/pack-sdk'
import { defineWorld } from '@openmathesis/world'
import { ITEMS, RECIPES } from './items.ts'
import { PEOPLE_MESSAGES } from './people.ts'
import { QUEST_MESSAGES, QUESTS } from './quests.ts'
import { SITUATION_MESSAGES, SITUATIONS } from './situations/index.ts'
import { TILES } from './tiles.ts'
import { NPCS, PLACES, REGIONS, STATIONS } from './village.ts'

export const worldPack = defineWorld({
  kind: 'world',
  id: 'world-ch',
  version: '0.1.0',
  names: {
    'de-CH': 'Mathesis-Welt',
    'fr-CH': 'Monde Mathesis',
    'it-CH': 'Mondo Mathesis',
    en: 'Mathesis World',
    rm: 'Mund Mathesis',
  },
  tiles: TILES,
  regions: REGIONS,
  places: PLACES,
  stations: STATIONS,
  npcs: NPCS,
  items: ITEMS,
  recipes: RECIPES,
  situations: SITUATIONS,
  quests: QUESTS,
  messages: mergeMessages(PEOPLE_MESSAGES, QUEST_MESSAGES, SITUATION_MESSAGES),
})

export default worldPack
