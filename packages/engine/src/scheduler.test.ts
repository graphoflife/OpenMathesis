import { describe, expect, it } from 'vitest'
import { newLearner, setGoal } from './learner.ts'
import { recordAttempt } from './record.ts'
import {
  afterAttempt,
  goalStatus,
  isClosing,
  itemsToSecure,
  nextItem,
  startSession,
} from './scheduler/index.ts'
import { buildCurriculum } from './curriculum.ts'
import { CURRICULUM, DAY, attempt, ctxAt, rng } from './fixture.test-util.ts'
import type {
  Attempt,
  Choice,
  GeneratorInfo,
  LearnerState,
  SessionPlan,
  SessionState,
} from './types.ts'

const ctx = ctxAt(DAY, 2)

/** Plays a session: `answer` decides the result of each chosen item. */
function play(
  learner: LearnerState,
  plan: SessionPlan,
  answer: (c: Choice, i: number) => Partial<Attempt> & { result: Attempt['result'] },
  count: number,
  seed = 'play',
) {
  const r = rng(seed)
  let session: SessionState = startSession(CURRICULUM, learner, plan, ctx)
  let l = learner
  const choices: Choice[] = []
  const lessons: string[] = []
  for (let i = 0; i < count && !session.over; i++) {
    const c = ctxAt(DAY, 2, i)
    const choice = nextItem(CURRICULUM, l, session, c, r)
    if (!choice) break
    choices.push(choice)
    const a: Attempt = {
      ...attempt(choice.skill, 'first', {}, c),
      generator: choice.generator,
      level: choice.level,
      ...answer(choice, i),
    }
    const out = recordAttempt(CURRICULUM, l, a, c)
    l = out.learner
    const step = afterAttempt(CURRICULUM, session, choice, a, out.s)
    session = step.session
    if (step.offerLesson) lessons.push(step.offerLesson)
  }
  return { learner: l, session, choices, lessons }
}

