/**
 * The quest director (spec: docs/specs/quests.md sections 1–4): which quests
 * the board offers, and which skill a task step asks. Every task is the
 * scheduler's `nextItem`, as in the feed; a native situation of the step's
 * station asks it when there is one for the skill, otherwise a generic frame.
 */
import { createRng, type Rng } from '@openmathesis/core'
import {
  nextItem,
  type Choice,
  type Curriculum,
  type EngineContext,
  type LearnerState,
  type SessionState,
} from '@openmathesis/engine'
import type { LevelDef } from '@openmathesis/pack-sdk'
import type { BoundTask, WorldState } from './state.ts'
import type {
  AnySituation,
  ItemDef,
  NpcDef,
  PlaceDef,
  QuestStep,
  QuestTemplate,
  RecipeDef,
  RegionDef,
  StationDef,
  TileDef,
  WorldPackDef,
} from './types.ts'

/** The installed world packs, indexed. Ids are unique across packs (the validator checks it). */
export interface WorldIndex {
  readonly packs: readonly WorldPackDef[]
  /** The tiles a region's or place's map uses: those of its own pack. */
  readonly mapTiles: ReadonlyMap<string, readonly TileDef[]>
  readonly regions: ReadonlyMap<string, RegionDef>
  readonly places: ReadonlyMap<string, PlaceDef>
  readonly stations: ReadonlyMap<string, StationDef>
  readonly npcs: ReadonlyMap<string, NpcDef>
  readonly items: ReadonlyMap<string, ItemDef>
  readonly recipes: ReadonlyMap<string, RecipeDef>
  readonly situations: ReadonlyMap<string, AnySituation>
  readonly quests: ReadonlyMap<string, QuestTemplate>
  /** Where each npc stands: their station's place (or the place of a quest they give). */
  readonly npcPlace: ReadonlyMap<string, string>
}

const byId = <T extends { readonly id: string }>(lists: readonly (readonly T[])[]) =>
  new Map(lists.flat().map((x) => [x.id, x] as const))

/** Indexes the packs. A map's gids refer to the tiles of its own pack (`mapTiles`). */
export function worldIndex(packs: readonly WorldPackDef[]): WorldIndex {
  const stations = byId(packs.map((p) => p.stations))
  const npcPlace = new Map<string, string>()
  for (const s of stations.values()) if (s.npc) npcPlace.set(s.npc, s.place)
  const mapTiles = new Map<string, readonly TileDef[]>()
  for (const p of packs) for (const m of [...p.regions, ...p.places]) mapTiles.set(m.id, p.tiles)
  return {
    packs,
    mapTiles,
    regions: byId(packs.map((p) => p.regions)),
    places: byId(packs.map((p) => p.places)),
    stations,
    npcs: byId(packs.map((p) => p.npcs)),
    items: byId(packs.map((p) => p.items)),
    recipes: byId(packs.map((p) => p.recipes)),
    situations: byId(packs.map((p) => p.situations)),
    quests: byId(packs.map((p) => p.quests)),
    npcPlace,
  }
}

/** The places a template's steps happen in (for "not visited lately" and the quest log). */
export function templatePlaces(world: WorldIndex, t: QuestTemplate): string[] {
  const places = new Set<string>()
  const giver = world.npcPlace.get(t.giver)
  if (giver) places.add(giver)
  for (const s of t.steps) {
    const p = stepPlace(world, s)
    if (p) places.add(p)
  }
  return [...places]
}

/** Where a step happens. */
export function stepPlace(world: WorldIndex, s: QuestStep): string | undefined {
  switch (s.kind) {
    case 'task':
    case 'activity':
      return world.stations.get(s.station)?.place
    case 'make':
      return world.stations.get(world.recipes.get(s.recipe)?.station ?? '')?.place
    case 'give':
      return world.npcPlace.get(s.npc)
  }
}

/** The region of a template: where its giver stands. */
export function templateRegion(world: WorldIndex, t: QuestTemplate): string | undefined {
  const place = world.npcPlace.get(t.giver)
  return place ? world.places.get(place)?.region : undefined
}

/** How many offers the board shows. */
export const OFFERS = 3

/**
 * Skills the scheduler would likely pick now: `nextItem` with a few seeds.
 * Used only to weigh the offers, so a template whose stations teach these
 * skills natively comes up more often.
 */
export function likelySkills(
  curriculum: Curriculum,
  learner: LearnerState,
  session: SessionState,
  ctx: EngineContext,
  tries = 6,
): Set<string> {
  const skills = new Set<string>()
  for (let i = 0; i < tries; i++) {
    const c = nextItem(curriculum, learner, session, ctx, createRng(`likely:${ctx.day}:${i}`))
    if (c) skills.add(c.skill)
  }
  return skills
}

