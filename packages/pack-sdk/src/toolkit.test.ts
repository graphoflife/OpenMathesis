import { describe, expect, it } from 'vitest'
import { E, LOCALES, parseEquation, parseExpr, rat, type Expr } from '@openmathesis/core'
import { describeScene, checkScene, type Scene } from './scenes/index.ts'
import { speakMath, speakNumber } from './speech.ts'
import { moneyAnswer, moneyInput, unitInput } from './helpers.ts'
import { createToolkit } from './toolkit.ts'
import type { Messages } from './types.ts'

const parsed = (text: string): Expr => {
  const r = parseExpr(text)
  if (!r.ok) throw new Error(r.error)
  return r.value
}

const messages: Messages = {
  'de-CH': {
    task: 'Berechne {expr}.',
    marbles: '{name} hat {n, plural, one {# Murmel} other {# Murmeln}}.',
    hello: 'Hallo',
    'hello.spoken': 'Hallo zusammen',
  },
  'fr-CH': {
    task: 'Calcule {expr}.',
    marbles: '{name} a {n, plural, one {# bille} other {# billes}}.',
    hello: 'Salut',
  },
  'it-CH': {
    task: 'Calcola {expr}.',
    marbles: '{name} ha {n, plural, one {# biglia} other {# biglie}}.',
    hello: 'Ciao',
  },
  en: {
    task: 'Work out {expr}.',
    marbles: '{name} has {n, plural, one {# marble} other {# marbles}}.',
    hello: 'Hi',
  },
  rm: {
    task: 'Quinta {expr}.',
    marbles: '{name} ha {n, plural, one {# marmel} other {# marmels}}.',
    hello: 'Allegra',
  },
}

describe('toolkit', () => {
  it('says a message with math, as text and spoken', () => {
    const t = createToolkit('de-CH', messages)
    const said = t.say('task', { expr: parsed('1/4 + 1/6') })
    expect(said.text).toBe('Berechne $\\frac{1}{4} + \\frac{1}{6}$.')
    expect(said.spoken).toBe('Berechne 1 Viertel plus 1 Sechstel.')
  })

  it('gives math alone as a Said', () => {
    const t = createToolkit('de-CH', messages)
    expect(t.mathSaid(E.log(2, E.num(8)))).toEqual({
      text: '$\\log_{2} 8$',
      spoken: 'Logarithmus zur Basis 2 von 8',
    })
  })

  it('formats numbers per locale in text and plainly in speech', () => {
    const fr = createToolkit('fr-CH', messages)
    const said = fr.say('marbles', { name: 'Zoé', n: 12500 })
    expect(said.text).toBe('Zoé a 12\u202f500 billes.')
    expect(said.spoken).toBe('Zoé a 12500 billes.')
    expect(fr.num(rat(7, 2))).toBe('3,5')
    expect(createToolkit('de-CH', messages).num(rat(12345, 1))).toBe('12’345')
  })

  it('uses a .spoken override', () => {
    expect(createToolkit('de-CH', messages).say('hello')).toEqual({
      text: 'Hallo',
      spoken: 'Hallo zusammen',
    })
    expect(createToolkit('en', messages).say('hello')).toEqual({ text: 'Hi', spoken: 'Hi' })
  })

  it('renders non-decimal rationals as fractions', () => {
    const t = createToolkit('en', messages)
    expect(t.say('task', { expr: E.num(rat(1, 3)) }).text).toBe('Work out $\\frac{1}{3}$.')
  })

  it('speaks a mixed number as a mixed number, not as a decimal', () => {
    const said = createToolkit('en', messages).say('task', { expr: E.mixed(1, 3, 8) })
    expect(said.text).toBe('Work out $1\\frac{3}{8}$.')
    expect(said.spoken).toBe('Work out 1 and 3 eighths.')
  })

  it('throws on a missing message', () => {
    expect(() => createToolkit('en', messages).say('nope')).toThrow(/missing/)
  })

  it('writes and speaks money from core', () => {
    expect(createToolkit('de-CH', messages).money(350)).toEqual({
      text: 'Fr. 3.50',
      spoken: '3 Franken 50',
    })
    expect(createToolkit('fr-CH', messages).money(800)).toEqual({
      text: 'Fr. 8.–',
      spoken: '8 francs',
    })
    expect(createToolkit('en', messages).money(80, { spokenFrancs: true })).toEqual({
      text: 'CHF 0.80',
      spoken: '0 francs 80',
    })
    expect(createToolkit('it-CH', messages).money(1250, { bare: true }).text).toBe('12,50')
  })

  it('writes a quantity with its unit, spoken in singular or plural', () => {
    const de = createToolkit('de-CH', messages)
    expect(de.unit('kg', rat(5, 2))).toEqual({
      text: '2.5 kg',
      spoken: '2 Komma 5 Kilogramm',
    })
    expect(de.unit('h', 1).spoken).toBe('1 Stunde')
    expect(createToolkit('fr-CH', messages).unit('m', rat(3, 2)).spoken).toBe('1 virgule 5 mètre')
    expect(createToolkit('rm', messages).unit('m2')).toEqual({
      text: 'm²',
      spoken: 'meters quadrats',
    })
  })

  it('builds money and unit answer boxes', () => {
    const en = createToolkit('en', messages)
    expect(moneyInput(en)).toEqual({
      kind: 'number',
      keypad: 'decimal',
      unit: { text: 'CHF', before: true },
    })
    expect(unitInput(en, 'cm2', 'decimal')).toEqual({
      kind: 'number',
      keypad: 'decimal',
      unit: { text: 'cm²' },
    })
    expect(moneyAnswer(350)).toEqual({ kind: 'number', value: rat(7, 2), places: 2 })
    expect(moneyAnswer(800)).toEqual({ kind: 'number', value: rat(8) })
  })
})

