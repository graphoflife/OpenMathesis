/**
 * Walking in the world (docs/architecture/world.md): the student's figure
 * moves along a path at six tiles a second, enters a place through its door
 * and leaves it through its exit. The position lives in a ref that the map
 * canvas reads every frame; only a finished step goes into the world state.
 */
import { useCallback, useEffect, useRef, type RefObject } from 'react'
import {
  cellOf,
  findPath,
  isWalkable,
  objectsOf,
  propertyOf,
  type Cell,
  type TiledMap,
  type WorldAction,
  type WorldState,
} from '@openmathesis/world'
import { motionReduced } from '../appearance.ts'
import { WORLD } from './content.ts'
import type { Direction } from './MapCanvas.tsx'

/** Tiles a second. */
const SPEED = 6

const DIRS: Readonly<Record<Direction, Cell>> = {
  up: { x: 0, y: -1 },
  down: { x: 0, y: 1 },
  left: { x: -1, y: 0 },
  right: { x: 1, y: 0 },
}

export const same = (a: Cell, b: Cell) => a.x === b.x && a.y === b.y

/** The map the student is on: a place's, or the region's outside. */
export function currentMap(s: WorldState): { id: string; map: TiledMap } {
  const id = s.place ?? s.region
  const map = (s.place ? WORLD.places.get(s.place)?.map : WORLD.regions.get(s.region)?.map)!
  return { id, map }
}

export const tilesOf = (id: string) => WORLD.mapTiles.get(id) ?? []

/** The position in tiles (fractions while moving) and the cells still to walk. */
export interface WalkerState {
  x: number
  y: number
  path: Cell[]
  /** Distance walked on this path, for the figure's steps. */
  step?: number
  /** What to do on arrival. */
  then?: () => void
  /** A key pressed while walking: the next step. */
  queued?: Direction
}

export interface Walker {
  /** Read by the canvas every frame. */
  readonly state: RefObject<WalkerState>
  /** The cell the figure stands on (or is nearest to). */
  readonly at: () => Cell
  readonly enter: (place: string) => void
  readonly leave: () => void
  /** Walks to the nearest of `goals`, then does `then`; at once when motion is reduced. */
  readonly walkTo: (goals: Cell[], then?: () => void) => void
  /** One step in a direction (keys); pressed while walking, it is the next step. */
  readonly onMove: (dir: Direction) => void
}

/**
 * The walker. `world` is the current world state (a ref, so the frame loop
 * always sees the latest), `apply` stores actions in it.
 */
export function useWalker(
  world: RefObject<WorldState>,
  apply: (...actions: WorldAction[]) => WorldState,
): Walker {
  const state = useRef<WalkerState>({ x: world.current.at.x, y: world.current.at.y, path: [] })

  const enter = useCallback(
    (place: string) => {
      const inside = WORLD.places.get(place)!.map
      const exit = cellOf(objectsOf(inside, 'exit')[0]!)
      const at = { x: exit.x, y: exit.y - 1 }
      state.current = { x: at.x, y: at.y, path: [] }
      apply({ type: 'enter', place, at })
    },
    [apply],
  )

  const leave = useCallback(() => {
    const s = world.current
    if (!s.place) return
    const region = WORLD.regions.get(s.region)!.map
    const door = cellOf(objectsOf(region, 'door', s.place)[0]!)
    const below = { x: door.x, y: door.y + 1 }
    const at = isWalkable(region, tilesOf(s.region), below) ? below : door
    state.current = { x: at.x, y: at.y, path: [] }
    apply({ type: 'leave', at })
  }, [world, apply])

  /** Enter a place through its door or leave it through its exit, if the cell is one. */
  const arrive = useCallback(
    (cell: Cell) => {
      const s = world.current
      const here = currentMap(s)
      if (!s.place) {
        const door = objectsOf(here.map, 'door').find((d) => same(cellOf(d), cell))
        const place = door ? propertyOf(door, 'place') : undefined
        if (place) return enter(place)
      } else if (objectsOf(here.map, 'exit').some((e) => same(cellOf(e), cell))) {
        return leave()
      }
      apply({ type: 'move', at: cell })
    },
    [world, apply, enter, leave],
  )

  const at = useCallback(
    () => ({ x: Math.round(state.current.x), y: Math.round(state.current.y) }),
    [],
  )

  const walkTo = useCallback(
    (goals: Cell[], then?: () => void) => {
      const here = currentMap(world.current)
      const path = findPath(here.map, tilesOf(here.id), at(), goals)
      if (!path) return
      if (motionReduced() || path.length <= 1) {
        const last = path.at(-1)!
        state.current = { x: last.x, y: last.y, path: [] }
        arrive(last)
        then?.()
        return
      }
      state.current = { ...state.current, path: path.slice(1), step: 0, ...(then ? { then } : {}) }
    },
    [world, at, arrive],
  )

  const onMove = useCallback(
    (dir: Direction) => {
      if (state.current.path.length) {
        state.current.queued = dir
        return
      }
      const from = at()
      const to = { x: from.x + DIRS[dir].x, y: from.y + DIRS[dir].y }
      const here = currentMap(world.current)
      if (isWalkable(here.map, tilesOf(here.id), to)) walkTo([to])
    },
    [world, at, walkTo],
  )

  // Advance the walker every frame.
  useEffect(() => {
    let frame = 0
    let last: number | undefined
    const tick = (now: number) => {
      const w = state.current
      const dt = Math.min(0.1, (now - (last ?? now)) / 1000)
      last = now
      const next = w.path[0]
      if (next) {
        const dx = next.x - w.x
        const dy = next.y - w.y
        const dist = Math.hypot(dx, dy)
        const move = SPEED * dt
        if (dist <= move) {
          w.x = next.x
          w.y = next.y
          w.path = w.path.slice(1)
          if (!w.path.length) {
            const then = w.then
            const queued = w.queued
            delete w.step
            delete w.then
            delete w.queued
            arrive(next)
            then?.()
            if (queued) {
              // Keep walking in the direction of the key pressed meanwhile.
              const here = currentMap(world.current)
              const to = { x: w.x + DIRS[queued].x, y: w.y + DIRS[queued].y }
              if (isWalkable(here.map, tilesOf(here.id), to)) w.path = [to]
            }
          } else if (!currentMap(world.current).map) w.path = []
        } else {
          w.x += (dx / dist) * move
          w.y += (dy / dist) * move
          w.step = (w.step ?? 0) + move
        }
      }
      frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [world, arrive])

  return { state, at, enter, leave, walkTo, onMove }
}
