/**
 * `summarizeProgress` (PLAN.md section 12): levels per skill, topic and area.
 * The overview pages, the export and the teacher dashboard all use it, so
 * student and teacher see the same picture. Also the end of a session and
 * its summary.
 */
import { MS_PER_MINUTE } from './calendar.ts'
import { ACTIVITY_DAYS, SNAPSHOT_WEEKS, TWINS_NEXT_SESSION_MAX } from './config.ts'
import { isPracticable } from './curriculum.ts'
import { dueFactSkills, factKey } from './facts.ts'
import { goalSkills, openGoals } from './learner.ts'
import { expectedYear, isExpected, LEVELS, levelRank, skillLevel, skillStatus } from './model.ts'
import { isReviewDue, learnCandidates, poolsOf } from './scheduler/candidates.ts'
import { traitsAfterSession } from './traits.ts'
import type {
  Curriculum,
  DayActivity,
  DeckInfo,
  EngineContext,
  Goal,
  LearnerState,
  Level,
  SessionState,
  SkillStatus,
  Twin,
} from './types.ts'

export interface SkillProgress {
  readonly id: string
  readonly topic: string
  readonly year: number
  /** Has problems; skills without them are shown but cannot be practised yet. */
  readonly practicable: boolean
  readonly level: Level
  readonly inferred: boolean
  readonly status: SkillStatus
  /** A review is due or the skill became shaky: the "refresh" marker. */
  readonly refresh: boolean
  /** The feed would work on it next. */
  readonly next: boolean
  /** Belongs to a later school year and has not been started. */
  readonly later: boolean
  readonly attempts: number
  readonly firstTry: number
  readonly hints: number
  readonly solutions: number
  /** Most frequent misconception tags, most frequent first. */
  readonly bugs: readonly string[]
}

export type LevelCounts = Readonly<Record<Level, number>>

/** Cards of the decks (Lernkarten): how many are collected of how many. Never a ranking. */
export interface CardCount {
  readonly collected: number
  readonly total: number
}

/**
 * A card is collected once it was recognised right at the first try
 * (`FactState.known`); forgetting it later does not take it back.
 */
export function cardCollected(learner: LearnerState, skill: string, card: string): boolean {
  return learner.facts[factKey(skill, card)]?.known !== undefined
}

/** The collected cards of a deck, in deck order. */
export function collectedCards(learner: LearnerState, deck: DeckInfo): string[] {
  return deck.cards.filter((card) => cardCollected(learner, deck.skill, card))
}

const addCards = (a: CardCount | undefined, b: CardCount | undefined): CardCount | undefined =>
  a && b ? { collected: a.collected + b.collected, total: a.total + b.total } : (a ?? b)

export interface TopicProgress {
  readonly id: string
  readonly area: string
  readonly years: readonly [number, number]
  readonly skills: readonly string[]
  readonly level: Level
  readonly inferred: boolean
  /** 0–1, for rings and trends. */
  readonly progress: number
  readonly counts: LevelCounts
  readonly next: boolean
  readonly later: boolean
  readonly refresh: boolean
  /** Weekly progress, oldest first, ending with now. */
  readonly trend: readonly number[]
  readonly attempts: number
  /** Problems right at the first try without help. */
  readonly firstTry: number
  readonly hints: number
  readonly solutions: number
  /** The earliest open goal that includes this topic. */
  readonly goal?: Goal
  /** Cards of the topic's decks, when it has any. */
  readonly cards?: CardCount
}

export interface AreaProgress {
  readonly id: string
  readonly topics: readonly string[]
  readonly progress: number
  readonly counts: LevelCounts
  /** Cards of the area's topics, when any has a deck (a subject sums its areas). */
  readonly cards?: CardCount
}

export interface ProgressSummary {
  readonly skills: Readonly<Record<string, SkillProgress>>
  readonly topics: Readonly<Record<string, TopicProgress>>
  readonly areas: Readonly<Record<string, AreaProgress>>
  /** The subject ring: progress on the skills up to the student's school year. */
  readonly progress: number
  /** Topics the feed works on next, most relevant first (at most three). */
  readonly next: readonly string[]
}

/** A topic is at level L when at least this share of its skills is at L or above. */
const TOPIC_LEVEL_SHARE = 0.75

const emptyCounts = (): Record<Level, number> =>
  Object.fromEntries(LEVELS.map((l) => [l, 0])) as Record<Level, number>

const mean = (values: readonly number[]) =>
  values.length ? values.reduce((a, b) => a + b, 0) / values.length : 0