describe('speech', () => {
  it('reads expressions in every language', () => {
    const e = parseEquation('3x + 5 = 11')
    if (!e.ok) throw new Error(e.error)
    expect(speakMath(e.value, 'de-CH')).toBe('3 x plus 5 gleich 11')
    expect(speakMath(parsed('(-3)^2'), 'fr-CH')).toBe(
      'ouvrez la parenthèse moins 3 fermez la parenthèse au carré',
    )
    expect(speakMath(parsed('12 : 4'), 'it-CH')).toBe('12 diviso 4')
    expect(speakMath(parsed('3 · 4'), 'en')).toBe('3 times 4')
    expect(speakMath(parsed('-3a'), 'de-CH')).toBe('minus 3 a')
    expect(speakMath(parsed('a · a'), 'de-CH')).toBe('a mal a')
    expect(speakMath(parsed('2\\frac{3}{4}'), 'en')).toBe('2 and 3 quarters')
    expect(speakMath(parsed('1/2'), 'fr-CH')).toBe('1 demi')
    expect(speakMath(parsed('3/2'), 'it-CH')).toBe('3 mezzi')
    expect(speakMath(parsed('5/27'), 'de-CH')).toBe('5 durch 27')
    expect(speakMath(parsed('(x+1)/2'), 'en')).toBe('open bracket x plus 1 close bracket over 2')
    expect(speakMath(parsed('5 - (-8)'), 'de-CH')).toBe('5 minus Klammer auf minus 8 Klammer zu')
    expect(LOCALES.map((l) => speakMath(e.value, l))).toEqual([
      '3 x plus 5 gleich 11',
      '3 x plus 5 égale 11',
      '3 x più 5 uguale 11',
      '3 x plus 5 equals 11',
      '3 x plus 5 egual 11',
    ])
  })

  it('reads decimals digit by digit', () => {
    expect(speakNumber(rat(345, 100), 'de-CH')).toBe('3 Komma 4 5')
    expect(speakNumber(rat(-1, 2), 'en')).toBe('minus 0 point 5')
    expect(speakNumber(rat(7, 3), 'de-CH')).toBe('2 und 1 Drittel')
    expect(speakNumber(12500, 'it-CH')).toBe('12500')
  })
})

describe('scenes', () => {
  const scenes: Scene[] = [
    {
      type: 'twenty-frame',
      counters: [
        { count: 8, tone: 'a' },
        { count: 5, tone: 'b' },
      ],
    },
    {
      type: 'number-line',
      min: 0,
      max: 20,
      tick: 1,
      labelEvery: 5,
      jumps: [
        { from: 8, to: 10 },
        { from: 10, to: 13 },
      ],
    },
    {
      type: 'place-value-table',
      places: [2, 1, 0],
      rows: [{ digits: [3, 4, 7] }, { digits: [1, 2, 5], op: '+' }],
    },
    { type: 'base-ten-blocks', groups: [{ hundreds: 3, tens: 4, ones: 7 }] },
    {
      type: 'fraction-bars',
      bars: [
        { parts: 4, shaded: 1 },
        { parts: 12, shaded: 3 },
      ],
    },
    { type: 'balance-scale', variable: 'x', left: { x: 3, units: 5 }, right: { x: 0, units: 11 } },
  ]

  it('are valid and described in every language', () => {
    for (const scene of scenes) {
      expect(checkScene(scene), scene.type).toEqual([])
      for (const locale of LOCALES) {
        const text = describeScene(scene, locale)
        expect(text.length, `${scene.type} ${locale}`).toBeGreaterThan(10)
        if (locale === 'de-CH') expect(text).not.toContain('ß')
      }
    }
    expect(describeScene(scenes[0]!, 'de-CH')).toBe('Zwanzigerfeld mit 8 und 5 Plättchen')
    expect(describeScene(scenes[5]!, 'en')).toBe(
      'Balanced scale: left 3 boxes x and 5 weights, right 11 weights',
    )
  })

  it('reports bad data', () => {
    expect(
      checkScene({
        type: 'twenty-frame',
        counters: [
          { count: 15, tone: 'a' },
          { count: 6, tone: 'b' },
        ],
      }),
    ).toEqual(['twenty-frame: more than 20 counters'])
    expect(checkScene({ type: 'fraction-bars', bars: [{ parts: 4, shaded: 5 }] })).toEqual([
      'fraction-bars: more shaded than parts',
    ])
  })
})
