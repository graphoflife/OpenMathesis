import { describe, expect, it } from 'vitest'
import { cycleOf, schoolYearLabel } from './school-year.ts'

describe('schoolYearLabel', () => {
  it('names years the way each region does', () => {
    expect(schoolYearLabel(3, 'de-CH')).toBe('3. Klasse')
    expect(schoolYearLabel(1, 'fr-CH')).toBe('3H')
    expect(schoolYearLabel(9, 'fr-CH')).toBe('11H')
    expect(schoolYearLabel(5, 'it-CH')).toBe('5ª elementare')
    expect(schoolYearLabel(6, 'it-CH')).toBe('1ª media')
    expect(schoolYearLabel(9, 'it-CH')).toBe('4ª media')
    expect(schoolYearLabel(4, 'en')).toBe('Year 4')
    expect(schoolYearLabel(2, 'rm')).toBe('2. classa')
  })

  it('names the Gymnasium years and the university semesters', () => {
    expect(schoolYearLabel(10, 'de-CH')).toBe('10. Schuljahr')
    expect(schoolYearLabel(10, 'fr-CH')).toBe('1re gymnase')
    expect(schoolYearLabel(13, 'fr-CH')).toBe('4e gymnase')
    expect(schoolYearLabel(11, 'it-CH')).toBe('2ª liceo')
    expect(schoolYearLabel(12, 'rm')).toBe('12. onn da scola')
    expect(schoolYearLabel(14, 'de-CH')).toBe('Uni, 1. Semester')
    expect(schoolYearLabel(14, 'fr-CH')).toBe('Uni, 1er semestre')
    expect(schoolYearLabel(15, 'it-CH')).toBe('Uni, 2° semestre')
    expect(schoolYearLabel(15, 'en')).toBe('University, semester 2')
  })
})

describe('cycleOf', () => {
  it('maps school years to Lehrplan 21 cycles', () => {
    expect([1, 2, 3, 6, 7, 9, 10, 15].map(cycleOf)).toEqual([
      1,
      1,
      2,
      2,
      3,
      3,
      undefined,
      undefined,
    ])
  })
})