export function summarizeProgress(
  curriculum: Curriculum,
  learner: LearnerState,
  ctx: EngineContext,
): ProgressSummary {
  const allowed = curriculum.skillOrder.filter((id) => isPracticable(curriculum, id))
  const pools = poolsOf(curriculum, learner, ctx, allowed)
  const { satisfied } = pools
  const learn = learnCandidates(curriculum, learner, ctx, pools).sort((a, b) => b.score - a.score)
  const dueFacts = dueFactSkills(learner.facts, ctx.now)
  const nextSkills = new Set(learn.slice(0, 5).map((c) => c.skill))

  const skills: Record<string, SkillProgress> = {}
  for (const id of curriculum.skillOrder) {
    const info = curriculum.skills.get(id)!
    const st = learner.skills[id]
    const { level, inferred } = skillLevel(curriculum, learner, id, ctx)
    const status = skillStatus(curriculum, learner, id, satisfied)
    skills[id] = {
      id,
      topic: info.topic,
      year: info.year,
      practicable: isPracticable(curriculum, id),
      level,
      inferred,
      status,
      refresh:
        !!st?.review && (st.shaky === true || isReviewDue(curriculum, learner, id, ctx, dueFacts)),
      next: nextSkills.has(id),
      later:
        level === 'notStarted' &&
        info.year >= (expectedYear(curriculum, ctx, info.area) ?? Infinity) + 1,
      attempts: st?.attempts ?? 0,
      firstTry: st?.firstTry ?? 0,
      hints: st?.hints ?? 0,
      solutions: st?.solutions ?? 0,
      bugs: Object.entries(st?.bugs ?? {})
        .sort((a, b) => b[1] - a[1])
        .map(([tag]) => tag),
    }
  }

  const goals = openGoals(learner, ctx.day).sort((a, b) => a.due - b.due)
  const cardsByTopic = new Map<string, CardCount>()
  for (const deck of curriculum.decks.values()) {
    const count = { collected: collectedCards(learner, deck).length, total: deck.cards.length }
    cardsByTopic.set(deck.topic, addCards(cardsByTopic.get(deck.topic), count)!)
  }
  const topics: Record<string, TopicProgress> = {}
  for (const topic of curriculum.topics.values()) {
    const all = topic.skills.map((id) => skills[id]!)
    const practicable = all.filter((s) => s.practicable)
    const counted = practicable.length ? practicable : all
    const counts = emptyCounts()
    for (const s of counted) counts[s.level]++
    let level: Level = 'notStarted'
    let inferred = false
    for (let rank = LEVELS.length - 1; rank > 0; rank--) {
      const reached = counted.filter((s) => levelRank(s.level) >= rank)
      if (counted.length && reached.length >= TOPIC_LEVEL_SHARE * counted.length) {
        level = LEVELS[rank]!
        inferred = reached.filter((s) => s.inferred).length * 2 > reached.length
        break
      }
    }
    const progress = mean(counted.map((s) => levelRank(s.level) / (LEVELS.length - 1)))
    const goal = goals.find(
      (g) => g.topics.includes(topic.id) && goalSkills(curriculum, g).length > 0,
    )
    topics[topic.id] = {
      id: topic.id,
      area: topic.area,
      years: topic.years,
      skills: topic.skills,
      level,
      inferred,
      progress,
      counts,
      next: all.some((s) => s.next),
      later:
        level === 'notStarted' &&
        topic.years[0] > (expectedYear(curriculum, ctx, topic.area) ?? Infinity),
      refresh: all.some((s) => s.refresh),
      trend: [...learner.snapshots.map((s) => s.topics[topic.id] ?? 0), progress],
      attempts: all.reduce((a, s) => a + s.attempts, 0),
      firstTry: all.reduce((a, s) => a + s.firstTry, 0),
      hints: all.reduce((a, s) => a + s.hints, 0),
      solutions: all.reduce((a, s) => a + s.solutions, 0),
      ...(goal ? { goal } : {}),
      ...(cardsByTopic.has(topic.id) ? { cards: cardsByTopic.get(topic.id)! } : {}),
    }
  }

  const areas: Record<string, AreaProgress> = {}
  for (const area of curriculum.areas.values()) {
    const list = area.topics.map((id) => topics[id]!)
    const counts = emptyCounts()
    for (const t of list) for (const l of LEVELS) counts[l] += t.counts[l]
    const cards = list.reduce<CardCount | undefined>((sum, t) => addCards(sum, t.cards), undefined)
    areas[area.id] = {
      id: area.id,
      topics: area.topics,
      progress: mean(list.filter((t) => !t.later).map((t) => t.progress)),
      counts,
      ...(cards ? { cards } : {}),
    }
  }

  // What the school year expects (`isExpected`).
  const expected = Object.values(skills).filter(
    (s) => s.practicable && isExpected(curriculum, ctx, curriculum.skills.get(s.id)!),
  )
  const next = [...new Set(learn.map((c) => curriculum.skills.get(c.skill)!.topic))].slice(0, 3)

  return {
    skills,
    topics,
    areas,
    progress: mean(expected.map((s) => levelRank(s.level) / (LEVELS.length - 1))),
    next,
  }
}

// End of a session -------------------------------------------------------------------------------

