/**
 * Change (`qty.money.change`, theory.md sections 1, 5 and 8 A): paid with a note or a coin,
 * the change is counted up from the price (Ergänzen): to the next franc, to the next ten,
 * to the amount paid.
 *
 * Levels: whole-franc price, paid 10 or 20 Fr. → price with rappen, paid 5, 10 or 20 Fr.
 * (answer with two decimals) → two things from a shop, one note → three things, paid 50 or
 * 100 Fr.
 */
import { rat, type Rng } from '@openmathesis/core'
import {
  defineGenerator,
  type LevelDef,
  localized,
  type NumberLineScene,
  type Said,
  type Step,
  type Toolkit,
} from '@openmathesis/pack-sdk'
import { distinctBugs, numberValue } from '../../src/lib.ts'
import {
  francAnswer,
  francBox,
  francs,
  jumpAmount,
  money,
  purse,
  rappen,
  sum,
  say,
} from './common.ts'

/** Things to buy with their prices in rappen (theory.md section 7, estimates). */
export const SMALL_ITEMS = {
  gipfeli: 120,
  apple: 60,
  chocolate: 150,
  bus: 240,
  notebook: 280,
  pencil: 180,
  icecream: 350,
  juice: 220,
  comic: 790,
} as const
export const BIG_ITEMS = {
  book: 1890,
  cinema: 1600,
  puzzle: 1490,
  ball: 1290,
  tshirt: 2500,
  helmet: 4900,
  game: 3490,
} as const
export type ItemId = keyof typeof SMALL_ITEMS | keyof typeof BIG_ITEMS
const PRICES: Readonly<Record<ItemId, number>> = { ...SMALL_ITEMS, ...BIG_ITEMS }

/** `paid` and the prices in rappen; `items` names the things (empty: "something"). */
export interface ChangeData {
  readonly paid: number
  readonly prices: readonly number[]
  readonly items: readonly ItemId[]
}

interface ChangeLevel extends LevelDef {
  readonly stage: 'whole' | 'rappen' | 'two' | 'three'
}

const LEVELS: readonly ChangeLevel[] = [
  {
    b: -1.2,
    stage: 'whole',
    names: localized(
      'Ganze Franken, bezahlt mit 10 oder 20 Fr.',
      'Francs entiers, payé avec 10 ou 20 fr.',
      'Franchi interi, pagato con 10 o 20 fr.',
      'Whole francs, paid with 10 or 20 Fr.',
      'Francs entirs, pajà cun 10 u 20 fr.',
    ),
  },
  {
    b: -0.4,
    stage: 'rappen',
    names: localized(
      'Preis mit Rappen',
      'Prix avec centimes',
      'Prezzo con centesimi',
      'Price with rappen',
      'Pretsch cun raps',
    ),
  },
  {
    b: 0.4,
    stage: 'two',
    names: localized(
      'Zwei Sachen kaufen',
      'Acheter deux choses',
      'Comprare due cose',
      'Buying two things',
      'Cumprar duas chaussas',
    ),
  },
  {
    b: 1.2,
    stage: 'three',
    names: localized(
      'Drei Sachen, bezahlt mit 50 oder 100 Fr.',
      'Trois choses, payé avec 50 ou 100 fr.',
      'Tre cose, pagato con 50 o 100 fr.',
      'Three things, paid with 50 or 100 Fr.',
      'Trais chaussas, pajà cun 50 u 100 fr.',
    ),
  },
]

const SMALL_IDS = Object.keys(SMALL_ITEMS) as (keyof typeof SMALL_ITEMS)[]
const BIG_IDS = Object.keys(BIG_ITEMS) as (keyof typeof BIG_ITEMS)[]

/** The smallest note above the total, sometimes the next one. */
function noteFor(rng: Rng, total: number): number {
  const notes = [1000, 2000, 5000, 10000].filter((n) => n > total)
  return notes.length > 1 && rng.chance(0.3) ? (notes[1] ?? 10000) : (notes[0] ?? 10000)
}

