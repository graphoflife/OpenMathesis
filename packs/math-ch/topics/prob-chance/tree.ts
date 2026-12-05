/**
 * prob.tree (extended; theory.md sections 1, 5 and 6): two-stage experiments,
 * product rule along a path, sum rule across paths. Two coins or a coin and a
 * die; two draws with replacement; without replacement, one path; an event of
 * two paths; "at least one" through the complement. The tree is written as
 * paths in the steps (there is no probability-tree scene yet); the urn is the
 * chance scene, drawn again after the first draw when the ball is not put back.
 */
import { E, rat, type Expr, type Rng } from '@openmathesis/core'
import {
  defineGenerator,
  distinctBugs,
  type LevelDef,
  type Said,
  type Step,
  type Toolkit,
  localized,
} from '@openmathesis/pack-sdk'
import { fractionValue } from '../../src/lib.ts'
import {
  adj,
  chanceScene,
  coinScene,
  contentsSaid,
  dieScene,
  fracExpr,
  n,
  type Part,
  probEq,
  reduceSub,
  type Tone,
} from './helpers.ts'

export const TREE_GENERATOR = 'prob.tree.basic'

export type CoinDieEvent =
  | { readonly kind: 'face'; readonly k: number }
  | { readonly kind: 'even' }
  | { readonly kind: 'above'; readonly k: number }

export type UrnEvent =
  /** First `first`, then `second` (the same tone: twice that tone). */
  | { readonly kind: 'two'; readonly first: Tone; readonly second: Tone }
  /** One of each tone, in any order. */
  | { readonly kind: 'mixed' }
  /** At least one ball of `tone`. */
  | { readonly kind: 'atLeast'; readonly tone: Tone }

export type TreeData =
  | { readonly form: 'coins'; readonly event: 'hh' | 'tt' | 'mixed' }
  /** A coin showing `side` (0 heads, 1 tails) and a die with the event. */
  | { readonly form: 'coinDie'; readonly side: 0 | 1; readonly event: CoinDieEvent }
  /** Two draws from an urn with `ca` balls of tone a and `cb` of tone b. */
  | {
      readonly form: 'urn'
      readonly ca: number
      readonly cb: number
      readonly replace: boolean
      readonly event: UrnEvent
    }

type Stage = 'coins' | 'with' | 'without' | 'mixed' | 'atLeast'

interface TreeLevel extends LevelDef {
  readonly stage: Stage
}

const LEVELS: readonly TreeLevel[] = [
  {
    b: -1.2,
    stage: 'coins',
    names: localized(
      'Münzen und Würfel',
      'Pièces et dés',
      'Monete e dadi',
      'Coins and dice',
      'Munaidas e dads',
    ),
  },
  {
    b: -0.5,
    stage: 'with',
    names: localized(
      'Zweimal ziehen mit Zurücklegen',
      'Deux tirages avec remise',
      'Due estrazioni con reimmissione',
      'Two draws with replacement',
      'Trair duas giadas cun remetter',
    ),
  },
  {
    b: 0.2,
    stage: 'without',
    names: localized(
      'Ohne Zurücklegen, ein Pfad',
      'Sans remise, un chemin',
      'Senza reimmissione, un percorso',
      'Without replacement, one path',
      'Senza remetter, in percurs',
    ),
  },
  {
    b: 0.8,
    stage: 'mixed',
    names: localized(
      'Zwei Pfade addieren',
      'Additionner deux chemins',
      'Sommare due percorsi',
      'Adding two paths',
      'Summar dus percurs',
    ),
  },
  {
    b: 1.3,
    stage: 'atLeast',
    names: localized(
      'Mindestens eine: Gegenereignis',
      'Au moins une : événement contraire',
      'Almeno una: evento contrario',
      'At least one: the complement',
      'Almain ina: eveniment cuntrari',
    ),
  },
]

const coinDieFaces = (e: CoinDieEvent): number[] =>
  [1, 2, 3, 4, 5, 6].filter((x) =>
    e.kind === 'face' ? x === e.k : e.kind === 'even' ? x % 2 === 0 : x > e.k,
  )

const other = (tone: Tone): Tone => (tone === 'a' ? 'b' : 'a')

/** Balls of a tone in the urn. */
const cnt = (d: Extract<TreeData, { form: 'urn' }>, tone: Tone) => (tone === 'a' ? d.ca : d.cb)

/** One path x then y: numerators and denominators of both stages. */
function path(d: Extract<TreeData, { form: 'urn' }>, x: Tone, y: Tone) {
  const total = d.ca + d.cb
  const back = d.replace ? 0 : 1
  return {
    n1: cnt(d, x),
    d1: total,
    n2: cnt(d, y) - (x === y ? back : 0),
    d2: total - back,
  }
}

