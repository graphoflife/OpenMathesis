/**
 * prob.laplace (theory.md sections 1, 5 and 6): P = favourable : possible as a
 * reduced fraction. One die; an urn with two or three tones; a spinner with
 * equal sectors; the complement ("not filled"); the sum of two dice with the
 * 6 × 6 table.
 */
import { E, rat, type Rng } from '@openmathesis/core'
import {
  defineGenerator,
  distinctBugs,
  type LevelDef,
  type Said,
  type Step,
  type Toolkit,
  localized,
  fractionValue,
} from '@openmathesis/pack-sdk'
import {
  adj,
  chanceScene,
  contentsSaid,
  countOf,
  type Device,
  dieScene,
  numList,
  oneThing,
  type Part,
  probEq,
  reduceSub,
  sumTable,
  type Tone,
  tonesOf,
  totalOf,
} from './helpers.ts'

export const LAPLACE_GENERATOR = 'prob.laplace.basic'

export type LaplaceDieEvent =
  | { readonly kind: 'face'; readonly k: number }
  | { readonly kind: 'even' }
  | { readonly kind: 'odd' }
  | { readonly kind: 'above'; readonly k: number }
  | { readonly kind: 'below'; readonly k: number }
  | { readonly kind: 'three' }

export type SumEvent =
  | { readonly kind: 'sum'; readonly s: number }
  | { readonly kind: 'double' }
  | { readonly kind: 'atLeast'; readonly s: number }

export type LaplaceData =
  | { readonly form: 'die'; readonly event: LaplaceDieEvent }
  /** Urn or spinner; `not`: the complement "not tone". */
  | {
      readonly form: 'device'
      readonly device: Device
      readonly parts: readonly Part[]
      readonly ask: Tone
      readonly not: boolean
    }
  | { readonly form: 'sum'; readonly event: SumEvent }

type Stage = 'die' | 'urn' | 'spinner' | 'not' | 'sum'

interface LaplaceLevel extends LevelDef {
  readonly stage: Stage
}

const LEVELS: readonly LaplaceLevel[] = [
  {
    b: -1.2,
    stage: 'die',
    names: localized('Ein Würfel', 'Un dé', 'Un dado', 'One die', 'In dad'),
  },
  {
    b: -0.5,
    stage: 'urn',
    names: localized(
      'Kugeln im Säckchen',
      'Boules dans un sac',
      'Palline in un sacchetto',
      'Balls in a bag',
      'Ballas en in satg',
    ),
  },
  {
    b: 0.1,
    stage: 'spinner',
    names: localized(
      'Glücksrad mit gleichen Feldern',
      'Roue à secteurs égaux',
      'Ruota con settori uguali',
      'Spinner with equal sections',
      'Roda cun champs eguals',
    ),
  },
  {
    b: 0.7,
    stage: 'not',
    names: localized(
      'Gegenereignis',
      'Événement contraire',
      'Evento contrario',
      'The complement',
      'Eveniment cuntrari',
    ),
  },
  {
    b: 1.3,
    stage: 'sum',
    names: localized(
      'Augensumme zweier Würfel',
      'Somme de deux dés',
      'Somma di due dadi',
      'Sum of two dice',
      'Summa da dus dads',
    ),
  },
]

const FACES = [1, 2, 3, 4, 5, 6]

export function laplaceDieFaces(e: LaplaceDieEvent): number[] {
  switch (e.kind) {
    case 'face':
      return [e.k]
    case 'even':
      return [2, 4, 6]
    case 'odd':
      return [1, 3, 5]
    case 'above':
      return FACES.filter((x) => x > e.k)
    case 'below':
      return FACES.filter((x) => x < e.k)
    case 'three':
      return [3, 6]
  }
}

export const sumHolds = (e: SumEvent) => (a: number, b: number) =>
  e.kind === 'sum' ? a + b === e.s : e.kind === 'double' ? a === b : a + b >= e.s

/** Favourable and possible outcomes. */
export function laplaceCounts(d: LaplaceData): { f: number; total: number } {
  switch (d.form) {
    case 'die':
      return { f: laplaceDieFaces(d.event).length, total: 6 }
    case 'device': {
      const total = totalOf(d.parts)
      const x = countOf(d.parts, d.ask)
      return { f: d.not ? total - x : x, total }
    }
    case 'sum': {
      const holds = sumHolds(d.event)
      let f = 0
      for (const a of FACES) for (const b of FACES) if (holds(a, b)) f++
      return { f, total: 36 }
    }
  }
}

