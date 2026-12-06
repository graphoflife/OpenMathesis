/**
 * Lessons of fn.trig (theory.md section 8): way A (the circle rolled out) for radians, way B (a
 * point on a wheel) for the graph, and for the key skill fn.trig.equation way C (the mirror in the
 * unit circle) and a second way through the table of values of sin x.
 */
import { E, PI, rat } from '@openmathesis/core'
import { defineLesson, localized } from '@openmathesis/pack-sdk'
import { unitCircleScene } from '../geo-trig-general/geo.ts'
import type { EquationData } from './equation.ts'
import type { GraphData } from './graph.ts'
import { fnOf, t as tVar, x } from './trig.ts'

/** The arc to 60° on the unit circle. */
export const ARC_SCENE = unitCircleScene([{ phi: 60, label: 'P' }], { arc: 'π/3' })

/** sin x = 1/2: the two points π/6 and 5π/6. */
const MIRROR_SCENE = unitCircleScene([
  { phi: 30, label: 'P₁' },
  { phi: 150, label: 'P₂' },
])

/** sin x from 0 to π in steps of π/6 (√3/2 rounded). */
const SINE_TABLE = {
  type: 'table',
  rows: [
    ['x', '0', 'π/6', 'π/3', 'π/2', '2π/3', '5π/6', 'π'],
    ['sin x', 0, 0.5, 0.87, 1, 0.87, 0.5, 0],
  ],
  firstColumnHeader: true,
} as const

/** h(t) = 3 sin(π/3 · (t − 1.5)) + 4: the wheel of way B, lowest at t = 0. */
const WHEEL_TERM = E.add(
  E.mul(E.num(3), fnOf('sin', E.mul(E.frac(PI, E.num(3)), E.group(E.sub(tVar, E.num(rat(3, 2))))))),
  E.num(4),
)

/** The general form a·sin(b(x − c)) + d. */
export const GENERAL = E.eq(
  E.mul(E.v('f'), E.group(x)),
  E.add(E.mul(E.v('a'), fnOf('sin', E.mul(E.v('b'), E.group(E.sub(x, E.v('c')))))), E.v('d')),
)

/** Way B, worked: the wheel read from its high and low point. */
export const WHEEL_EXAMPLE: GraphData = { form: 'read', ctx: 'wheel', a: 3, d: 4, p: 6, at: 3 }

/** Way C, worked: sin x = −1/2. */
export const MIRROR_EXAMPLE: EquationData = { form: 'smallest', fn: 'sin', theta: -30 }

export const lessons = [
  defineLesson({
    id: 'fn.trig.radian.arc',
    skill: 'fn.trig.radian',
    names: localized(
      'Den Kreis abrollen',
      'Dérouler le cercle',
      'Srotolare il cerchio',
      'Rolling the circle out',
      'Svolver il tschertgel',
    ),
    cards: (t) => [
      { kind: 'explain', said: t.say('fn.trig.radian.lesson.arc'), scene: ARC_SCENE },
      { kind: 'explain', said: t.say('fn.trig.radian.lesson.half') },
      { kind: 'example', generator: 'fn.trig.radian.basic', level: 0, seed: 'lesson' },
      { kind: 'explain', said: t.say('fn.trig.radian.lesson.radius') },
      { kind: 'example', generator: 'fn.trig.radian.basic', level: 3, seed: 'lesson' },
      {
        kind: 'practice',
        generator: 'fn.trig.radian.basic',
        level: 0,
        said: t.say('fn.trig.radian.lesson.practice'),
      },
    ],
  }),
  defineLesson({
    id: 'fn.trig.graph.wheel',
    skill: 'fn.trig.graph',
    names: localized(
      'Ein Punkt auf dem Rad',
      'Un point sur la roue',
      'Un punto sulla ruota',
      'A point on a wheel',
      'In punct sin la roda',
    ),
    cards: (t) => [
      { kind: 'explain', said: t.say('fn.trig.graph.lesson.wheel') },
      {
        kind: 'explain',
        said: t.say('fn.trig.graph.lesson.parts', {
          f: E.eq(E.mul(E.v('h'), E.group(tVar)), WHEEL_TERM),
        }),
      },
      {
        kind: 'example',
        generator: 'fn.trig.graph.basic',
        level: 4,
        seed: 'lesson',
        data: WHEEL_EXAMPLE,
      },
      { kind: 'explain', said: t.say('fn.trig.graph.lesson.general', { f: GENERAL }) },
      { kind: 'example', generator: 'fn.trig.graph.basic', level: 1, seed: 'lesson' },
      {
        kind: 'practice',
        generator: 'fn.trig.graph.basic',
        level: 1,
        said: t.say('fn.trig.graph.lesson.practice'),
      },
    ],
  }),
  defineLesson({
    id: 'fn.trig.equation.mirror',
    skill: 'fn.trig.equation',
    names: localized(
      'Spiegeln im Einheitskreis',
      'Symétrie dans le cercle unité',
      'Simmetria nel cerchio unitario',
      'The mirror in the unit circle',
      'Spievlar en il tschertgel unitar',
    ),
    cards: (t) => [
      { kind: 'explain', said: t.say('fn.trig.equation.lesson.mirror'), scene: MIRROR_SCENE },
      { kind: 'explain', said: t.say('fn.trig.equation.lesson.rule') },
      {
        kind: 'example',
        generator: 'fn.trig.equation.basic',
        level: 1,
        seed: 'lesson',
        data: MIRROR_EXAMPLE,
      },
      {
        kind: 'practice',
        generator: 'fn.trig.equation.basic',
        level: 0,
        said: t.say('fn.trig.equation.lesson.practice'),
      },
    ],
  }),
  defineLesson({
    id: 'fn.trig.equation.table',
    skill: 'fn.trig.equation',
    names: localized(
      'Lösungen in der Wertetabelle',
      'Solutions dans le tableau de valeurs',
      'Soluzioni nella tabella dei valori',
      'Solutions in the table of values',
      'Schliaziuns en la tabella da valurs',
    ),
    cards: (t) => [
      { kind: 'explain', said: t.say('fn.trig.equation.lesson.table'), scene: SINE_TABLE },
      { kind: 'explain', said: t.say('fn.trig.equation.lesson.table-negative') },
      { kind: 'example', generator: 'fn.trig.equation.basic', level: 2, seed: 'lesson' },
      {
        kind: 'practice',
        generator: 'fn.trig.equation.basic',
        level: 1,
        said: t.say('fn.trig.equation.lesson.practice'),
      },
    ],
  }),
]
