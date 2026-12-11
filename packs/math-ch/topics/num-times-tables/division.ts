/**
 * Division facts (theory.md sections 1, 5 and 8 C): a : d = q is recalled
 * through the multiplication behind it, □ · d = a. The step with the
 * multiplication expands into num.mul.core or num.mul.facts with a missing
 * factor; missing dividends and divisors turn into the inverse task.
 */
import { E, rat } from '@openmathesis/core'
import {
  defineGenerator,
  type LevelDef,
  type Said,
  type Step,
  localized,
  distinctBugs,
  numberValue,
} from '@openmathesis/pack-sdk'
import { factStep, hintsFact } from './generators.ts'
import { boxedSentence } from './helpers.ts'

/** a : d = q with q and d from 2 to 10; `missing` says which number the student finds. */
export interface DivFactData {
  /** Dividend q · d. */
  readonly a: number
  /** Divisor, 2–10. */
  readonly d: number
  readonly missing: 'none' | 'dividend' | 'divisor'
}

export const DIV_FACTS_GENERATOR = 'num.div.facts.basic'

interface DivFactLevel extends LevelDef {
  readonly divisors: readonly number[]
  /** Inverse squares (36 : 6) of these divisors are part of the level too. */
  readonly squares: readonly number[]
  readonly missing: boolean
}

const DIV_FACT_LEVELS: readonly DivFactLevel[] = [
  {
    b: -1,
    divisors: [2, 5, 10],
    squares: [],
    missing: false,
    names: localized(
      'Durch 2, 5 und 10',
      'Divisé par 2, 5 et 10',
      'Diviso 2, 5 e 10',
      'Divided by 2, 5 and 10',
      'Dividì tras 2, 5 e 10',
    ),
  },
  {
    b: -0.4,
    divisors: [3, 4, 9],
    squares: [3, 4, 6, 7, 8, 9],
    missing: false,
    names: localized(
      'Durch 3, 4 und 9, Quadratzahlen',
      'Divisé par 3, 4 et 9, nombres carrés',
      'Diviso 3, 4 e 9, numeri quadrati',
      'Divided by 3, 4 and 9, square numbers',
      'Dividì tras 3, 4 e 9, dumbers quadrats',
    ),
  },
  {
    b: 0.3,
    divisors: [6, 7, 8],
    squares: [],
    missing: false,
    names: localized(
      'Durch 6, 7 und 8',
      'Divisé par 6, 7 et 8',
      'Diviso 6, 7 e 8',
      'Divided by 6, 7 and 8',
      'Dividì tras 6, 7 ed 8',
    ),
  },
  {
    b: 0.8,
    divisors: [2, 3, 4, 5, 6, 7, 8, 9, 10],
    squares: [2, 3, 4, 5, 6, 7, 8, 9, 10],
    missing: true,
    names: localized(
      'Alle gemischt, auch mit fehlender Zahl',
      'Tout mélangé, aussi avec un nombre manquant',
      'Tutto misto, anche con un numero mancante',
      'All mixed, also with a missing number',
      'Tut maschadà, era cun in dumber che manca',
    ),
  },
]

const quotient = (x: DivFactData) => x.a / x.d

function divFactProblems(x: DivFactData, level: DivFactLevel): string[] {
  const q = quotient(x)
  const problems: string[] = []
  if (!Number.isInteger(q) || q < 2 || q > 10) problems.push('quotient must be 2–10')
  const square = q === x.d && level.squares.includes(x.d)
  if (!square && (!level.divisors.includes(x.d) || (q === x.d && !level.missing)))
    problems.push('divisor not in the level')
  if (x.missing !== 'none' && !level.missing) problems.push('missing number not in the level')
  return problems
}

/** "56 : 8" and the multiplication 7 · 8 = 56 behind it. */
export const divFactExpr = (x: DivFactData) => E.divide(E.num(x.a), E.num(x.d))