describe('scheduler', () => {
  const learner = newLearner(CURRICULUM, ctx)

  it('starts with something the student can do', () => {
    const { choices } = play(learner, { mode: 'endless' }, () => ({ result: 'first' }), 1)
    expect(choices[0]).toMatchObject({ slot: 'confidence', reason: 'start' })
    expect(choices[0]!.p).toBeGreaterThan(0.8)
  })

  it('serves a twin right after a viewed solution', () => {
    const { choices } = play(
      learner,
      { mode: 'endless' },
      (_, i) => (i === 3 ? { result: 'missed', solution: true } : { result: 'first' }),
      5,
    )
    expect(choices[4]).toMatchObject({
      reason: 'twin',
      skill: choices[3]!.skill,
      generator: choices[3]!.generator,
    })
  })

  it('goes easier after two failures in a row', () => {
    const { choices } = play(
      learner,
      { mode: 'endless' },
      (_, i) => (i === 2 || i === 3 ? { result: 'second' } : { result: 'first' }),
      5,
    )
    expect(choices[4]).toMatchObject({ slot: 'confidence', reason: 'easier' })
  })

  it('aims higher right after one failure', () => {
    const { choices } = play(
      learner,
      { mode: 'endless' },
      (_, i) => (i === 5 ? { result: 'second' } : { result: 'first' }),
      7,
    )
    expect(choices[6]!.p).toBeGreaterThan(0.8)
  })

  it('practises a new skill in a block first', () => {
    const { choices } = play(learner, { mode: 'endless' }, () => ({ result: 'first' }), 25, 'block')
    const start = choices.findIndex((c) => c.startsBlock)
    expect(start).toBeGreaterThan(-1)
    const skill = choices[start]!.skill
    expect(choices.slice(start, start + 4).every((c) => c.skill === skill)).toBe(true)
  })

  it('offers the lesson and parks a skill after three misses', () => {
    const { choices, lessons, session } = play(
      learner,
      { mode: 'endless', skills: ['b'] },
      () => ({ result: 'missed' }),
      6,
    )
    expect(lessons).toEqual(['b'])
    expect(session.parked).toEqual(['b'])
    expect(choices.length).toBeGreaterThanOrEqual(3)
  })

  it('stays inside a topic', () => {
    const { choices } = play(
      learner,
      { mode: 'endless', topic: 't3' },
      () => ({ result: 'first' }),
      12,
    )
    expect(new Set(choices.map((c) => c.skill))).toEqual(new Set(['f']))
  })

  it('never shows the same input format more than three times in a row when it can avoid it', () => {
    const c5 = ctxAt(DAY, 5)
    const strong = newLearner(CURRICULUM, c5)
    const { choices } = play(strong, { mode: 'endless' }, () => ({ result: 'first' }), 40, 'format')
    const formats = choices.map((c) => CURRICULUM.generators.get(c.generator)!.format)
    for (let i = 3; i < formats.length; i++) {
      const run = formats.slice(i - 3, i + 1)
      if (run.every((f) => f === run[0])) {
        // Allowed only when no other format was possible at that point (all candidates share it).
        expect(choices[i]!.reason).toMatch(/twin|block|closing/)
      }
    }
  })

  it('ends a round with an easy item', () => {
    const { choices, session } = play(
      learner,
      { mode: 'rounds', items: 6 },
      () => ({ result: 'first' }),
      20,
    )
    expect(choices).toHaveLength(6)
    expect(choices[5]).toMatchObject({ reason: 'closing' })
    expect(choices[5]!.p).toBeGreaterThan(0.85)
    expect(session.over).toBe(true)
  })

  it('closes a timed session after its minutes', () => {
    const session = startSession(CURRICULUM, learner, { mode: 'timed', minutes: 10 }, ctx)
    expect(isClosing(session, ctx.now + 9 * 60_000)).toBe(false)
    expect(isClosing(session, ctx.now + 10 * 60_000)).toBe(true)
  })

  it('serves due reviews', () => {
    let l = learner
    for (let i = 0; i < 15; i++)
      l = recordAttempt(CURRICULUM, l, attempt('f', 'first'), ctx).learner
    expect(l.skills['f']!.review).toBeDefined()
    const later = ctxAt(DAY + 1, 2)
    let session = startSession(CURRICULUM, l, { mode: 'endless' }, later)
    const r = rng('review')
    const seen: Choice[] = []
    for (let i = 0; i < 12; i++) {
      const choice = nextItem(CURRICULUM, l, session, later, r)!
      seen.push(choice)
      const a = {
        ...attempt(choice.skill, 'first', {}, later),
        generator: choice.generator,
        level: choice.level,
      }
      const out = recordAttempt(CURRICULUM, l, a, later)
      l = out.learner
      session = afterAttempt(CURRICULUM, session, choice, a, out.s).session
    }
    // Served in this session (here already as the confident start item), and passed.
    expect(seen.some((c) => c.skill === 'f')).toBe(true)
    expect(l.skills['f']!.review!.rung).toBeGreaterThan(0)
  })

  it('steers toward a goal and pulls in its prerequisites', () => {
    const goal = { id: 'g', topics: ['t2'], due: DAY + 7, source: 'teacher' as const, created: DAY }
    const l = setGoal(learner, goal)
    const { choices } = play(l, { mode: 'endless' }, () => ({ result: 'first' }), 30, 'goal')
    const toward = choices.filter((c) => c.goal === 'g')
    expect(toward.length).toBeGreaterThan(5)
    // d needs c (no problems) → b → a; the first goal items work on the way there or on d.
    expect(new Set(toward.map((c) => c.skill)).size).toBeGreaterThan(0)
    expect(toward.every((c) => ['a', 'b', 'd', 'e'].includes(c.skill))).toBe(true)
  })

  it('paces a goal: more pressure as the due day comes closer', () => {
    const far = { id: 'g', topics: ['t2'], due: DAY + 28, source: 'teacher' as const, created: DAY }
    const near = { ...far, due: DAY + 3 }
    const pFar = goalStatus(CURRICULUM, learner, far, ctx).pressure
    const pNear = goalStatus(CURRICULUM, learner, near, ctx).pressure
    expect(pNear).toBeGreaterThan(pFar)
    // A later skill needs more items than an earlier one; a secure one needs none.
    expect(itemsToSecure(CURRICULUM, learner, 'e', ctx)).toBeGreaterThan(
      itemsToSecure(CURRICULUM, learner, 'a', ctx),
    )
  })
})

