import { describe, expect, it } from 'vitest'
import {
  NEW_FACTS_PER_QUARTER_HOUR,
  NEW_SKILL_BLOCK,
  RELEARN_GAP_ITEMS,
  RELEARN_LATER_ITEMS,
} from './config.ts'
import { factGrade, factKey, reviewFact } from './facts.ts'
import { attempt, ctxAt, CURRICULUM, DAY, rng } from './fixture.test-util.ts'
import { newLearner, recordAttempt } from './learner.ts'
import { afterAttempt, nextItem, startSession } from './scheduler/index.ts'
import type {
  Attempt,
  Choice,
  GeneratorInfo,
  LearnerState,
  SessionPlan,
  SessionState,
} from './types.ts'
import { backlogged, factEntries, factTarget, introduceFact } from './words.ts'

const ctx = ctxAt(DAY, 2)
const GEN = CURRICULUM.generators.get('a.gen')!
const DAY_MS = 86_400_000
const only: SessionPlan = { mode: 'endless', skills: ['a', 'b'] }

/** Plays a session where every fact item names a fresh fact unless the choice names one. */
function play(
  learner: LearnerState,
  count: number,
  answer: (c: Choice, fact: string) => Attempt['result'],
) {
  const r = rng('words')
  let session: SessionState = startSession(CURRICULUM, learner, only, ctx)
  let l = learner
  let fresh = 0
  const asked: { choice: Choice; fact: string | undefined }[] = []
  for (let i = 0; i < count; i++) {
    const c = ctxAt(DAY, 2, i * 0.2)
    const choice = nextItem(CURRICULUM, l, session, c, r)!
    const fact = choice.generator === 'a.gen' ? (choice.fact?.fact ?? `new${fresh++}`) : undefined
    asked.push({ choice, fact })
    const a: Attempt = {
      ...attempt(choice.skill, answer(choice, fact ?? ''), {}, c),
      generator: choice.generator,
      level: choice.level,
      ...(fact !== undefined ? { fact } : {}),
    }
    const out = recordAttempt(CURRICULUM, l, a, c)
    l = out.learner
    session = afterAttempt(CURRICULUM, session, choice, a, out.s).session
  }
  return { learner: l, session, asked }
}

