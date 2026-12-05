/**
 * World pack types (spec: docs/specs/world-pack.md). Everything is plain JSON
 * except the situations, which are generators with a station.
 */
import type { Locale, LocalizedText } from '@openmathesis/core'
import type { GeneratorDef, LevelDef, Messages } from '@openmathesis/pack-sdk'
import type { AvatarSpec } from '@openmathesis/pack-themes-default'

/** A message of the world pack, formatted with the pack's toolkit. */
export interface MsgRef {
  readonly key: string
  readonly args?: Readonly<Record<string, string | number>>
}

// Tiles and maps (a subset of Tiled JSON) ------------------------------------------------

export const TILE_LOOKS = [
  'grass',
  'path',
  'water',
  'sand',
  'floor-wood',
  'floor-tile',
  'wall',
  'roof-red',
  'roof-blue',
  'roof-green',
  'tree',
  'hedge',
  'flowers',
  'fence',
  'field',
  'counter',
  'door',
  'rug',
] as const
export type TileLook = (typeof TILE_LOOKS)[number]

export interface TileDef {
  readonly id: string
  readonly walkable: boolean
  readonly look: TileLook
}

export interface TiledProperty {
  readonly name: string
  readonly type: 'string'
  readonly value: string
}

export const OBJECT_TYPES = ['spawn', 'door', 'exit', 'station', 'npc'] as const
export type ObjectType = (typeof OBJECT_TYPES)[number]

export interface TiledObject {
  readonly id: number
  readonly name: string
  readonly type: ObjectType
  /** Pixels: the top-left corner of the object's tile. */
  readonly x: number
  readonly y: number
  readonly width: number
  readonly height: number
  readonly properties?: readonly TiledProperty[]
}

export interface TiledTileLayer {
  readonly type: 'tilelayer'
  readonly name: string
  readonly width: number
  readonly height: number
  /** Row by row; 0 is empty, otherwise `firstgid` + index in the pack's tiles. */
  readonly data: readonly number[]
}

export interface TiledObjectLayer {
  readonly type: 'objectgroup'
  readonly name: string
  readonly objects: readonly TiledObject[]
}

export interface TiledMap {
  readonly type: 'map'
  readonly orientation: 'orthogonal'
  readonly infinite: false
  readonly width: number
  readonly height: number
  readonly tilewidth: number
  readonly tileheight: number
  readonly tilesets: readonly { readonly firstgid: number; readonly name: string }[]
  readonly layers: readonly (TiledTileLayer | TiledObjectLayer)[]
}

// The world ---------------------------------------------------------------------------------

export interface RegionDef {
  readonly id: string
  readonly names: LocalizedText
  readonly years: readonly [number, number]
  readonly map: TiledMap
}

export interface PlaceDef {
  readonly id: string
  readonly region: string
  readonly names: LocalizedText
  readonly icon: ItemIcon | PlaceIcon
  readonly map: TiledMap
  /** LP21 competences practised here (the coverage view). */
  readonly lp21?: readonly string[]
  /** The student's own home: their room shows the board and decor. */
  readonly home?: boolean
}

export const PLACE_ICONS = ['house', 'shop', 'bakery', 'farm', 'school', 'playground'] as const
export type PlaceIcon = (typeof PLACE_ICONS)[number]

export interface StationDef {
  readonly id: string
  readonly place: string
  readonly names: LocalizedText
  readonly npc?: string
  /** What happens here: till, scales, oven, field, shelf, board, sink, … */
  readonly tags: readonly string[]
}

export interface NpcDef {
  readonly id: string
  readonly names: LocalizedText
  /** Default: `avatarFromSeed(id)`. */
  readonly look?: AvatarSpec
  readonly locale?: Locale
  readonly greeting: MsgRef
}