type Path = ReturnType<typeof path>

/** The answer as numerator over the common denominator (4, 12 or n · n′). */
function fractionOf(d: TreeData): { num: number; den: number } {
  switch (d.form) {
    case 'coins':
      return { num: d.event === 'mixed' ? 2 : 1, den: 4 }
    case 'coinDie':
      return { num: coinDieFaces(d.event).length, den: 12 }
    case 'urn': {
      const p = (x: Tone, y: Tone) => {
        const q = path(d, x, y)
        return { num: q.n1 * q.n2, den: q.d1 * q.d2 }
      }
      const e = d.event
      if (e.kind === 'two') return p(e.first, e.second)
      if (e.kind === 'mixed') {
        const one = p('a', 'b')
        return { num: 2 * one.num, den: one.den }
      }
      const none = p(other(e.tone), other(e.tone))
      return { num: none.den - none.num, den: none.den }
    }
  }
}

function urnItem(rng: Rng, replace: boolean, makeEvent: (ca: number, cb: number) => UrnEvent) {
  for (let i = 0; i < 50; i++) {
    const total = rng.int(replace ? 3 : 4, 10)
    const ca = rng.int(1, total - 1)
    const cb = total - ca
    const event = makeEvent(ca, cb)
    const d: TreeData = { form: 'urn', ca, cb, replace, event }
    if (fine(d)) return d
  }
  const fallback: TreeData = {
    form: 'urn',
    ca: 3,
    cb: 2,
    replace,
    event: { kind: 'two', first: 'a', second: 'a' },
  }
  return fallback
}

/** An urn item whose event can happen and is not certain. */
function fine(d: TreeData): boolean {
  const { num, den } = fractionOf(d)
  return num > 0 && num < den
}

function generateTree(stage: Stage, rng: Rng): TreeData {
  const tone = (): Tone => rng.pick(['a', 'b'] as const)
  switch (stage) {
    case 'coins':
      return rng.chance(0.4)
        ? { form: 'coins', event: rng.pick(['hh', 'tt', 'mixed'] as const) }
        : {
            form: 'coinDie',
            side: rng.pick([0, 1] as const),
            event: rng.pick<CoinDieEvent>([
              { kind: 'face', k: rng.int(1, 6) },
              { kind: 'even' },
              { kind: 'above', k: rng.int(2, 4) },
            ]),
          }
    case 'with':
      return urnItem(rng, true, () => ({ kind: 'two', first: tone(), second: tone() }))
    case 'without':
      return urnItem(rng, false, () => {
        const first = tone()
        return { kind: 'two', first, second: rng.chance(0.6) ? first : other(first) }
      })
    case 'mixed':
      return urnItem(rng, rng.chance(0.25), () => ({ kind: 'mixed' }))
    case 'atLeast':
      return urnItem(rng, false, (ca, cb) => {
        const x = tone()
        return { kind: 'atLeast', tone: (x === 'a' ? cb : ca) >= 2 ? x : other(x) }
      })
  }
}

// Text -------------------------------------------------------------------------------

const pathProduct = (q: Path): Expr => E.mul(fracExpr(q.n1, q.d1), fracExpr(q.n2, q.d2))

const pathEq = (q: Path) => E.eq(pathProduct(q), fracExpr(q.n1 * q.n2, q.d1 * q.d2))

function urnEventSaid(t: Toolkit, e: UrnEvent): Said {
  switch (e.kind) {
    case 'two':
      return e.first === e.second
        ? t.say('prob.tree.event.twice', { adj: adj(t, e.first, 'e') })
        : t.say('prob.tree.event.then', { x: adj(t, e.first, 'e'), y: adj(t, e.second, 'e') })
    case 'mixed':
      return t.say('prob.tree.event.mixed', { x: adj(t, 'a', 'e'), y: adj(t, 'b', 'e') })
    case 'atLeast':
      return t.say('prob.tree.event.at-least', { adj: adj(t, e.tone, 'e') })
  }
}

const urnParts = (ca: number, cb: number): Part[] => [
  { tone: 'a', count: ca },
  { tone: 'b', count: cb },
]

function pathSaid(t: Toolkit, x: Tone, y: Tone, q: Path): Said {
  return t.say('prob.tree.step.path', { x: adj(t, x), y: adj(t, y), eq: pathEq(q) })
}

