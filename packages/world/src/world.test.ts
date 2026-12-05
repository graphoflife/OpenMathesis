import {
  curriculumFromPacks,
  newLearner,
  startSession,
  type EngineContext,
} from '@openmathesis/engine'
import { mathPack } from '@openmathesis/pack-math-ch'
import { describe, expect, it } from 'vitest'
import { bindTask, nearestLevel, offerQuests, templatePlaces, worldIndex } from './director.ts'
import { asciiMap, cellOf, findPath, isWalkable, objectsOf, reachable } from './map.ts'
import { newWorldState, reduceWorld, taskPay, type WorldState } from './state.ts'
import type { TileDef, WorldPackDef } from './types.ts'
import { validateWorld } from './validate.ts'

const TILES: TileDef[] = [
  { id: 'grass', walkable: true, look: 'grass' },
  { id: 'wall', walkable: false, look: 'wall' },
  { id: 'door', walkable: true, look: 'door' },
  { id: 'counter', walkable: false, look: 'counter' },
]

const region = asciiMap(['WWWWWW', 'W.S..W', 'W.WW.W', 'W..D.W', 'WWWWWW'], TILES, {
  ground: { '.': 'grass', W: 'wall' },
  markers: {
    S: { type: 'spawn', under: 'grass' },
    D: { type: 'door', ref: 't.shop', under: 'door' },
  },
})
const inside = asciiMap(['WWWWW', 'W.1.W', 'W.n.W', 'WWEWW'], TILES, {
  ground: { '.': 'grass', W: 'wall' },
  markers: {
    '1': { type: 'station', ref: 't.shop.till', under: 'counter' },
    n: { type: 'npc', ref: 't.npc.ruedi', under: 'grass' },
    E: { type: 'exit', under: 'door' },
  },
})
const name = { 'de-CH': 'x', 'fr-CH': 'x', 'it-CH': 'x', en: 'x', rm: 'x' }
const msg = (keys: string[]) =>
  Object.fromEntries(
    (['de-CH', 'fr-CH', 'it-CH', 'en', 'rm'] as const).map((l) => [
      l,
      Object.fromEntries(keys.map((k) => [k, 'Hallo'])),
    ]),
  ) as WorldPackDef['messages']

const situation = {
  ...mathPack.generators.find((g) => g.skill === 'num.add20.cross')!,
  id: 't.sit.add',
  station: 't.shop.till',
  interaction: 'pay' as const,
}

const WORLD: WorldPackDef = {
  kind: 'world',
  id: 'test-world',
  version: '0.1.0',
  names: name,
  tiles: TILES,
  regions: [{ id: 't.region', names: name, years: [1, 9], map: region }],
  places: [
    { id: 't.shop', region: 't.region', names: name, icon: 'shop', map: inside, lp21: ['MA.1'] },
  ],
  stations: [
    { id: 't.shop.till', place: 't.shop', names: name, npc: 't.npc.ruedi', tags: ['till'] },
  ],
  npcs: [{ id: 't.npc.ruedi', names: name, greeting: { key: 'hi' } }],
  items: [
    {
      id: 't.item.apple',
      names: name,
      icon: 'apple',
      price: 60,
      tags: ['food'],
      sold: ['t.shop'],
      edible: true,
    },
  ],
  recipes: [],
  situations: [situation],
  quests: [1, 2, 3, 4].map((i) => ({
    id: `t.quest.${i}`,
    years: [1, 9] as const,
    giver: 't.npc.ruedi',
    title: { key: 'hi' },
    intro: { key: 'hi' },
    thanks: { key: 'hi' },
    steps: [
      {
        kind: 'task' as const,
        station: 't.shop.till',
        say: { key: 'hi' },
        gives: { item: 't.item.apple', count: 1 },
      },
      {
        kind: 'give' as const,
        npc: 't.npc.ruedi',
        item: 't.item.apple',
        count: 1,
        say: { key: 'hi' },
      },
    ],
    reward: { money: 200 },
  })),
  messages: msg(['hi']),
}

describe('maps', () => {
  it('reads objects, walkable cells and paths', () => {
    const spawn = cellOf(objectsOf(region, 'spawn')[0]!)
    expect(spawn).toEqual({ x: 2, y: 1 })
    expect(isWalkable(region, TILES, { x: 0, y: 0 })).toBe(false)
    const door = cellOf(objectsOf(region, 'door', 't.shop')[0]!)
    const path = findPath(region, TILES, spawn, [door])!
    expect(path[0]).toEqual(spawn)
    expect(path.at(-1)).toEqual(door)
    // Every step is one cell in one of four directions.
    for (let i = 1; i < path.length; i++)
      expect(Math.abs(path[i]!.x - path[i - 1]!.x) + Math.abs(path[i]!.y - path[i - 1]!.y)).toBe(1)
    expect(reachable(region, TILES, spawn).size).toBe(10)
  })

  it('refuses rows of different length', () => {
    expect(() => asciiMap(['..', '.'], TILES, { ground: { '.': 'grass' } })).toThrow(/row 1/)
  })
})