const total = (d: ChangeData) => sum(d.prices)

/** The stops when counting up from the price: next franc, next ten, the amount paid. */
export function countUpStops(price: number, paid: number): number[] {
  const stops = [price]
  let at = price
  if (rappen(at) > 0) {
    at = 100 * (francs(at) + 1)
    stops.push(at)
  }
  const ten = 1000 * Math.ceil(at / 1000)
  if (ten > at && ten < paid) {
    at = ten
    stops.push(at)
  }
  if (paid > at) stops.push(paid)
  return stops
}

/** a + b + … with each amount's spoken form. */
function plusList(t: Toolkit, parts: readonly Said[]): Said {
  return parts.slice(1).reduce((a, b) => say(t, 'qty.money.plus', { a, b }), parts[0] as Said)
}

/** Rechenstrich in francs from the price to the amount paid, with the jumps of counting up. */
export function countUpLine(t: Toolkit, price: number, paid: number): NumberLineScene {
  const stops = countUpStops(price, paid)
  const label = (x: number) =>
    rappen(x) === 0 ? t.num(x / 100) : t.num(rat(x, 100), { minFractionDigits: 2 })
  return {
    type: 'number-line',
    min: francs(price),
    max: paid / 100,
    tick: 1,
    labelEvery: 1,
    empty: true,
    marks: stops.map((x, i) => ({
      at: x / 100,
      label: label(x),
      tone: i === 0 || i === stops.length - 1 ? ('a' as const) : ('b' as const),
    })),
    jumps: stops.slice(1).map((x, i) => {
      const from = stops[i] ?? price
      return { from: from / 100, to: x / 100, label: `+${jumpAmount(t, x - from).text}` }
    }),
  }
}

