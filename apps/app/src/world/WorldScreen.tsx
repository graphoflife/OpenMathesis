/**
 * The world (phase W1, docs/architecture/world.md): the village on a map
 * (WASD, arrows, click, tap) or as a list (keyboard and screen readers), the
 * people, quests from the board, tasks chosen by the same scheduler as the
 * feed (docs/specs/quests.md), money and things. Lazy chunk.
 */
import {
  ArrowLeft,
  Backpack,
  Check,
  Coins,
  DoorOpen,
  HandHeart,
  List,
  Map as MapIcon,
  MessageCircle,
} from 'lucide-react'
import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { localize, type Locale } from '@openmathesis/core'
import {
  afterAttempt,
  recordAttempt,
  recordExpansion,
  skillLevel,
  startSession,
  type Attempt,
  type Choice,
  type ChoiceReason,
  type EngineContext,
  type SessionState,
  type Slot,
} from '@openmathesis/engine'
import type { AnyGenerator, Instance, Toolkit } from '@openmathesis/pack-sdk'
import { avatarFromSeed } from '@openmathesis/pack-themes-default'
import { Button, Card, Dialog, IconButton, useToast } from '@openmathesis/ui'
import {
  approachCells,
  askerOf,
  bindTask,
  cellOf,
  findPath,
  isWalkable,
  likelySkills,
  objectsOf,
  offerQuests,
  propertyOf,
  questSeed,
  reduceWorld,
  stepPlace,
  stepProblems,
  taskPay,
  taskSeed,
  templatePlaces,
  type BoundTask,
  type Cell,
  type QuestStep,
  type QuestTemplate,
  type TiledMap,
  type WorldAction,
  type WorldState,
} from '@openmathesis/world'
import { Page } from '../components/Page.tsx'
import type { Profile } from '../data/model.ts'
import { useApp } from '../data/StoreProvider.tsx'
import { useLocale, useT } from '../i18n/I18nProvider.tsx'
import { engineContext, getCurriculum, type ProblemResult } from '../learning/engine.ts'
import { attemptOf, GENERATORS } from '../learning/packContent.ts'
import { useLearner } from '../learning/useLearner.ts'
import { profileAvatar } from '../personal/AvatarFigure.tsx'
import { useReward } from '../personal/Reward.tsx'
import { goBack } from '../router.ts'
import { ExplainContext, type ExplainContextValue } from '../screens/practice/Steps.tsx'
import { ActivityView } from './Activity.tsx'
import { generatorOf, loadWorldState, WORLD, worldToolkit } from './content.ts'
import { ItemIcon } from './ItemIcon.tsx'
import { MapCanvas, type Direction } from './MapCanvas.tsx'
import type { Figure, Scene } from './renderer.ts'
import { Asker, TaskView } from './TaskView.tsx'
import styles from './World.module.css'

/** Generators a worked solution may open: the subjects' and the situations'. */
const EXPLAIN_GENERATORS: ReadonlyMap<string, AnyGenerator> = new Map<string, AnyGenerator>([
  ...GENERATORS,
  ...WORLD.situations,
])

type Target = { readonly kind: 'station' | 'npc'; readonly id: string }

type Panel =
  | { readonly kind: 'talk'; readonly target: Target }
  | { readonly kind: 'offers' }
  | { readonly kind: 'inventory' }
  | { readonly kind: 'thanks'; readonly template: string }

/** A task on screen: a quest step's, or the school board's. */
interface ActiveTask {
  readonly task: BoundTask
  readonly seed: string
  readonly lines: readonly string[]
  readonly asker?: string | undefined
  readonly board?: boolean
  readonly settled?: ProblemResult
}

const DIRS: Readonly<Record<Direction, Cell>> = {
  up: { x: 0, y: -1 },
  down: { x: 0, y: 1 },
  left: { x: -1, y: 0 },
  right: { x: 1, y: 0 },
}
const same = (a: Cell, b: Cell) => a.x === b.x && a.y === b.y
const near = (a: Cell, b: Cell) => Math.abs(a.x - b.x) + Math.abs(a.y - b.y) <= 1

/** Rappen as "3.50" (or "3" for whole francs). */
export function chf(rappen: number, t: Toolkit): string {
  return t.num(rappen / 100, rappen % 100 ? { minFractionDigits: 2, maxFractionDigits: 2 } : {})
}

const currentMap = (s: WorldState): { id: string; map: TiledMap } => {
  const id = s.place ?? s.region
  const map = (s.place ? WORLD.places.get(s.place)?.map : WORLD.regions.get(s.region)?.map)!
  return { id, map }
}
const tilesOf = (id: string) => WORLD.mapTiles.get(id) ?? []

/** Where a step happens: the station or person to go to. */
function stepTarget(step: QuestStep): Target {
  switch (step.kind) {
    case 'task':
    case 'activity':
      return { kind: 'station', id: step.station }
    case 'make':
      return { kind: 'station', id: WORLD.recipes.get(step.recipe)!.station }
    case 'give':
      return { kind: 'npc', id: step.npc }
  }
}

