/**
 * The student's world state and the pure reducer that changes it (spec:
 * docs/specs/quests.md sections 5–6). Money is in rappen. Pay follows effort;
 * nothing is ever taken away. An action that would break a rule (spend more
 * than one has, give a thing one does not have) leaves the state unchanged.
 */
import type { Cell } from './map.ts'
import type { ItemCount, WorldPackDef } from './types.ts'

/** A task bound to a skill (quests.md section 4). */
export interface BoundTask {
  readonly skill: string
  readonly generator: string
  readonly level: number
  /** The native situation that asks it; none for a generic frame. */
  readonly situation?: string
  /** The situation's level (when `situation` is set). */
  readonly situationLevel?: number
  readonly slot: string
  readonly reason: string
  readonly p: number
  /** Problems so far in this step (a new problem gets new numbers). */
  readonly n: number
}

export interface QuestState {
  readonly template: string
  readonly seed: string
  readonly step: number
  /** The bound problem of the current task step, until it is over. */
  readonly task?: BoundTask
  /** Problems of the current task step that are over. */
  readonly solved?: number
  readonly started: number
  readonly shared?: { readonly policy: 'same' | 'own'; readonly code: string }
}

export interface RoomThing {
  readonly item: string
  readonly x: number
  readonly y: number
}

export interface WorldState {
  readonly v: 1
  readonly region: string
  readonly place?: string
  readonly at: Cell
  readonly money: number
  readonly inventory: Readonly<Record<string, number>>
  readonly quest?: QuestState
  readonly done: Readonly<Record<string, number>>
  /** Templates done lately, newest first (at most RECENT). */
  readonly recent: readonly string[]
  readonly room: readonly RoomThing[]
  /** Places of the last three quests. */
  readonly visited: readonly string[]
  /** Money earned in all (for the student's own record, never compared). */
  readonly earned: number
}

export const RECENT = 5
export const VISITED = 12

/** Problems a task step asks when it does not say (quests.md section 4). */
export const TASK_PROBLEMS = 2
export const MAX_TASK_PROBLEMS = 3

/** The number of problems of a task step. */
export const stepProblems = (step: { readonly problems?: number }): number =>
  step.problems ?? TASK_PROBLEMS

/** Pay in rappen (quests.md section 5). */
export const PAY = {
  task: 50,
  persistence: 50,
} as const

export function newWorldState(region: string, at: Cell): WorldState {
  return {
    v: 1,
    region,
    at,
    money: 0,
    inventory: {},
    done: {},
    recent: [],
    room: [],
    visited: [],
    earned: 0,
  }
}

/** What happened in a task, as the practice screen reports it. */
export interface TaskOutcome {
  readonly result: 'first' | 'second' | 'missed'
  readonly hints: number
  readonly solution: boolean
}

/**
 * Pay for a finished task: for doing it, and more for keeping going after a
 * wrong answer or with help. Never negative; speed plays no part.
 */
export function taskPay(o: TaskOutcome): number {
  const persisted = o.result === 'second' || (o.result === 'first' && (o.hints > 0 || o.solution))
  return PAY.task + (persisted ? PAY.persistence : 0)
}

export type WorldAction =
  | { readonly type: 'move'; readonly at: Cell }
  | { readonly type: 'enter'; readonly place: string; readonly at: Cell }
  | { readonly type: 'leave'; readonly at: Cell }
  | {
      readonly type: 'start-quest'
      readonly template: string
      readonly seed: string
      readonly day: number
      readonly shared?: QuestState['shared']
    }
  | { readonly type: 'bind-task'; readonly task: BoundTask }
  | { readonly type: 'task-done'; readonly outcome: TaskOutcome; readonly gives?: ItemCount }
  | { readonly type: 'step-done'; readonly gives?: ItemCount }
  /** A task outside a quest (the school board): paid like a quest task. */
  | { readonly type: 'earn'; readonly outcome: TaskOutcome }
  | { readonly type: 'make'; readonly inputs: readonly ItemCount[]; readonly output: ItemCount }
  | { readonly type: 'give'; readonly item: string; readonly count: number }
  | {
      readonly type: 'quest-done'
      readonly money: number
      readonly items?: readonly ItemCount[]
      readonly places: readonly string[]
    }
  | { readonly type: 'drop-quest' }
  | { readonly type: 'buy'; readonly item: string; readonly price: number }
  | { readonly type: 'eat'; readonly item: string }
  | { readonly type: 'place'; readonly item: string; readonly x: number; readonly y: number }
  | { readonly type: 'take'; readonly index: number }

const add = (inv: Readonly<Record<string, number>>, item: string, n: number) => {
  const next = { ...inv, [item]: (inv[item] ?? 0) + n }
  if (next[item]! <= 0) delete next[item]
  return next
}
const has = (inv: Readonly<Record<string, number>>, item: string, n: number) =>
  (inv[item] ?? 0) >= n