describe('validator', () => {
  it('accepts a small complete world', () => {
    expect(validateWorld(WORLD, [mathPack]).filter((i) => i.level === 'error')).toEqual([])
  })

  it('finds unreachable stations, unknown references and things that are not there', () => {
    const walled = asciiMap(['WWWWW', 'W.1.W', 'WWWWW', 'WWEWW'], TILES, {
      ground: { '.': 'grass', W: 'wall' },
      markers: {
        '1': { type: 'station', ref: 't.shop.till', under: 'counter' },
        E: { type: 'exit', under: 'door' },
      },
    })
    const broken: WorldPackDef = {
      ...WORLD,
      places: [{ ...WORLD.places[0]!, map: walled }],
      quests: [
        {
          ...WORLD.quests[0]!,
          steps: [
            {
              kind: 'give',
              npc: 't.npc.ruedi',
              item: 't.item.apple',
              count: 1,
              say: { key: 'hi' },
            },
            { kind: 'task', station: 't.nowhere', say: { key: 'missing' } },
          ],
        },
      ],
    }
    const errors = validateWorld(broken, [mathPack])
      .filter((i) => i.level === 'error')
      .map((i) => i.message)
      .join('\n')
    expect(errors).toMatch(/cannot be reached from the exit/)
    expect(errors).toMatch(/which earlier steps do not give/)
    expect(errors).toMatch(/unknown station t.nowhere/)
    expect(errors).toMatch(/message missing missing in de-CH/)
  })
})

describe('state', () => {
  const start = (): WorldState => newWorldState('t.region', { x: 2, y: 1 })

  it('pays for effort and never takes money away', () => {
    expect(taskPay({ result: 'first', hints: 0, solution: false })).toBe(50)
    expect(taskPay({ result: 'second', hints: 0, solution: false })).toBe(100)
    expect(taskPay({ result: 'first', hints: 1, solution: false })).toBe(100)
    expect(taskPay({ result: 'missed', hints: 0, solution: true })).toBe(50)
  })

  it('runs a quest: task, give, done; buying needs enough money', () => {
    let s = reduceWorld(start(), { type: 'start-quest', template: 't.quest.1', seed: 's', day: 1 })
    s = reduceWorld(s, {
      type: 'bind-task',
      task: { skill: 'a', generator: 'g', level: 0, slot: 'learn', reason: 'slot', p: 0.7, n: 0 },
    })
    s = reduceWorld(s, {
      type: 'task-done',
      outcome: { result: 'first', hints: 0, solution: false },
      gives: { item: 't.item.apple', count: 1 },
    })
    expect(s.money).toBe(50)
    expect(s.inventory['t.item.apple']).toBe(1)
    s = reduceWorld(s, { type: 'step-done' })
    expect(s.quest?.step).toBe(1)
    expect(s.quest?.task).toBeUndefined()
    s = reduceWorld(s, { type: 'give', item: 't.item.apple', count: 1 })
    expect(s.inventory['t.item.apple']).toBeUndefined()
    // Giving what one does not have changes nothing.
    expect(reduceWorld(s, { type: 'give', item: 't.item.apple', count: 1 })).toBe(s)
    s = reduceWorld(s, { type: 'quest-done', money: 200, places: ['t.shop'] })
    expect(s.quest).toBeUndefined()
    expect(s.money).toBe(250)
    expect(s.done['t.quest.1']).toBe(1)
    expect(s.recent).toEqual(['t.quest.1'])
    expect(reduceWorld(s, { type: 'buy', item: 't.item.apple', price: 300 })).toBe(s)
    s = reduceWorld(s, { type: 'buy', item: 't.item.apple', price: 60 })
    expect(s.money).toBe(190)
    s = reduceWorld(s, { type: 'place', item: 't.item.apple', x: 1, y: 1 })
    expect(s.room).toHaveLength(1)
    s = reduceWorld(s, { type: 'take', index: 0 })
    expect(s.inventory['t.item.apple']).toBe(1)
  })
})

describe('director', () => {
  const world = worldIndex([WORLD])
  const curriculum = curriculumFromPacks([mathPack])
  const ctx: EngineContext = { now: 1_800_000_000_000, day: 20_833, schoolYear: 2 }
  const learner = newLearner(curriculum, ctx)
  const session = startSession(curriculum, learner, { mode: 'endless' }, ctx)

  it('offers up to three templates, stable for the same day and count', () => {
    const state = newWorldState('t.region', { x: 2, y: 1 })
    const a = offerQuests(world, state, ctx, new Set())
    expect(a).toHaveLength(3)
    expect(offerQuests(world, state, ctx, new Set()).map((t) => t.id)).toEqual(a.map((t) => t.id))
    expect(templatePlaces(world, a[0]!)).toEqual(['t.shop'])
  })

  it('binds a task to the scheduler’s choice, with the native situation when it fits', () => {
    const task = bindTask(
      world,
      curriculum,
      learner,
      session,
      ctx,
      { seed: 'x', step: 0 },
      't.shop.till',
    )!
    expect(curriculum.skills.has(task.skill)).toBe(true)
    if (task.skill === 'num.add20.cross') expect(task.situation).toBe('t.sit.add')
    else expect(task.situation).toBeUndefined()
    // Reproducible: the same seed and step give the same task.
    expect(
      bindTask(world, curriculum, learner, session, ctx, { seed: 'x', step: 0 }, 't.shop.till'),
    ).toEqual(task)
  })

  it('maps a generator level to the situation level nearest in difficulty', () => {
    const levels = [-1, 0, 1].map((b) => ({ b, names: name }))
    expect(nearestLevel(levels, -0.9)).toBe(0)
    expect(nearestLevel(levels, 0.5)).toBe(1)
    expect(nearestLevel(levels, 3)).toBe(2)
  })
})
