/**
 * Adding and subtracting mixed numbers (`frac.addsub.mixed`): L1 same denominators, no carrying; L2
 * same denominators, carrying or exchanging a whole; L3 one denominator is a multiple of the other;
 * L4 expanding both fractions (extended).
 */
import { E, gcd, lcm, R, rat, type Expr, type Rational } from '@openmathesis/core'
import {
  defineGenerator,
  type LevelDef,
  type Said,
  type Step,
  localized,
} from '@openmathesis/pack-sdk'
import { distinctBugs, fracExpr } from '../../src/lib.ts'
import type { MixedData } from '../frac-basics/mixed.ts'
import type { ExpandData, ReduceData } from '../frac-equivalent/generators.ts'
import { numerators } from './common.ts'
import type { AddLikeData } from './add-like.ts'
import type { SubLikeData } from './sub-like.ts'

/** w n/d, with 0 < n < d and n/d fully reduced. */
export interface MixedTerm {
  readonly w: number
  readonly n: number
  readonly d: number
}

/** x + y or x − y with mixed numbers; the result is above 1 and not whole. */
export interface AddSubMixedData {
  readonly op: 'add' | 'sub'
  readonly x: MixedTerm
  readonly y: MixedTerm
}

type MixedDens = 'same' | 'related' | 'unrelated'

interface AddSubMixedLevel extends LevelDef {
  readonly dens: MixedDens
  /** Carrying (adding) or exchanging (subtracting) a whole; undefined: either. */
  readonly regroup?: boolean
}

const ADDSUB_MIXED_LEVELS: readonly AddSubMixedLevel[] = [
  {
    b: -0.5,
    dens: 'same',
    regroup: false,
    names: localized(
      'Gleiche Nenner, ohne Übertrag',
      'Mêmes dénominateurs, sans retenue',
      'Stessi denominatori, senza riporto',
      'Same denominators, no carrying',
      'Medems numnaders, senza transport',
    ),
  },
  {
    b: 0.1,
    dens: 'same',
    regroup: true,
    names: localized(
      'Gleiche Nenner, ein Ganzes übertragen oder umtauschen',
      'Mêmes dénominateurs, reporter ou échanger un entier',
      'Stessi denominatori, riportare o cambiare un intero',
      'Same denominators, carrying or exchanging a whole',
      'Medems numnaders, transportar u barattar in entir',
    ),
  },
  {
    b: 0.7,
    dens: 'related',
    names: localized(
      'Ein Nenner ist ein Vielfaches des anderen',
      'Un dénominateur est un multiple de l’autre',
      'Un denominatore è multiplo dell’altro',
      'One denominator is a multiple of the other',
      'In numnader è in multipel da l’auter',
    ),
  },
  {
    b: 1.4,
    extended: true,
    dens: 'unrelated',
    names: localized(
      'Beide Brüche erweitern',
      'Amplifier les deux fractions',
      'Amplificare entrambe le frazioni',
      'Expanding both fractions',
      'Extender omaduas fracziuns',
    ),
  },
]

const termValue = (m: MixedTerm): Rational => rat(m.w * m.d + m.n, m.d)
const termExpr = (m: MixedTerm): Expr => E.mixed(m.w, m.n, m.d)

function mixedValue(x: AddSubMixedData): Rational {
  return x.op === 'add'
    ? R.add(termValue(x.x), termValue(x.y))
    : R.sub(termValue(x.x), termValue(x.y))
}

/** Whether the fractions need a carry (adding) or an exchange (subtracting). */
function regroups(x: AddSubMixedData): boolean {
  const f = rat(x.x.n, x.x.d)
  const g = rat(x.y.n, x.y.d)
  return x.op === 'add' ? R.compare(R.add(f, g), R.ONE) > 0 : R.compare(f, g) < 0
}

function densOf(b: number, d: number): MixedDens {
  if (b === d) return 'same'
  return lcm(b, d) === Math.max(b, d) ? 'related' : 'unrelated'
}

function addSubMixedFits(x: AddSubMixedData, level: AddSubMixedLevel): boolean {
  for (const m of [x.x, x.y]) {
    if (m.w < 1 || m.w > 9 || m.d < 2 || m.d > 12 || m.n < 1 || m.n >= m.d) return false
    if (gcd(m.n, m.d) !== 1) return false
  }
  if (densOf(x.x.d, x.y.d) !== level.dens || lcm(x.x.d, x.y.d) > 24) return false
  if (level.regroup !== undefined && regroups(x) !== level.regroup) return false
  const value = mixedValue(x)
  // A whole-number result cannot be typed into the mixed-number boxes.
  return R.compare(value, R.ONE) > 0 && !R.isInteger(value)
}