describe('words in a session', () => {
  it('brings a missed card back a few items later, then lets it go once it is right', () => {
    const learner = newLearner(CURRICULUM, ctx)
    let misses = 0
    const { asked, session } = play(learner, 30, (_c, fact) =>
      fact === 'new0' && misses++ === 0 ? 'missed' : 'first',
    )
    expect(session.relearn.some((r) => r.fact === 'new0')).toBe(false)
    const missedAt = asked.findIndex((x) => x.fact === 'new0')
    const back = asked.findIndex((x, i) => i > missedAt && x.fact === 'new0')
    expect(back).toBeGreaterThan(missedAt)
    expect(back - missedAt).toBeLessThanOrEqual(RELEARN_GAP_ITEMS + 2)
    expect(asked[back]!.choice).toMatchObject({ reason: 'relearn', fact: { reason: 'relearn' } })
  })

  it('asks no twin with another word after a miss', () => {
    const learner = newLearner(CURRICULUM, ctx)
    const { asked } = play(learner, 6, (_c, fact) => (fact === 'new0' ? 'missed' : 'first'))
    const missedAt = asked.findIndex((x) => x.fact === 'new0')
    expect(asked[missedAt + 1]?.choice.twin).not.toBe(true)
  })

  it('introduces a new card, asks it after a few items and once more later', () => {
    const learner = newLearner(CURRICULUM, ctx)
    let session = startSession(CURRICULUM, learner, only, ctx)
    const choice: Choice = {
      skill: 'a',
      generator: 'a.gen',
      level: 0,
      slot: 'learn',
      p: 0.8,
      reason: 'slot',
      fact: { reason: 'new' },
    }
    session = introduceFact(session, choice, 'hond')
    expect(session.newFacts).toBe(1)
    expect(session.introduced).toBe(1)
    expect(session.relearn).toMatchObject([{ fact: 'hond', after: 1 + RELEARN_GAP_ITEMS, left: 2 }])
    // Answered right when it comes back: once more later, then it leaves the queue.
    const right = (s: SessionState) => {
      const picked: Choice = {
        ...choice,
        reason: 'relearn',
        fact: { reason: 'relearn', fact: 'hond' },
      }
      const a: Attempt = { ...attempt('a', 'first', {}, ctx), fact: 'hond', level: 0 }
      return afterAttempt(CURRICULUM, s, picked, a, 1).session
    }
    session = right(session)
    expect(session.relearn).toMatchObject([
      { fact: 'hond', left: 1, after: 2 + RELEARN_LATER_ITEMS },
    ])
    session = right(session)
    expect(session.relearn).toEqual([])
  })

  it('counts an introduction as a step of the block on a new skill', () => {
    const learner = newLearner(CURRICULUM, ctx)
    const start = startSession(CURRICULUM, learner, only, ctx)
    const choice: Choice = {
      skill: 'a',
      generator: 'a.gen',
      level: 0,
      slot: 'learn',
      p: 0.8,
      reason: 'block',
      startsBlock: true,
      fact: { reason: 'new' },
    }
    const once = introduceFact(start, choice, 'kat')
    expect(once.block).toEqual({ skill: 'a', left: NEW_SKILL_BLOCK - 1 })
    const twice = introduceFact(once, { ...choice, startsBlock: false }, 'hond')
    expect(twice.block).toEqual({ skill: 'a', left: NEW_SKILL_BLOCK - 2 })
    expect(twice.relearn.map((r) => r.after)).toEqual([
      1 + RELEARN_GAP_ITEMS,
      2 + RELEARN_GAP_ITEMS,
    ])
  })

  it('serves due cards before new ones and keeps to the budget of new cards', () => {
    let learner = newLearner(CURRICULUM, ctx)
    const old = ctxAt(DAY - 10, 2)
    learner = {
      ...learner,
      facts: {
        [factKey('a', 'due')]: { ...reviewFact(undefined, 3, old.now), day: old.day, gen: 'a.gen' },
      },
    }
    let session = startSession(CURRICULUM, learner, only, ctx)
    expect(factTarget(learner, session, 'a', GEN, 0, ctx.now)).toEqual({
      reason: 'due',
      fact: 'due',
    })
    session = { ...session, newFacts: NEW_FACTS_PER_QUARTER_HOUR }
    const fresh = { ...learner, facts: {} }
    // Nothing seen yet: a new card even beyond the budget.
    expect(factTarget(fresh, session, 'a', GEN, 0, ctx.now)).toEqual({ reason: 'new' })
    const seenToday = {
      ...learner,
      facts: { [factKey('a', 'kat')]: { ...reviewFact(undefined, 3, ctx.now), day: ctx.day } },
    }
    expect(factTarget(seenToday, session, 'a', GEN, 0, ctx.now)).toEqual({
      reason: 'review',
      fact: 'kat',
    })
  })
})

describe('fact states', () => {
  it('moves a card only with the first answer of a day', () => {
    const learner = newLearner(CURRICULUM, ctx)
    const first = recordAttempt(
      CURRICULUM,
      learner,
      { ...attempt('a', 'missed'), fact: 'hond' },
      ctx,
    )
    const card = first.learner.facts[factKey('a', 'hond')]!
    const later = ctxAt(DAY, 2, 5)
    const again = recordAttempt(
      CURRICULUM,
      first.learner,
      { ...attempt('a', 'first', {}, later), fact: 'hond' },
      later,
    )
    expect(again.learner.facts[factKey('a', 'hond')]).toEqual(card)
    const tomorrow = ctxAt(DAY + 1, 2)
    const next = recordAttempt(
      CURRICULUM,
      first.learner,
      { ...attempt('a', 'first', {}, tomorrow), fact: 'hond' },
      tomorrow,
    )
    expect(next.learner.facts[factKey('a', 'hond')]!.card.reps).toBeGreaterThan(card.card.reps)
  })

  it('counts a quick choice as good, not easy, and collects a chosen card only on a later day', () => {
    expect(factGrade(1, 100, 3000, true)).toBe(3)
    expect(factGrade(1, 100, 3000, false)).toBe(4)
    const learner = newLearner(CURRICULUM, ctx)
    const chosen = recordAttempt(
      CURRICULUM,
      learner,
      { ...attempt('a', 'first'), fact: 'hond', format: 'choice' },
      ctx,
    )
    expect(chosen.learner.facts[factKey('a', 'hond')]!.known).toBeUndefined()
    const typed = recordAttempt(CURRICULUM, learner, { ...attempt('a', 'first'), fact: 'kat' }, ctx)
    expect(typed.learner.facts[factKey('a', 'kat')]!.known).toBe(ctx.now)
  })
})

