/**
 * The hypotenuse (`geo.pyth.hyp`): c² from the squares on the legs (squared paper); the hypotenuse
 * with small triples; "which side is the hypotenuse?" and hypotenuses of turned triangles with
 * other letters; larger and decimal triples, also as bare text.
 */
import { E } from '@openmathesis/core'
import { defineGenerator, type BugDef, type LevelDef, localized } from '@openmathesis/pack-sdk'
import { distinctBugs, numberValue } from '../../src/lib.ts'
import {
  ALL_ORIENTS,
  chain,
  DECIMAL,
  findHypStep,
  LARGE,
  lastLetter,
  lastOnLeg,
  letter,
  makeTri,
  MEDIUM,
  mx,
  named,
  num,
  pythSteps,
  Q,
  r1,
  round2,
  sharedFeedback,
  SMALL,
  sq,
  squareOf,
  squaresFigure,
  sumSq,
  type Tri,
  type TriOptions,
  triProblems,
  triScene,
} from './common.ts'

/**
 * - square: legs a, b (not a triple) on squared paper; c² asked.
 * - hyp: the hypotenuse of a triangle.
 * - which: "Which side is the hypotenuse?" with the letters as choices.
 */
export type HypData =
  | { readonly form: 'square'; readonly a: number; readonly b: number }
  | { readonly form: 'hyp'; readonly tri: Tri }
  | { readonly form: 'which'; readonly tri: Tri }

interface HypLevel extends LevelDef {
  readonly forms: readonly ('square' | 'hyp' | 'which')[]
  readonly tri: TriOptions
}

const HYP_LEVELS: readonly HypLevel[] = [
  {
    b: -1.2,
    forms: ['square'],
    tri: { pool: SMALL, letters: 'standard', orients: [0], bare: 0 },
    names: localized(
      'c² aus den Quadraten über den Katheten',
      'c² à partir des carrés sur les cathètes',
      'c² dai quadrati sui cateti',
      'c² from the squares on the legs',
      'c² dals quadrats sin las cathetas',
    ),
  },
  {
    b: -0.6,
    forms: ['hyp'],
    tri: { pool: SMALL, letters: 'standard', orients: [0, 1, 2, 3], bare: 0 },
    names: localized(
      'Hypotenuse mit kleinen Zahlentripeln',
      'Hypoténuse avec de petits triplets',
      'Ipotenusa con piccole terne',
      'Hypotenuse with small triples',
      'Ipotenusa cun pitschens triplets',
    ),
  },
  {
    b: 0,
    forms: ['which', 'hyp'],
    tri: { pool: MEDIUM, letters: 'any', orients: ALL_ORIENTS, bare: 0 },
    names: localized(
      'Hypotenuse erkennen, gedrehte Dreiecke',
      'Reconnaître l’hypoténuse, triangles tournés',
      'Riconoscere l’ipotenusa, triangoli ruotati',
      'Spotting the hypotenuse, turned triangles',
      'Renconuscher l’ipotenusa, triangels vieuts',
    ),
  },
  {
    b: 0.8,
    forms: ['hyp'],
    tri: { pool: [...LARGE, ...DECIMAL], letters: 'any', orients: ALL_ORIENTS, bare: 0.4 },
    names: localized(
      'Grössere Zahlen und Dezimalzahlen',
      'Nombres plus grands et décimaux',
      'Numeri più grandi e decimali',
      'Larger numbers and decimals',
      'Dumbers pli gronds e decimals',
    ),
  },
]

/** Options of a "which" item: the letters in alphabetical order. */
const whichOptions = (tri: Tri) => [...tri.names].sort()