/** True if the template's years fit the student (free profiles: every template). */
/** A quest fits the school year; every quest fits a profile without one. */
export const fitsYear = (t: QuestTemplate, schoolYear: number | undefined): boolean =>
  schoolYear === undefined || (schoolYear >= t.years[0] && schoolYear <= t.years[1])

/**
 * Two or three offers for the quest board (quests.md section 2). Stable for
 * the same day and number of quests done, so the board does not change while
 * the student walks around.
 */
export function offerQuests(
  world: WorldIndex,
  state: WorldState,
  ctx: EngineContext,
  likely: ReadonlySet<string>,
): QuestTemplate[] {
  const done = Object.values(state.done).reduce((a, b) => a + b, 0)
  const rng = createRng(`offer:${ctx.day}:${done}`)
  let pool = [...world.quests.values()].filter(
    (t) =>
      fitsYear(t, ctx.schoolYear) &&
      templateRegion(world, t) === state.region &&
      !state.recent.includes(t.id),
  )
  // Few templates left (a small world): allow recent ones again rather than an empty board.
  if (pool.length < OFFERS)
    pool = [...world.quests.values()].filter(
      (t) => fitsYear(t, ctx.schoolYear) && templateRegion(world, t) === state.region,
    )
  const weight = (t: QuestTemplate) => {
    let w = 1
    for (const s of t.steps) {
      if (s.kind !== 'task') continue
      if (
        [...world.situations.values()].some((x) => x.station === s.station && likely.has(x.skill))
      )
        w += 2
    }
    if (templatePlaces(world, t).every((p) => !state.visited.includes(p))) w += 1
    return w
  }
  const offers: QuestTemplate[] = []
  while (offers.length < OFFERS && pool.length) {
    const t = rng.weighted(pool.map((x) => [x, weight(x)] as const))
    offers.push(t)
    pool = pool.filter((x) => x !== t)
  }
  return offers
}

/** The seed of a quest started from the board. */
export const questSeed = (profileId: string, day: number, done: number): string =>
  `${profileId}:${day}:${done}`

/** The seed of a quest from a teacher's code (quests.md section 8). */
export const sharedSeed = (seed: number, policy: 'same' | 'own', profileId: string): string =>
  policy === 'same' ? `q${seed}` : `q${seed}:${profileId}`

/** The RNG for binding a step's task. */
export const bindRng = (seed: string, step: number, n: number): Rng =>
  createRng(`quest:${seed}:${step}:${n}`)

/** The instance seed of a step's problem. */
export const taskSeed = (seed: string, step: number, n: number): string =>
  `quest:${seed}:${step}:${n}`

/**
 * The level of a situation nearest in difficulty to a generator level (`b`
 * offsets of both, in logits relative to the skill; ties go to the easier).
 */
export function nearestLevel(levels: readonly LevelDef[], b: number): number {
  let best = 0
  levels.forEach((l, i) => {
    const d = Math.abs(l.b - b)
    const bestD = Math.abs(levels[best]!.b - b)
    if (d < bestD - 1e-9) best = i
  })
  return best
}

/** The native situation of a station for a skill, if any (the first by id). */
export function situationFor(
  world: WorldIndex,
  station: string,
  skill: string,
): AnySituation | undefined {
  return [...world.situations.values()]
    .filter((s) => s.station === station && s.skill === skill)
    .sort((a, b) => (a.id < b.id ? -1 : 1))[0]
}

/**
 * Binds a task step to the skill the scheduler picks now (quests.md
 * section 4). Undefined when nothing is practicable: the step is a visit.
 */
export function bindTask(
  world: WorldIndex,
  curriculum: Curriculum,
  learner: LearnerState,
  session: SessionState,
  ctx: EngineContext,
  quest: { readonly seed: string; readonly step: number },
  station: string,
  n = 0,
): BoundTask | undefined {
  const choice: Choice | undefined = nextItem(
    curriculum,
    learner,
    session,
    ctx,
    bindRng(quest.seed, quest.step, n),
  )
  if (!choice) return undefined
  const base = {
    skill: choice.skill,
    generator: choice.generator,
    level: choice.level,
    slot: choice.slot,
    reason: choice.reason,
    p: choice.p,
    n,
  }
  const situation = situationFor(world, station, choice.skill)
  if (!situation) return base
  const b = curriculum.generators.get(choice.generator)?.levels[choice.level]?.b ?? 0
  return {
    ...base,
    situation: situation.id,
    situationLevel: nearestLevel(situation.levels as readonly LevelDef[], b),
  }
}

/** The person who asks at a station: its npc, else the quest's giver. */
export function askerOf(
  world: WorldIndex,
  station: string,
  template: QuestTemplate,
): NpcDef | undefined {
  const id = world.stations.get(station)?.npc ?? template.giver
  return world.npcs.get(id)
}
