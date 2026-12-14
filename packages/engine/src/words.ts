/**
 * Words and other facts inside a session (PLAN.md phase 18 C). FSRS (facts.ts) plans the days; this
 * module plans the minutes, like the learning steps of a flash-card app:
 *
 * - which card a fact skill asks: a card the session is relearning, else a due card (most
 *   forgotten first), else a new card while the budget allows, else the weakest card seen;
 * - a short queue in front of FSRS: a missed card comes back a few items later, a new card after
 *   its introduction a few items later and once more later on, until it is answered right.
 *
 * Only the first answer of a day moves a card's FSRS state (learner.ts); repeats inside the day
 * only move it through this queue.
 */
import { MS_PER_DAY } from './calendar.ts'
import {
  MASTERY_CARD_STABILITY_DAYS,
  MAX_INTROS_IN_A_ROW,
  NEW_FACTS_PER_QUARTER_HOUR,
  NEW_FACTS_WINDOW_MS,
  NEW_SKILL_BLOCK,
  NO_FACT_REPEAT_ITEMS,
  RELEARN_GAP_ITEMS,
  RELEARN_LATER_ITEMS,
  RELEARN_NEW_RIGHT,
} from './config.ts'
import { factDue, factKey, factRecall } from './facts.ts'
import type {
  Attempt,
  Choice,
  FactState,
  FactTarget,
  GeneratorInfo,
  LearnerState,
  Relearn,
  SessionState,
} from './types.ts'

/**
 * Where the session stands for the queue: answered items plus introductions, so that a card shown
 * a moment ago is asked after the next few steps, whatever they are.
 */
export const queuePosition = (session: SessionState): number =>
  session.items.length + session.introduced

/** New cards allowed so far in the session: a budget per quarter of an hour, the first at once. */
export function newFactBudget(session: SessionState, now: number): number {
  const quarters = Math.floor((now - session.started) / NEW_FACTS_WINDOW_MS)
  return NEW_FACTS_PER_QUARTER_HOUR * (quarters + 1)
}

/** The cards of one skill (and generator, where the state knows it) with their states. */
function cardsOf(
  learner: LearnerState,
  skill: string,
  generator: string,
): [fact: string, state: FactState][] {
  const prefix = `${skill}|`
  const out: [string, FactState][] = []
  for (const [key, state] of Object.entries(learner.facts)) {
    if (!key.startsWith(prefix)) continue
    if (state.gen !== undefined && state.gen !== generator) continue
    out.push([key.slice(prefix.length), state])
  }
  return out
}

/** Facts of a skill the session should not ask now: queued, or asked a moment ago. */
function busyFacts(session: SessionState, skill: string): Set<string> {
  const busy = new Set(session.relearn.filter((r) => r.skill === skill).map((r) => r.fact))
  for (const item of session.items.slice(-NO_FACT_REPEAT_ITEMS)) {
    if (item.skill === skill && item.fact !== undefined) busy.add(item.fact)
  }
  return busy
}

/**
 * Which card a fact skill asks next (for a generator whose instances name a fact). Due cards
 * first, most forgotten first; then a new card while the budget allows, the next one in the author's
 * order of the level (`LevelInfo.facts`); then the weakest card already seen. A fact skill with
 * nothing seen yet always gets a new card. A card of a tight set (colours) waits while
 * another of its set was asked a moment ago (PLAN.md 18 C).
 */
