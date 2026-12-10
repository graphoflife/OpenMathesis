/**
 * Francs and rappen (`qty.money.convert`, theory.md sections 1, 5 and 8 C): 1 Fr. = 100 Rp.;
 * the two digits after the point are always the rappen.
 *
 * Levels: Fr. 4.50 = □ Rp. → 350 Rp. = Fr. □ → with a zero (Fr. 3.05, 905 Rp., Fr. 0.80) →
 * which amount is the same (choice with the typical misreadings).
 */
import { rat, type Rng } from '@openmathesis/core'
import {
  defineGenerator,
  moneyAnswer,
  moneyInput,
  unitInput,
  type LevelDef,
  localized,
  type Step,
  type TableScene,
  type Toolkit,
} from '@openmathesis/pack-sdk'
import { distinctBugs, numberValue } from '../../src/lib.ts'
import { francs, rappen, say } from './common.ts'

/**
 * `to-rp`: Fr. → Rp.; `to-fr`: Rp. → Fr.; `same-fr`: which amount in francs equals
 * `amount` Rp. (options in rappen, shown in francs); `same-rp`: which amount in rappen
 * equals Fr. `amount`. All amounts in rappen.
 */
export interface ConvertData {
  readonly dir: 'to-rp' | 'to-fr' | 'same-fr' | 'same-rp'
  readonly amount: number
  readonly options?: readonly number[]
}

interface ConvertLevel extends LevelDef {
  readonly stage: 'to-rp' | 'to-fr' | 'zero' | 'same'
}

const LEVELS: readonly ConvertLevel[] = [
  {
    b: -1.2,
    stage: 'to-rp',
    names: localized(
      'Franken in Rappen',
      'Francs en centimes',
      'Franchi in centesimi',
      'Francs to rappen',
      'Francs en raps',
    ),
  },
  {
    b: -0.4,
    stage: 'to-fr',
    names: localized(
      'Rappen in Franken',
      'Centimes en francs',
      'Centesimi in franchi',
      'Rappen to francs',
      'Raps en francs',
    ),
  },
  {
    b: 0.4,
    stage: 'zero',
    names: localized(
      'Mit einer Null: Fr. 3.05',
      'Avec un zéro : 3,05 fr.',
      'Con uno zero: 3,05 fr.',
      'With a zero: Fr. 3.05',
      'Cun ina nulla: 3.05 fr.',
    ),
  },
  {
    b: 1.2,
    stage: 'same',
    names: localized(
      'Welcher Betrag ist gleich?',
      'Quelle somme est la même ?',
      'Quale importo è uguale?',
      'Which amount is the same?',
      'Tge summa è la medema?',
    ),
  },
]

/** F followed by the digit of R (3.05 → 35), when R < 10. */
const zeroDropped = (a: number) => 10 * francs(a) + rappen(a)
/** F + R/10, written in rappen (305 → 3.5 Fr. = 350 Rp.), when R < 10. */
const onePlace = (a: number) => 100 * francs(a) + 10 * rappen(a)

/** A "with a zero" amount: Fr. F.05 or Fr. 0.R0 / 0.R5. */
function zeroAmount(rng: Rng): number {
  return rng.chance(0.6) ? 100 * rng.int(1, 20) + 5 : 5 * rng.int(2, 19)
}

/** The options of `same-*`: the amount, the misreading of the zero, the factor-ten error. */
function sameOptions(dir: 'same-fr' | 'same-rp', a: number): number[] {
  return dir === 'same-fr' ? [a, onePlace(a), 10 * a] : [a, zeroDropped(a), onePlace(a)]
}