export const ITEM_ICONS = [
  'apple',
  'carrot',
  'egg',
  'flour',
  'sugar',
  'butter',
  'bread',
  'cake',
  'cookie',
  'coin',
  'bowl',
  'jug',
  'milk',
  'cheese',
  'toothbrush',
  'book',
  'ball',
  'flower',
  'chair',
  'lamp',
  'plant',
  'poster',
  'sticker',
  'ticket',
  'box',
  'seed',
  'basket',
  'pencil',
] as const
export type ItemIcon = (typeof ITEM_ICONS)[number]

export const ITEM_UNITS = ['piece', 'kg', 'g', 'l', 'dl'] as const
export type ItemUnit = (typeof ITEM_UNITS)[number]

export interface ItemDef {
  readonly id: string
  readonly names: LocalizedText
  readonly icon: ItemIcon
  /** Rappen. */
  readonly price: number
  readonly unit?: ItemUnit
  readonly tags: readonly string[]
  /** Places that sell it. */
  readonly sold?: readonly string[]
  readonly edible?: boolean
  /** Can be placed in the student's room. */
  readonly decor?: boolean
}

export interface ItemCount {
  readonly item: string
  readonly count: number
}

export interface RecipeDef {
  readonly id: string
  readonly station: string
  readonly inputs: readonly ItemCount[]
  readonly output: ItemCount
}

// Situations ------------------------------------------------------------------------------

export const INTERACTIONS = ['type', 'pick', 'pay', 'weigh', 'pour', 'measure', 'choose'] as const
export type Interaction = (typeof INTERACTIONS)[number]

/** A generator for a subject skill, framed for a station. */
export type SituationDef<Data = unknown, Level extends LevelDef = LevelDef> = GeneratorDef<
  Data,
  Level
> & {
  readonly station: string
  readonly interaction: Interaction
  /** For `pick`: the item shown to tap; for `weigh`/`pour`/`measure`: the unit. */
  readonly thing?: string
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export type AnySituation = SituationDef<any, any>

// Quests --------------------------------------------------------------------------------------

export type Activity =
  | { readonly type: 'order'; readonly items: readonly MsgRef[] }
  | {
      readonly type: 'match'
      readonly pairs: readonly { readonly left: MsgRef; readonly right: MsgRef }[]
    }

export type QuestStep =
  | {
      readonly kind: 'task'
      readonly station: string
      readonly say: MsgRef
      /** Problems asked at the station, 1–3; default `TASK_PROBLEMS`. */
      readonly problems?: number
      /** Given after the last problem. */
      readonly gives?: ItemCount
    }
  | {
      readonly kind: 'activity'
      readonly station: string
      readonly say: MsgRef
      readonly activity: Activity
    }
  | { readonly kind: 'make'; readonly recipe: string; readonly say: MsgRef }
  | {
      readonly kind: 'give'
      readonly npc: string
      readonly item: string
      readonly count: number
      readonly say: MsgRef
    }

export interface QuestTemplate {
  readonly id: string
  readonly years: readonly [number, number]
  readonly giver: string
  readonly title: MsgRef
  readonly intro: MsgRef
  readonly thanks: MsgRef
  readonly steps: readonly QuestStep[]
  readonly reward: { readonly money: number; readonly items?: readonly ItemCount[] }
}

// The pack ------------------------------------------------------------------------------------

export interface WorldPackDef {
  readonly kind: 'world'
  readonly id: string
  readonly version: string
  readonly names: LocalizedText
  readonly tiles: readonly TileDef[]
  readonly regions: readonly RegionDef[]
  readonly places: readonly PlaceDef[]
  readonly stations: readonly StationDef[]
  readonly npcs: readonly NpcDef[]
  readonly items: readonly ItemDef[]
  readonly recipes: readonly RecipeDef[]
  readonly situations: readonly AnySituation[]
  readonly quests: readonly QuestTemplate[]
  readonly messages: Messages
}

export function defineWorld(pack: WorldPackDef): WorldPackDef {
  return pack
}

export function defineSituation<Data, Level extends LevelDef = LevelDef>(
  situation: SituationDef<Data, Level>,
): SituationDef<Data, Level> {
  return situation
}
