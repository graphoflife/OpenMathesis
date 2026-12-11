/**
 * Area of a rectangle (`geo.rect.area`): up to 10 × 10; tens; the missing side or the side of a
 * square; word problems.
 */
import { E, rat } from '@openmathesis/core'
import {
  defineGenerator,
  type LevelDef,
  localized,
  distinctBugs,
  numberValue,
  unitInput,
} from '@openmathesis/pack-sdk'
import { distinctPair, lab, qty, rectScene, squared, type Unit } from './common.ts'

export type AreaContext = 'room' | 'lawn' | 'poster'

/** A rectangle a × b; missing: A and a are given, b is asked; square-side: A = a · a, a is asked. */
export interface RectAreaData {
  readonly form: 'rect' | 'missing' | 'square-side' | 'word'
  readonly a: number
  readonly b: number
  readonly unit: Unit
  readonly context?: AreaContext
}

interface RectAreaLevel extends LevelDef {
  readonly stage: 'small' | 'tens' | 'missing' | 'word'
}

const RECT_AREA_LEVELS: readonly RectAreaLevel[] = [
  {
    b: -1.2,
    stage: 'small',
    names: localized(
      'Rechtecke bis 10 × 10',
      'Rectangles jusqu’à 10 × 10',
      'Rettangoli fino a 10 × 10',
      'Rectangles up to 10 × 10',
      'Rectangels fin 10 × 10',
    ),
  },
  {
    b: -0.4,
    stage: 'tens',
    names: localized(
      'Mit Zehnern: 30 m × 20 m',
      'Avec des dizaines : 30 m × 20 m',
      'Con le decine: 30 m × 20 m',
      'With tens: 30 m × 20 m',
      'Cun diesch: 30 m × 20 m',
    ),
  },
  {
    b: 0.4,
    stage: 'missing',
    names: localized(
      'Fehlende Seite aus der Fläche',
      'Côté manquant à partir de l’aire',
      'Lato mancante dall’area',
      'Missing side from the area',
      'Vart mancanta da la surfatscha',
    ),
  },
  {
    b: 1.1,
    stage: 'word',
    names: localized(
      'Textaufgaben: Zimmer, Rasen, Plakat',
      'Problèmes : chambre, pelouse, affiche',
      'Problemi: camera, prato, manifesto',
      'Word problems: room, lawn, poster',
      'Problems: stanza, prà, placat',
    ),
  },
]

const rectAreaAnswer = (d: RectAreaData) =>
  d.form === 'missing' ? d.b : d.form === 'square-side' ? d.a : d.a * d.b

