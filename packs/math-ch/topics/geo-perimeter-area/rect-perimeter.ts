/**
 * Perimeter of a rectangle with labelled sides (`geo.rect.perimeter`): squares and metres; the
 * missing side from the perimeter; word problems (fence, gate, frame, running round a hall).
 */
import { E, rat } from '@openmathesis/core'
import {
  defineGenerator,
  type LevelDef,
  type Step,
  localized,
  distinctBugs,
  numberValue,
  unitInput,
} from '@openmathesis/pack-sdk'
import { distinctPair, lab, qty, rectScene, type Unit } from './common.ts'

export type PerimeterContext = 'fence' | 'gate' | 'frame' | 'hall'

/** A rectangle a × b (a square when form is 'square'); missing: u is given, b is asked. */
export interface RectPerimeterData {
  readonly form: 'rect' | 'square' | 'missing' | 'word'
  readonly a: number
  readonly b: number
  readonly unit: Unit
  readonly context?: PerimeterContext
}

interface RectPerimeterLevel extends LevelDef {
  readonly stage: 'cm' | 'square-m' | 'missing' | 'word'
}

const RECT_PERIMETER_LEVELS: readonly RectPerimeterLevel[] = [
  {
    b: -1.2,
    stage: 'cm',
    names: localized(
      'Rechtecke bis 12 cm',
      'Rectangles jusqu’à 12 cm',
      'Rettangoli fino a 12 cm',
      'Rectangles up to 12 cm',
      'Rectangels fin 12 cm',
    ),
  },
  {
    b: -0.4,
    stage: 'square-m',
    names: localized(
      'Quadrate und Meter bis 100',
      'Carrés et mètres jusqu’à 100',
      'Quadrati e metri fino a 100',
      'Squares and metres up to 100',
      'Quadrats e meters fin 100',
    ),
  },
  {
    b: 0.4,
    stage: 'missing',
    names: localized(
      'Fehlende Seite aus dem Umfang',
      'Côté manquant à partir du périmètre',
      'Lato mancante dal perimetro',
      'Missing side from the perimeter',
      'Vart mancanta da la circumferenza',
    ),
  },
  {
    b: 1.1,
    stage: 'word',
    names: localized(
      'Textaufgaben: Zaun, Rahmen',
      'Problèmes : clôture, cadre',
      'Problemi: recinto, cornice',
      'Word problems: fence, frame',
      'Problems: saiv, rom',
    ),
  },
]

const rectPerimeter = (d: RectPerimeterData) => 2 * (d.a + d.b) - (d.context === 'gate' ? 1 : 0)