export interface SessionSummary {
  readonly minutes: number
  readonly items: number
  /** Right at the first try without help. */
  readonly solved: number
  /** Skills practised, in order of first appearance, with their level before and after. */
  readonly skills: readonly {
    readonly skill: string
    readonly items: number
    readonly before: Level
    readonly after: Level
  }[]
  readonly mastered: readonly string[]
  /** Skills that moved up at least one level. */
  readonly improved: readonly string[]
  /** Problems solved after a hint, a second try or a worked solution: effort worth naming. */
  readonly persisted: number
}

export function summarizeSession(
  curriculum: Curriculum,
  learner: LearnerState,
  session: SessionState,
  ctx: EngineContext,
): SessionSummary {
  const order: string[] = []
  const counts = new Map<string, number>()
  for (const item of session.items) {
    if (!counts.has(item.skill)) order.push(item.skill)
    counts.set(item.skill, (counts.get(item.skill) ?? 0) + 1)
  }
  const skills = order.map((skill) => ({
    skill,
    items: counts.get(skill)!,
    before: session.before[skill] ?? 'notStarted',
    after: skillLevel(curriculum, learner, skill, ctx).level,
  }))
  const end = session.items.at(-1)?.at ?? ctx.now
  return {
    minutes: Math.max(0, (end - session.started) / MS_PER_MINUTE),
    items: session.items.length,
    solved: session.items.filter((i) => i.s >= 1).length,
    skills,
    mastered: skills
      .filter((s) => s.after === 'mastered' && s.before !== 'mastered')
      .map((s) => s.skill),
    improved: skills.filter((s) => levelRank(s.after) > levelRank(s.before)).map((s) => s.skill),
    persisted:
      session.items.filter((i) => i.s > 0 && i.s < 1).length +
      session.items.filter((i) => i.twin && i.s >= 1).length,
  }
}

/**
 * Closes a session: session-level traits, twins for the next session and
 * the weekly snapshot for the trend. `quit` means the student left before
 * the planned end.
 */
export function endSession(
  curriculum: Curriculum,
  learner: LearnerState,
  session: SessionState,
  ctx: EngineContext,
  quit: boolean,
): LearnerState {
  if (!session.items.length) return learner
  const items = session.items
  const third = Math.floor(items.length / 3)
  const accuracy = (list: typeof items) =>
    list.filter((i) => i.s >= 1).length / Math.max(1, list.length)
  const traits = traitsAfterSession(learner.traits, {
    minutes: ((items.at(-1)!.at ?? ctx.now) - session.started) / MS_PER_MINUTE,
    quitAfterError: quit && items.at(-1)!.s <= 0,
    ...(third >= 3
      ? { fatigue: accuracy(items.slice(0, third)) - accuracy(items.slice(-third)) }
      : {}),
  })

  // Twins: what was not served yet, and one per viewed solution ("again next time").
  const twins: Twin[] = [...session.carried]
  for (const t of session.twins)
    twins.push({ skill: t.skill, generator: t.generator, level: t.level })
  for (const i of items) {
    // A failed check (a level-check answer) is not practice: the skill comes back with its lesson.
    if (i.solution && !i.twin && i.reason !== 'check')
      twins.push({ skill: i.skill, generator: i.generator, level: i.level })
  }
  const unique = twins.filter(
    (t, i) => twins.findIndex((u) => u.skill === t.skill && u.generator === t.generator) === i,
  )

  let next: LearnerState = { ...learner, traits, twins: unique.slice(-TWINS_NEXT_SESSION_MAX) }

  // Weekly snapshot of topic progress (one per week; the week's latest wins).
  const summary = summarizeProgress(curriculum, next, ctx)
  const topics = Object.fromEntries(
    Object.values(summary.topics).map((t) => [t.id, Math.round(t.progress * 1000) / 1000]),
  )
  const last = next.snapshots.at(-1)
  const snapshots =
    last && ctx.day - last.day < 7
      ? [...next.snapshots.slice(0, -1), { day: last.day, topics }]
      : [...next.snapshots, { day: ctx.day, topics }]
  next = { ...next, snapshots: snapshots.slice(-SNAPSHOT_WEEKS) }

  // Activity per day, for the export (minutes and problems of the last week).
  const minutes = Math.max(0, ((items.at(-1)!.at ?? ctx.now) - session.started) / MS_PER_MINUTE)
  const log = next.activity ?? []
  const today = log.at(-1)?.day === session.day ? log.at(-1)! : undefined
  const entry: DayActivity = {
    day: session.day,
    minutes: Math.round((today?.minutes ?? 0) + minutes),
    items: (today?.items ?? 0) + items.length,
  }
  const activity = [...(today ? log.slice(0, -1) : log), entry].slice(-ACTIVITY_DAYS)
  return { ...next, activity }
}

/** Minutes and problems from `day − days + 1` to `day`. */
export function recentActivity(
  learner: LearnerState,
  day: number,
  days = 7,
): { readonly minutes: number; readonly items: number } {
  let minutes = 0
  let items = 0
  for (const a of learner.activity ?? []) {
    if (a.day > day - days && a.day <= day) {
      minutes += a.minutes
      items += a.items
    }
  }
  return { minutes, items }
}
