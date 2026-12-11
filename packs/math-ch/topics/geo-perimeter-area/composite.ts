/**
 * Composite figures (`geo.area.composite`): L-shape all labelled; L-shape with two sides to work
 * out; rectangle minus a rectangle; perimeter of an L- or U-shape with missing sides.
 */
import { E, rat } from '@openmathesis/core'
import {
  defineGenerator,
  type FigureScene,
  type LevelDef,
  type Point,
  type Step,
  type Toolkit,
  localized,
  distinctBugs,
  numberValue,
  unitInput,
} from '@openmathesis/pack-sdk'
import { lab, qty, sidesOf, squared, sum, type Unit } from './common.ts'
import type { RectAreaData } from './rect-area.ts'

/**
 * L-shape: enclosing W × H with a notch w × h at the top right. U-shape: a notch w × h in the top
 * side, x from the left. Minus: a hole w × h at (x, y) inside W × H (window in a wall, pool in a
 * lawn).
 */
export interface CompositeData {
  readonly form: 'l-area' | 'l-hidden' | 'minus' | 'l-perimeter' | 'u-perimeter'
  readonly W: number
  readonly H: number
  readonly w: number
  readonly h: number
  readonly x: number
  readonly y: number
  readonly unit: Unit
  readonly context?: 'wall' | 'lawn'
}

interface CompositeLevel extends LevelDef {
  readonly stage: 'l-area' | 'l-hidden' | 'minus' | 'perimeter'
}

const COMPOSITE_LEVELS: readonly CompositeLevel[] = [
  {
    b: -1,
    stage: 'l-area',
    names: localized(
      'L-Form, alle Seiten beschriftet',
      'Forme en L, tous les côtés indiqués',
      'Forma a L, tutti i lati indicati',
      'L-shape, all sides labelled',
      'Furma en L, tut las varts inditgadas',
    ),
  },
  {
    b: -0.3,
    stage: 'l-hidden',
    names: localized(
      'L-Form, zwei Seiten ausrechnen',
      'Forme en L, calculer deux côtés',
      'Forma a L, calcolare due lati',
      'L-shape, two sides to work out',
      'Furma en L, calcular duas varts',
    ),
  },
  {
    b: 0.4,
    stage: 'minus',
    names: localized(
      'Rechteck minus Rechteck',
      'Rectangle moins rectangle',
      'Rettangolo meno rettangolo',
      'Rectangle minus rectangle',
      'Rectangel main rectangel',
    ),
  },
  {
    b: 1.1,
    stage: 'perimeter',
    names: localized(
      'Umfang von L- und U-Formen',
      'Périmètre de formes en L et en U',
      'Perimetro di forme a L e a U',
      'Perimeter of L- and U-shapes',
      'Circumferenza da furmas en L ed en U',
    ),
  },
]

function lPoints(d: CompositeData): Point[] {
  const { W, H, w, h } = d
  return [
    [0, 0],
    [W, 0],
    [W, H - h],
    [W - w, H - h],
    [W - w, H],
    [0, H],
  ]
}

function uPoints(d: CompositeData): Point[] {
  const { W, H, w, h, x } = d
  return [
    [0, 0],
    [W, 0],
    [W, H],
    [x + w, H],
    [x + w, H - h],
    [x, H - h],
    [x, H],
    [0, H],
  ]
}

const compositeArea = (d: CompositeData) => d.W * d.H - d.w * d.h
const compositePerimeter = (d: CompositeData) =>
  d.form === 'u-perimeter' ? 2 * (d.W + d.H + d.h) : 2 * (d.W + d.H)

/** Which sides of the outline carry a label. */
function labelledSides(d: CompositeData): boolean[] {
  switch (d.form) {
    case 'l-area':
      return [true, true, true, true, true, true]
    case 'l-hidden':
    case 'l-perimeter':
      return [true, true, false, false, true, true]
    case 'u-perimeter':
      return [true, true, true, true, false, false, true, false]
    case 'minus':
      return []
  }
}

function compositeAnswer(d: CompositeData): number {
  return d.form === 'l-perimeter' || d.form === 'u-perimeter'
    ? compositePerimeter(d)
    : compositeArea(d)
}

function compositeScene(t: Toolkit, d: CompositeData, all = false): FigureScene {
  if (d.form === 'minus') {
    return {
      type: 'figure',
      items: [
        {
          kind: 'polygon',
          points: [
            [0, 0],
            [d.W, 0],
            [d.W, d.H],
            [0, d.H],
          ],
          fill: true,
          sideLabels: [lab(t, d.W, d.unit), lab(t, d.H, d.unit), null, null],
          rightAngles: [0, 1, 2, 3],
        },
        {
          kind: 'polygon',
          points: [
            [d.x, d.y],
            [d.x + d.w, d.y],
            [d.x + d.w, d.y + d.h],
            [d.x, d.y + d.h],
          ],
          tone: 'b',
          fill: true,
          sideLabels: [lab(t, d.w, d.unit), lab(t, d.h, d.unit), null, null],
        },
      ],
    }
  }
  const pts = d.form === 'u-perimeter' ? uPoints(d) : lPoints(d)
  const show = labelledSides(d)
  return {
    type: 'figure',
    items: [
      {
        kind: 'polygon',
        points: pts,
        fill: true,
        sideLabels: sidesOf(pts).map((s, i) => (all || show[i] ? lab(t, s, d.unit) : null)),
        rightAngles: pts
          .map((_, i) => i)
          .filter((i) => !(d.form === 'u-perimeter' ? [4, 5] : [3]).includes(i)),
      },
    ],
  }
}