export const divFactsGenerator = defineGenerator({
  id: DIV_FACTS_GENERATOR,
  skill: 'num.div.facts',
  levels: DIV_FACT_LEVELS,
  generate(level, rng): DivFactData {
    const missing: DivFactData['missing'] = !level.missing
      ? 'none'
      : rng.pick(['none', 'none', 'dividend', 'divisor'])
    if (level.squares.length > 0 && !level.missing && rng.chance(0.25)) {
      const k = rng.pick(level.squares)
      return { a: k * k, d: k, missing }
    }
    const d = rng.pick(level.divisors)
    let q = rng.int(2, 10)
    // Squares come rarely (theory.md section 7): only the square levels and the mixed level.
    if (q === d && !level.missing) q = q === 10 ? 9 : q + 1
    return { a: q * d, d, missing }
  },
  check: divFactProblems,
  // 56 : 8, 56 : 7 and their missing-number forms belong to the fact family 7 · 8.
  fact: (x) => `${Math.min(quotient(x), x.d)}x${Math.max(quotient(x), x.d)}`,
  answer(x) {
    const value = x.missing === 'dividend' ? x.a : x.missing === 'divisor' ? x.d : quotient(x)
    return { kind: 'number', value: rat(value) }
  },
  bugs(x) {
    const q = quotient(x)
    if (x.missing === 'dividend') {
      return distinctBugs(numberValue(x.a), [
        { tag: 'num.div.facts.off-by-one', answer: numberValue((q - 1) * x.d) },
        { tag: 'num.div.facts.off-by-one', answer: numberValue((q + 1) * x.d) },
      ])
    }
    if (x.missing === 'divisor') {
      return distinctBugs(numberValue(x.d), [
        { tag: 'num.div.facts.off-by-one', answer: numberValue(x.d - 1) },
        { tag: 'num.div.facts.off-by-one', answer: numberValue(x.d + 1) },
      ])
    }
    return distinctBugs(numberValue(q), [
      { tag: 'num.div.facts.off-by-one', answer: numberValue(q - 1) },
      { tag: 'num.div.facts.off-by-one', answer: numberValue(q + 1) },
      { tag: 'num.div.facts.subtracted', answer: numberValue(x.a - x.d) },
    ])
  },
  render(x, t) {
    const q = quotient(x)
    if (x.missing === 'none') {
      return { ...t.say('common.calculate', { expr: divFactExpr(x) }), input: { kind: 'number' } }
    }
    const eq =
      x.missing === 'dividend'
        ? boxedSentence(t, 'div', null, x.d, q)
        : boxedSentence(t, 'div', x.a, null, q)
    return {
      ...t.say('num.div.facts.prompt.missing', { eq, missing: x.missing, a: x.a, d: x.d, q }),
      input: { kind: 'number' },
    }
  },
  explain(x, t): Step[] {
    const q = quotient(x)
    const divEq = E.eq(divFactExpr(x), E.num(q))
    if (x.missing === 'dividend') {
      return [
        factStep(
          t.say('num.div.facts.step.inverse', {
            eq: boxedSentence(t, 'div', null, x.d, q),
            mul: E.eq(E.mul(E.num(q), E.num(x.d)), E.num(x.a)),
          }),
          { a: q, b: x.d, missing: 'none' },
        ),
        t.say('num.div.facts.step.found', { eq: divEq, x: x.a }),
      ]
    }
    if (x.missing === 'divisor') {
      return [
        factStep(
          t.say('num.div.facts.step.inverse', {
            eq: boxedSentence(t, 'div', x.a, null, q),
            mul: boxedSentence(t, 'mul', q, null, x.a),
          }),
          { a: q, b: x.d, missing: 'b' },
        ),
        t.say('num.div.facts.step.found', { eq: divEq, x: x.d }),
      ]
    }
    return [
      factStep(
        t.say('num.div.facts.step.think', {
          div: divFactExpr(x),
          eq: boxedSentence(t, 'mul', null, x.d, x.a),
        }),
        { a: q, b: x.d, missing: 'a' },
      ),
      t.say('num.div.facts.step.so', {
        fact: E.eq(E.mul(E.num(q), E.num(x.d)), E.num(x.a)),
        eq: divEq,
      }),
    ]
  },
  hints(x, t): Said[] {
    const q = quotient(x)
    if (x.missing === 'dividend') {
      return [
        t.say('num.div.facts.hint.inverse', { d: x.d, q }),
        t.say('num.div.facts.hint.multiply', { mul: E.mul(E.num(q), E.num(x.d)) }),
      ]
    }
    if (x.missing === 'divisor') return hintsFact({ a: q, b: x.d, missing: 'b' }, t)
    return [
      t.say('num.div.facts.hint.think', { div: divFactExpr(x) }),
      ...hintsFact({ a: q, b: x.d, missing: 'a' }, t).slice(1),
    ]
  },
  feedback(tag, x, t) {
    const q = quotient(x)
    switch (tag) {
      case 'num.div.facts.off-by-one':
        if (x.missing === 'dividend')
          return t.say('num.div.facts.feedback.neighbour', { mul: E.mul(E.num(q), E.num(x.d)) })
        return t.say('num.mul.feedback.off-by-one', {
          y: x.missing === 'divisor' ? q : x.d,
          p: x.a,
        })
      case 'num.div.facts.subtracted':
        return t.say('num.div.facts.feedback.subtracted', { a: x.a, d: x.d })
      default:
        return undefined
    }
  },
})
