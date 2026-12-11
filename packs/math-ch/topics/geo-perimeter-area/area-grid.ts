/**
 * Area on squared paper (`geo.area.grid`): counting squares, rows times squares per row, half
 * squares, "which figure has the largest area?" (choice).
 */
import { E, rat } from '@openmathesis/core'
import {
  defineGenerator,
  type LevelDef,
  type Point,
  type Step,
  localized,
  distinctBugs,
  numberValue,
  unitInput,
} from '@openmathesis/pack-sdk'
import {
  choiceScene,
  colArea,
  colPerimeter,
  type Columns,
  gridOf,
  isRect,
  K,
  LETTERS,
  qty,
  randomColumns,
  uniqueMax,
} from './common.ts'

/**
 * count: squares of a shape; rows: a rectangle, rows times squares per row; halves: a rectangle
 * with right triangles cut along the diagonal on one or both ends; compare: which of three shapes
 * has the largest area.
 */
export type AreaGridData =
  | { readonly form: 'count' | 'rows'; readonly cols: Columns }
  | { readonly form: 'halves'; readonly w: number; readonly h: number; readonly ends: 1 | 2 }
  | { readonly form: 'compare'; readonly shapes: readonly Columns[] }

interface AreaGridLevel extends LevelDef {
  readonly form: AreaGridData['form']
}

const AREA_GRID_LEVELS: readonly AreaGridLevel[] = [
  {
    b: -1.2,
    form: 'count',
    names: localized(
      'Häuschen zählen, bis 20',
      'Compter les carrés, jusqu’à 20',
      'Contare i quadretti, fino a 20',
      'Counting squares, up to 20',
      'Dumbrar quadrats, fin 20',
    ),
  },
  {
    b: -0.5,
    form: 'rows',
    names: localized(
      'Rechtecke: Reihen zählen',
      'Rectangles : compter par rangées',
      'Rettangoli: contare per righe',
      'Rectangles: counting by rows',
      'Rectangels: dumbrar tenor lingias',
    ),
  },
  {
    b: 0.3,
    form: 'halves',
    names: localized(
      'Mit halben Häuschen',
      'Avec des demi-carrés',
      'Con mezzi quadretti',
      'With half squares',
      'Cun mezs quadrats',
    ),
  },
  {
    b: 1,
    form: 'compare',
    names: localized(
      'Welche Figur hat die grösste Fläche?',
      'Quelle figure a la plus grande aire ?',
      'Quale figura ha l’area maggiore?',
      'Which figure has the largest area?',
      'Tge figura ha la pli gronda surfatscha?',
    ),
  },
]

/** Outline of a halves shape, bottom left at (1, 1). */
function halvesPoints(w: number, h: number, ends: 1 | 2): Point[] {
  return ends === 1
    ? [
        [1, 1],
        [1 + w + h, 1],
        [1 + w, 1 + h],
        [1, 1 + h],
      ]
    : [
        [1, 1],
        [1 + w + 2 * h, 1],
        [1 + w + h, 1 + h],
        [1 + h, 1 + h],
      ]
}

const halvesCounts = (w: number, h: number, ends: number) => ({
  full: w * h + (ends * h * (h - 1)) / 2,
  halves: ends * h,
})

function areaGridValue(d: AreaGridData): number {
  switch (d.form) {
    case 'count':
    case 'rows':
      return colArea(d.cols)
    case 'halves': {
      const c = halvesCounts(d.w, d.h, d.ends)
      return c.full + c.halves / 2
    }
    case 'compare':
      return uniqueMax(d.shapes.map(colArea))!
  }
}

