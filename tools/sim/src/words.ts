/**
 * Words (PLAN.md phase 18 C, engine words.ts): simulated learners meet the cards of one fact skill,
 * each new card shown before it is asked, as in a language pack. A plain memory stands in for the
 * learner: a card shown or answered right gets more likely to be recalled, a missed card drops, and
 * every night it fades, the less the more often it was recalled (the spacing effect). Measured:
 * - in one session: how many missed cards come back, and whether the new cards stay within the
 *   budget per quarter of an hour;
 * - over days, on two lists of 200 cards practised together: whether a new card is ever shown
 *   while more cards of the two are due than a quarter hour's budget, and whether a list ever
 *   counts as mastered before 80 % of its cards are stable.
 */
import { createRng, type Rng } from '@openmathesis/core'
import {
  afterAttempt,
  cardCoverage,
  config,
  curriculumFromPacks,
  factDue,
  introduceFact,
  MS_PER_DAY,
  newLearner,
  nextItem,
  recordAttempt,
  skillLevel,
  startSession,
  type Attempt,
  type Choice,
  type Curriculum,
  type LearnerState,
} from '@openmathesis/engine'
import { nlPack } from '@openmathesis/pack-nl-de'
import { CURRICULUM, ctxOf, FIRST_DAY } from './run.ts'

const ITEM_MS = 30_000
const ITEMS = 60
/** Misses this close to the end of the session have no room to come back; they are not counted. */
const TAIL = 8
const QUARTER_MS = config.NEW_FACTS_WINDOW_MS
/** The long run: daily sessions of this many items over this many days. */
const LONG_DAYS = 60
const LONG_ITEMS = 40
const LIST_CARDS = 200
/** Share of stable cards below which a list must not count as mastered (the engine asks 90 %). */
const STABLE_SHARE = 0.8

/** The first skills of the curriculum whose problems name facts. */
const factSkills = (curriculum: Curriculum, count: number) =>
  curriculum.skillOrder
    .filter((id) =>
      curriculum.skills.get(id)!.generators.some((g) => curriculum.generators.get(g)!.facts),
    )
    .slice(0, count)

/** What one student remembers, by `skill|card`: recall chance and how often it was recalled. */
type Memory = Map<string, { p: number; rights: number }>

interface SessionLog {
  /** Times new cards were shown. */
  readonly newAt: number[]
  /** New cards shown while more cards were due than a quarter hour's budget. */
  underLoad: number
  misses: number
  returned: number
}

/** One session of one student on fact skills; returns the learner afterwards. */
function wordSession(
  curriculum: Curriculum,
  skills: readonly string[],
  start: LearnerState,
  day: number,
  items: number,
  memory: Memory,
  rng: Rng,
  log: SessionLog,
  /** Sees every choice with the learner it was made for (the follows experiment). */
  watch?: (choice: Choice, learner: LearnerState, now: number) => void,
): LearnerState {
  const begin = day * MS_PER_DAY + 9 * 3_600_000
  let learner = start
  let session = startSession(curriculum, learner, { mode: 'endless', skills }, ctxOf(day, 4, begin))
  const open = new Set<string>()
  let fresh = memory.size
  let steps = 0
  for (let i = 0; i < items; steps++) {
    if (steps > items * 3) break
    const now = begin + i * ITEM_MS
    const ctx = ctxOf(day, 4, now)
    const choice = nextItem(curriculum, learner, session, ctx, rng)
    if (!choice) break
    watch?.(choice, learner, now)
    if (!choice.fact) {
      // An item of the skill without a fact (another generator): answered and moved on.
      i++
      continue
    }
    if (choice.fact.reason === 'new') {
      const fact = choice.fact.fact ?? `card${fresh++}`
      const due = Object.entries(learner.facts).filter(
        ([key, state]) => skills.includes(key.slice(0, key.indexOf('|'))) && factDue(state, now),
      ).length
      if (due > config.NEW_FACTS_PER_QUARTER_HOUR) log.underLoad++
      log.newAt.push(now)
      session = introduceFact(session, choice, fact)
      memory.set(`${choice.skill}|${fact}`, { p: 0.75, rights: 0 })
      continue
    }
    const fact = choice.fact.fact
    const key = `${choice.skill}|${fact}`
    if (open.delete(key)) log.returned++
    const { p, rights } = memory.get(key) ?? { p: 0.3, rights: 0 }
    const right = rng.chance(p)
    const attempt: Attempt = {
      skill: choice.skill,
      generator: choice.generator,
      level: choice.level,
      at: now,
      day,
      ms: right ? 2500 : 6000,
      result: right ? 'first' : 'missed',
      hints: 0,
      solution: !right,
      fact,
    }
    const out = recordAttempt(curriculum, learner, attempt, ctx)
    learner = out.learner
    session = afterAttempt(curriculum, session, choice, attempt, out.s).session
    memory.set(
      key,
      right ? { p: Math.min(0.97, p + 0.12), rights: rights + 1 } : { p: 0.6, rights },
    )
    if (!right && i < items - TAIL) {
      log.misses++
      open.add(key)
    }
    i++
  }
  return learner
}

/** Overnight: every card fades towards a guess, the less the more often it was recalled. */
function fade(memory: Memory): void {
  for (const [fact, m] of memory) {
    memory.set(fact, { ...m, p: 0.3 + (m.p - 0.3) * (1 - 0.3 / (1 + m.rights)) })
  }
}

