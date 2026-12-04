import { describe, expect, it } from 'vitest'
import type { SubjectDef } from './subject.ts'
import { subjectsForStudent } from './subject.ts'

const names = { 'de-CH': 'x', 'fr-CH': 'x', 'it-CH': 'x', en: 'x', rm: 'x' }

function subject(id: string, extra: Partial<SubjectDef> = {}): SubjectDef {
  return { id, code: id, names, color: '#3e63dd', icon: id, group: 'arts', years: [1, 9], ...extra }
}

const subjects: SubjectDef[] = [
  subject('german', { group: 'language', languageOf: 'de-CH', foreignFromYear: 3 }),
  subject('french', { group: 'language', languageOf: 'fr-CH', foreignFromYear: 3 }),
  subject('math', { group: 'mathematics' }),
  subject('nmg', { years: [1, 6] }),
  subject('nt', { years: [7, 9] }),
]

const ids = (list: SubjectDef[]) => list.map((s) => s.id)

describe('subjectsForStudent', () => {
  it('puts the school language first, then mathematics', () => {
    expect(ids(subjectsForStudent(subjects, 'fr-CH', 5))).toEqual([
      'french',
      'math',
      'german',
      'nmg',
    ])
    expect(ids(subjectsForStudent(subjects, 'de-CH', 5))).toEqual([
      'german',
      'math',
      'french',
      'nmg',
    ])
  })

  it('hides foreign languages before their first year and subjects outside their years', () => {
    expect(ids(subjectsForStudent(subjects, 'de-CH', 1))).toEqual(['german', 'math', 'nmg'])
    expect(ids(subjectsForStudent(subjects, 'de-CH', 8))).toEqual([
      'german',
      'math',
      'french',
      'nt',
    ])
  })

  it('shows everything without a school year', () => {
    expect(subjectsForStudent(subjects, 'en')).toHaveLength(subjects.length)
  })
})
