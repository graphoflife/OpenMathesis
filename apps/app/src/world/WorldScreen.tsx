/**
 * The world (phase W1, docs/architecture/world.md): the village on a map
 * (WASD, arrows, click, tap) or as a list (keyboard and screen readers), the
 * people, quests from the board, tasks chosen by the same scheduler as the
 * feed (docs/specs/quests.md), money and things. Lazy chunk. Walking is in
 * useWalker.ts, the list view and the dialog panels in WorldPanels.tsx.
 */
import { ArrowLeft, Backpack, HandHeart, List, Map as MapIcon } from 'lucide-react'
import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { formatMoney, localize } from '@openmathesis/core'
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
import type { AnyGenerator, Instance } from '@openmathesis/pack-sdk'
import { avatarFromSeed } from '@openmathesis/pack-themes-default'
import { Button, Card, Dialog, IconButton, useToast } from '@openmathesis/ui'
import {
  approachCells,
  askerOf,
  bindTask,
  cellOf,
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
import { BackButton, Page } from '../components/Page.tsx'
import type { Profile } from '../data/model.ts'
import { useApp } from '../data/StoreProvider.tsx'
import { useLocale, useT } from '../i18n/I18nProvider.tsx'
import { engineContext, getCurriculum, type ProblemResult } from '../learning/engine.ts'
import { attemptOf, GENERATORS } from '../learning/packContent.ts'
import { useLearner } from '../learning/useLearner.ts'
import { profileAvatar } from '../personal/AvatarFigure.tsx'
import { useReward } from '../personal/Reward.tsx'
import { ExplainContext, type ExplainContextValue } from '../screens/practice/Steps.tsx'
import { generatorOf, loadWorldState, WORLD, worldToolkit } from './content.ts'
import { MapCanvas } from './MapCanvas.tsx'
import type { Figure, Scene } from './renderer.ts'
import { TaskView } from './TaskView.tsx'
import { currentMap, same, tilesOf, useWalker } from './useWalker.ts'
import {
  InventoryPanel,
  ListView,
  OffersPanel,
  panelTitle,
  Purse,
  TalkPanel,
  ThanksPanel,
  type Panel,
  type Target,
} from './WorldPanels.tsx'
import styles from './World.module.css'

/** Generators a worked solution may open: the subjects' and the situations'. */
const EXPLAIN_GENERATORS: ReadonlyMap<string, AnyGenerator> = new Map<string, AnyGenerator>([
  ...GENERATORS,
  ...WORLD.situations,
])

/** A task on screen: a quest step's, or the school board's. */
interface ActiveTask {
  readonly task: BoundTask
  readonly seed: string
  readonly lines: readonly string[]
  readonly asker?: string | undefined
  readonly board?: boolean
  readonly settled?: ProblemResult
}

const near = (a: Cell, b: Cell) => Math.abs(a.x - b.x) + Math.abs(a.y - b.y) <= 1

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

const questsDone = (s: WorldState) => Object.values(s.done).reduce((a, b) => a + b, 0)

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
  const walker = useWalker(worldRef, apply)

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

  // Offers: stable while the student walks around (quests.md section 2). The likely skills are
  // worked out again only when a quest is done.
  const doneCount = questsDone(world)
  const likelyNow = () => likelySkills(curriculum, handle.learner, session, ctx())
  const [likely, setLikely] = useState(() => ({ at: doneCount, skills: likelyNow() }))
  if (likely.at !== doneCount) setLikely({ at: doneCount, skills: likelyNow() })
  const { schoolYear } = handle
  const offers = useMemo(
    () => offerQuests(WORLD, world, engineContext(schoolYear), likely.skills),
    [world, likely.skills, schoolYear],
  )

  // Moving ----------------------------------------------------------------------------------

  const onCell = (cell: Cell) => {
    const target = targetsNear(map, cell).find((x) => {
      const c = targetCell(map, x)
      return c && same(c, cell)
    })
    if (target) {
      const c = targetCell(map, target)!
      walker.walkTo(approachCells(map, tiles, c), () => talk(target))
      return
    }
    if (isWalkable(map, tiles, cell)) walker.walkTo([cell])
  }

  const onAct = () => {
    const found = targetsNear(map, walker.at())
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
    toast.show(t('world.paid', { money: formatMoney(taskPay(outcome), locale) }))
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
    apply({
      type: 'start-quest',
      template: tpl.id,
      seed: questSeed(profile.id, ctx().day, questsDone(worldRef.current)),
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
  // Read by the canvas every frame: the walker comes from its ref, the rest from this render.
  const getScene = (): Scene => {
    const w = walker.state.current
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
              <Purse rappen={world.money} locale={locale} />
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
        <BackButton />
        <h1 className={styles.place} data-world-place={world.place ?? world.region}>
          {placeName}
        </h1>
        <Purse rappen={world.money} locale={locale} />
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
            onMove={walker.onMove}
            onAct={onAct}
          />
          <p className={styles.keys}>{t('world.keys')}</p>
        </>
      ) : (
        <ListView
          world={world}
          locale={locale}
          onEnter={walker.enter}
          onLeave={walker.leave}
          onTalk={talk}
          isStep={(x) => !!step && isStepTarget(step, x)}
          goal={stepPlaceId}
        />
      )}

      <Dialog
        open={panel !== undefined}
        onClose={() => setPanel(undefined)}
        title={panelTitle(panel, t, locale)}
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