const emptyLog = (): SessionLog => ({ newAt: [], underLoad: 0, misses: 0, returned: 0 })

export function wordsExperiment(students: number, salt = '') {
  const skills = factSkills(CURRICULUM, 1)
  let misses = 0
  let returned = 0
  let maxNewPerQuarter = 0
  for (let k = 0; k < students; k++) {
    const rng = createRng(`${salt}words-${k}`)
    const start = FIRST_DAY * MS_PER_DAY + 9 * 3_600_000
    const log = emptyLog()
    const learner = newLearner(CURRICULUM, ctxOf(FIRST_DAY, 4, start))
    wordSession(CURRICULUM, skills, learner, FIRST_DAY, ITEMS, new Map(), rng, log)
    misses += log.misses
    returned += log.returned
    for (let q = start; q < start + ITEMS * ITEM_MS; q += QUARTER_MS) {
      const inQuarter = log.newAt.filter((t) => t >= q && t < q + QUARTER_MS).length
      maxNewPerQuarter = Math.max(maxNewPerQuarter, inQuarter)
    }
  }
  return {
    skill: skills[0]!,
    misses,
    returned,
    share: misses ? returned / misses : 1,
    maxNewPerQuarter,
    budget: config.NEW_FACTS_PER_QUARTER_HOUR,
  }
}

/** The curriculum with the fact skills' generators listing LIST_CARDS cards in order. */
function withLists(skills: readonly string[]): Curriculum {
  const cards = Array.from({ length: LIST_CARDS }, (_, i) => `card${i}`)
  const generators = new Map(CURRICULUM.generators)
  for (const id of skills.flatMap((s) => CURRICULUM.skills.get(s)!.generators)) {
    const gen = generators.get(id)!
    if (gen.facts) {
      generators.set(id, { ...gen, levels: gen.levels.map((l) => ({ ...l, facts: cards })) })
    }
  }
  return { ...CURRICULUM, generators }
}

/**
 * Daily sessions on two lists of 200 cards over two months. Counted: new cards shown under a
 * backlog (more due than a quarter hour's budget), and days a list counted as mastered while fewer
 * than 80 % of its cards were stable.
 */
export function wordListExperiment(students: number, salt = '') {
  const skills = factSkills(CURRICULUM, 2)
  const curriculum = withLists(skills)
  let underLoad = 0
  let introduced = 0
  let early = 0
  let mastered = 0
  let coverage = 0
  for (let k = 0; k < students; k++) {
    const rng = createRng(`${salt}word-list-${k}`)
    const memory: Memory = new Map()
    let learner = newLearner(curriculum, ctxOf(FIRST_DAY, 4))
    let done = false
    for (let d = 0; d < LONG_DAYS; d++) {
      const day = FIRST_DAY + d
      const log = emptyLog()
      learner = wordSession(curriculum, skills, learner, day, LONG_ITEMS, memory, rng, log)
      underLoad += log.underLoad
      introduced += log.newAt.length
      fade(memory)
      const ctx = ctxOf(day, 4, day * MS_PER_DAY + 20 * 3_600_000)
      for (const skill of skills) {
        if (skillLevel(curriculum, learner, skill, ctx).level !== 'mastered') continue
        if ((cardCoverage(curriculum, learner, skill) ?? 0) < STABLE_SHARE) early++
        done = true
      }
    }
    if (done) mastered++
    for (const skill of skills) coverage += cardCoverage(curriculum, learner, skill) ?? 0
  }
  return {
    skills,
    students,
    underLoad,
    introduced,
    early,
    mastered,
    coverage: coverage / students / skills.length,
  }
}

/** Writing follows recognising: the Dutch greetings, their picture cards and their typing skill. */
const CARDS = 'nl.greetings.cards'
const WRITE = 'nl.greetings.words'
const FOLLOW_DAYS = 10
const FOLLOW_ITEMS = 30

/**
 * Daily sessions on the greetings cards and their typing skill (SkillDef.follows): a word is
 * asked to be written as new only once its picture card is known, and writing starts while the
 * deck is still being learned, not only after all of it is secure.
 */
export function followsExperiment(students: number, salt = '') {
  const nl = curriculumFromPacks([nlPack], () => true)
  const follows = nl.skills.get(WRITE)!.follows!
  let early = 0
  let written = 0
  let started = 0
  let beforeDeck = 0
  for (let k = 0; k < students; k++) {
    const rng = createRng(`${salt}follows-${k}`)
    const memory: Memory = new Map()
    let learner = newLearner(nl, ctxOf(FIRST_DAY, 4))
    let first: { deck: boolean } | undefined
    for (let d = 0; d < FOLLOW_DAYS; d++) {
      const day = FIRST_DAY + d
      learner = wordSession(
        nl,
        [CARDS, WRITE],
        learner,
        day,
        FOLLOW_ITEMS,
        memory,
        rng,
        emptyLog(),
        (choice, l, now) => {
          if (choice.skill !== WRITE) return
          if (!first) {
            const level = skillLevel(nl, l, CARDS, ctxOf(day, 4, now)).level
            first = { deck: level === 'mastered' }
          }
          if (choice.fact?.reason !== 'new' || choice.fact.fact === undefined) return
          written++
          const card = l.facts[`${CARDS}|${follows.cardPrefix}${choice.fact.fact}`]
          if (card?.known === undefined) early++
        },
      )
      fade(memory)
    }
    if (first) {
      started++
      if (!first.deck) beforeDeck++
    }
  }
  return { students, early, written, started, beforeDeck }
}
