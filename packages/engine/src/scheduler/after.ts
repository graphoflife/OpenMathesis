/**
 * After an attempt (PLAN.md 8.3, 8.4): the session's item list, the block on a new skill, misses
 * and parking, twins, the relearning queue and break hints.
 */
import {
  BREAK_HINT_MINUTES,
  FAILS_FOR_EASIER,
  FAILS_FOR_LESSON,
  FATIGUE_DROP,
  FATIGUE_MIN_MINUTES,
  NEW_SKILL_BLOCK,
  TWIN_LATER_ITEMS,
} from '../config.ts'
import { relearnAfter } from '../words.ts'
import type { Attempt, Choice, Curriculum, SessionItem, SessionState } from '../types.ts'
import { MS_PER_MINUTE } from '../calendar.ts'
import { trailingFailures } from './session.ts'

export interface SessionStep {
  readonly session: SessionState
  /** Three misses on this skill: offer its lesson; the skill is parked for the session. */
  readonly offerLesson?: string
  /** A gentle, non-blocking break hint. */
  readonly suggestBreak?: 'time' | 'tired'
}

export function afterAttempt(
  curriculum: Curriculum,
  session: SessionState,
  picked: Choice,
  attempt: Attempt,
  s: number,
): SessionStep {
  const format = attempt.format ?? curriculum.generators.get(attempt.generator)?.format ?? 'number'
  const item: SessionItem = {
    skill: attempt.skill,
    generator: attempt.generator,
    level: attempt.level,
    slot: picked.slot,
    reason: picked.reason,
    format,
    s,
    solution: attempt.solution || attempt.result === 'missed',
    twin: picked.twin === true,
    closing: picked.closing === true,
    at: attempt.at,
    ...(attempt.fact !== undefined ? { fact: attempt.fact } : {}),
  }
  const items = [...session.items, item]

  // Block on a new skill.
  let block = session.block
  if (picked.startsBlock) block = { skill: picked.skill, left: NEW_SKILL_BLOCK - 1 }
  else if (block && picked.skill === block.skill && picked.reason === 'block') {
    block = { ...block, left: block.left - 1 }
  }
  if (block && (block.left <= 0 || trailingFailures(items) >= FAILS_FOR_EASIER)) block = undefined

  // A test-out ends at its first miss or after its last check.
  let testOut = session.testOut
  if (testOut && picked.skill === testOut.skill && picked.reason === 'check') {
    testOut = s >= 1 && testOut.left > 1 ? { ...testOut, left: testOut.left - 1 } : undefined
  }

  // Misses and parking: three misses offer the skill's lesson. A skill of cards is not parked: the
  // relearning queue brings the missed cards back (words.ts), which is the second chance.
  const misses = { ...session.misses }
  let parked = session.parked
  let offerLesson: string | undefined
  if (s <= 0) {
    misses[attempt.skill] = (misses[attempt.skill] ?? 0) + 1
    if (misses[attempt.skill] === FAILS_FOR_LESSON) {
      offerLesson = attempt.skill
      if (attempt.fact === undefined) {
        parked = [...parked, attempt.skill]
        if (block?.skill === attempt.skill) block = undefined
      }
    }
  }

  // Twins: served ones leave the queues; a viewed solution queues a later twin.
  let twins = session.twins
  let carried = session.carried
  if (picked.twin) {
    const i = twins.findIndex((t) => t.skill === picked.skill && t.generator === picked.generator)
    if (i >= 0 && twins[i]!.after <= session.items.length) twins = twins.filter((_, j) => j !== i)
    else {
      const k = carried.findIndex(
        (t) => t.skill === picked.skill && t.generator === picked.generator,
      )
      if (k >= 0 && picked.slot === 'mix') carried = carried.filter((_, j) => j !== k)
    }
  }
  // A check (a level-check answer in the feed) and a card have no twin: a failed check makes the
  // skill one to learn, with its lesson; a card comes back through the relearning queue.
  if (item.solution && !item.twin && item.fact === undefined && item.reason !== 'check') {
    twins = [
      ...twins,
      {
        skill: item.skill,
        generator: item.generator,
        level: item.level,
        after: items.length + 1 + TWIN_LATER_ITEMS,
      },
    ]
  }

  // Break hints: every BREAK_HINT_MINUTES in endless mode; once when accuracy drops late.
  const minutes = (attempt.at - session.started) / MS_PER_MINUTE
  let suggestBreak: SessionStep['suggestBreak']
  let breakHints = session.breakHints
  if (session.plan.mode === 'endless' && minutes >= (breakHints + 1) * BREAK_HINT_MINUTES) {
    breakHints++
    suggestBreak = 'time'
  }
  let fatigueHint = session.fatigueHint
  if (!fatigueHint && minutes >= FATIGUE_MIN_MINUTES && items.length >= 12) {
    const accuracy = (list: readonly SessionItem[]) =>
      list.filter((i) => i.s >= 1).length / Math.max(1, list.length)
    if (accuracy(items.slice(0, 6)) - accuracy(items.slice(-6)) >= FATIGUE_DROP) {
      fatigueHint = true
      suggestBreak ??= 'tired'
    }
  }

  return {
    session: {
      ...session,
      items,
      ...(block ? { block } : { block: undefined }),
      ...(testOut ? { testOut } : { testOut: undefined }),
      misses,
      parked,
      twins,
      carried,
      ...relearnAfter(session, picked, attempt, s, items.length + session.introduced),
      introStreak: 0,
      over: session.over || item.closing,
      breakHints,
      fatigueHint,
    },
    ...(offerLesson ? { offerLesson } : {}),
    ...(suggestBreak ? { suggestBreak } : {}),
  }
}