export const treeGenerator = defineGenerator<TreeData, TreeLevel>({
  id: TREE_GENERATOR,
  skill: 'prob.tree',
  levels: LEVELS,
  generate: (level, rng) => generateTree(level.stage, rng),
  check(d, level) {
    const problems: string[] = []
    const stageOf = (): Stage => {
      if (d.form !== 'urn') return 'coins'
      if (d.event.kind === 'mixed') return 'mixed'
      if (d.event.kind === 'atLeast') return 'atLeast'
      return d.replace ? 'with' : 'without'
    }
    if (stageOf() !== level.stage) problems.push('item does not fit the level')
    if (!fine(d)) problems.push('a possible, not certain event')
    if (d.form === 'urn') {
      if (d.ca < 1 || d.cb < 1 || d.ca + d.cb > 10) problems.push('both tones, at most 10 balls')
      if (d.event.kind === 'atLeast' && d.replace)
        problems.push('at least one: without replacement')
    }
    return problems
  },
  answer(d) {
    const { num, den } = fractionOf(d)
    return { kind: 'fraction', value: rat(num, den), reduced: true, mixed: 'forbid' }
  },
  bugs(d) {
    const { num, den } = fractionOf(d)
    const correct = fractionValue(num, den)
    switch (d.form) {
      case 'coins':
        return distinctBugs(
          correct,
          d.event === 'mixed'
            ? [
                { tag: 'prob.tree.one-path', answer: fractionValue(1, 4) },
                { tag: 'prob.tree.multiplied-across', answer: fractionValue(1, 16) },
              ]
            : [{ tag: 'prob.tree.added-along-path', answer: fractionValue(1, 1) }],
        )
      case 'coinDie': {
        const f = coinDieFaces(d.event).length
        return distinctBugs(correct, [
          { tag: 'prob.tree.added-along-path', answer: fractionValue(3 + f, 6) },
        ])
      }
      case 'urn': {
        const total = d.ca + d.cb
        const e = d.event
        if (e.kind === 'two') {
          const q = path(d, e.first, e.second)
          const cy = cnt(d, e.second)
          return distinctBugs(correct, [
            d.replace
              ? undefined
              : {
                  tag: 'prob.tree.with-replacement',
                  answer: fractionValue(q.n1 * cy, total * total),
                },
            !d.replace && e.first === e.second
              ? {
                  tag: 'prob.tree.denominator-kept',
                  answer: fractionValue(q.n1 * q.n2, total * total),
                }
              : undefined,
            {
              tag: 'prob.tree.added-along-path',
              answer: fractionValue(q.n1 * q.d2 + q.n2 * q.d1, q.d1 * q.d2),
            },
          ])
        }
        if (e.kind === 'mixed') {
          const ab = path(d, 'a', 'b')
          const ba = path(d, 'b', 'a')
          return distinctBugs(correct, [
            { tag: 'prob.tree.one-path', answer: fractionValue(ab.n1 * ab.n2, ab.d1 * ab.d2) },
            {
              tag: 'prob.tree.multiplied-across',
              answer: fractionValue(ab.n1 * ab.n2 * ba.n1 * ba.n2, (ab.d1 * ab.d2) ** 2),
            },
            d.replace
              ? undefined
              : {
                  tag: 'prob.tree.with-replacement',
                  answer: fractionValue(2 * d.ca * d.cb, total * total),
                },
          ])
        }
        const cy = cnt(d, other(e.tone))
        return distinctBugs(correct, [
          {
            tag: 'prob.tree.with-replacement',
            answer: fractionValue(total * total - cy * cy, total * total),
          },
        ])
      }
    }
  },
  render(d, t) {
    const input = { kind: 'fraction' as const }
    switch (d.form) {
      case 'coins':
        return {
          ...t.say('prob.tree.prompt.coins', { event: d.event }),
          scenes: [coinScene([0, 1])],
          input,
        }
      case 'coinDie':
        return {
          ...t.say('prob.tree.prompt.coin-die', {
            side: d.side === 0 ? 'h' : 't',
            event: t.say(`prob.die.${d.event.kind}`, 'k' in d.event ? { k: d.event.k } : {}),
          }),
          scenes: [coinScene(), dieScene()],
          input,
        }
      case 'urn':
        return {
          ...t.say('prob.tree.prompt.urn', {
            contents: contentsSaid(t, 'urn', urnParts(d.ca, d.cb)),
            replace: d.replace ? 'yes' : 'no',
            event: urnEventSaid(t, d.event),
          }),
          scenes: [chanceScene('urn', urnParts(d.ca, d.cb))],
          input,
        }
    }
  },
  explain(d, t): Step[] {
    const { num, den } = fractionOf(d)
    const result: Step = {
      ...t.say('prob.tree.step.result', { eq: probEq(num, den) }),
      ...reduceSub(num, den),
    }
    switch (d.form) {
      case 'coins': {
        const half = fracExpr(1, 2)
        const one = E.eq(E.mul(half, half), fracExpr(1, 4))
        if (d.event !== 'mixed')
          return [t.say('prob.tree.step.coins', { side: d.event === 'hh' ? 'h' : 't', eq: one })]
        return [
          t.say('prob.tree.step.coins.paths', { eq: one }),
          t.say('prob.tree.step.add', {
            eq: E.eq(E.add(fracExpr(1, 4), fracExpr(1, 4)), fracExpr(1, 2)),
          }),
        ]
      }
      case 'coinDie': {
        const f = coinDieFaces(d.event).length
        return [
          t.say('prob.tree.step.coin-die', {
            side: d.side === 0 ? 'h' : 't',
            f,
            p: fracExpr(f, 6),
          }),
          t.say('prob.tree.step.multiply', {
            eq: E.eq(E.mul(fracExpr(1, 2), fracExpr(f, 6)), fracExpr(f, 12)),
          }),
          result,
        ]
      }
      case 'urn': {
        const total = d.ca + d.cb
        const parts = urnParts(d.ca, d.cb)
        const steps: Step[] = [
          {
            ...t.say('prob.tree.step.first', {
              x: adj(t, 'a'),
              y: adj(t, 'b'),
              px: fracExpr(d.ca, total),
              py: fracExpr(d.cb, total),
            }),
            scene: chanceScene('urn', parts),
          },
        ]
        const e = d.event
        const firstTone: Tone =
          e.kind === 'two' ? e.first : e.kind === 'atLeast' ? other(e.tone) : 'a'
        if (d.replace) steps.push(t.say('prob.tree.step.back', { total }))
        else
          steps.push({
            ...t.say('prob.tree.step.gone', { adj: adj(t, firstTone, 'en'), left: total - 1 }),
            scene: chanceScene(
              'urn',
              urnParts(d.ca - (firstTone === 'a' ? 1 : 0), d.cb - (firstTone === 'b' ? 1 : 0)),
            ),
          })
        if (e.kind === 'two') {
          steps.push(pathSaid(t, e.first, e.second, path(d, e.first, e.second)))
        } else if (e.kind === 'mixed') {
          const ab = path(d, 'a', 'b')
          const ba = path(d, 'b', 'a')
          steps.push(pathSaid(t, 'a', 'b', ab), pathSaid(t, 'b', 'a', ba))
          steps.push(
            t.say('prob.tree.step.add', {
              eq: E.eq(
                E.add(fracExpr(ab.n1 * ab.n2, den), fracExpr(ba.n1 * ba.n2, den)),
                fracExpr(num, den),
              ),
            }),
          )
        } else {
          const y = other(e.tone)
          const q = path(d, y, y)
          steps.push(
            t.say('prob.tree.step.complement', { x: adj(t, e.tone, 'e'), y: adj(t, y, 'e') }),
            pathSaid(t, y, y, q),
            t.say('prob.tree.step.subtract', {
              eq: E.eq(E.sub(n(1), fracExpr(q.n1 * q.n2, den)), fracExpr(num, den)),
            }),
          )
        }
        steps.push(result)
        return steps
      }
    }
  },
  hints(d, t): Said[] {
    if (d.form === 'urn' && d.event.kind === 'atLeast')
      return [
        t.say('prob.tree.hint.complement', { adj: adj(t, other(d.event.tone), 'e') }),
        t.say('prob.tree.hint.multiply'),
      ]
    if (
      (d.form === 'urn' && d.event.kind === 'mixed') ||
      (d.form === 'coins' && d.event === 'mixed')
    )
      return [t.say('prob.tree.hint.paths'), t.say('prob.tree.hint.add')]
    return [
      t.say('prob.tree.hint.draw'),
      d.form === 'urn' && !d.replace
        ? t.say('prob.tree.hint.gone')
        : t.say('prob.tree.hint.multiply'),
    ]
  },
  feedback(tag, d, t) {
    switch (tag) {
      case 'prob.tree.with-replacement':
        return t.say('prob.tree.feedback.with-replacement', {
          left: d.form === 'urn' ? d.ca + d.cb - 1 : 0,
        })
      case 'prob.tree.denominator-kept':
        return t.say('prob.tree.feedback.denominator-kept', {
          left: d.form === 'urn' ? d.ca + d.cb - 1 : 0,
        })
      case 'prob.tree.added-along-path':
        return t.say('prob.tree.feedback.added-along-path')
      case 'prob.tree.one-path':
        return t.say('prob.tree.feedback.one-path')
      case 'prob.tree.multiplied-across':
        return t.say('prob.tree.feedback.multiplied-across')
    }
    return undefined
  },
})