export function factTarget(
  learner: LearnerState,
  session: SessionState,
  skill: string,
  gen: GeneratorInfo,
  level: number,
  now: number,
  /** Which facts may be new (a writing skill that follows a deck, follows.ts); all when absent. */
  mayBeNew?: (fact: string) => boolean,
): FactTarget {
  const busy = busyFacts(session, skill)
  const recentSets = new Set<string>()
  for (const item of session.items.slice(-NO_FACT_REPEAT_ITEMS)) {
    const set = item.skill === skill && item.fact !== undefined ? gen.sets?.[item.fact] : undefined
    if (set !== undefined) recentSets.add(set)
  }
  const waiting = (fact: string) => {
    const set = gen.sets?.[fact]
    return busy.has(fact) || (set !== undefined && recentSets.has(set))
  }
  const cards = cardsOf(learner, skill, gen.id).filter(([fact]) => !waiting(fact))
  const weakest = (list: [string, FactState][]) => {
    let best: string | undefined
    let bestRecall = Infinity
    for (const [fact, state] of list) {
      const recall = factRecall(state, now) ?? 0
      if (recall < bestRecall) {
        best = fact
        bestRecall = recall
      }
    }
    return best
  }
  const fresh = (): FactTarget => {
    const next = gen.levels[level]?.facts?.find(
      (fact) =>
        learner.facts[factKey(skill, fact)] === undefined &&
        !waiting(fact) &&
        (mayBeNew?.(fact) ?? true),
    )
    return next === undefined ? { reason: 'new' } : { reason: 'new', fact: next }
  }
  const due = weakest(cards.filter(([, state]) => factDue(state, now)))
  if (due !== undefined) return { reason: 'due', fact: due }
  if (session.newFacts < newFactBudget(session, now)) return fresh()
  const seen = weakest(cards)
  if (seen !== undefined) return { reason: 'review', fact: seen }
  return fresh()
}

/**
 * Whether a new card may be shown now: within the budget, and not after MAX_INTROS_IN_A_ROW
 * introductions without a question between them.
 */
export function mayIntroduce(session: SessionState, now: number): boolean {
  return session.newFacts < newFactBudget(session, now) && session.introStreak < MAX_INTROS_IN_A_ROW
}

/** The card of the relearning queue whose turn comes first, due or not, among the allowed skills. */
export function earliestRelearn(
  session: SessionState,
  allowed: ReadonlySet<string>,
): Relearn | undefined {
  let best: Relearn | undefined
  for (const r of session.relearn) {
    if (allowed.has(r.skill) && (!best || r.after < best.after)) best = r
  }
  return best
}

/** The first card of the relearning queue that is due now among the allowed skills. */
export function waitingRelearn(
  session: SessionState,
  allowed: ReadonlySet<string>,
): Relearn | undefined {
  const at = queuePosition(session)
  return session.relearn.find((r) => r.after <= at && allowed.has(r.skill))
}

/**
 * A new card was introduced (shown with its meaning, not asked): it counts against the budget and
 * is asked a few steps later, then once more later on. It is a step of the session: it starts or
 * continues the block on a new skill like an answered item does (scheduler `afterAttempt`).
 */
export function introduceFact(session: SessionState, choice: Choice, fact: string): SessionState {
  const rest = session.relearn.filter((r) => !(r.skill === choice.skill && r.fact === fact))
  const block = choice.startsBlock
    ? { skill: choice.skill, left: NEW_SKILL_BLOCK - 1 }
    : session.block && session.block.skill === choice.skill && choice.reason === 'block'
      ? { ...session.block, left: session.block.left - 1 }
      : session.block
  return {
    ...session,
    block: block && block.left > 0 ? block : undefined,
    newFacts: session.newFacts + 1,
    introduced: session.introduced + 1,
    introStreak: session.introStreak + 1,
    relearn: [
      ...rest,
      {
        skill: choice.skill,
        generator: choice.generator,
        level: choice.level,
        fact,
        after: queuePosition(session) + 1 + RELEARN_GAP_ITEMS,
        left: RELEARN_NEW_RIGHT,
      },
    ],
  }
}

/**
 * The queue after an answer on a card. A miss puts the card back a few items later; a right
 * answer on a queued card brings it back once more later on or lets it go. A new card asked
 * without an introduction (a number fact) counts against the budget and comes back once later.
 * `position` is the queue position after this answer.
 */