export const hypGenerator = defineGenerator({
  id: 'geo.pyth.hyp.basic',
  skill: 'geo.pyth.hyp',
  levels: HYP_LEVELS,
  generate(level, rng): HypData {
    const form = rng.pick(level.forms)
    if (form === 'square') {
      const [a, b] = rng.sample([1, 2, 3, 4, 5, 6, 7, 8, 9], 2) as [number, number]
      return { form, a, b }
    }
    return { form, tri: makeTri(rng, level.tri) }
  },
  check(d, level) {
    const problems: string[] = []
    if (!level.forms.includes(d.form)) problems.push('item form not in the level')
    if (d.form === 'square') {
      if (d.a === d.b || d.a < 1 || d.b < 1 || d.a > 9 || d.b > 9)
        problems.push('two different legs from 1 to 9')
    } else problems.push(...triProblems(d.tri, level.tri))
    return problems
  },
  answer(d) {
    if (d.form === 'square') return { kind: 'number', value: sumSq(d.a, d.b) }
    if (d.form === 'which')
      return { kind: 'choice', count: 3, correct: whichOptions(d.tri).indexOf(d.tri.names[2]) }
    return { kind: 'number', value: Q(d.tri.hyp) }
  },
  bugs(d) {
    if (d.form === 'square') {
      return distinctBugs(numberValue(sumSq(d.a, d.b)), [
        { tag: 'geo.pyth.hyp.doubled', answer: numberValue(2 * d.a + 2 * d.b) },
      ])
    }
    const tri = d.tri
    const leg = lastOnLeg(tri)
    if (d.form === 'which') {
      return leg === undefined
        ? []
        : [{ tag: 'geo.pyth.hyp.position', answer: { kind: 'choice', index: 2 } }]
    }
    const [p, q] = tri.legs
    // The leg named like a hypotenuse taken as one: the other leg computed from it.
    let position: BugDef | undefined
    if (leg !== undefined) {
      const x = tri.legs[leg]
      const y = tri.legs[1 - leg]!
      if (x > y)
        position = {
          tag: 'geo.pyth.hyp.position',
          answer: numberValue(Q(r1(Math.sqrt(x * x - y * y)))),
        }
    }
    return distinctBugs(numberValue(Q(tri.hyp)), [
      { tag: 'geo.pyth.hyp.no-root', answer: numberValue(sumSq(p, q)) },
      { tag: 'geo.pyth.hyp.added', answer: numberValue(Q(round2(p + q))) },
      { tag: 'geo.pyth.hyp.doubled', answer: numberValue(Q(round2(2 * p + 2 * q))) },
      position,
    ])
  },
  render(d, t) {
    if (d.form === 'square') {
      return {
        ...t.say('geo.pyth.hyp.prompt.square', {
          a: named(t, 'a', d.a, 'cm'),
          b: named(t, 'b', d.b, 'cm'),
          c: letter(t, 'c'),
        }),
        scenes: [squaresFigure(d.a, d.b, true)],
        input: {
          kind: 'number',
          before: t.math(squareOf('c')) + ' =',
          unit: { text: t.msg('geo.pythagoras.unit.cm2') },
        },
      }
    }
    const tri = d.tri
    if (d.form === 'which') {
      return {
        ...t.say('geo.pyth.hyp.prompt.which'),
        scenes: [triScene(t, tri, undefined)],
        input: { kind: 'choice', options: whichOptions(tri).map((n) => t.math(E.v(n))) },
      }
    }
    const unit = { text: t.msg(`geo.pythagoras.unit.${tri.unit}`) }
    if (tri.bare) {
      return {
        ...t.say('geo.pyth.hyp.prompt.bare', {
          l1: letter(t, tri.names[0]),
          l2: letter(t, tri.names[1]),
          g1: named(t, tri.names[0], tri.legs[0], tri.unit),
          g2: named(t, tri.names[1], tri.legs[1], tri.unit),
          h: letter(t, tri.names[2]),
        }),
        input: { kind: 'number', unit },
      }
    }
    return {
      ...t.say('geo.pyth.hyp.prompt.picture'),
      scenes: [triScene(t, tri, 2)],
      input: { kind: 'number', unit },
    }
  },
  explain(d, t) {
    if (d.form === 'square') {
      const total = sumSq(d.a, d.b)
      return [
        t.say('geo.pyth.hyp.step.squares', {
          a2: chain(t, [mx(t, squareOf('a')), mx(t, squareOf(d.a)), mx(t, num(sq(d.a)))]),
          b2: chain(t, [mx(t, squareOf('b')), mx(t, squareOf(d.b)), mx(t, num(sq(d.b)))]),
        }),
        {
          ...t.say('geo.pyth.hyp.step.square-sum', {
            chain: chain(t, [
              mx(t, squareOf('c')),
              mx(t, E.add(squareOf('a'), squareOf('b'))),
              mx(t, E.add(num(sq(d.a)), num(sq(d.b)))),
              mx(t, num(total)),
            ]),
          }),
          scene: squaresFigure(d.a, d.b, false),
        },
      ]
    }
    const tri = d.tri
    if (d.form === 'which') {
      return [
        {
          ...t.say('geo.pyth.hyp.step.which-angle', {
            l1: letter(t, tri.names[0]),
            l2: letter(t, tri.names[1]),
          }),
        },
        t.say('geo.pyth.hyp.step.which-result', { h: letter(t, tri.names[2]) }),
      ]
    }
    const [p, q] = tri.legs
    return [
      findHypStep(t, tri),
      ...pythSteps(t, tri.names[2], [p, q], 'add'),
      t.say('geo.pythagoras.step.check-hyp', {
        res: named(t, tri.names[2], tri.hyp, tri.unit),
        sum: E.eq(E.add(num(p), num(q)), num(round2(p + q))),
      }),
    ]
  },
  hints(d, t) {
    if (d.form === 'square')
      return [
        t.say('geo.pyth.hyp.hint.squares'),
        t.say('geo.pyth.hyp.hint.square-sum', {
          eq: E.eq(squareOf('c'), E.add(squareOf(d.a), squareOf(d.b))),
        }),
      ]
    if (d.form === 'which')
      return [t.say('geo.pyth.hyp.hint.angle'), t.say('geo.pyth.hyp.hint.opposite')]
    const tri = d.tri
    return [
      t.say('geo.pyth.hyp.hint.angle'),
      t.say('geo.pyth.hyp.hint.formula', {
        eq: E.eq(squareOf(tri.names[2]), E.add(squareOf(tri.names[0]), squareOf(tri.names[1]))),
      }),
    ]
  },
  feedback(tag, d, t) {
    if (tag === 'geo.pyth.hyp.position') {
      if (d.form === 'square') return undefined
      return t.say('geo.pythagoras.feedback.position', { c: letter(t, lastLetter(d.tri)) })
    }
    return sharedFeedback(tag, t)
  },
})