export function reduceWorld(s: WorldState, a: WorldAction): WorldState {
  switch (a.type) {
    case 'move':
      return { ...s, at: a.at }
    case 'enter':
      return { ...s, place: a.place, at: a.at }
    case 'leave': {
      const next: WorldState = { ...s, at: a.at }
      delete (next as { place?: string }).place
      return next
    }
    case 'start-quest': {
      const quest: QuestState = {
        template: a.template,
        seed: a.seed,
        step: 0,
        started: a.day,
        ...(a.shared ? { shared: a.shared } : {}),
      }
      return { ...s, quest }
    }
    case 'bind-task':
      return s.quest ? { ...s, quest: { ...s.quest, task: a.task } } : s
    case 'task-done': {
      if (!s.quest?.task) return s
      const pay = taskPay(a.outcome)
      const quest: QuestState = { ...s.quest, solved: (s.quest.solved ?? 0) + 1 }
      delete (quest as { task?: BoundTask }).task
      return {
        ...s,
        quest,
        money: s.money + pay,
        earned: s.earned + pay,
        inventory: a.gives ? add(s.inventory, a.gives.item, a.gives.count) : s.inventory,
      }
    }
    case 'earn': {
      const pay = taskPay(a.outcome)
      return { ...s, money: s.money + pay, earned: s.earned + pay }
    }
    case 'step-done': {
      if (!s.quest) return s
      const quest: QuestState = { ...s.quest, step: s.quest.step + 1 }
      delete (quest as { task?: BoundTask }).task
      delete (quest as { solved?: number }).solved
      // Things a task step gives when it asked nothing (no practicable skill).
      const inventory = a.gives ? add(s.inventory, a.gives.item, a.gives.count) : s.inventory
      return { ...s, quest, inventory }
    }
    case 'make': {
      if (!a.inputs.every((i) => has(s.inventory, i.item, i.count))) return s
      let inv = s.inventory
      for (const i of a.inputs) inv = add(inv, i.item, -i.count)
      return { ...s, inventory: add(inv, a.output.item, a.output.count) }
    }
    case 'give':
      return has(s.inventory, a.item, a.count)
        ? { ...s, inventory: add(s.inventory, a.item, -a.count) }
        : s
    case 'quest-done': {
      if (!s.quest) return s
      const t = s.quest.template
      let inv = s.inventory
      for (const i of a.items ?? []) inv = add(inv, i.item, i.count)
      const next: WorldState = {
        ...s,
        money: s.money + a.money,
        earned: s.earned + a.money,
        inventory: inv,
        done: { ...s.done, [t]: (s.done[t] ?? 0) + 1 },
        recent: [t, ...s.recent.filter((r) => r !== t)].slice(0, RECENT),
        visited: [...a.places, ...s.visited.filter((p) => !a.places.includes(p))].slice(0, VISITED),
      }
      delete (next as { quest?: QuestState }).quest
      return next
    }
    case 'drop-quest': {
      const next: WorldState = { ...s }
      delete (next as { quest?: QuestState }).quest
      return next
    }
    case 'buy':
      return a.price >= 0 && s.money >= a.price
        ? { ...s, money: s.money - a.price, inventory: add(s.inventory, a.item, 1) }
        : s
    case 'eat':
      return has(s.inventory, a.item, 1) ? { ...s, inventory: add(s.inventory, a.item, -1) } : s
    case 'place':
      return has(s.inventory, a.item, 1)
        ? {
            ...s,
            inventory: add(s.inventory, a.item, -1),
            room: [...s.room, { item: a.item, x: a.x, y: a.y }],
          }
        : s
    case 'take': {
      const thing = s.room[a.index]
      if (!thing) return s
      return {
        ...s,
        inventory: add(s.inventory, thing.item, 1),
        room: s.room.filter((_, i) => i !== a.index),
      }
    }
  }
}

/** Plain data check of a stored state (an old or damaged record becomes a fresh state). */
export function isWorldState(x: unknown): x is WorldState {
  if (typeof x !== 'object' || x === null) return false
  const s = x as Partial<WorldState>
  return (
    s.v === 1 &&
    typeof s.region === 'string' &&
    typeof s.money === 'number' &&
    typeof s.at === 'object' &&
    typeof s.inventory === 'object'
  )
}

/** Drops references to things no installed world pack knows any more. */
export function cleanWorldState(s: WorldState, worlds: readonly WorldPackDef[]): WorldState {
  const items = new Set(worlds.flatMap((w) => w.items.map((i) => i.id)))
  const templates = new Set(worlds.flatMap((w) => w.quests.map((q) => q.id)))
  const places = new Set(worlds.flatMap((w) => w.places.map((p) => p.id)))
  const inventory = Object.fromEntries(Object.entries(s.inventory).filter(([k]) => items.has(k)))
  const next: WorldState = {
    ...s,
    inventory,
    room: s.room.filter((r) => items.has(r.item)),
  }
  if (s.quest && !templates.has(s.quest.template)) delete (next as { quest?: QuestState }).quest
  if (s.place && !places.has(s.place)) delete (next as { place?: string }).place
  return next
}