export const rectAreaGenerator = defineGenerator({
  id: 'geo.rect.area.basic',
  skill: 'geo.rect.area',
  levels: RECT_AREA_LEVELS,
  generate(level, rng): RectAreaData {
    switch (level.stage) {
      case 'small': {
        const [a, b] = distinctPair(rng, 2, 10)
        return { form: 'rect', a, b, unit: 'cm' }
      }
      case 'tens': {
        const a = rng.int(2, 9) * 10
        const b = rng.chance(0.5) ? rng.int(2, 9) : rng.int(1, 4) * 10
        return b === a
          ? { form: 'rect', a, b: b / 10, unit: 'm' }
          : { form: 'rect', a, b, unit: 'm' }
      }
      case 'missing': {
        if (rng.chance(0.3)) {
          const a = rng.int(2, 12)
          return { form: 'square-side', a, b: a, unit: 'cm' }
        }
        const [x, y] = distinctPair(rng, 2, 10)
        return rng.chance(0.5)
          ? { form: 'missing', a: x, b: y, unit: 'cm' }
          : { form: 'missing', a: y, b: x, unit: 'cm' }
      }
      case 'word': {
        const context = rng.pick(['room', 'lawn', 'poster'] as const)
        if (context === 'room') {
          const [a, b] = distinctPair(rng, 3, 8)
          return { form: 'word', a, b, unit: 'm', context }
        }
        if (context === 'lawn') {
          const [a, b] = distinctPair(rng, 6, 25)
          return { form: 'word', a, b, unit: 'm', context }
        }
        const [a, b] = distinctPair(rng, 20, 90, 10)
        return { form: 'word', a, b, unit: 'cm', context }
      }
    }
  },
  check(d, level) {
    const problems: string[] = []
    if (d.a < 2 || d.b < 2) problems.push('sides at least 2')
    if (d.form === 'square-side' ? d.a !== d.b : d.a === d.b)
      problems.push('a square only for square-side')
    switch (level.stage) {
      case 'small':
        if (d.a > 10 || d.b > 10) problems.push('up to 10 × 10')
        break
      case 'tens':
        if (d.a % 10 !== 0) problems.push('one side in tens')
        break
      case 'missing':
        if (d.form !== 'missing' && d.form !== 'square-side') problems.push('missing side')
        break
      case 'word':
        if (!d.context) problems.push('word problem needs a context')
        break
    }
    return problems
  },
  answer: (d) => ({ kind: 'number', value: rat(rectAreaAnswer(d)) }),
  bugs(d) {
    if (d.form === 'square-side') return []
    if (d.form === 'missing')
      return distinctBugs(numberValue(d.b), [
        { tag: 'geo.rect.area.missing-subtract', answer: numberValue(d.a * d.b - d.a) },
      ])
    return distinctBugs(numberValue(d.a * d.b), [
      { tag: 'geo.rect.area.sum', answer: numberValue(d.a + d.b) },
      { tag: 'geo.rect.area.perimeter-instead', answer: numberValue(2 * (d.a + d.b)) },
    ])
  },
  render(d, t) {
    const A = qty(t, d.a * d.b, squared(d.unit))
    switch (d.form) {
      case 'rect':
        return {
          ...t.say('geo.rect.area.prompt.rect'),
          scenes: [rectScene(d.a, d.b, lab(t, d.a, d.unit), lab(t, d.b, d.unit))],
          input: unitInput(t, squared(d.unit)),
        }
      case 'missing':
        return {
          ...t.say('geo.rect.area.prompt.missing', { A }),
          scenes: [rectScene(d.a, d.b, lab(t, d.a, d.unit), '?')],
          input: unitInput(t, d.unit),
        }
      case 'square-side':
        return {
          ...t.say('geo.rect.area.prompt.square-side', { A }),
          scenes: [rectScene(d.a, d.a, '?', null)],
          input: unitInput(t, d.unit),
        }
      case 'word':
        return {
          ...t.say(`geo.rect.area.prompt.${d.context!}`, {
            a: qty(t, d.a, d.unit),
            b: qty(t, d.b, d.unit),
          }),
          scenes: [rectScene(d.a, d.b, lab(t, d.a, d.unit), lab(t, d.b, d.unit))],
          input: unitInput(t, squared(d.unit)),
        }
    }
  },
  explain(d, t) {
    const A = d.a * d.b
    if (d.form === 'missing')
      return [
        t.say('geo.rect.area.step.missing', { a: d.a, A }),
        t.say('geo.rect.area.step.divide', {
          eq: E.eq(E.divide(E.num(A), E.num(d.a)), E.num(d.b)),
        }),
        t.say('geo.rect.area.step.side', { b: qty(t, d.b, d.unit) }),
      ]
    if (d.form === 'square-side')
      return [
        t.say('geo.rect.area.step.square', { A }),
        t.say('geo.rect.area.step.square-check', {
          eq: E.eq(E.mul(E.num(d.a), E.num(d.a)), E.num(A)),
        }),
        t.say('geo.rect.area.step.side', { b: qty(t, d.a, d.unit) }),
      ]
    return [
      t.say('geo.rect.area.step.rows', { rows: d.b, per: d.a, unit: squared(d.unit) }),
      t.say('geo.rect.area.step.multiply', { eq: E.eq(E.mul(E.num(d.a), E.num(d.b)), E.num(A)) }),
      t.say('geo.rect.area.step.result', { A: qty(t, A, squared(d.unit)) }),
    ]
  },
  hints(d, t) {
    if (d.form === 'missing')
      return [
        t.say('geo.rect.area.hint.inverse'),
        t.say('geo.rect.area.hint.times', { a: d.a, A: d.a * d.b }),
      ]
    if (d.form === 'square-side')
      return [
        t.say('geo.rect.area.hint.square'),
        t.say('geo.rect.area.hint.square-times', { A: d.a * d.a }),
      ]
    return [
      t.say('geo.rect.area.hint.lawn'),
      t.say('geo.rect.area.hint.rows', { rows: d.b, per: d.a }),
    ]
  },
  feedback(tag, d, t) {
    if (tag === 'geo.rect.area.sum') return t.say('geo.rect.area.feedback.sum')
    if (tag === 'geo.rect.area.perimeter-instead')
      return t.say('geo.rect.area.feedback.perimeter-instead')
    if (tag === 'geo.rect.area.missing-subtract')
      return t.say('geo.rect.area.feedback.missing-subtract', { a: d.a, A: d.a * d.b })
    return undefined
  },
})