describe('recovery after a failure', () => {
  const learner = newLearner(CURRICULUM, ctx)

  it('never stretches right after a failure, and aims high', () => {
    for (const seed of ['r1', 'r2', 'r3']) {
      const { choices } = play(
        learner,
        { mode: 'endless' },
        (_, i) => (i % 4 === 3 ? { result: 'second' } : { result: 'first' }),
        40,
        seed,
      )
      for (let i = 3; i + 1 < choices.length; i += 4) {
        const next = choices[i + 1]!
        expect(next.slot).not.toBe('stretch')
        if (next.reason !== 'twin') expect(next.p).toBeGreaterThan(0.8)
      }
    }
  })
})

describe('puzzles in the stretch slot', () => {
  const names = { 'de-CH': 'x', 'fr-CH': 'x', 'it-CH': 'x', en: 'x', rm: 'x' }
  const levels = (...bs: number[]) => bs.map((b) => ({ b, extended: false }))
  const generators: GeneratorInfo[] = [
    { id: 'a.gen', skill: 'a', levels: levels(-1, 0, 0.8), format: 'number', facts: false },
    { id: 'n.gen', skill: 'n', levels: levels(-1, 0, 0.8), format: 'number', facts: false },
    { id: 'p.gen', skill: 'p', levels: levels(-1, 0, 1), format: 'number', facts: false },
  ]
  const curriculum = buildCurriculum({
    areas: [{ id: 'numbers' }],
    topics: [
      { id: 't', area: 'numbers', names, icon: 'plus', years: [1, 2], skills: ['a', 'n', 'p'] },
    ],
    skills: [
      {
        id: 'a',
        index: 0,
        topic: 't',
        names,
        year: 1.2,
        tier: 'basic',
        kind: 'procedure',
        prerequisites: [],
      },
      {
        id: 'n',
        index: 1,
        topic: 't',
        names,
        year: 1.8,
        tier: 'basic',
        kind: 'procedure',
        prerequisites: ['a'],
      },
      {
        id: 'p',
        index: 2,
        topic: 't',
        names,
        year: 1.5,
        tier: 'basic',
        kind: 'procedure',
        prerequisites: ['a'],
        puzzle: true,
      },
    ],
    generators,
  })

  it('offers a known puzzle now and then, at most once a session', () => {
    let learner = newLearner(curriculum, ctx)
    for (const skill of ['a', 'p']) {
      for (let i = 0; i < 12; i++) {
        const a: Attempt = {
          ...attempt('a', 'first', {}, ctx),
          skill,
          generator: `${skill}.gen`,
          level: 2,
        }
        learner = recordAttempt(curriculum, learner, a, ctx).learner
      }
    }
    expect(curriculum.skills.get('p')!.puzzle).toBe(true)
    let sessionsWithPuzzle = 0
    for (let s = 0; s < 40; s++) {
      const r = rng(`puzzle${s}`)
      let session: SessionState = startSession(curriculum, learner, { mode: 'endless' }, ctx)
      let stretched = 0
      for (let i = 0; i < 20 && !session.over; i++) {
        const c = ctxAt(DAY, 2, i)
        const choice = nextItem(curriculum, learner, session, c, r)
        if (!choice) break
        if (choice.skill === 'p' && choice.slot === 'stretch') stretched++
        const a: Attempt = {
          ...attempt('a', 'first', {}, c),
          skill: choice.skill,
          generator: choice.generator,
          level: choice.level,
        }
        session = afterAttempt(
          curriculum,
          session,
          choice,
          a,
          recordAttempt(curriculum, learner, a, c).s,
        ).session
      }
      expect(stretched).toBeLessThanOrEqual(1)
      if (stretched) sessionsWithPuzzle++
    }
    expect(sessionsWithPuzzle).toBeGreaterThan(0)
  })
})