export const qtyMoneyConvertGenerator = defineGenerator({
  id: 'qty.money.convert.basic',
  skill: 'qty.money.convert',
  levels: LEVELS,
  generate(level, rng): ConvertData {
    switch (level.stage) {
      case 'to-rp':
        return {
          dir: 'to-rp',
          amount: 100 * rng.int(1, 9) + 10 * rng.int(rng.chance(0.2) ? 0 : 1, 9),
        }
      case 'to-fr':
        return { dir: 'to-fr', amount: 100 * rng.int(1, 19) + 5 * rng.int(2, 19) }
      case 'zero':
        return { dir: rng.chance(0.5) ? 'to-rp' : 'to-fr', amount: zeroAmount(rng) }
      case 'same': {
        const dir = rng.chance(0.5) ? 'same-fr' : 'same-rp'
        const amount = 100 * rng.int(1, 20) + 5
        return { dir, amount, options: rng.shuffle(sameOptions(dir, amount)) }
      }
    }
  },
  check(d, level) {
    const problems: string[] = []
    const f = francs(d.amount)
    const r = rappen(d.amount)
    if (d.amount <= 0 || d.amount % 5 !== 0) problems.push('a cash amount')
    switch (level.stage) {
      case 'to-rp':
        if (d.dir !== 'to-rp' || f < 1 || f > 9 || r % 10 !== 0)
          problems.push('Fr. 1–9, 10 Rp. steps')
        break
      case 'to-fr':
        if (d.dir !== 'to-fr' || f < 1 || r < 10) problems.push('Rp. to Fr., two rappen digits')
        break
      case 'zero':
        if ((d.dir !== 'to-rp' && d.dir !== 'to-fr') || (r >= 10 && f > 0) || (r < 10 && r !== 5))
          problems.push('an amount with a zero')
        break
      case 'same':
        if (
          (d.dir !== 'same-fr' && d.dir !== 'same-rp') ||
          r !== 5 ||
          d.options?.length !== 3 ||
          new Set(d.options).size !== 3 ||
          !d.options.includes(d.amount)
        )
          problems.push('three different options, one right')
        break
    }
    return problems
  },
  answer(d) {
    switch (d.dir) {
      case 'to-rp':
        return { kind: 'number', value: rat(d.amount) }
      case 'to-fr':
        return moneyAnswer(d.amount)
      default:
        return { kind: 'choice', count: 3, correct: (d.options ?? []).indexOf(d.amount) }
    }
  },
  bugs(d) {
    const a = d.amount
    const f = francs(a)
    const r = rappen(a)
    switch (d.dir) {
      case 'to-rp':
        return distinctBugs(numberValue(a), [
          { tag: 'qty.money.convert.factor-ten', answer: numberValue(10 * f + r) },
          r < 10
            ? { tag: 'qty.money.convert.zero-dropped', answer: numberValue(zeroDropped(a)) }
            : undefined,
        ])
      case 'to-fr':
        return distinctBugs(numberValue(rat(a, 100)), [
          a % 10 === 0
            ? { tag: 'qty.money.convert.factor-ten', answer: numberValue(rat(a, 10)) }
            : undefined,
          r < 10
            ? {
                tag: 'qty.money.convert.rappen-one-place',
                answer: numberValue(rat(onePlace(a), 100)),
              }
            : undefined,
        ])
      default: {
        const options = d.options ?? []
        const index = (x: number) => options.indexOf(x)
        const correct = { kind: 'choice', index: index(a) } as const
        return d.dir === 'same-fr'
          ? distinctBugs(correct, [
              {
                tag: 'qty.money.convert.rappen-one-place',
                answer: { kind: 'choice', index: index(onePlace(a)) },
              },
              {
                tag: 'qty.money.convert.factor-ten',
                answer: { kind: 'choice', index: index(10 * a) },
              },
            ])
          : distinctBugs(correct, [
              {
                tag: 'qty.money.convert.zero-dropped',
                answer: { kind: 'choice', index: index(zeroDropped(a)) },
              },
            ])
      }
    }
  },
  render(d, t) {
    switch (d.dir) {
      case 'to-rp':
        return {
          ...say(t, 'qty.money.convert.prompt.to-rp', {
            amount: t.money(d.amount, { spokenFrancs: true }),
          }),
          input: unitInput(t, 'rp', 'digits'),
        }
      case 'to-fr':
        return {
          ...say(t, 'qty.money.convert.prompt.to-fr', { amount: t.unit('rp', d.amount) }),
          input: moneyInput(t, rappen(d.amount) > 0 ? 'decimal' : 'digits'),
        }
      case 'same-fr':
        return {
          ...say(t, 'qty.money.convert.prompt.same', { amount: t.unit('rp', d.amount) }),
          input: {
            kind: 'choice',
            options: (d.options ?? []).map((o) => t.money(o, { spokenFrancs: true }).text),
          },
        }
      case 'same-rp':
        return {
          ...say(t, 'qty.money.convert.prompt.same', {
            amount: t.money(d.amount, { spokenFrancs: true }),
          }),
          input: { kind: 'choice', options: (d.options ?? []).map((o) => t.unit('rp', o).text) },
        }
    }
  },
  explain(d, t) {
    const a = d.amount
    const f = francs(a)
    const r = rappen(a)
    const table = placeTable(t, a)
    const toFr = d.dir === 'to-fr' || d.dir === 'same-fr'
    const steps: Step[] = [
      say(t, 'qty.money.convert.step.hundred'),
      toFr
        ? {
            ...say(t, 'qty.money.convert.step.split-rp', {
              amount: t.unit('rp', a),
              francs: f,
              rappen: r,
            }),
            scene: table,
          }
        : {
            ...say(t, 'qty.money.convert.step.split-fr', {
              amount: t.money(a, { spokenFrancs: true }),
              francs: f,
              rappen: r,
            }),
            scene: table,
          },
    ]
    if (r > 0 && r < 10)
      steps.push(say(t, 'qty.money.convert.step.zero', { rappen: r, digits: `0${r}` }))
    steps.push(
      toFr || f === 0
        ? say(t, 'qty.money.convert.step.result-fr', {
            from: toFr ? t.unit('rp', a) : t.money(a, { spokenFrancs: true }),
            to: toFr ? t.money(a, { spokenFrancs: true }) : t.unit('rp', a),
          })
        : say(t, 'qty.money.convert.step.result-rp', {
            from: t.money(a, { spokenFrancs: true }),
            hundreds: 100 * f,
            rappen: r,
            to: t.unit('rp', a),
          }),
    )
    return steps
  },
  hints(d, t) {
    const a = d.amount
    const toFr = d.dir === 'to-fr' || d.dir === 'same-fr'
    return [
      say(t, 'qty.money.convert.hint.hundred'),
      toFr
        ? say(t, 'qty.money.convert.hint.last-two', { amount: t.unit('rp', a) })
        : francs(a) === 0
          ? say(t, 'qty.money.convert.hint.no-francs')
          : say(t, 'qty.money.convert.hint.francs-times', { francs: francs(a), rappen: rappen(a) }),
    ]
  },
  feedback(tag, d, t) {
    switch (tag) {
      case 'qty.money.convert.factor-ten':
        return say(t, 'qty.money.convert.feedback.factor-ten')
      case 'qty.money.convert.zero-dropped':
        return say(t, 'qty.money.convert.feedback.zero-dropped', {
          amount: t.money(d.amount, { spokenFrancs: true }),
          francs: francs(d.amount),
          rappen: rappen(d.amount),
        })
      case 'qty.money.convert.rappen-one-place':
        return say(t, 'qty.money.convert.feedback.one-place', {
          rappen: rappen(d.amount),
          right: t.money(d.amount, { spokenFrancs: true }),
        })
      default:
        return undefined
    }
  },
})

/** Fr. | 10 Rp. | 1 Rp.: the two rappen columns show why 3.05 needs the zero. */
export function placeTable(t: Toolkit, a: number): TableScene {
  const r = rappen(a)
  return {
    type: 'table',
    header: [t.unit('fr').text, t.unit('rp', 10).text, t.unit('rp', 1).text],
    rows: [[francs(a), Math.floor(r / 10), r % 10]],
  }
}