describe('"Wörter wiederholen"', () => {
  const old = ctxAt(DAY - 10, 2)
  const card = (grade: 1 | 3, at = old) => ({
    ...reviewFact(undefined, grade, at.now),
    day: at.day,
    gen: 'a.gen',
  })
  const learner: LearnerState = {
    ...newLearner(CURRICULUM, ctx),
    facts: {
      [factKey('a', 'kat')]: card(3),
      [factKey('a', 'hond')]: card(1),
      [factKey('a', 'vis')]: card(3, ctx),
    },
  }
  const plan: SessionPlan = { mode: 'endless', words: true, skills: ['a'] }

  it('asks only due cards, the most forgotten first, and ends when none is left', () => {
    let session = startSession(CURRICULUM, learner, plan, ctx)
    let l = learner
    const asked: string[] = []
    for (let i = 0; i < 5; i++) {
      const choice = nextItem(CURRICULUM, l, session, ctx, rng())
      if (!choice) break
      asked.push(choice.fact!.fact!)
      const a: Attempt = {
        ...attempt('a', 'first', {}, ctx),
        fact: choice.fact!.fact!,
        level: choice.level,
      }
      const out = recordAttempt(CURRICULUM, l, a, ctx)
      l = out.learner
      session = afterAttempt(CURRICULUM, session, choice, a, out.s).session
    }
    expect(asked).toEqual(['hond', 'kat'])
  })

  it('lists the cards met with when they come back', () => {
    const entries = factEntries(learner, new Set(['a']), ctx.now)
    expect(entries.map((e) => e.fact)).toEqual(['hond', 'kat', 'vis'])
    expect(entries.map((e) => e.due)).toEqual([true, true, false])
  })
})

describe("new cards in the author's order, tight sets apart (phase 18 C)", () => {
  const ordered: GeneratorInfo = {
    ...GEN,
    levels: GEN.levels.map((l) => ({ ...l, facts: ['rood', 'blauw', 'hand', 'voet'] })),
    sets: { rood: 'colour', blauw: 'colour' },
  }
  const session = startSession(CURRICULUM, newLearner(CURRICULUM, ctx), only, ctx)

  it('names the next card of the level in order', () => {
    const learner = newLearner(CURRICULUM, ctx)
    expect(factTarget(learner, session, 'a', ordered, 0, ctx.now)).toEqual({
      reason: 'new',
      fact: 'rood',
    })
  })

  it('keeps the rest of a tight set waiting after one of it was asked', () => {
    const learner = newLearner(CURRICULUM, ctx)
    const asked: SessionState = {
      ...session,
      items: [
        {
          skill: 'a',
          generator: GEN.id,
          level: 0,
          slot: 'learn',
          reason: 'slot',
          format: 'number',
          s: 1,
          solution: false,
          twin: false,
          closing: false,
          at: ctx.now,
          fact: 'rood',
        },
      ],
    }
    // "rood" was asked a moment ago, so "blauw" (same set) waits: the next card is "hand".
    expect(factTarget(learner, asked, 'a', ordered, 0, ctx.now)).toEqual({
      reason: 'new',
      fact: 'hand',
    })
  })
})

describe('a backlog of due cards before new ones (phase 18 C)', () => {
  it("counts the due cards of the given skills against a quarter hour's budget", () => {
    const base = newLearner(CURRICULUM, ctx)
    const due = reviewFact(undefined, 3, ctx.now - 30 * DAY_MS)
    const facts = (n: number) =>
      Object.fromEntries(Array.from({ length: n }, (_, i) => [factKey('a', `f${i}`), due]))
    const at = ctx.now
    expect(backlogged({ ...base, facts: facts(10) }, new Set(['a']), at)).toBe(false)
    expect(backlogged({ ...base, facts: facts(11) }, new Set(['a']), at)).toBe(true)
    // Cards of skills outside the session do not count.
    expect(backlogged({ ...base, facts: facts(11) }, new Set(['b']), at)).toBe(false)
  })
})
