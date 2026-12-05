/**
 * The structural checks of a world pack (spec: docs/specs/world-pack.md,
 * "What validateWorld checks"). The situations' generator checks (seeds,
 * answers, five locales) run in `omp world validate`, which calls the pack
 * validator on them. Also: the coverage report.
 */
import { LOCALES } from '@openmathesis/core'
import type { PackDef } from '@openmathesis/pack-sdk'
import { worldIndex } from './director.ts'
import { MAX_TASK_PROBLEMS } from './state.ts'
import {
  approachCells,
  cellKey,
  cellOf,
  isWalkable,
  objectsOf,
  propertyOf,
  reachable,
  tileLayers,
} from './map.ts'
import {
  INTERACTIONS,
  ITEM_ICONS,
  ITEM_UNITS,
  OBJECT_TYPES,
  PLACE_ICONS,
  TILE_LOOKS,
  type MsgRef,
  type TiledMap,
  type TileDef,
  type WorldPackDef,
} from './types.ts'

export interface WorldIssue {
  readonly level: 'error' | 'warning'
  readonly where: string
  readonly message: string
}

export const WORLD_LIMITS = { mapCells: 200, objects: 2000 } as const

const ID = /^[a-z][a-z0-9-]*(\.[a-z0-9][a-z0-9-]*)+$/