export function relearnAfter(
  session: SessionState,
  picked: Choice,
  attempt: Attempt,
  s: number,
  position: number,
): Pick<SessionState, 'relearn' | 'newFacts'> {
  const fact = attempt.fact
  if (fact === undefined) return { relearn: session.relearn, newFacts: session.newFacts }
  const queued = session.relearn.find((r) => r.skill === attempt.skill && r.fact === fact)
  const rest = session.relearn.filter((r) => r !== queued)
  const fresh = picked.fact?.reason === 'new' && !queued
  const newFacts = session.newFacts + (fresh ? 1 : 0)
  const entry = (after: number, left: number): Relearn => ({
    skill: attempt.skill,
    generator: attempt.generator,
    level: attempt.level,
    fact,
    after: position + after,
    left,
  })
  if (s <= 0) {
    return {
      relearn: [...rest, entry(RELEARN_GAP_ITEMS, Math.max(1, queued?.left ?? 1))],
      newFacts,
    }
  }
  const left = queued ? queued.left - 1 : fresh ? 1 : 0
  return {
    relearn: left > 0 ? [...rest, entry(RELEARN_LATER_ITEMS, left)] : rest,
    newFacts,
  }
}

/** A card the learner has met, for the "Wörter" page: its state and when it comes back. */
export interface FactEntry {
  readonly skill: string
  readonly fact: string
  /** When the card is due again (ms since the epoch). */
  readonly next: number
  readonly due: boolean
  /** Known for the long run (stability of at least MASTERY_CARD_STABILITY_DAYS). */
  readonly known: boolean
}

/** Every card met in the given skills, the next to come back first. */
export function factEntries(
  learner: LearnerState,
  skills: ReadonlySet<string>,
  now: number,
): FactEntry[] {
  const out: FactEntry[] = []
  for (const [key, state] of Object.entries(learner.facts)) {
    const bar = key.indexOf('|')
    const skill = key.slice(0, bar)
    if (!skills.has(skill)) continue
    out.push({
      skill,
      fact: key.slice(bar + 1),
      next: state.last + state.card.scheduledDays * MS_PER_DAY,
      due: factDue(state, now),
      known: state.card.stability >= MASTERY_CARD_STABILITY_DAYS,
    })
  }
  return out.sort((a, b) => a.next - b.next)
}

/**
 * Whether the due cards of the given skills are more than a quarter hour's budget of new ones: a
 * backlog is worked off before anything new comes (PLAN.md 18 C).
 */
export function backlogged(
  learner: LearnerState,
  skills: ReadonlySet<string>,
  now: number,
): boolean {
  let due = 0
  for (const [key, state] of Object.entries(learner.facts)) {
    if (!skills.has(key.slice(0, key.indexOf('|'))) || !factDue(state, now)) continue
    if (++due > NEW_FACTS_PER_QUARTER_HOUR) return true
  }
  return false
}

/**
 * The most forgotten due card among the given skills, with the generator that asks it, for
 * "Wörter wiederholen" (a session of due cards only). Cards the session is relearning or asked a
 * moment ago wait.
 */
export function dueFact(
  learner: LearnerState,
  session: SessionState,
  skills: ReadonlySet<string>,
  generatorOf: (skill: string, state: FactState) => string | undefined,
  now: number,
): { skill: string; generator: string; fact: string } | undefined {
  let best: { skill: string; generator: string; fact: string } | undefined
  let bestRecall = Infinity
  const busy = new Map<string, Set<string>>()
  for (const [key, state] of Object.entries(learner.facts)) {
    const bar = key.indexOf('|')
    const skill = key.slice(0, bar)
    if (!skills.has(skill) || !factDue(state, now)) continue
    const fact = key.slice(bar + 1)
    if (!busy.has(skill)) busy.set(skill, busyFacts(session, skill))
    if (busy.get(skill)!.has(fact)) continue
    const generator = generatorOf(skill, state)
    const recall = factRecall(state, now) ?? 0
    if (generator !== undefined && recall < bestRecall) {
      best = { skill, generator, fact }
      bestRecall = recall
    }
  }
  return best
}