export const areaGridGenerator = defineGenerator({
  id: 'geo.area.grid.basic',
  skill: 'geo.area.grid',
  levels: AREA_GRID_LEVELS,
  generate(level, rng): AreaGridData {
    switch (level.form) {
      case 'count':
        for (let tries = 0; tries < 100; tries++) {
          const cols = randomColumns(rng, rng.int(2, 3), 6, 4)
          if (colArea(cols) <= 20) return { form: 'count', cols }
        }
        return { form: 'count', cols: [3, 3, 2, 1] }
      case 'rows': {
        const w = rng.int(3, 8)
        let h = rng.int(2, 6)
        while (h === w) h = rng.int(2, 6)
        return { form: 'rows', cols: Array.from({ length: w }, () => h) }
      }
      case 'halves': {
        const ends = rng.chance(0.5) ? 1 : 2
        // One end: an even number of halves, so the area is whole.
        const h = ends === 1 ? rng.pick([2, 4]) : rng.int(1, 3)
        return { form: 'halves', w: rng.int(ends === 1 ? 1 : 2, ends === 1 ? 6 : 4), h, ends }
      }
      case 'compare':
        if (rng.chance(0.5)) {
          // Three rectangles with the same perimeter 2 · s: the area still differs.
          const s = rng.int(6, 8)
          const widths = [1, 2, 3, 4].filter((a) => 2 * a <= s && s - a <= 6)
          return {
            form: 'compare',
            shapes: rng
              .shuffle(rng.sample(widths, 3))
              .map((a) =>
                rng.chance(0.5)
                  ? Array.from({ length: a }, () => s - a)
                  : Array.from({ length: s - a }, () => a),
              ),
          }
        }
        for (let tries = 0; tries < 200; tries++) {
          const shapes = [0, 1, 2].map(() => randomColumns(rng, rng.int(1, 3), 6, 5))
          const areas = shapes.map(colArea)
          if (new Set(areas).size < 3) continue
          if (uniqueMax(shapes.map(colPerimeter)) !== uniqueMax(areas) || tries > 150)
            return { form: 'compare', shapes }
        }
        return {
          form: 'compare',
          shapes: [
            [1, 1, 1, 1, 1, 1, 1],
            [3, 3, 3],
            [2, 2, 2],
          ],
        }
    }
  },
  check(d, level) {
    const problems: string[] = []
    if (d.form !== level.form) problems.push('wrong item form for the level')
    switch (d.form) {
      case 'count':
        if (colArea(d.cols) > 20) problems.push('area up to 20')
        break
      case 'rows':
        if (!isRect(d.cols) || d.cols.length > 8 || d.cols[0]! > 6)
          problems.push('rectangle up to 8 × 6')
        break
      case 'halves':
        if (halvesCounts(d.w, d.h, d.ends).halves % 2 !== 0) problems.push('whole area')
        if (d.w + d.ends * d.h > 10) problems.push('fits 12 squares')
        break
      case 'compare':
        if (d.shapes.length !== 3 || new Set(d.shapes.map(colArea)).size !== 3)
          problems.push('three shapes with different areas')
        break
    }
    return problems
  },
  answer(d) {
    if (d.form === 'compare') return { kind: 'choice', count: 3, correct: areaGridValue(d) }
    return { kind: 'number', value: rat(areaGridValue(d)) }
  },
  bugs(d) {
    switch (d.form) {
      case 'count':
      case 'rows':
        return distinctBugs(numberValue(colArea(d.cols)), [
          { tag: 'geo.area.grid.perimeter-instead', answer: numberValue(colPerimeter(d.cols)) },
        ])
      case 'halves': {
        const c = halvesCounts(d.w, d.h, d.ends)
        return distinctBugs(numberValue(areaGridValue(d)), [
          { tag: 'geo.area.grid.half-as-whole', answer: numberValue(c.full + c.halves) },
        ])
      }
      case 'compare': {
        const wrong = uniqueMax(d.shapes.map(colPerimeter))
        return distinctBugs({ kind: 'choice', index: areaGridValue(d) }, [
          wrong === undefined
            ? undefined
            : { tag: 'geo.area.grid.perimeter-instead', answer: { kind: 'choice', index: wrong } },
        ])
      }
    }
  },
  render(d, t) {
    switch (d.form) {
      case 'count':
      case 'rows':
        return {
          ...t.say('geo.area.grid.prompt'),
          scenes: [{ ...gridOf([d.cols]).scene, conceal: true }],
          input: unitInput(t, 'cm2'),
        }
      case 'halves': {
        const pts = halvesPoints(d.w, d.h, d.ends)
        return {
          ...t.say('geo.area.grid.prompt'),
          scenes: [
            {
              type: 'figure',
              grid: { width: d.w + d.ends * d.h + 2, height: d.h + 2 },
              items: [{ kind: 'polygon', points: pts, fill: true }],
              conceal: true,
            },
          ],
          input: unitInput(t, 'cm2'),
        }
      }
      case 'compare':
        return {
          ...t.say('geo.area.grid.prompt.largest'),
          scenes: [{ ...choiceScene(d.shapes), conceal: true }],
          input: {
            kind: 'choice',
            options: LETTERS.map((name) => t.msg(`${K}.figure`, { name })),
          },
        }
    }
  },
  explain(d, t): Step[] {
    switch (d.form) {
      case 'count':
        return [
          {
            ...t.say('geo.area.grid.step.columns', {
              eq: E.eq(E.add(...d.cols.map((v) => E.num(v))), E.num(colArea(d.cols))),
            }),
            scene: gridOf([d.cols]).scene,
          },
          t.say('geo.area.grid.step.result', { a: qty(t, colArea(d.cols), 'cm2') }),
        ]
      case 'rows': {
        const w = d.cols.length
        const h = d.cols[0]!
        return [
          {
            ...t.say('geo.area.grid.step.rows', { rows: h, per: w }),
            scene: gridOf([d.cols]).scene,
          },
          t.say('geo.area.grid.step.multiply', {
            eq: E.eq(E.mul(E.num(h), E.num(w)), E.num(w * h)),
          }),
          t.say('geo.area.grid.step.result', { a: qty(t, w * h, 'cm2') }),
        ]
      }
      case 'halves': {
        const c = halvesCounts(d.w, d.h, d.ends)
        const area = c.full + c.halves / 2
        return [
          {
            ...t.say('geo.area.grid.step.full', { full: c.full }),
            scene: {
              type: 'figure',
              grid: { width: d.w + d.ends * d.h + 2, height: d.h + 2 },
              items: [{ kind: 'polygon', points: halvesPoints(d.w, d.h, d.ends), fill: true }],
            },
          },
          t.say('geo.area.grid.step.halves', { halves: c.halves, whole: c.halves / 2 }),
          t.say('geo.area.grid.step.add', {
            eq: E.eq(E.add(E.num(c.full), E.num(c.halves / 2)), E.num(area)),
            a: qty(t, area, 'cm2'),
          }),
        ]
      }
      case 'compare': {
        const areas = d.shapes.map(colArea)
        const per = d.shapes.map(colPerimeter)
        const steps: Step[] = d.shapes.map((cols, i) => ({
          ...t.say('geo.area.grid.step.figure', { name: LETTERS[i]!, a: qty(t, areas[i]!, 'cm2') }),
          scene: gridOf([cols]).scene,
        }))
        if (new Set(per).size === 1)
          steps.push(t.say('geo.area.grid.step.same-perimeter', { u: qty(t, per[0]!, 'cm') }))
        steps.push(t.say('geo.area.grid.step.largest', { name: LETTERS[areaGridValue(d)]! }))
        return steps
      }
    }
  },
  hints(d, t) {
    switch (d.form) {
      case 'count':
        return [t.say('geo.area.grid.hint.inside'), t.say('geo.area.grid.hint.columns')]
      case 'rows':
        return [
          t.say('geo.area.grid.hint.inside'),
          t.say('geo.area.grid.hint.rows', { rows: d.cols[0]!, per: d.cols.length }),
        ]
      case 'halves':
        return [t.say('geo.area.grid.hint.halves'), t.say('geo.area.grid.hint.two-halves')]
      case 'compare':
        return [t.say('geo.area.grid.hint.inside'), t.say('geo.area.grid.hint.each')]
    }
  },
  feedback(tag, _d, t) {
    if (tag === 'geo.area.grid.perimeter-instead')
      return t.say('geo.area.grid.feedback.perimeter-instead')
    if (tag === 'geo.area.grid.half-as-whole') return t.say('geo.area.grid.feedback.half-as-whole')
    return undefined
  },
})