const SAME_DENS = [2, 3, 4, 5, 6, 8, 10, 12]
const RELATED_DENS: readonly (readonly [number, number])[] = [
  [2, 4],
  [2, 6],
  [2, 8],
  [3, 6],
  [3, 12],
  [4, 8],
  [4, 12],
  [5, 10],
  [6, 12],
]
const UNRELATED_DENS: readonly (readonly [number, number])[] = [
  [2, 3],
  [2, 5],
  [3, 4],
  [3, 5],
  [4, 6],
  [3, 8],
  [6, 8],
  [4, 10],
]

const MIXED_FALLBACK: readonly AddSubMixedData[] = [
  { op: 'add', x: { w: 2, n: 1, d: 5 }, y: { w: 1, n: 2, d: 5 } },
  { op: 'sub', x: { w: 3, n: 1, d: 4 }, y: { w: 1, n: 3, d: 4 } },
  { op: 'add', x: { w: 1, n: 3, d: 4 }, y: { w: 2, n: 1, d: 2 } },
  { op: 'sub', x: { w: 4, n: 1, d: 3 }, y: { w: 1, n: 3, d: 4 } },
]

export const addSubMixedGenerator = defineGenerator({
  id: 'frac.addsub.mixed.basic',
  skill: 'frac.addsub.mixed',
  levels: ADDSUB_MIXED_LEVELS,
  generate(level, rng): AddSubMixedData {
    const op = rng.chance(0.5) ? 'add' : 'sub'
    for (let i = 0; i < 300; i++) {
      const one = rng.pick(SAME_DENS)
      const [b, d] =
        level.dens === 'same'
          ? [one, one]
          : (rng.shuffle(rng.pick(level.dens === 'related' ? RELATED_DENS : UNRELATED_DENS)) as [
              number,
              number,
            ])
      const w1 = op === 'add' ? rng.int(1, 6) : rng.int(3, 9)
      const w2 = op === 'add' ? rng.int(1, 6) : rng.int(1, w1 - 1)
      const data: AddSubMixedData = {
        op,
        x: { w: w1, n: rng.pick(numerators(b)), d: b },
        y: { w: w2, n: rng.pick(numerators(d)), d },
      }
      if (addSubMixedFits(data, level)) return data
    }
    return MIXED_FALLBACK[ADDSUB_MIXED_LEVELS.indexOf(level)] ?? MIXED_FALLBACK[0]!
  },
  check: (x, level) => (addSubMixedFits(x, level) ? [] : ['does not fit the level']),
  answer: (x) => ({ kind: 'fraction', value: mixedValue(x), reduced: true, mixed: 'require' }),
  bugs(x) {
    const D = lcm(x.x.d, x.y.d)
    const n1 = (x.x.n * D) / x.x.d
    const n2 = (x.y.n * D) / x.y.d
    const correct = { kind: 'fraction' as const, value: mixedValue(x) }
    if (!regroups(x)) return []
    if (x.op === 'add') {
      const dropped = R.sub(mixedValue(x), R.ONE)
      return distinctBugs(correct, [
        { tag: 'frac.addsub.mixed.drop-carry', answer: { kind: 'fraction', value: dropped } },
      ])
    }
    const swapped = R.add(rat(x.x.w - x.y.w), rat(n2 - n1, D))
    return distinctBugs(correct, [
      {
        tag: 'frac.addsub.mixed.smaller-from-larger',
        answer: { kind: 'fraction', value: swapped },
      },
    ])
  },
  render: (x, t) => ({
    ...t.say('common.calculate', {
      expr:
        x.op === 'add' ? E.add(termExpr(x.x), termExpr(x.y)) : E.sub(termExpr(x.x), termExpr(x.y)),
    }),
    input: { kind: 'fraction', mixed: true },
  }),
  explain(x, t) {
    const D = lcm(x.x.d, x.y.d)
    const k1 = D / x.x.d
    const k2 = D / x.y.d
    const first: MixedTerm = { w: x.x.w, n: x.x.n * k1, d: D }
    const second: MixedTerm = { w: x.y.w, n: x.y.n * k2, d: D }
    const lhs =
      x.op === 'add' ? E.add(termExpr(x.x), termExpr(x.y)) : E.sub(termExpr(x.x), termExpr(x.y))
    const steps: Step[] = []
    if (x.x.d !== x.y.d) {
      steps.push({
        ...t.say('frac.addsub.mixed.step.common', { D }),
        uses: 'num.lcm',
        sub: { skill: 'num.lcm', generator: 'num.lcm.basic', data: { a: x.x.d, b: x.y.d } },
      })
      for (const [m, k, to] of [
        [x.x, k1, first],
        [x.y, k2, second],
      ] as const) {
        if (k === 1) continue
        const sub: ExpandData = { n: m.n, d: m.d, k, missing: 'num' }
        steps.push({
          ...t.say('frac.addsub.mixed.step.expand', { eq: E.eq(termExpr(m), termExpr(to)) }),
          uses: 'frac.expand',
          sub: { skill: 'frac.expand', generator: 'frac.expand.basic', data: sub },
        })
      }
    }
    let top = first
    if (x.op === 'sub' && first.n < second.n) {
      top = { w: first.w - 1, n: first.n + D, d: D }
      steps.push(
        t.say('frac.addsub.mixed.step.exchange', {
          small: fracExpr(first.n, D),
          large: fracExpr(second.n, D),
          one: E.eq(E.num(1), fracExpr(D, D)),
          eq: E.eq(termExpr(first), termExpr(top)),
        }),
      )
    }
    const add = x.op === 'add'
    let W = add ? top.w + second.w : top.w - second.w
    let s = add ? top.n + second.n : top.n - second.n
    steps.push(
      t.say('frac.addsub.mixed.step.wholes', {
        eq: E.eq(
          add ? E.add(E.num(top.w), E.num(second.w)) : E.sub(E.num(top.w), E.num(second.w)),
          E.num(W),
        ),
      }),
    )
    const fractions = E.eq(
      add
        ? E.add(fracExpr(top.n, D), fracExpr(second.n, D))
        : E.sub(fracExpr(top.n, D), fracExpr(second.n, D)),
      fracExpr(s, D),
    )
    if (add) {
      const like: AddLikeData = { a: top.n, b: second.n, n: D }
      steps.push({
        ...t.say('frac.addsub.mixed.step.fractions', { eq: fractions }),
        uses: 'frac.add.like',
        sub: { skill: 'frac.add.like', generator: 'frac.add.like.basic', data: like },
      })
    } else {
      const like: SubLikeData = { form: 'diff', a: top.n, b: second.n, c: 0, n: D }
      steps.push({
        ...t.say('frac.addsub.mixed.step.fractions', { eq: fractions }),
        uses: 'frac.sub.like',
        sub: { skill: 'frac.sub.like', generator: 'frac.sub.like.basic', data: like },
      })
    }
    if (s > D) {
      const sub: MixedData = { form: 'to-mixed', n: s, b: D, picture: false, person: null }
      steps.push({
        ...t.say('frac.addsub.mixed.step.carry', {
          f: fracExpr(s, D),
          eq: E.eq(fracExpr(s, D), E.mixed(1, s - D, D)),
          total: E.eq(E.add(E.num(W), E.mixed(1, s - D, D)), E.mixed(W + 1, s - D, D)),
        }),
        uses: 'frac.mixed',
        sub: { skill: 'frac.mixed', generator: 'frac.mixed.basic', data: sub },
      })
      W += 1
      s -= D
    } else {
      steps.push(
        t.say('frac.addsub.mixed.step.together', {
          eq: E.eq(E.add(E.num(W), fracExpr(s, D)), E.mixed(W, s, D)),
        }),
      )
    }
    const g = gcd(s, D)
    if (g > 1) {
      const reduce: ReduceData = { n: s, d: D }
      steps.push({
        ...t.say('frac.addsub.mixed.step.reduce', {
          eq: E.eq(E.mixed(W, s, D), E.mixed(W, s / g, D / g)),
        }),
        uses: 'frac.reduce',
        sub: { skill: 'frac.reduce', generator: 'frac.reduce.basic', data: reduce },
      })
    }
    steps.push(t.say('common.result', { result: E.eq(lhs, E.mixedExpr(mixedValue(x))) }))
    return steps
  },
  hints(x, t) {
    const D = lcm(x.x.d, x.y.d)
    const hints: Said[] = []
    if (x.x.d !== x.y.d) hints.push(t.say('frac.add.unlike.hint.common', { D }))
    hints.push(t.say('frac.addsub.mixed.hint.parts'))
    if (regroups(x)) {
      hints.push(
        x.op === 'add'
          ? t.say('frac.addsub.mixed.hint.carry')
          : t.say('frac.addsub.mixed.hint.exchange', { one: E.eq(E.num(1), fracExpr(D, D)) }),
      )
    }
    return hints
  },
  feedback(tag, x, t) {
    const D = lcm(x.x.d, x.y.d)
    const n1 = (x.x.n * D) / x.x.d
    const n2 = (x.y.n * D) / x.y.d
    if (tag === 'frac.addsub.mixed.drop-carry') {
      const s = n1 + n2
      return t.say('frac.addsub.mixed.feedback.drop-carry', {
        f: fracExpr(s, D),
        eq: E.eq(fracExpr(s, D), E.mixed(1, s - D, D)),
      })
    }
    if (tag === 'frac.addsub.mixed.smaller-from-larger') {
      return t.say('frac.addsub.mixed.feedback.smaller-from-larger', {
        expr: E.sub(fracExpr(n1, D), fracExpr(n2, D)),
        small: fracExpr(n1, D),
        large: fracExpr(n2, D),
        one: E.eq(E.num(1), fracExpr(D, D)),
      })
    }
    return undefined
  },
})