export function validateWorld(
  world: WorldPackDef,
  /** The subject packs installed with it (skills of situations must exist there). */
  subjects: readonly Pick<PackDef, 'skills'>[],
  /** Other world packs installed with it (references may point there; ids must not clash). */
  others: readonly WorldPackDef[] = [],
): WorldIssue[] {
  const issues: WorldIssue[] = []
  const error = (where: string, message: string) => issues.push({ level: 'error', where, message })
  const warn = (where: string, message: string) => issues.push({ level: 'warning', where, message })
  const index = worldIndex([world, ...others])

  if (world.kind !== 'world') error('pack', 'kind must be "world"')
  if (!/^[a-z][a-z0-9-]{1,39}$/.test(world.id))
    error('pack', 'id: lowercase letters, digits, hyphens')
  if (!/^\d+\.\d+\.\d+$/.test(world.version)) error('pack', 'version must be x.y.z')

  // Ids: namespaced, unique within the pack and against the other packs.
  const seen = new Set<string>()
  const taken = new Set(
    others.flatMap((o) =>
      [o.tiles, o.regions, o.places, o.stations, o.npcs, o.items, o.recipes, o.situations, o.quests]
        .flat()
        .map((x) => x.id),
    ),
  )
  const lists = {
    region: world.regions,
    place: world.places,
    station: world.stations,
    npc: world.npcs,
    item: world.items,
    recipe: world.recipes,
    situation: world.situations,
    quest: world.quests,
  } as const
  for (const [kind, list] of Object.entries(lists)) {
    for (const x of list as readonly { id: string }[]) {
      if (!ID.test(x.id)) error(`${kind} ${x.id}`, 'id must be lowercase and namespaced (a.b)')
      if (seen.has(x.id)) error(`${kind} ${x.id}`, 'id used twice')
      if (taken.has(x.id)) error(`${kind} ${x.id}`, 'id used by another world pack')
      seen.add(x.id)
    }
  }
  const tileIds = new Set<string>()
  for (const t of world.tiles) {
    if (tileIds.has(t.id)) error(`tile ${t.id}`, 'id used twice')
    tileIds.add(t.id)
    if (!(TILE_LOOKS as readonly string[]).includes(t.look))
      error(`tile ${t.id}`, `unknown look ${t.look}`)
  }

  // Maps.
  const checkMap = (where: string, map: TiledMap) => {
    if (map.type !== 'map' || map.orientation !== 'orthogonal' || map.infinite !== false)
      error(where, 'map must be an orthogonal, finite Tiled map')
    if (
      map.width < 1 ||
      map.height < 1 ||
      map.width > WORLD_LIMITS.mapCells ||
      map.height > WORLD_LIMITS.mapCells
    )
      error(where, `map size 1–${WORLD_LIMITS.mapCells} tiles per side`)
    if (map.tilesets.length !== 1 || map.tilesets[0]!.firstgid !== 1)
      error(where, 'one tileset with firstgid 1 (the pack tiles)')
    const layers = tileLayers(map)
    if (!layers.length) error(where, 'no tile layer')
    for (const l of layers) {
      if (l.data.length !== map.width * map.height) error(where, `layer ${l.name}: data length`)
      if (l.data.some((g) => !Number.isInteger(g) || g < 0 || g > world.tiles.length))
        error(where, `layer ${l.name}: tile number out of range`)
    }
    const objects = map.layers.flatMap((l) => (l.type === 'objectgroup' ? l.objects : []))
    if (objects.length > WORLD_LIMITS.objects) error(where, 'too many objects')
    for (const o of objects) {
      if (!(OBJECT_TYPES as readonly string[]).includes(o.type))
        error(where, `unknown object type ${o.type}`)
      const c = cellOf(o)
      if (c.x < 0 || c.y < 0 || c.x >= map.width || c.y >= map.height)
        error(where, `object ${o.name} outside the map`)
    }
  }

  const tiles: readonly TileDef[] = world.tiles
  for (const r of world.regions) {
    checkMap(`region ${r.id}`, r.map)
    if (r.years[0] < 1 || r.years[1] > 9 || r.years[0] > r.years[1])
      error(`region ${r.id}`, 'years within 1–9')
    const spawn = objectsOf(r.map, 'spawn')[0]
    if (!spawn) {
      error(`region ${r.id}`, 'no spawn')
      continue
    }
    if (!isWalkable(r.map, tiles, cellOf(spawn))) error(`region ${r.id}`, 'spawn is not walkable')
    const reach = reachable(r.map, tiles, cellOf(spawn))
    for (const d of objectsOf(r.map, 'door')) {
      const place = propertyOf(d, 'place')
      if (!place || !index.places.has(place))
        error(`region ${r.id}`, `door to unknown place ${place}`)
      if (!reach.has(cellKey(cellOf(d))))
        error(`region ${r.id}`, `door to ${place} cannot be reached from the spawn`)
    }
  }
  for (const p of world.places) {
    const where = `place ${p.id}`
    checkMap(where, p.map)
    if (!index.regions.has(p.region)) error(where, `unknown region ${p.region}`)
    if (![...ITEM_ICONS, ...PLACE_ICONS].includes(p.icon)) error(where, `unknown icon ${p.icon}`)
    if (!p.lp21?.length) warn(where, 'no LP21 codes')
    const region = index.regions.get(p.region)
    if (region && !objectsOf(region.map, 'door', p.id).length)
      error(where, 'no door on the region map')
    const exit = objectsOf(p.map, 'exit')[0]
    if (!exit) {
      error(where, 'no exit')
      continue
    }
    const reach = reachable(p.map, tiles, cellOf(exit))
    const reachableTarget = (c: { x: number; y: number }) =>
      approachCells(p.map, tiles, c).some((a) => reach.has(cellKey(a)))
    const stations = world.stations.filter((s) => s.place === p.id)
    if (!stations.length) error(where, 'no station')
    for (const s of stations) {
      const o = objectsOf(p.map, 'station', s.id)[0]
      if (!o) error(where, `station ${s.id} has no object on the map`)
      else if (!reachableTarget(cellOf(o)))
        error(where, `station ${s.id} cannot be reached from the exit`)
    }
    for (const o of objectsOf(p.map, 'npc')) {
      const npc = propertyOf(o, 'npc')
      if (!npc || !index.npcs.has(npc)) error(where, `unknown npc ${npc}`)
      else if (!reachableTarget(cellOf(o)))
        error(where, `npc ${npc} cannot be reached from the exit`)
    }
    for (const o of objectsOf(p.map, 'station')) {
      const st = propertyOf(o, 'station')
      if (!st || index.stations.get(st)?.place !== p.id)
        error(where, `object for unknown station ${st}`)
    }
  }

  // References.
  for (const s of world.stations) {
    if (!index.places.has(s.place)) error(`station ${s.id}`, `unknown place ${s.place}`)
    if (s.npc && !index.npcs.has(s.npc)) error(`station ${s.id}`, `unknown npc ${s.npc}`)
    if (!s.tags.length) error(`station ${s.id}`, 'no tags')
  }
  for (const i of world.items) {
    if (!(ITEM_ICONS as readonly string[]).includes(i.icon))
      error(`item ${i.id}`, `unknown icon ${i.icon}`)
    if (!Number.isInteger(i.price) || i.price < 0) error(`item ${i.id}`, 'price in whole rappen')
    if (i.unit && !(ITEM_UNITS as readonly string[]).includes(i.unit))
      error(`item ${i.id}`, `unknown unit ${i.unit}`)
    for (const p of i.sold ?? [])
      if (!index.places.has(p)) error(`item ${i.id}`, `sold at unknown place ${p}`)
  }
  const itemRef = (where: string, id: string, count: number) => {
    if (!index.items.has(id)) error(where, `unknown item ${id}`)
    if (!Number.isInteger(count) || count < 1) error(where, 'count must be a positive whole number')
  }
  for (const r of world.recipes) {
    if (!index.stations.has(r.station)) error(`recipe ${r.id}`, `unknown station ${r.station}`)
    for (const i of r.inputs) itemRef(`recipe ${r.id}`, i.item, i.count)
    itemRef(`recipe ${r.id}`, r.output.item, r.output.count)
  }
  const skills = new Set(subjects.flatMap((p) => p.skills.map((s) => s.id)))
  for (const s of world.situations) {
    if (!skills.has(s.skill)) error(`situation ${s.id}`, `unknown skill ${s.skill}`)
    if (!index.stations.has(s.station)) error(`situation ${s.id}`, `unknown station ${s.station}`)
    if (!(INTERACTIONS as readonly string[]).includes(s.interaction))
      error(`situation ${s.id}`, `unknown interaction ${s.interaction}`)
  }

  // Quest templates: steps resolve, things are there when needed.
  for (const q of world.quests) {
    const where = `quest ${q.id}`
    if (!index.npcs.has(q.giver)) error(where, `unknown giver ${q.giver}`)
    else if (!index.npcPlace.has(q.giver)) error(where, `the giver ${q.giver} stands at no station`)
    if (q.years[0] < 1 || q.years[1] > 9 || q.years[0] > q.years[1])
      error(where, 'years within 1–9')
    if (q.steps.length < 2 || q.steps.length > 6) error(where, '2–6 steps')
    if (!Number.isInteger(q.reward.money) || q.reward.money < 0)
      error(where, 'reward in whole rappen')
    for (const i of q.reward.items ?? []) itemRef(where, i.item, i.count)
    const have = new Map<string, number>()
    let native = false
    q.steps.forEach((s, n) => {
      const at = `${where} step ${n + 1}`
      switch (s.kind) {
        case 'task':
        case 'activity': {
          const st = index.stations.get(s.station)
          if (!st) error(at, `unknown station ${s.station}`)
          if (s.kind === 'task') {
            if (st?.tags.includes('board') || world.situations.some((x) => x.station === s.station))
              native = true
            if (
              s.problems !== undefined &&
              (!Number.isInteger(s.problems) || s.problems < 1 || s.problems > MAX_TASK_PROBLEMS)
            )
              error(at, `problems must be 1–${MAX_TASK_PROBLEMS}`)
            if (s.gives) {
              itemRef(at, s.gives.item, s.gives.count)
              have.set(s.gives.item, (have.get(s.gives.item) ?? 0) + s.gives.count)
            }
          } else {
            const a = s.activity
            if (a.type === 'order' && a.items.length < 2)
              error(at, 'an order activity needs 2 or more items')
            if (a.type === 'match' && a.pairs.length < 2)
              error(at, 'a match activity needs 2 or more pairs')
          }
          break
        }
        case 'make': {
          const r = index.recipes.get(s.recipe)
          if (!r) {
            error(at, `unknown recipe ${s.recipe}`)
            break
          }
          for (const i of r.inputs) {
            if ((have.get(i.item) ?? 0) < i.count)
              error(at, `needs ${i.count} × ${i.item}, which earlier steps do not give`)
            have.set(i.item, (have.get(i.item) ?? 0) - i.count)
          }
          have.set(r.output.item, (have.get(r.output.item) ?? 0) + r.output.count)
          break
        }
        case 'give':
          if (!index.npcs.has(s.npc)) error(at, `unknown npc ${s.npc}`)
          else if (!index.npcPlace.has(s.npc)) error(at, `${s.npc} stands at no station`)
          if ((have.get(s.item) ?? 0) < s.count)
            error(at, `gives ${s.count} × ${s.item}, which earlier steps do not give`)
          have.set(s.item, (have.get(s.item) ?? 0) - s.count)
          break
      }
    })
    if (!native)
      warn(
        where,
        'no station of this quest has a situation or a board: every task is a generic frame',
      )
  }

  // Texts.
  const refs: [string, MsgRef][] = []
  for (const n of world.npcs) refs.push([`npc ${n.id}`, n.greeting])
  for (const q of world.quests) {
    refs.push([`quest ${q.id}`, q.title], [`quest ${q.id}`, q.intro], [`quest ${q.id}`, q.thanks])
    for (const s of q.steps) {
      refs.push([`quest ${q.id}`, s.say])
      if (s.kind === 'activity') {
        const a = s.activity
        if (a.type === 'order') for (const i of a.items) refs.push([`quest ${q.id}`, i])
        else
          for (const p of a.pairs) refs.push([`quest ${q.id}`, p.left], [`quest ${q.id}`, p.right])
      }
    }
  }
  for (const [where, ref] of refs)
    for (const l of LOCALES)
      if (world.messages[l]?.[ref.key] === undefined)
        error(where, `message ${ref.key} missing in ${l}`)
  const named = [
    world,
    ...world.regions,
    ...world.places,
    ...world.stations,
    ...world.npcs,
    ...world.items,
  ]
  for (const x of named) {
    for (const l of LOCALES) {
      const name = x.names[l]
      if (!name) error(`${'id' in x ? x.id : 'pack'}`, `name missing in ${l}`)
    }
  }
  for (const l of LOCALES) {
    for (const [key, text] of Object.entries(world.messages[l] ?? {})) {
      if (/ß/.test(text)) error(`message ${key}`, `"ß" in ${l} (Swiss spelling: ss)`)
      if (/\bTODO\b/.test(text)) error(`message ${key}`, `TODO in ${l}`)
    }
    for (const x of named)
      if (/ß/.test(x.names[l] ?? '')) error(`name of ${'id' in x ? x.id : 'pack'}`, `"ß" in ${l}`)
  }
  return issues
}

/** For every skill with generators: the native situations that teach it ([] = generic frame only). */
export function worldCoverage(
  worlds: readonly WorldPackDef[],
  subjects: readonly PackDef[],
): { skill: string; subject: string; situations: string[] }[] {
  const situations = worlds.flatMap((w) => w.situations)
  return subjects.flatMap((p) =>
    p.skills
      .filter((s) => p.generators.some((g) => g.skill === s.id))
      .map((s) => ({
        skill: s.id,
        subject: p.subject,
        situations: situations.filter((x) => x.skill === s.id).map((x) => x.id),
      })),
  )
}

/** True if some installed world has a station where any skill can be asked (`board`). */
export const hasBoard = (worlds: readonly WorldPackDef[]): boolean =>
  worlds.some((w) => w.stations.some((s) => s.tags.includes('board')))
