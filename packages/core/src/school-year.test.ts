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
})

describe('cycleOf', () => {
  it('maps school years to Lehrplan 21 cycles', () => {
    expect([1, 2, 3, 6, 7, 9].map(cycleOf)).toEqual([1, 1, 2, 2, 3, 3])
  })
})
