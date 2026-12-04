import { describe, expect, it } from 'vitest'
import { mathPack } from '@openmathesis/pack-math-ch'
import {
  createSkillRecords,
  generatorFor,
  isKnown,
  nextInstance,
  nextLevel,
  opensByItself,
  practicableSkills,
} from './session.ts'

describe('generatorFor', () => {
  it('finds the generator of a spine skill', () => {
    expect(generatorFor(mathPack, 'frac.add.unlike')?.id).toBe('frac.add.unlike.basic')
    expect(generatorFor(mathPack, 'no.such.skill')).toBeUndefined()
  })

  it('lists practicable skills in curriculum order', () => {
    const skills = practicableSkills(mathPack)
    expect(skills).toContain('frac.add.unlike')
    expect(skills.indexOf('num.lcm')).toBeLessThan(skills.indexOf('frac.add.unlike'))
  })
})

describe('nextInstance', () => {
  it('avoids the data of recent problems when the pool allows it', () => {
    const gen = generatorFor(mathPack, 'num.mul.facts')!
    let n = 0
    const seed = () => `s${n++}`
    const recent = [nextInstance(gen, 0, seed, [])]
    for (let i = 0; i < 40; i++) {
      const next = nextInstance(gen, 0, seed, recent)
      const seen = recent.slice(-3).map((r) => JSON.stringify(r.data))
      expect(seen).not.toContain(JSON.stringify(next.data))
      recent.push(next)
    }
  })
})

describe('nextLevel', () => {
  it('goes up after three first-try successes', () => {
    expect(nextLevel(0, 3, ['first', 'first'])).toBe(0)
    expect(nextLevel(0, 3, ['first', 'first', 'first'])).toBe(1)
    expect(nextLevel(2, 3, ['first', 'first', 'first'])).toBe(2)
  })

  it('goes down after a missed problem, not below 0', () => {
    expect(nextLevel(1, 3, ['first', 'missed'])).toBe(0)
    expect(nextLevel(0, 3, ['missed'])).toBe(0)
  })

  it('stays after a second-try success', () => {
    expect(nextLevel(1, 3, ['first', 'first', 'second'])).toBe(1)
  })
})

describe('sub-step expansion (PLAN.md 7.3)', () => {
  it('opens sub-steps of unknown skills and closes them once the skill is known', () => {
    const records = createSkillRecords()
    expect(opensByItself(records.get('p', 'num.lcm'))).toBe(true)
    records.outcome('p', 'num.lcm', 'first')
    records.outcome('p', 'num.lcm', 'first')
    expect(opensByItself(records.get('p', 'num.lcm'))).toBe(true)
    records.outcome('p', 'num.lcm', 'first')
    expect(opensByItself(records.get('p', 'num.lcm'))).toBe(false)
  })

  it('opens only the first level by itself', () => {
    expect(opensByItself(undefined, 0)).toBe(true)
    expect(opensByItself(undefined, 1)).toBe(false)
  })

  it('opens them again after a failure', () => {
    const records = createSkillRecords()
    for (let i = 0; i < 3; i++) records.outcome('p', 'num.lcm', 'first')
    records.outcome('p', 'num.lcm', 'missed')
    expect(isKnown(records.get('p', 'num.lcm'))).toBe(false)
  })

  it('counts an expansion of a known skill as a review signal', () => {
    const records = createSkillRecords()
    records.expanded('p', 'num.lcm')
    expect(records.get('p', 'num.lcm')).toBeUndefined()
    for (let i = 0; i < 3; i++) records.outcome('p', 'num.lcm', 'first')
    records.expanded('p', 'num.lcm')
    expect(records.get('p', 'num.lcm')?.expandedWhileKnown).toBe(1)
  })

  it('keeps profiles apart', () => {
    const records = createSkillRecords()
    for (let i = 0; i < 3; i++) records.outcome('a', 'num.lcm', 'first')
    expect(isKnown(records.get('a', 'num.lcm'))).toBe(true)
    expect(isKnown(records.get('b', 'num.lcm'))).toBe(false)
  })
})