export const compositeGenerator = defineGenerator({
  id: 'geo.area.composite.basic',
  skill: 'geo.area.composite',
  levels: COMPOSITE_LEVELS,
  generate(level, rng): CompositeData {
    const unit = rng.pick(['cm', 'm'] as const)
    if (level.stage === 'minus') {
      const context = rng.pick(['wall', 'lawn'] as const)
      const W = context === 'wall' ? rng.int(4, 10) : rng.int(8, 20)
      const H = context === 'wall' ? rng.int(3, 6) : rng.int(6, 15)
      const w = rng.int(1, Math.min(W - 2, context === 'wall' ? 3 : 8))
      const h = rng.int(1, Math.min(H - 2, context === 'wall' ? 2 : 6))
      return {
        form: 'minus',
        W,
        H,
        w,
        h,
        x: rng.int(1, W - w - 1),
        y: rng.int(1, H - h - 1),
        unit: 'm',
        context,
      }
    }
    if (level.stage === 'perimeter' && rng.chance(0.5)) {
      const w = rng.int(2, 5)
      const x = rng.int(2, 6)
      const W = x + w + rng.int(2, 6)
      const H = rng.int(5, 12)
      return { form: 'u-perimeter', W, H, w, h: rng.int(2, H - 2), x, y: 0, unit }
    }
    const W = rng.int(6, 16)
    const H = rng.int(5, 14)
    const form =
      level.stage === 'l-area' ? 'l-area' : level.stage === 'l-hidden' ? 'l-hidden' : 'l-perimeter'
    return { form, W, H, w: rng.int(2, W - 2), h: rng.int(2, H - 2), x: 0, y: 0, unit }
  },
  check(d, level) {
    const problems: string[] = []
    const want =
      level.stage === 'perimeter' ? ['l-perimeter', 'u-perimeter'] : [level.stage as string]
    if (!want.includes(d.form)) problems.push('wrong item form for the level')
    if (d.W > 20 || d.H > 20) problems.push('sides up to 20')
    if (d.form === 'minus') {
      if (d.x < 1 || d.y < 1 || d.x + d.w > d.W - 1 || d.y + d.h > d.H - 1)
        problems.push('the hole lies inside')
    } else if (d.form === 'u-perimeter') {
      if (d.x < 2 || d.W - d.x - d.w < 2 || d.h > d.H - 2 || d.w < 2) problems.push('U-shape')
    } else if (d.w < 2 || d.h < 2 || d.W - d.w < 2 || d.H - d.h < 2) problems.push('L-shape')
    return problems
  },
  answer: (d) => ({ kind: 'number', value: rat(compositeAnswer(d)) }),
  bugs(d) {
    const correct = numberValue(compositeAnswer(d))
    if (d.form === 'l-perimeter' || d.form === 'u-perimeter') {
      const pts = d.form === 'u-perimeter' ? uPoints(d) : lPoints(d)
      const show = labelledSides(d)
      const labelled = sum(sidesOf(pts).filter((_, i) => show[i]))
      return distinctBugs(correct, [
        { tag: 'geo.area.composite.labelled-only', answer: numberValue(labelled) },
      ])
    }
    return distinctBugs(correct, [
      { tag: 'geo.area.composite.enclosing', answer: numberValue(d.W * d.H) },
      d.form === 'minus'
        ? undefined
        : {
            tag: 'geo.area.composite.overlap-twice',
            answer: numberValue(compositeArea(d) + (d.W - d.w) * (d.H - d.h)),
          },
    ])
  },
  render(d, t) {
    const scene = compositeScene(t, d)
    const perimeter = d.form === 'l-perimeter' || d.form === 'u-perimeter'
    if (d.form === 'minus')
      return {
        ...t.say(`geo.area.composite.prompt.${d.context!}`),
        scenes: [scene],
        input: unitInput(t, squared(d.unit)),
      }
    return {
      ...t.say(
        perimeter ? 'geo.area.composite.prompt.perimeter' : 'geo.area.composite.prompt.area',
      ),
      scenes: [scene],
      input: unitInput(t, perimeter ? d.unit : squared(d.unit)),
    }
  },
  explain(d, t) {
    const sq = squared(d.unit)
    const steps: Step[] = []
    const rectSub = (a: number, b: number) => ({
      uses: 'geo.rect.area',
      sub: {
        skill: 'geo.rect.area',
        generator: 'geo.rect.area.basic',
        data: { form: 'rect', a, b, unit: d.unit } satisfies RectAreaData,
      },
    })
    if (d.form === 'minus') {
      const whole = d.W * d.H
      const hole = d.w * d.h
      steps.push({
        ...t.say('geo.area.composite.step.whole', {
          eq: E.eq(E.mul(E.num(d.W), E.num(d.H)), E.num(whole)),
        }),
        ...rectSub(d.W, d.H),
      })
      steps.push({
        ...t.say(`geo.area.composite.step.hole-${d.context!}`, {
          eq: E.eq(E.mul(E.num(d.w), E.num(d.h)), E.num(hole)),
        }),
        ...rectSub(d.w, d.h),
      })
      steps.push(
        t.say('geo.area.composite.step.subtract', {
          eq: E.eq(E.sub(E.num(whole), E.num(hole)), E.num(whole - hole)),
          A: qty(t, whole - hole, sq),
        }),
      )
      return steps
    }
    if (d.form !== 'l-area') {
      if (d.form === 'u-perimeter') {
        const r = d.W - d.x - d.w
        steps.push(
          t.say('geo.area.composite.step.missing', {
            eq: E.eq(E.sub(E.num(d.W), E.add(E.num(d.x), E.num(r))), E.num(d.w)),
          }),
          t.say('geo.area.composite.step.missing-notch', { s: qty(t, d.h, d.unit) }),
          t.say('geo.area.composite.step.missing-left', { s: qty(t, d.H, d.unit) }),
        )
      } else {
        steps.push(
          t.say('geo.area.composite.step.missing', {
            eq: E.eq(E.sub(E.num(d.W), E.num(d.W - d.w)), E.num(d.w)),
          }),
          t.say('geo.area.composite.step.missing-2', {
            eq: E.eq(E.sub(E.num(d.H), E.num(d.H - d.h)), E.num(d.h)),
          }),
        )
      }
    }
    if (d.form === 'l-perimeter' || d.form === 'u-perimeter') {
      const pts = d.form === 'u-perimeter' ? uPoints(d) : lPoints(d)
      const sides = sidesOf(pts)
      const u = compositePerimeter(d)
      steps.push({
        ...t.say('geo.area.composite.step.all-sides', {
          k: sides.length,
          eq: E.eq(E.add(...sides.map((v) => E.num(v))), E.num(u)),
        }),
        scene: compositeScene(t, d, true),
      })
      steps.push(t.say('geo.area.composite.step.perimeter', { u: qty(t, u, d.unit) }))
      return steps
    }
    const bottom = d.W * (d.H - d.h)
    const top = (d.W - d.w) * d.h
    const cut: FigureScene = {
      ...compositeScene(t, d, true),
      items: [
        ...compositeScene(t, d, true).items,
        { kind: 'segment', from: [0, d.H - d.h], to: [d.W - d.w, d.H - d.h], dashed: true },
      ],
    }
    steps.push({ ...t.say('geo.area.composite.step.split'), scene: cut })
    steps.push({
      ...t.say('geo.area.composite.step.part-bottom', {
        eq: E.eq(E.mul(E.num(d.W), E.num(d.H - d.h)), E.num(bottom)),
      }),
      ...rectSub(d.W, d.H - d.h),
    })
    steps.push({
      ...t.say('geo.area.composite.step.part-top', {
        eq: E.eq(E.mul(E.num(d.W - d.w), E.num(d.h)), E.num(top)),
      }),
      ...rectSub(d.W - d.w, d.h),
    })
    steps.push(
      t.say('geo.area.composite.step.add', {
        eq: E.eq(E.add(E.num(bottom), E.num(top)), E.num(bottom + top)),
        A: qty(t, bottom + top, sq),
      }),
    )
    return steps
  },
  hints(d, t) {
    switch (d.form) {
      case 'l-area':
        return [t.say('geo.area.composite.hint.split'), t.say('geo.area.composite.hint.cut')]
      case 'l-hidden':
        return [t.say('geo.area.composite.hint.opposite'), t.say('geo.area.composite.hint.split')]
      case 'minus':
        return [
          t.say('geo.area.composite.hint.complete'),
          t.say('geo.area.composite.hint.subtract'),
        ]
      default:
        return [
          t.say('geo.area.composite.hint.count-sides', { k: d.form === 'u-perimeter' ? 8 : 6 }),
          t.say('geo.area.composite.hint.opposite'),
        ]
    }
  },
  feedback(tag, _d, t) {
    if (tag === 'geo.area.composite.enclosing')
      return t.say('geo.area.composite.feedback.enclosing')
    if (tag === 'geo.area.composite.overlap-twice')
      return t.say('geo.area.composite.feedback.overlap-twice')
    if (tag === 'geo.area.composite.labelled-only')
      return t.say('geo.area.composite.feedback.labelled-only')
    return undefined
  },
})
