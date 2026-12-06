import { describe, expect, it } from 'vitest'
import {
  checkLocalizedText,
  contrastRatio,
  LAST_SCHOOL_YEAR,
  LOCALES,
  subjectYearsLabel,
  textColorOn,
} from '@openmathesis/core'
import { SUBJECTS } from './subjects.ts'

describe('subject list', () => {
  it('has unique ids and codes', () => {
    expect(new Set(SUBJECTS.map((s) => s.id)).size).toBe(SUBJECTS.length)
    expect(new Set(SUBJECTS.map((s) => s.code)).size).toBe(SUBJECTS.length)
  })

  it.each(SUBJECTS.map((s) => [s.id, s] as const))('%s has a name in every language', (_, s) => {
    expect(checkLocalizedText(s.names)).toEqual([])
    expect(Object.keys(s.names).sort()).toEqual([...LOCALES].sort())
  })

  it.each(SUBJECTS.map((s) => [s.id, s] as const))(
    '%s colour keeps its tile text readable (4.5:1)',
    (_, s) => {
      expect(contrastRatio(s.color, textColorOn(s.color))).toBeGreaterThanOrEqual(4.5)
    },
  )

  it('uses the typographic apostrophe in names', () => {
    for (const s of SUBJECTS) {
      for (const name of Object.values(s.names)) expect(name).not.toContain("'")
    }
  })

  it('has valid year ranges', () => {
    for (const s of SUBJECTS) {
      expect(s.years[0]).toBeGreaterThanOrEqual(1)
      expect(s.years[1]).toBeLessThanOrEqual(LAST_SCHOOL_YEAR)
      expect(s.years[0]).toBeLessThanOrEqual(s.years[1])
    }
  })

  it('labels Dutch with CEFR levels instead of school years', () => {
    const nl = SUBJECTS.find((s) => s.id === 'nl')!
    expect(subjectYearsLabel(nl, [3, 3])).toBe('A1')
    expect(subjectYearsLabel(nl, [6, 7])).toBe('A2')
    expect(subjectYearsLabel(nl, [8, 9])).toBe('B1')
    for (const s of SUBJECTS) if (s !== nl) expect(subjectYearsLabel(s, [3, 3])).toBeUndefined()
  })

  it('has exactly one language subject per app locale', () => {
    for (const locale of LOCALES) {
      expect(SUBJECTS.filter((s) => s.languageOf === locale)).toHaveLength(1)
    }
  })
})
