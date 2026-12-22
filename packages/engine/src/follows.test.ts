import { describe, expect, it } from 'vitest'
import type { SkillDef, TopicDef } from '@openmathesis/pack-sdk'
import { buildCurriculum } from './curriculum.ts'
import { factKey, reviewFact } from './facts.ts'
import { ctxAt, DAY } from './fixture.test-util.ts'
import { newFactAllowed, openedByCards } from './follows.ts'
import { newLearner } from './learner.ts'
import { learnCandidates, poolsOf } from './scheduler/candidates.ts'
import { startSession } from './scheduler/index.ts'
import type { GeneratorInfo, LearnerState } from './types.ts'
import { factTarget } from './words.ts'

const names = { 'de-CH': 'x', 'fr-CH': 'x', 'it-CH': 'x', en: 'x', rm: 'x' }
const skill = (id: string, prerequisites: string[], extra: Partial<SkillDef> = {}): SkillDef => ({
  id,
  index: 0,
  topic: 'nl',
  names,
  year: 3,
  tier: 'basic',
  kind: 'fact',
  prerequisites,
  ...extra,
})
const topic: TopicDef = {
  id: 'nl',
  area: 'lang',
  names,
  icon: 'plus',
  years: [3, 3],
  skills: ['nl.cards', 'nl.words'],
}
const GENERATORS: GeneratorInfo[] = [
  {
    id: 'nl.cards.choose',
    skill: 'nl.cards',
    levels: [{ b: 3, extended: false, facts: ['nl.card.huis', 'nl.card.kat'] }],
    format: 'choice',
    choices: 4,
    facts: true,
  },
  {
    id: 'nl.words.translate',
    skill: 'nl.words',
    // "zon" has no picture card: it is free. Hard levels, so a new learner does not know them yet.
    levels: [{ b: 3.5, extended: false, facts: ['kat', 'huis', 'zon'] }],
    format: 'text',
    facts: true,
  },
]
const CURRICULUM = buildCurriculum({
  areas: [{ id: 'lang', anchored: false }],
  topics: [topic],
  skills: [
    skill('nl.cards', []),
    skill('nl.words', ['nl.cards'], { follows: { skill: 'nl.cards', cardPrefix: 'nl.card.' } }),
  ],
  generators: GENERATORS,
})
const ctx = ctxAt(DAY, 3)

/** The learner with the given cards recalled right at the first try. */
function withKnown(learner: LearnerState, ...cards: string[]): LearnerState {
  const facts = { ...learner.facts }
  for (const card of cards) {
    facts[factKey('nl.cards', card)] = { ...reviewFact(undefined, 3, ctx.now), known: ctx.now }
  }
  return { ...learner, facts }
}

describe('writing follows recognising, card by card', () => {
  it('opens the writing skill once one card is known, not before', () => {
    const fresh = newLearner(CURRICULUM, ctx)
    expect(openedByCards(CURRICULUM, fresh).size).toBe(0)
    const student = (l: LearnerState) => ({ curriculum: CURRICULUM, learner: l, ctx })
    const pools = (l: LearnerState) => poolsOf(student(l), ['nl.cards', 'nl.words'])
    const learnable = (l: LearnerState) => learnCandidates(student(l), pools(l)).map((c) => c.skill)
    expect(learnable(fresh)).toEqual(['nl.cards'])
    const one = withKnown(fresh, 'nl.card.huis')
    expect([...openedByCards(CURRICULUM, one)]).toEqual(['nl.cards'])
    expect(learnable(one)).toContain('nl.words')
  })

  it('asks a new word only once its card is known; words without a card are free', () => {
    const learner = withKnown(newLearner(CURRICULUM, ctx), 'nl.card.huis')
    const allowed = newFactAllowed(CURRICULUM, learner, 'nl.words')!
    expect(allowed('huis')).toBe(true)
    expect(allowed('kat')).toBe(false)
    expect(allowed('zon')).toBe(true)
    expect(allowed('kat.plural')).toBe(false)
    expect(allowed('article.huis')).toBe(true)
    expect(newFactAllowed(CURRICULUM, learner, 'nl.cards')).toBeUndefined()

    // "kat" comes first in the author's order, but its card is not known yet: "huis" is asked.
    const session = startSession(
      CURRICULUM,
      learner,
      { mode: 'endless', skills: ['nl.cards', 'nl.words'] },
      ctx,
    )
    const gen = CURRICULUM.generators.get('nl.words.translate')!
    expect(factTarget(learner, session, 'nl.words', gen, 0, ctx.now, allowed)).toEqual({
      reason: 'new',
      fact: 'huis',
    })
  })
})
