import { describe, expect, it } from 'vitest'
import { FREE_YEAR } from '@openmathesis/core'
import { expectedYear, isExpected } from '@openmathesis/engine'
import { engineContext, getCurriculum } from './engine.ts'

describe('one rule for "does this area follow the school year" (phase 18 D)', () => {
  const curriculum = getCurriculum()
  const areaOf = (subjectPrefix: string) =>
    [...curriculum.areas.values()].find((a) => a.topics.some((t) => t.startsWith(subjectPrefix)))!

  it('anchors maths to the school year and leaves Dutch (CEFR levels) free', () => {
    const maths = areaOf('num.')
    const dutch = areaOf('nl.')
    expect(maths.anchored).toBe(true)
    expect(dutch.anchored).toBe(false)
    const year5 = engineContext(5, 0)
    expect(expectedYear(curriculum, year5, maths.id)).toBe(5)
    expect(expectedYear(curriculum, year5, dutch.id)).toBeUndefined()
  })

  it('expects nothing by a year from a profile without one, and counts everything', () => {
    const free = engineContext(FREE_YEAR, 0)
    expect(free.schoolYear).toBeUndefined()
    const maths = areaOf('num.')
    expect(expectedYear(curriculum, free, maths.id)).toBeUndefined()
    const hard = [...curriculum.skills.values()].find((s) => s.area === maths.id && s.year >= 8)!
    expect(isExpected(curriculum, free, hard)).toBe(true)
    expect(isExpected(curriculum, engineContext(3, 0), hard)).toBe(false)
    const dutchSkill = [...curriculum.skills.values()].find((s) => s.area === areaOf('nl.').id)!
    expect(isExpected(curriculum, engineContext(9, 0), dutchSkill)).toBe(false)
  })
})
