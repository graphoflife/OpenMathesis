import { describe, expect, it } from 'vitest'
import { layoutPrompt } from './rich.ts'

describe('layoutPrompt', () => {
  it('lifts a calculation that ends the prompt', () => {
    expect(layoutPrompt('Berechne $\\frac{2}{3} + \\frac{2}{9}$.')).toEqual({
      lead: 'Berechne.',
      math: '\\frac{2}{3} + \\frac{2}{9}',
    })
    expect(layoutPrompt('Ergänze bis 10: $9 + \\square = 10$')).toEqual({
      lead: 'Ergänze bis 10:',
      math: '9 + \\square = 10',
    })
  })

  it('takes the last calculation when it ends the prompt', () => {
    expect(layoutPrompt('Du weisst: $5 - 3 = 2$. Rechne $50 - 30$.')).toEqual({
      lead: 'Du weisst: $5 - 3 = 2$. Rechne.',
      math: '50 - 30',
    })
  })

  it('lifts a calculation that ends a sentence', () => {
    expect(layoutPrompt('Löse die Gleichung $x^{2} = 25$. Gib die negative Lösung an.')).toEqual({
      lead: 'Löse die Gleichung. Gib die negative Lösung an.',
      math: 'x^{2} = 25',
    })
  })

  it('keeps prompts where the math is part of the sentence', () => {
    for (const text of [
      'Welche Zahl ist $100 + 2$?',
      'Wie viel sind $\\frac{1}{8}$ von 40 Franken?',
      'Kürze $\\frac{3}{9}$ vollständig.',
      'Wie viele Äpfel sind es?',
    ]) {
      expect(layoutPrompt(text)).toEqual({ lead: text })
    }
  })

  it('keeps French spacing before a question mark', () => {
    const nnbsp = ' '
    expect(layoutPrompt(`Quelle fraction manque${nnbsp}? $\\frac{1}{4} + \\square = 1$`)).toEqual({
      lead: `Quelle fraction manque${nnbsp}?`,
      math: '\\frac{1}{4} + \\square = 1',
    })
  })
})