/** True if talking to `t` continues the step (a station's person counts for the station). */
function isStepTarget(step: QuestStep, t: Target): boolean {
  const want = stepTarget(step)
  if (want.kind === t.kind && want.id === t.id) return true
  if (want.kind === 'station' && t.kind === 'npc') return WORLD.stations.get(want.id)?.npc === t.id
  return false
}

/** The cell of a target on a map, if it is there. */
function targetCell(map: TiledMap, t: Target): Cell | undefined {
  const o = objectsOf(map, t.kind === 'station' ? 'station' : 'npc', t.id)[0]
  return o ? cellOf(o) : undefined
}

/** Targets on the map next to (or under) a cell. */
function targetsNear(map: TiledMap, cell: Cell): Target[] {
  const out: Target[] = []
  for (const o of objectsOf(map, 'npc')) {
    const id = propertyOf(o, 'npc')
    if (id && near(cellOf(o), cell)) out.push({ kind: 'npc', id })
  }
  for (const o of objectsOf(map, 'station')) {
    const id = propertyOf(o, 'station')
    if (id && near(cellOf(o), cell)) out.push({ kind: 'station', id })
  }
  return out
}

export default function WorldScreen({ profile }: { profile: Profile }) {
  const t = useT()
  const locale = useLocale()
  const toast = useToast()
  const { celebrate, burst } = useReward()
  const updateProfile = useApp((s) => s.updateProfile)
  const handle = useLearner()
  const curriculum = getCurriculum()
  const toolkit = useMemo(() => worldToolkit(locale), [locale])
  const [world, setWorld] = useState<WorldState>(() => loadWorldState(profile.world))
  const worldRef = useRef(world)
  const [session, setSession] = useState<SessionState>(() =>
    startSession(curriculum, handle.learner, { mode: 'endless' }, engineContext(handle.schoolYear)),
  )
  const [view, setView] = useState<'map' | 'list'>('map')
  const [panel, setPanel] = useState<Panel | undefined>()
  const [active, setActive] = useState<ActiveTask | undefined>()
  const [boardCount, setBoardCount] = useState(0)
  const reduced =
    typeof document !== 'undefined' && document.documentElement.dataset.motion === 'reduced'

  // Walking: the position in tiles (fractions while moving) and the cells still to walk.
  const walker = useRef<{
    x: number
    y: number
    path: Cell[]
    step?: number
    then?: () => void
    /** A key pressed while walking: the next step. */
    queued?: Direction
  }>({
    x: world.at.x,
    y: world.at.y,
    path: [],
  })

  const ctx = (): EngineContext => engineContext(handle.schoolYear)
  const name = (n: { names: Parameters<typeof localize>[0] }) => localize(n.names, locale)
  const say = (key: string, args?: Readonly<Record<string, string | number>>) =>
    toolkit.msg(key, args)

  /** Applies actions; stores the result unless it is only a step on the map. */
  const apply = useCallback(
    (...actions: WorldAction[]) => {
      let next = worldRef.current
      for (const a of actions) next = reduceWorld(next, a)
      worldRef.current = next
      setWorld(next)
      if (actions.some((a) => a.type !== 'move')) void updateProfile(profile.id, { world: next })
      return next
    },
    [profile.id, updateProfile],
  )

  // Store the position when leaving the screen.
  useEffect(
    () => () => {
      void updateProfile(profile.id, { world: worldRef.current })
    },
    [profile.id, updateProfile],
  )

  const quest = world.quest
  const template = quest ? WORLD.quests.get(quest.template) : undefined
  const step = template && quest ? template.steps[quest.step] : undefined
  const { id: mapId, map } = currentMap(world)
  const tiles = tilesOf(mapId)

  // Offers: stable while the student walks around (quests.md section 2).
  const doneCount = Object.values(world.done).reduce((a, b) => a + b, 0)
  const likely = useMemo(
    () => likelySkills(curriculum, handle.learner, session, ctx()),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [doneCount],
  )
  const offers = useMemo(() => offerQuests(WORLD, world, ctx(), likely), [world, likely]) // eslint-disable-line react-hooks/exhaustive-deps

  // Moving ----------------------------------------------------------------------------------

  /** Enter a place through its door or leave it through its exit, if the cell is one. */
  const arrive = (cell: Cell) => {
    const s = worldRef.current
    const here = currentMap(s)
    if (!s.place) {
      const door = objectsOf(here.map, 'door').find((d) => same(cellOf(d), cell))
      const place = door ? propertyOf(door, 'place') : undefined
      if (place) return enter(place)
    } else if (objectsOf(here.map, 'exit').some((e) => same(cellOf(e), cell))) {
      return leave()
    }
    apply({ type: 'move', at: cell })
  }

  const enter = (place: string) => {
    const inside = WORLD.places.get(place)!.map
    const exit = cellOf(objectsOf(inside, 'exit')[0]!)
    const at = { x: exit.x, y: exit.y - 1 }
    walker.current = { x: at.x, y: at.y, path: [] }
    apply({ type: 'enter', place, at })
  }

  const leave = () => {
    const s = worldRef.current
    if (!s.place) return
    const region = WORLD.regions.get(s.region)!.map
    const door = cellOf(objectsOf(region, 'door', s.place)[0]!)
    const below = { x: door.x, y: door.y + 1 }
    const at = isWalkable(region, tilesOf(s.region), below) ? below : door
    walker.current = { x: at.x, y: at.y, path: [] }
    apply({ type: 'leave', at })
  }

  const walkTo = (goals: Cell[], then?: () => void) => {
    const s = worldRef.current
    const here = currentMap(s)
    const from = { x: Math.round(walker.current.x), y: Math.round(walker.current.y) }
    const path = findPath(here.map, tilesOf(here.id), from, goals)
    if (!path) return
    if (reduced || path.length <= 1) {
      const last = path.at(-1)!
      walker.current = { x: last.x, y: last.y, path: [] }
      arrive(last)
      then?.()
      return
    }
    walker.current = { ...walker.current, path: path.slice(1), step: 0, ...(then ? { then } : {}) }
  }

  // Advance the walker every frame (6 tiles a second).
  useEffect(() => {
    let frame = 0
    let last: number | undefined
    const tick = (now: number) => {
      const w = walker.current
      const dt = Math.min(0.1, (now - (last ?? now)) / 1000)
      last = now
      const next = w.path[0]
      if (next) {
        const dx = next.x - w.x
        const dy = next.y - w.y
        const dist = Math.hypot(dx, dy)
        const move = 6 * dt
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
              const here = currentMap(worldRef.current)
              const to = { x: w.x + DIRS[queued].x, y: w.y + DIRS[queued].y }
              if (isWalkable(here.map, tilesOf(here.id), to)) w.path = [to]
            }
          } else if (!currentMap(worldRef.current).map) w.path = []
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
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const onMove = (dir: Direction) => {
    if (walker.current.path.length) {
      walker.current.queued = dir
      return
    }
    const from = { x: Math.round(walker.current.x), y: Math.round(walker.current.y) }
    const to = { x: from.x + DIRS[dir].x, y: from.y + DIRS[dir].y }
    if (isWalkable(map, tiles, to)) walkTo([to])
  }

  const onCell = (cell: Cell) => {
    const target = targetsNear(map, cell).find((x) => {
      const c = targetCell(map, x)
      return c && same(c, cell)
    })
    if (target) {
      const c = targetCell(map, target)!
      walkTo(approachCells(map, tiles, c), () => talk(target))
      return
    }
    if (isWalkable(map, tiles, cell)) walkTo([cell])
  }

  const onAct = () => {
    const at = { x: Math.round(walker.current.x), y: Math.round(walker.current.y) }
    const found = targetsNear(map, at)
    // The step's target first, then a person, then a station.
    const pick =
      (step && found.find((x) => isStepTarget(step, x))) ??
      found.find((x) => x.kind === 'npc') ??
      found[0]
    if (pick) talk(pick)
  }

  // Talking and quests ------------------------------------------------------------------------

  const talk = (target: Target) => {
    const s = worldRef.current
    const st = s.quest ? WORLD.quests.get(s.quest.template)?.steps[s.quest.step] : undefined
    if (st && isStepTarget(st, target)) {
      if (st.kind === 'task') return startTask(st)
      return setPanel({ kind: 'talk', target })
    }
    if (target.kind === 'station' && WORLD.stations.get(target.id)?.tags.includes('board')) {
      return startBoardTask(target.id)
    }
    setPanel({ kind: 'talk', target })
  }

  const asChoice = (task: BoundTask): Choice => ({
    skill: task.skill,
    generator: task.generator,
    level: task.level,
    slot: task.slot as Slot,
    p: task.p,
    reason: task.reason as ChoiceReason,
  })

  const startTask = (st: Extract<QuestStep, { kind: 'task' }>) => {
    const s = worldRef.current
    if (!s.quest || !template) return
    let task = s.quest.task
    if (!task) {
      const n = s.quest.solved ?? 0
      const next =
        n < stepProblems(st)
          ? bindTask(WORLD, curriculum, handle.learner, session, ctx(), s.quest, st.station, n)
          : undefined
      if (!next) {
        // Nothing (more) to practise: the step is a visit and still gives its things.
        apply({
          type: 'step-done',
          ...(n < stepProblems(st) && st.gives ? { gives: st.gives } : {}),
        })
        return afterStep()
      }
      task = next
      apply({ type: 'bind-task', task })
    }
    const asker = askerOf(WORLD, st.station, template)
    setPanel(undefined)
    setActive({
      task,
      seed: taskSeed(s.quest.seed, s.quest.step, task.n),
      lines: [say(st.say.key, st.say.args), ...(task.situation ? [] : [t('world.task.ask')])],
      asker: asker?.id,
    })
  }

  const startBoardTask = (station: string) => {
    const seed = `board:${profile.id}:${ctx().day}:${boardCount}`
    const task = bindTask(
      WORLD,
      curriculum,
      handle.learner,
      session,
      ctx(),
      { seed, step: 0 },
      station,
    )
    if (!task) return
    setBoardCount((n) => n + 1)
    const asker = WORLD.stations.get(station)?.npc
    setActive({
      task,
      seed: taskSeed(seed, 0, 0),
      lines: [t('world.board.ask')],
      asker,
      board: true,
    })
  }

  /** An attempt for a situation: recorded with the scheduler's generator and level (quests.md 4). */
  const attemptFor = (
    task: BoundTask,
    result: ProblemResult,
    instance: Instance,
    c: EngineContext,
  ): Attempt => {
    if (!task.situation) return attemptOf(instance, task.skill, result, c)
    return {
      skill: task.skill,
      generator: task.generator,
      level: task.level,
      at: c.now,
      day: c.day,
      ms: result.ms,
      result: result.result,
      hints: result.hints,
      solution: result.solution,
      ...(result.choice ? { format: 'choice' } : {}),
    }
  }

  const settled = (result: ProblemResult, instance: Instance) => {
    if (!active) return
    const c = ctx()
    const attempt = attemptFor(active.task, result, instance, c)
    const out = recordAttempt(curriculum, handle.learner, attempt, c)
    const next = afterAttempt(curriculum, session, asChoice(active.task), attempt, out.s)
    handle.save(out.learner)
    setSession(next.session)
    const outcome = { result: result.result, hints: result.hints, solution: result.solution }
    if (active.board) apply({ type: 'earn', outcome })
    else {
      const st = step?.kind === 'task' ? step : undefined
      const last = !!st && (worldRef.current.quest?.solved ?? 0) + 1 >= stepProblems(st)
      apply({ type: 'task-done', outcome, ...(last && st?.gives ? { gives: st.gives } : {}) })
    }
    if (result.result !== 'missed') celebrate('correct')
    toast.show(t('world.paid', { money: chf(taskPay(outcome), toolkit) }))
    setActive({ ...active, settled: result })
  }

  const taskNext = () => {
    const was = active
    setActive(undefined)
    if (!was || was.board || !was.settled) return
    const st = step?.kind === 'task' ? step : undefined
    // More problems at this station: the next one, with new numbers.
    if (st && (worldRef.current.quest?.solved ?? 0) < stepProblems(st)) return startTask(st)
    apply({ type: 'step-done' })
    afterStep()
  }

  /** After a step: finish the quest when it was the last one. */
  const afterStep = () => {
    const s = worldRef.current
    if (!s.quest) return
    const tpl = WORLD.quests.get(s.quest.template)
    if (!tpl || s.quest.step < tpl.steps.length) return
    apply({
      type: 'quest-done',
      money: tpl.reward.money,
      ...(tpl.reward.items ? { items: tpl.reward.items } : {}),
      places: templatePlaces(WORLD, tpl),
    })
    celebrate('mastered')
    setPanel({ kind: 'thanks', template: tpl.id })
  }

  const startQuest = (tpl: QuestTemplate) => {
    const done = Object.values(worldRef.current.done).reduce((a, b) => a + b, 0)
    apply({
      type: 'start-quest',
      template: tpl.id,
      seed: questSeed(profile.id, ctx().day, done),
      day: ctx().day,
    })
    setPanel(undefined)
  }

  const stepDone = () => {
    apply({ type: 'step-done' })
    setPanel(undefined)
    afterStep()
  }

  // The scene ----------------------------------------------------------------------------------

  const me = profileAvatar(profile)
  const stepTargetHere = step ? stepTarget(step) : undefined
  const stepPlaceId = step ? stepPlace(WORLD, step) : undefined
  const marks: Cell[] = []
  if (stepTargetHere && world.place) {
    const c = targetCell(map, stepTargetHere)
    if (c) marks.push(c)
  } else if (stepPlaceId && !world.place) {
    const door = objectsOf(map, 'door', stepPlaceId)[0]
    if (door) marks.push(cellOf(door))
  }
  const npcFigures: Figure[] = objectsOf(map, 'npc').flatMap((o) => {
    const id = propertyOf(o, 'npc')
    const npc = id ? WORLD.npcs.get(id) : undefined
    if (!npc) return []
    const c = cellOf(o)
    const marked = !!step && isStepTarget(step, { kind: 'npc', id: npc.id })
    return [{ spec: npc.look ?? avatarFromSeed(npc.id), x: c.x, y: c.y, marked }]
  })
  const things =
    world.place && WORLD.places.get(world.place)?.home
      ? world.room.map((r) => ({ x: r.x, y: r.y, draw: drawThing }))
      : []
  const base = { map, tiles, figures: npcFigures, marks, things }
  // Read by the canvas every frame: the walker comes from the ref, the rest from this render.
  const getScene = (): Scene => {
    const w = walker.current
    return {
      ...base,
      figures: [
        ...base.figures,
        { spec: me, x: w.x, y: w.y, ...(w.step !== undefined ? { step: w.step } : {}) },
      ],
      focus: { x: w.x, y: w.y },
      path: w.path,
    }
  }

  // Panels --------------------------------------------------------------------------------------

  const placeName = world.place
    ? name(WORLD.places.get(world.place)!)
    : name(WORLD.regions.get(world.region)!)
  const stepLine = step ? say(step.say.key, step.say.args) : undefined
  const goTo =
    stepPlaceId && stepPlaceId !== world.place ? name(WORLD.places.get(stepPlaceId)!) : undefined

  if (active) {
    const gen = generatorOf(active.task)
    const situation = active.task.situation
      ? WORLD.situations.get(active.task.situation)
      : undefined
    if (gen) {
      const explain: ExplainContextValue = {
        t: toolkit,
        locale,
        generators: EXPLAIN_GENERATORS,
        known: (skill) => {
          const level = skillLevel(curriculum, handle.learner, skill, ctx()).level
          return level === 'secure' || level === 'mastered'
        },
        onExpandKnown: (skill) => handle.save(recordExpansion(handle.learner, skill, ctx().day)),
      }
      return (
        <ExplainContext.Provider value={explain}>
          <Page className={styles.taskPage}>
            <div className={styles.taskTop}>
              <IconButton
                label={t('world.backToMap')}
                icon={<ArrowLeft aria-hidden="true" />}
                variant="surface"
                onClick={() => setActive(undefined)}
              />
              <span className={styles.money} data-world-money={world.money}>
                <Coins aria-hidden="true" /> Fr. {chf(world.money, toolkit)}
              </span>
            </div>
            <TaskView
              gen={gen}
              level={active.task.situation ? (active.task.situationLevel ?? 0) : active.task.level}
              seed={active.seed}
              interaction={situation?.interaction ?? 'type'}
              thing={situation?.thing}
              asker={active.asker ? WORLD.npcs.get(active.asker) : undefined}
              lines={active.lines}
              toolkit={toolkit}
              onSettled={settled}
              onNext={taskNext}
            />
            {burst}
          </Page>
        </ExplainContext.Provider>
      )
    }
  }

  return (
    <Page className={styles.page}>
      <div className={styles.hud}>
        <IconButton
          label={t('common.back')}
          icon={<ArrowLeft aria-hidden="true" />}
          variant="surface"
          onClick={() => goBack({ name: 'home' })}
        />
        <h1 className={styles.place} data-world-place={world.place ?? world.region}>
          {placeName}
        </h1>
        <span className={styles.money} data-world-money={world.money}>
          <Coins aria-hidden="true" /> Fr. {chf(world.money, toolkit)}
        </span>
        <IconButton
          label={t('world.inventory')}
          icon={<Backpack aria-hidden="true" />}
          variant="surface"
          onClick={() => setPanel({ kind: 'inventory' })}
          data-world-inventory
        />
        <IconButton
          label={view === 'map' ? t('world.list') : t('world.map')}
          icon={view === 'map' ? <List aria-hidden="true" /> : <MapIcon aria-hidden="true" />}
          variant="surface"
          onClick={() => setView(view === 'map' ? 'list' : 'map')}
          data-world-view={view === 'map' ? 'list' : 'map'}
        />
      </div>

      <Card padding="sm" className={styles.questCard} data-world-quest={quest?.template ?? ''}>
        {template && quest ? (
          <>
            <p className={styles.questTitle}>
              <HandHeart aria-hidden="true" /> {say(template.title.key)}{' '}
              <span className={styles.questStep}>
                {t('world.quest.step', { n: quest.step + 1, of: template.steps.length })}
              </span>
            </p>
            <p className={styles.questLine} data-world-step={step?.kind}>
              {stepLine}
              {goTo ? ` ${t('world.goTo', { place: goTo })}` : ''}
            </p>
          </>
        ) : (
          <p className={styles.questLine}>{t('world.noQuest')}</p>
        )}
        <Button
          variant="secondary"
          icon={<HandHeart aria-hidden="true" />}
          onClick={() => setPanel({ kind: 'offers' })}
          data-world-offers
        >
          {t('world.offers')}
        </Button>
      </Card>

      {view === 'map' ? (
        <>
          <MapCanvas
            scene={getScene}
            label={t('world.mapLabel', { place: placeName })}
            onCell={onCell}
            onMove={onMove}
            onAct={onAct}
          />
          <p className={styles.keys}>{t('world.keys')}</p>
        </>
      ) : (
        <ListView
          world={world}
          locale={locale}
          onEnter={enter}
          onLeave={leave}
          onTalk={talk}
          isStep={(x) => !!step && isStepTarget(step, x)}
          goal={stepPlaceId}
        />
      )}

      <Dialog
        open={panel !== undefined}
        onClose={() => setPanel(undefined)}
        title={panelTitle(panel, t, name)}
        closeLabel={t('common.close')}
      >
        {panel?.kind === 'offers' ? (
          <OffersPanel
            offers={offers}
            current={template}
            toolkit={toolkit}
            locale={locale}
            onStart={startQuest}
            onDrop={() => {
              apply({ type: 'drop-quest' })
              setPanel(undefined)
            }}
          />
        ) : null}
        {panel?.kind === 'inventory' ? (
          <InventoryPanel
            world={world}
            locale={locale}
            atHome={!!world.place && !!WORLD.places.get(world.place)?.home}
            onEat={(item) => {
              apply({ type: 'eat', item })
              toast.show(t('world.eaten'))
            }}
            onPlace={(item) => {
              const spot = freeRoomCell(map, tiles, world)
              if (spot) apply({ type: 'place', item, x: spot.x, y: spot.y })
            }}
            onTake={(index) => apply({ type: 'take', index })}
          />
        ) : null}
        {panel?.kind === 'thanks' ? (
          <ThanksPanel
            template={WORLD.quests.get(panel.template)!}
            toolkit={toolkit}
            locale={locale}
            onClose={() => setPanel(undefined)}
          />
        ) : null}
        {panel?.kind === 'talk' ? (
          <TalkPanel
            target={panel.target}
            world={world}
            step={step && isStepTarget(step, panel.target) ? step : undefined}
            seed={quest ? `${quest.seed}:${quest.step}` : 'talk'}
            offers={offers.filter((o) => o.giver === panel.target.id)}
            toolkit={toolkit}
            locale={locale}
            hasQuest={!!quest}
            onStart={startQuest}
            onStepDone={stepDone}
            onMake={(recipe) => {
              const r = WORLD.recipes.get(recipe)!
              apply({ type: 'make', inputs: r.inputs, output: r.output })
              stepDone()
            }}
            onGive={(item, count) => {
              apply({ type: 'give', item, count })
              stepDone()
            }}
            onBuy={(item, price) => {
              apply({ type: 'buy', item, price })
              toast.show(t('world.bought', { item: name(WORLD.items.get(item)!) }))
            }}
          />
        ) : null}
      </Dialog>
      {burst}
    </Page>
  )
}

function panelTitle(
  panel: Panel | undefined,
  t: ReturnType<typeof useT>,
  name: (n: { names: Parameters<typeof localize>[0] }) => string,
): string {
  if (!panel) return ''
  switch (panel.kind) {
    case 'offers':
      return t('world.offers')
    case 'inventory':
      return t('world.inventory')
    case 'thanks':
      return t('world.questDone')
    case 'talk': {
      const x =
        panel.target.kind === 'npc'
          ? WORLD.npcs.get(panel.target.id)
          : WORLD.stations.get(panel.target.id)
      return x ? name(x) : ''
    }
  }
}

/** A free floor cell in the student's room for a thing (right part of the home). */
function freeRoomCell(
  map: TiledMap,
  tiles: Parameters<typeof isWalkable>[1],
  world: WorldState,
): Cell | undefined {
  for (let y = 1; y < map.height - 1; y++) {
    for (let x = map.width - 5; x < map.width - 1; x++) {
      const c = { x, y }
      if (isWalkable(map, tiles, c) && !world.room.some((r) => r.x === x && r.y === y)) return c
    }
  }
  return undefined
}

/** A thing in the room: a small pot with a plant-like shape in token colours. */
function drawThing(ctx: CanvasRenderingContext2D, x: number, y: number, s: number) {
  const style = getComputedStyle(document.documentElement)
  ctx.fillStyle = style.getPropertyValue('--world-counter').trim()
  ctx.fillRect(x + s * 0.3, y + s * 0.55, s * 0.4, s * 0.35)
  ctx.fillStyle = style.getPropertyValue('--world-tree').trim()
  ctx.beginPath()
  ctx.arc(x + s * 0.5, y + s * 0.42, s * 0.24, 0, Math.PI * 2)
  ctx.fill()
}

// The list view ------------------------------------------------------------------------------

function ListView({
  world,
  locale,
  onEnter,
  onLeave,
  onTalk,
  isStep,
  goal,
}: {
  world: WorldState
  locale: Locale
  onEnter: (place: string) => void
  onLeave: () => void
  onTalk: (t: Target) => void
  isStep: (t: Target) => boolean
  /** The place of the quest's next step. */
  goal: string | undefined
}) {
  const t = useT()
  if (!world.place) {
    const places = [...WORLD.places.values()].filter((p) => p.region === world.region)
    return (
      <ul className={styles.list} aria-label={t('world.places')} data-world-list="places">
        {places.map((p) => (
          <li key={p.id}>
            <Button
              variant={p.id === goal ? 'primary' : 'secondary'}
              icon={<ItemIcon icon={p.icon} />}
              onClick={() => onEnter(p.id)}
              data-world-enter={p.id}
              {...(p.id === goal ? { 'data-world-goal': '' } : {})}
            >
              {localize(p.names, locale)}
            </Button>
          </li>
        ))}
      </ul>
    )
  }
  const stations = [...WORLD.stations.values()].filter((s) => s.place === world.place)
  const npcs = [...new Set(stations.flatMap((s) => (s.npc ? [s.npc] : [])))]
  return (
    <div className={styles.list} data-world-list="place">
      <ul aria-label={t('world.people')}>
        {npcs.map((id) => {
          const target: Target = { kind: 'npc', id }
          return (
            <li key={id}>
              <Button
                variant={isStep(target) ? 'primary' : 'secondary'}
                icon={<MessageCircle aria-hidden="true" />}
                onClick={() => onTalk(target)}
                data-world-talk={id}
                {...(isStep(target) ? { 'data-world-target': '' } : {})}
              >
                {localize(WORLD.npcs.get(id)!.names, locale)}
              </Button>
            </li>
          )
        })}
      </ul>
      <ul aria-label={t('world.stations')}>
        {stations.map((s) => {
          const target: Target = { kind: 'station', id: s.id }
          return (
            <li key={s.id}>
              <Button
                variant={isStep(target) ? 'primary' : 'secondary'}
                onClick={() => onTalk(target)}
                data-world-station={s.id}
                {...(isStep(target) ? { 'data-world-target': '' } : {})}
              >
                {localize(s.names, locale)}
              </Button>
            </li>
          )
        })}
      </ul>
      <Button
        variant="ghost"
        icon={<DoorOpen aria-hidden="true" />}
        onClick={onLeave}
        data-world-leave
      >
        {t('world.leave')}
      </Button>
    </div>
  )
}

// Dialog panels ---------------------------------------------------------------------------------

function OffersPanel({
  offers,
  current,
  toolkit,
  locale,
  onStart,
  onDrop,
}: {
  offers: readonly QuestTemplate[]
  current: QuestTemplate | undefined
  toolkit: Toolkit
  locale: Locale
  onStart: (t: QuestTemplate) => void
  onDrop: () => void
}) {
  const t = useT()
  if (current) {
    return (
      <div className={styles.panel}>
        <p>{t('world.quest.current', { title: toolkit.msg(current.title.key) })}</p>
        <Button variant="ghost" onClick={onDrop} data-world-drop>
          {t('world.quest.drop')}
        </Button>
      </div>
    )
  }
  return (
    <ul className={styles.offers}>
      {offers.map((o) => {
        const giver = WORLD.npcs.get(o.giver)!
        return (
          <li key={o.id} className={styles.offer} data-world-offer={o.id}>
            <Asker npc={giver} lines={[toolkit.msg(o.intro.key)]} />
            <p className={styles.offerMeta}>
              <strong>{toolkit.msg(o.title.key)}</strong> ·{' '}
              {localize(WORLD.places.get(WORLD.npcPlace.get(o.giver)!)!.names, locale)}
            </p>
            <Button
              icon={<HandHeart aria-hidden="true" />}
              onClick={() => onStart(o)}
              data-world-start={o.id}
            >
              {t('world.quest.start')}
            </Button>
          </li>
        )
      })}
    </ul>
  )
}

function InventoryPanel({
  world,
  locale,
  atHome,
  onEat,
  onPlace,
  onTake,
}: {
  world: WorldState
  locale: Locale
  atHome: boolean
  onEat: (item: string) => void
  onPlace: (item: string) => void
  onTake: (index: number) => void
}) {
  const t = useT()
  const items = Object.entries(world.inventory)
  return (
    <div className={styles.panel}>
      {items.length === 0 ? <p>{t('world.inventory.empty')}</p> : null}
      <ul className={styles.items}>
        {items.map(([id, count]) => {
          const item = WORLD.items.get(id)
          if (!item) return null
          return (
            <li key={id} className={styles.itemRow} data-world-item={id}>
              <ItemIcon icon={item.icon} className={styles.itemIcon} />
              <span className={styles.grow}>
                {localize(item.names, locale)} × {count}
              </span>
              {item.edible ? (
                <Button variant="ghost" onClick={() => onEat(id)}>
                  {t('world.eat')}
                </Button>
              ) : null}
              {item.decor && atHome ? (
                <Button variant="ghost" onClick={() => onPlace(id)}>
                  {t('world.place')}
                </Button>
              ) : null}
            </li>
          )
        })}
      </ul>
      {atHome && world.room.length ? (
        <>
          <p className={styles.helperLabel}>{t('world.room')}</p>
          <ul className={styles.items}>
            {world.room.map((r, i) => {
              const item = WORLD.items.get(r.item)
              return item ? (
                <li key={i} className={styles.itemRow}>
                  <ItemIcon icon={item.icon} className={styles.itemIcon} />
                  <span className={styles.grow}>{localize(item.names, locale)}</span>
                  <Button variant="ghost" onClick={() => onTake(i)}>
                    {t('world.take')}
                  </Button>
                </li>
              ) : null
            })}
          </ul>
        </>
      ) : null}
      <p className={styles.note}>
        {t('world.earned', { money: `Fr. ${(world.earned / 100).toFixed(2)}` })}
      </p>
    </div>
  )
}

function ThanksPanel({
  template,
  toolkit,
  locale,
  onClose,
}: {
  template: QuestTemplate
  toolkit: Toolkit
  locale: Locale
  onClose: () => void
}) {
  const t = useT()
  const giver = WORLD.npcs.get(template.giver)
  return (
    <div className={styles.panel} data-world-thanks={template.id}>
      <Asker npc={giver} lines={[toolkit.msg(template.thanks.key)]} />
      <p>
        {t('world.reward', { money: chf(template.reward.money, toolkit) })}
        {template.reward.items?.length
          ? ` ${template.reward.items
              .map((i) => `${i.count} × ${localize(WORLD.items.get(i.item)!.names, locale)}`)
              .join(', ')}`
          : ''}
      </p>
      <Button icon={<Check aria-hidden="true" />} onClick={onClose} data-world-thanks-close>
        {t('common.continue')}
      </Button>
    </div>
  )
}

function TalkPanel({
  target,
  world,
  step,
  seed,
  offers,
  toolkit,
  locale,
  hasQuest,
  onStart,
  onStepDone,
  onMake,
  onGive,
  onBuy,
}: {
  target: Target
  world: WorldState
  step: QuestStep | undefined
  seed: string
  offers: readonly QuestTemplate[]
  toolkit: Toolkit
  locale: Locale
  hasQuest: boolean
  onStart: (t: QuestTemplate) => void
  onStepDone: () => void
  onMake: (recipe: string) => void
  onGive: (item: string, count: number) => void
  onBuy: (item: string, price: number) => void
}) {
  const t = useT()
  const npcId = target.kind === 'npc' ? target.id : WORLD.stations.get(target.id)?.npc
  const npc = npcId ? WORLD.npcs.get(npcId) : undefined
  const place =
    target.kind === 'station' ? WORLD.stations.get(target.id)?.place : WORLD.npcPlace.get(target.id)
  const forSale = [...WORLD.items.values()].filter((i) => place && i.sold?.includes(place))
  const greeting = npc ? toolkit.msg(npc.greeting.key) : undefined

  if (step?.kind === 'activity') {
    return (
      <div className={styles.panel}>
        <Asker npc={npc} lines={[toolkit.msg(step.say.key)]} />
        <ActivityView activity={step.activity} seed={seed} toolkit={toolkit} onDone={onStepDone} />
      </div>
    )
  }
  if (step?.kind === 'make') {
    const r = WORLD.recipes.get(step.recipe)!
    const ready = r.inputs.every((i) => (world.inventory[i.item] ?? 0) >= i.count)
    return (
      <div className={styles.panel} data-world-make={r.id}>
        <Asker npc={npc} lines={[toolkit.msg(step.say.key)]} />
        <ul className={styles.items}>
          {r.inputs.map((i) => {
            const item = WORLD.items.get(i.item)!
            const have = world.inventory[i.item] ?? 0
            return (
              <li key={i.item} className={styles.itemRow}>
                <ItemIcon icon={item.icon} className={styles.itemIcon} />
                <span className={styles.grow}>
                  {i.count} × {localize(item.names, locale)}
                </span>
                {have >= i.count ? <Check aria-label={t('world.have')} /> : null}
              </li>
            )
          })}
        </ul>
        <Button
          icon={<Check aria-hidden="true" />}
          onClick={() => onMake(r.id)}
          disabled={!ready}
          data-world-do-make
        >
          {t('world.make', { item: localize(WORLD.items.get(r.output.item)!.names, locale) })}
        </Button>
      </div>
    )
  }
  if (step?.kind === 'give') {
    const item = WORLD.items.get(step.item)!
    const ready = (world.inventory[step.item] ?? 0) >= step.count
    return (
      <div className={styles.panel}>
        <Asker npc={npc} lines={[toolkit.msg(step.say.key)]} />
        <Button
          icon={<ItemIcon icon={item.icon} />}
          onClick={() => onGive(step.item, step.count)}
          disabled={!ready}
          data-world-do-give
        >
          {t('world.give', { item: localize(item.names, locale), count: step.count })}
        </Button>
      </div>
    )
  }
  return (
    <div className={styles.panel}>
      <Asker npc={npc} lines={greeting ? [greeting] : []} />
      {!hasQuest && offers.length ? (
        <ul className={styles.offers}>
          {offers.map((o) => (
            <li key={o.id} className={styles.offer}>
              <p>
                <strong>{toolkit.msg(o.title.key)}</strong> — {toolkit.msg(o.intro.key)}
              </p>
              <Button
                icon={<HandHeart aria-hidden="true" />}
                onClick={() => onStart(o)}
                data-world-start={o.id}
              >
                {t('world.quest.start')}
              </Button>
            </li>
          ))}
        </ul>
      ) : null}
      {forSale.length ? (
        <>
          <p className={styles.helperLabel}>{t('world.shop')}</p>
          <ul className={styles.items}>
            {forSale.map((i) => (
              <li key={i.id} className={styles.itemRow} data-world-sale={i.id}>
                <ItemIcon icon={i.icon} className={styles.itemIcon} />
                <span className={styles.grow}>
                  {localize(i.names, locale)} · Fr. {chf(i.price, toolkit)}
                </span>
                <Button
                  variant="ghost"
                  onClick={() => onBuy(i.id, i.price)}
                  disabled={world.money < i.price}
                  data-world-buy={i.id}
                >
                  {t('world.buy')}
                </Button>
              </li>
            ))}
          </ul>
        </>
      ) : null}
    </div>
  )
}