export const rectPerimeterGenerator = defineGenerator({
  id: 'geo.rect.perimeter.basic',
  skill: 'geo.rect.perimeter',
  levels: RECT_PERIMETER_LEVELS,
  generate(level, rng): RectPerimeterData {
    switch (level.stage) {
      case 'cm': {
        const [a, b] = distinctPair(rng, 2, 12)
        return { form: 'rect', a, b, unit: 'cm' }
      }
      case 'square-m': {
        const kind = rng.pick(['square-cm', 'square-m', 'rect-m'] as const)
        if (kind === 'square-cm') {
          const a = rng.int(2, 12)
          return { form: 'square', a, b: a, unit: 'cm' }
        }
        if (kind === 'square-m') {
          const a = rng.int(5, 25)
          return { form: 'square', a, b: a, unit: 'm' }
        }
        if (rng.chance(0.2)) return { form: 'rect', a: 100, b: 64, unit: 'm' }
        const [a, b] = distinctPair(rng, 10, 100, 10)
        return { form: 'rect', a, b, unit: 'm' }
      }
      case 'missing': {
        const [x, y] = distinctPair(rng, 2, 15)
        return rng.chance(0.5)
          ? { form: 'missing', a: x, b: y, unit: 'cm' }
          : { form: 'missing', a: y, b: x, unit: 'cm' }
      }
      case 'word': {
        const context = rng.pick(['fence', 'gate', 'frame', 'hall'] as const)
        if (context === 'frame') {
          const [a, b] = distinctPair(rng, 15, 60, 5)
          return { form: 'word', a, b, unit: 'cm', context }
        }
        if (context === 'hall') {
          const [a, b] = distinctPair(rng, 12, 40)
          return { form: 'word', a, b, unit: 'm', context }
        }
        const [a, b] = distinctPair(rng, 3, 15)
        return { form: 'word', a, b, unit: 'm', context }
      }
    }
  },
  check(d, level) {
    const problems: string[] = []
    if (d.a < 2 || d.b < 2) problems.push('sides at least 2')
    if (d.form === 'square' ? d.a !== d.b : d.a === d.b) problems.push('square only when asked')
    switch (level.stage) {
      case 'cm':
        if (d.a > 12 || d.b > 12 || d.unit !== 'cm') problems.push('whole cm up to 12')
        break
      case 'square-m':
        if (d.a > 100 || d.b > 100) problems.push('up to 100')
        break
      case 'missing':
        if (d.form !== 'missing') problems.push('missing side')
        break
      case 'word':
        if (!d.context) problems.push('word problem needs a context')
        break
    }
    return problems
  },
  answer: (d) => ({ kind: 'number', value: rat(d.form === 'missing' ? d.b : rectPerimeter(d)) }),
  bugs(d) {
    if (d.form === 'missing') {
      const u = 2 * (d.a + d.b)
      return distinctBugs(numberValue(d.b), [
        { tag: 'geo.rect.perimeter.missing-not-halved', answer: numberValue(u - 2 * d.a) },
      ])
    }
    return distinctBugs(numberValue(rectPerimeter(d)), [
      { tag: 'geo.rect.perimeter.two-sides', answer: numberValue(d.a + d.b) },
      { tag: 'geo.rect.perimeter.product', answer: numberValue(d.a * d.b) },
    ])
  },
  render(d, t) {
    const a = lab(t, d.a, d.unit)
    const b = lab(t, d.b, d.unit)
    switch (d.form) {
      case 'rect':
        return {
          ...t.say('geo.rect.perimeter.prompt.rect'),
          scenes: [rectScene(d.a, d.b, a, b)],
          input: unitInput(t, d.unit),
        }
      case 'square':
        return {
          ...t.say('geo.rect.perimeter.prompt.square', { a: qty(t, d.a, d.unit) }),
          scenes: [rectScene(d.a, d.a, a, null)],
          input: unitInput(t, d.unit),
        }
      case 'missing':
        return {
          ...t.say('geo.rect.perimeter.prompt.missing', { u: qty(t, 2 * (d.a + d.b), d.unit) }),
          scenes: [rectScene(d.a, d.b, a, '?')],
          input: unitInput(t, d.unit),
        }
      case 'word':
        return {
          ...t.say(`geo.rect.perimeter.prompt.${d.context!}`, {
            a: qty(t, d.a, d.unit),
            b: qty(t, d.b, d.unit),
          }),
          scenes: [rectScene(d.a, d.b, a, b)],
          input: unitInput(t, d.unit),
        }
    }
  },
  explain(d, t) {
    if (d.form === 'missing') {
      const u = 2 * (d.a + d.b)
      return [
        t.say('geo.rect.perimeter.step.halve', {
          eq: E.eq(E.divide(E.num(u), E.num(2)), E.num(d.a + d.b)),
        }),
        t.say('geo.rect.perimeter.step.subtract', {
          eq: E.eq(E.sub(E.num(d.a + d.b), E.num(d.a)), E.num(d.b)),
        }),
        t.say('geo.rect.perimeter.step.side', { b: qty(t, d.b, d.unit) }),
      ]
    }
    const u = 2 * (d.a + d.b)
    const steps: Step[] = [
      d.form === 'square'
        ? t.say('geo.rect.perimeter.step.square')
        : t.say('geo.rect.perimeter.step.four'),
      t.say('geo.rect.perimeter.step.add', {
        eq: E.eq(E.add(E.num(d.a), E.num(d.b), E.num(d.a), E.num(d.b)), E.num(u)),
        eq2:
          d.form === 'square'
            ? E.eq(E.mul(E.num(4), E.num(d.a)), E.num(u))
            : E.eq(E.mul(E.num(2), E.group(E.add(E.num(d.a), E.num(d.b)))), E.num(u)),
      }),
    ]
    if (d.context === 'gate')
      steps.push(
        t.say('geo.rect.perimeter.step.gate', {
          eq: E.eq(E.sub(E.num(u), E.num(1)), E.num(u - 1)),
        }),
      )
    steps.push(
      t.say(
        d.context === 'gate' || d.context === 'fence'
          ? 'geo.rect.perimeter.step.result-fence'
          : 'geo.rect.perimeter.step.result',
        { u: qty(t, rectPerimeter(d), d.unit) },
      ),
    )
    return steps
  },
  hints(d, t) {
    if (d.form === 'missing')
      return [
        t.say('geo.rect.perimeter.hint.two-each'),
        t.say('geo.rect.perimeter.hint.halve', { u: qty(t, 2 * (d.a + d.b), d.unit) }),
      ]
    return [
      t.say('geo.rect.perimeter.hint.walk'),
      d.form === 'square'
        ? t.say('geo.rect.perimeter.hint.square', { a: qty(t, d.a, d.unit) })
        : t.say('geo.rect.perimeter.hint.sides', {
            a: qty(t, d.a, d.unit),
            b: qty(t, d.b, d.unit),
          }),
    ]
  },
  feedback(tag, _d, t) {
    if (tag === 'geo.rect.perimeter.two-sides')
      return t.say('geo.rect.perimeter.feedback.two-sides')
    if (tag === 'geo.rect.perimeter.product') return t.say('geo.rect.perimeter.feedback.product')
    if (tag === 'geo.rect.perimeter.missing-not-halved')
      return t.say('geo.rect.perimeter.feedback.missing-not-halved')
    return undefined
  },
})
