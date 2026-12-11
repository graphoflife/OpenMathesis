import { describe, expect, it } from 'vitest'
import { frenchTypography } from './typography.ts'

const NBSP = '\u00a0'
const NNBSP = '\u202f'

describe('frenchTypography', () => {
  it('puts U+202F before ? ! ; and U+00A0 before :', () => {
    expect(frenchTypography('Combien ? Bravo ! Oui ; non : peut-être')).toBe(
      `Combien${NNBSP}? Bravo${NNBSP}! Oui${NNBSP}; non${NBSP}: peut-être`,
    )
  })

  it('corrects the wrong no-break space', () => {
    expect(frenchTypography(`Combien${NBSP}? Note${NNBSP}: 5`)).toBe(
      `Combien${NNBSP}? Note${NBSP}: 5`,
    )
  })

  it('puts U+202F inside « », inserting it where missing', () => {
    expect(frenchTypography('le mot «chat» et « chien »')).toBe(
      `le mot «${NNBSP}chat${NNBSP}» et «${NNBSP}chien${NNBSP}»`,
    )
  })

  it('never inserts a space before punctuation', () => {
    for (const s of ['n!', 'échelle 1:100', 'Quoi?', '25?', 'a;b'])
      expect(frenchTypography(s)).toBe(s)
  })

  it('leaves math and marked foreign words alone', () => {
    expect(frenchTypography('Calcule $a : b ; c$ ? ⟦nl-NL|Wat is dat ?⟧ «⟦nl-NL|huis⟧»')).toBe(
      `Calcule $a : b ; c$${NNBSP}? ⟦nl-NL|Wat is dat ?⟧ «${NNBSP}⟦nl-NL|huis⟧${NNBSP}»`,
    )
    expect(frenchTypography('Prix \\$ ? et $x ?$ !')).toBe(`Prix \\$${NNBSP}? et $x ?$${NNBSP}!`)
  })

  it('is idempotent', () => {
    const once = frenchTypography('« Combien : 5 ; 6 ? » $x : y$ !')
    expect(frenchTypography(once)).toBe(once)
  })
})
