/**
 * The installed world (phase W1): the first-party village, indexed, with a
 * toolkit that knows the world's messages and those of every content pack
 * (a situation's texts are the world's; a generic frame's are the subject's).
 */
import type { Locale } from '@openmathesis/core'
import {
  createToolkit,
  type AnyGenerator,
  type Messages,
  type Toolkit,
} from '@openmathesis/pack-sdk'
import { worldPack } from '@openmathesis/pack-world-ch'
import {
  cellOf,
  cleanWorldState,
  isWorldState,
  newWorldState,
  objectsOf,
  worldIndex,
  type WorldState,
} from '@openmathesis/world'
import { contentMessages, GENERATORS } from '../learning/packContent.ts'

export const WORLD = worldIndex([worldPack])

/** The region a new student starts in. */
export const START_REGION = 'village.region'

const MESSAGES: Messages = (() => {
  const base = contentMessages()
  return Object.fromEntries(
    Object.entries(base).map(([l, m]) => [l, { ...worldPack.messages[l as Locale], ...m }]),
  ) as unknown as Messages
})()

const toolkits = new Map<Locale, Toolkit>()

export function worldToolkit(locale: Locale): Toolkit {
  let t = toolkits.get(locale)
  if (!t) toolkits.set(locale, (t = createToolkit(locale, MESSAGES)))
  return t
}

/** The spawn cell of a region. */
export function spawnOf(region: string) {
  const map = WORLD.regions.get(region)?.map
  const spawn = map ? objectsOf(map, 'spawn')[0] : undefined
  return spawn ? cellOf(spawn) : { x: 1, y: 1 }
}

/** The stored state, checked and cleaned, or a fresh one at the village's spawn. */
export function loadWorldState(stored: unknown): WorldState {
  if (isWorldState(stored) && WORLD.regions.has(stored.region))
    return cleanWorldState(stored, WORLD.packs)
  return newWorldState(START_REGION, spawnOf(START_REGION))
}

/** The generator that asks a bound task: its situation, or the subject's generator. */
export function generatorOf(task: {
  readonly situation?: string
  readonly generator: string
}): AnyGenerator | undefined {
  return task.situation ? WORLD.situations.get(task.situation) : GENERATORS.get(task.generator)
}