export const qtyMoneyChangeGenerator = defineGenerator({
  id: 'qty.money.change.basic',
  skill: 'qty.money.change',
  levels: LEVELS,
  generate(level, rng): ChangeData {
    switch (level.stage) {
      case 'whole': {
        const paid = rng.pick([1000, 2000])
        return { paid, prices: [100 * rng.int(1, paid / 100 - 1)], items: [] }
      }
      case 'rappen': {
        const paid = rng.pick([500, 1000, 2000])
        const price = 100 * rng.int(0, paid / 100 - 1) + 5 * rng.int(1, 19)
        return { paid, prices: [price], items: [] }
      }
      case 'two': {
        const items = rng.sample(SMALL_IDS, 2)
        const prices = items.map((i) => PRICES[i])
        return { paid: noteFor(rng, sum(prices)), prices, items }
      }
      case 'three': {
        const items: ItemId[] = rng.shuffle([rng.pick(BIG_IDS), ...rng.sample(SMALL_IDS, 2)])
        const prices = items.map((i) => PRICES[i])
        return { paid: sum(prices) < 5000 ? 5000 : 10000, prices, items }
      }
    }
  },
  check(d, level) {
    const problems: string[] = []
    const p = total(d)
    if (p <= 0 || p >= d.paid || p % 5 !== 0) problems.push('price below the amount paid, in 5 Rp.')
    if (d.items.length > 0 && d.items.some((i, k) => PRICES[i] !== d.prices[k]))
      problems.push('prices of the items')
    switch (level.stage) {
      case 'whole':
        if (![1000, 2000].includes(d.paid) || rappen(p) !== 0 || d.prices.length !== 1)
          problems.push('whole francs, paid 10 or 20 Fr.')
        break
      case 'rappen':
        if (![500, 1000, 2000].includes(d.paid) || rappen(p) === 0 || d.prices.length !== 1)
          problems.push('price with rappen, paid 5, 10 or 20 Fr.')
        break
      case 'two':
        if (d.items.length !== 2 || ![1000, 2000, 5000].includes(d.paid))
          problems.push('two things, one note')
        break
      case 'three':
        if (d.items.length !== 3 || ![5000, 10000].includes(d.paid))
          problems.push('three things, 50 or 100 Fr.')
        break
    }
    return problems
  },
  answer: (d) => francAnswer(d.paid - total(d)),
  bugs(d) {
    const p = total(d)
    const back = d.paid - p
    const whole = rappen(d.paid) === 0 && rappen(p) > 0
    const francsBack = 100 * (francs(d.paid) - francs(p))
    const fr = (x: number) => numberValue(rat(x, 100))
    return distinctBugs(fr(back), [
      whole
        ? { tag: 'qty.money.change.rappen-kept', answer: fr(francsBack + rappen(p)) }
        : undefined,
      whole
        ? { tag: 'qty.money.change.borrow-forgotten', answer: fr(francsBack + 100 - rappen(p)) }
        : undefined,
      { tag: 'qty.money.change.price-added', answer: fr(d.paid + p) },
    ])
  },
  render(d, t) {
    const paid = money(t, d.paid)
    const said =
      d.items.length === 0
        ? say(t, 'qty.money.change.prompt.one', { price: money(t, total(d)), paid })
        : say(t, `qty.money.change.prompt.${d.items.length === 2 ? 'two' : 'three'}`, {
            ...Object.fromEntries(
              d.items.flatMap((item, k) => [
                [`item${k + 1}`, say(t, `qty.money.item.${item}`)],
                [`price${k + 1}`, money(t, d.prices[k] ?? 0)],
              ]),
            ),
            paid,
          })
    return {
      ...said,
      scenes: [purse([d.paid])],
      input: francBox(t, rappen(total(d)) > 0),
    }
  },
  explain(d, t) {
    const p = total(d)
    const steps: Step[] = []
    if (d.prices.length > 1) {
      steps.push(
        say(t, 'qty.money.change.step.total', {
          sum: plusList(
            t,
            d.prices.map((x) => money(t, x)),
          ),
          total: money(t, p),
        }),
      )
    }
    const stops = countUpStops(p, d.paid)
    const jumps = stops.slice(1).map((x, i) => x - (stops[i] ?? p))
    stops.slice(1).forEach((x, i) => {
      const from = stops[i] ?? p
      steps.push(
        say(t, 'qty.money.change.step.jump', {
          from: money(t, from),
          jump: jumpAmount(t, x - from),
          to: money(t, x),
        }),
      )
    })
    steps.push({
      ...(jumps.length > 1
        ? say(t, 'qty.money.change.step.back', {
            jumps: plusList(
              t,
              jumps.map((j) => jumpAmount(t, j)),
            ),
            back: money(t, d.paid - p),
          })
        : say(t, 'qty.money.change.step.back-one', { back: money(t, d.paid - p) })),
      scene: countUpLine(t, p, d.paid),
    })
    return steps
  },
  hints(d, t) {
    const p = total(d)
    const paid = money(t, d.paid)
    if (d.prices.length > 1) {
      return [
        say(t, 'qty.money.change.hint.total'),
        say(t, 'qty.money.change.hint.total-then', { total: money(t, p), paid }),
      ]
    }
    return [
      say(t, 'qty.money.change.hint.count-up', { price: money(t, p), paid }),
      rappen(p) > 0
        ? say(t, 'qty.money.change.hint.next-franc', { next: money(t, 100 * (francs(p) + 1)) })
        : say(t, 'qty.money.change.hint.how-far', { price: money(t, p), paid }),
    ]
  },
  feedback(tag, d, t) {
    const p = total(d)
    switch (tag) {
      case 'qty.money.change.rappen-kept':
        return say(t, 'qty.money.change.feedback.rappen-kept', {
          next: money(t, 100 * (francs(p) + 1)),
          fill: jumpAmount(t, 100 - rappen(p)),
        })
      case 'qty.money.change.borrow-forgotten':
        return say(t, 'qty.money.change.feedback.borrow')
      case 'qty.money.change.price-added':
        return say(t, 'qty.money.change.feedback.added')
      default:
        return undefined
    }
  },
})