function deviceItem(rng: Rng, device: Device, not: boolean): LaplaceData {
  const kinds = rng.chance(0.6) ? 2 : 3
  const tones = (['a', 'b', 'c'] as const).slice(0, kinds)
  for (let i = 0; i < 50; i++) {
    const total =
      device === 'spinner'
        ? rng.pick(kinds === 2 ? [4, 6, 8, 10, 12] : [6, 8, 10, 12])
        : rng.int(kinds + 2, 12)
    const counts: number[] = []
    let left = total
    for (let k = 0; k < kinds - 1; k++) {
      const c = rng.int(1, left - (kinds - 1 - k))
      counts.push(c)
      left -= c
    }
    counts.push(left)
    if (counts.some((c) => c < 1)) continue
    // Equal counts make every colour 1 : kinds; keep some of those, not most.
    if (new Set(counts).size === 1 && rng.chance(0.7)) continue
    const parts = tones.map((tone, k) => ({ tone, count: counts[k]! }))
    return { form: 'device', device, parts, ask: rng.pick(tones), not }
  }
  return {
    form: 'device',
    device,
    parts: [
      { tone: 'a', count: 2 },
      { tone: 'b', count: 3 },
    ],
    ask: 'a',
    not,
  }
}

function generateLaplace(stage: Stage, rng: Rng): LaplaceData {
  switch (stage) {
    case 'die':
      return {
        form: 'die',
        event: rng.pick<LaplaceDieEvent>([
          { kind: 'face', k: rng.int(1, 6) },
          { kind: 'even' },
          { kind: 'odd' },
          { kind: 'above', k: rng.int(1, 4) },
          { kind: 'below', k: rng.int(3, 6) },
          { kind: 'three' },
        ]),
      }
    case 'urn':
      return deviceItem(rng, 'urn', false)
    case 'spinner':
      return deviceItem(rng, 'spinner', false)
    case 'not':
      return deviceItem(rng, rng.chance(0.5) ? 'urn' : 'spinner', true)
    case 'sum':
      return {
        form: 'sum',
        event: rng.weighted<SumEvent>([
          [{ kind: 'sum', s: rng.int(2, 12) }, 6],
          [{ kind: 'double' }, 1],
          [{ kind: 'atLeast', s: rng.int(9, 11) }, 2],
        ]),
      }
  }
}

// Text -------------------------------------------------------------------------------

function eventSaid(t: Toolkit, d: LaplaceData): Said {
  switch (d.form) {
    case 'die':
      return t.say(`prob.die.${d.event.kind}`, 'k' in d.event ? { k: d.event.k } : {})
    case 'device':
      return d.not
        ? t.say(`prob.laplace.not.${d.device}`, { adj: adj(t, d.ask) })
        : oneThing(t, d.device, d.ask)
    case 'sum':
      return t.say(`prob.sum.${d.event.kind}`, 's' in d.event ? { s: d.event.s } : {})
  }
}

export const laplaceGenerator = defineGenerator<LaplaceData, LaplaceLevel>({
  id: LAPLACE_GENERATOR,
  skill: 'prob.laplace',
  levels: LEVELS,
  generate: (level, rng) => generateLaplace(level.stage, rng),
  check(d, level) {
    const problems: string[] = []
    const want: Record<Stage, LaplaceData['form']> = {
      die: 'die',
      urn: 'device',
      spinner: 'device',
      not: 'device',
      sum: 'sum',
    }
    if (d.form !== want[level.stage]) problems.push(`form ${d.form} is not in the level`)
    const { f, total } = laplaceCounts(d)
    if (f < 1 || f >= total) problems.push('a possible, not certain event')
    if (d.form === 'device') {
      if (total > 12) problems.push('at most 12 balls or sectors')
      if (d.not !== (level.stage === 'not')) problems.push('complement only on its level')
      if (level.stage === 'spinner' && d.device !== 'spinner') problems.push('a spinner')
      if (level.stage === 'urn' && d.device !== 'urn') problems.push('an urn')
    }
    return problems
  },
  answer(d) {
    const { f, total } = laplaceCounts(d)
    return { kind: 'fraction', value: rat(f, total), reduced: true, mixed: 'forbid' }
  },
  bugs(d) {
    const { f, total } = laplaceCounts(d)
    const correct = fractionValue(f, total)
    const kinds = d.form === 'device' ? tonesOf(d.parts).length : 0
    return distinctBugs(correct, [
      { tag: 'prob.laplace.odds', answer: fractionValue(f, total - f) },
      { tag: 'prob.laplace.inverted', answer: fractionValue(total, f) },
      d.form === 'device' && kinds > 1
        ? { tag: 'prob.laplace.one-over-kinds', answer: fractionValue(1, kinds) }
        : undefined,
      d.form === 'device' && d.not
        ? { tag: 'prob.laplace.complement-missed', answer: fractionValue(total - f, total) }
        : undefined,
      d.form === 'sum' && d.event.kind === 'sum'
        ? { tag: 'prob.laplace.sums-equal', answer: fractionValue(1, 11) }
        : undefined,
    ])
  },
  render(d, t) {
    const input = { kind: 'fraction' as const }
    switch (d.form) {
      case 'die':
        return {
          ...t.say('prob.laplace.prompt.die', { event: eventSaid(t, d) }),
          scenes: [dieScene()],
          input,
        }
      case 'device':
        return {
          ...t.say(`prob.laplace.prompt.${d.device}`, {
            contents: contentsSaid(t, d.device, d.parts),
            event: eventSaid(t, d),
          }),
          scenes: [chanceScene(d.device, d.parts)],
          input,
        }
      case 'sum':
        return {
          ...t.say('prob.laplace.prompt.sum', { event: eventSaid(t, d) }),
          scenes: [{ ...dieScene([3, 5]), conceal: true }],
          input,
        }
    }
  },
  explain(d, t): Step[] {
    const { f, total } = laplaceCounts(d)
    const steps: Step[] = []
    switch (d.form) {
      case 'die':
        steps.push(
          t.say('prob.laplace.step.die'),
          t.say('prob.laplace.step.favourable.list', {
            f,
            list: numList(t, laplaceDieFaces(d.event)),
          }),
        )
        break
      case 'device': {
        steps.push({
          ...t.say(`prob.laplace.step.possible.${d.device}`, { total }),
          scene: chanceScene(d.device, d.parts),
        })
        const x = countOf(d.parts, d.ask)
        steps.push(
          d.not
            ? t.say('prob.laplace.step.not', {
                adj: adj(t, d.ask),
                x,
                device: d.device,
                eq: E.eq(E.sub(E.num(total), E.num(x)), E.num(f)),
              })
            : t.say(`prob.laplace.step.favourable.${d.device}`, {
                f,
                adj: adj(t, d.ask, d.device === 'urn' || f !== 1 ? 'e' : 'es'),
              }),
        )
        break
      }
      case 'sum':
        steps.push(
          t.say('prob.laplace.step.table', { eq: E.eq(E.mul(E.num(6), E.num(6)), E.num(36)) }),
          {
            ...t.say('prob.laplace.step.cells', { event: eventSaid(t, d), f }),
            scene: sumTable(sumHolds(d.event)),
          },
        )
        break
    }
    steps.push({
      ...t.say('prob.laplace.step.result', { f, total, eq: probEq(f, total) }),
      ...reduceSub(f, total),
    })
    return steps
  },
  hints(d, t): Said[] {
    const { total } = laplaceCounts(d)
    return [
      t.say('prob.laplace.hint.rule'),
      d.form === 'device' && d.not
        ? t.say('prob.laplace.hint.not', { adj: adj(t, d.ask), total })
        : d.form === 'sum'
          ? t.say('prob.laplace.hint.table')
          : t.say('prob.laplace.hint.possible', { total }),
    ]
  },
  feedback(tag, d, t) {
    const { f, total } = laplaceCounts(d)
    switch (tag) {
      case 'prob.laplace.odds':
        return t.say('prob.laplace.feedback.odds', { total, p: E.frac(f, total) })
      case 'prob.laplace.inverted':
        return t.say('prob.laplace.feedback.inverted')
      case 'prob.laplace.one-over-kinds':
        return t.say('prob.laplace.feedback.one-over-kinds')
      case 'prob.laplace.complement-missed':
        return d.form === 'device'
          ? t.say('prob.laplace.feedback.complement-missed', {
              adj: adj(t, d.ask),
              f,
              total,
            })
          : undefined
      case 'prob.laplace.sums-equal':
        return t.say('prob.laplace.feedback.sums-equal')
    }
    return undefined
  },
})
