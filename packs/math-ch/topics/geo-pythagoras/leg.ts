/**
 * A leg (`geo.pyth.leg`): small triples; turned triangles with other letters; larger and decimal
 * triples; bare text where the student finds the hypotenuse from the right angle.
 */
import { E, R } from '@openmathesis/core'
import { defineGenerator, type LevelDef, localized } from '@openmathesis/pack-sdk'
import { distinctBugs, numberValue } from '../../src/lib.ts'
import {
  ALL_ORIENTS,
  DECIMAL,
  findHypStep,
  LARGE,
  len,
  letter,
  makeTri,
  MEDIUM,
  named,
  pythSteps,
  Q,
  r1,
  round2,
  sharedFeedback,
  SMALL,
  sq,
  squareOf,
  type Tri,
  type TriOptions,
  triProblems,
  triScene,
} from './common.ts'

/** A triangle with the hypotenuse and one leg given; legs[asked] is asked. */
export interface LegData {
  readonly tri: Tri
  readonly asked: 0 | 1
}

interface LegLevel extends LevelDef {
  readonly tri: TriOptions
}

const LEG_LEVELS: readonly LegLevel[] = [
  {
    b: -1.2,
    tri: { pool: SMALL, letters: 'standard', orients: [0, 1, 2, 3], bare: 0 },
    names: localized(
      'Kathete mit kleinen Zahlentripeln',
      'Cathète avec de petits triplets',
      'Cateto con piccole terne',
      'Leg with small triples',
      'Catheta cun pitschens triplets',
    ),
  },
  {
    b: -0.4,
    tri: { pool: MEDIUM, letters: 'any', orients: ALL_ORIENTS, bare: 0 },
    names: localized(
      'Gedrehte Dreiecke, andere Buchstaben',
      'Triangles tournés, autres lettres',
      'Triangoli ruotati, altre lettere',
      'Turned triangles, other letters',
      'Triangels vieuts, autras letras',
    ),
  },
  {
    b: 0.4,
    tri: { pool: [...LARGE, ...DECIMAL], letters: 'any', orients: ALL_ORIENTS, bare: 0 },
    names: localized(
      'Grössere Zahlen und Dezimalzahlen',
      'Nombres plus grands et décimaux',
      'Numeri più grandi e decimali',
      'Larger numbers and decimals',
      'Dumbers pli gronds e decimals',
    ),
  },
  {
    b: 1.1,
    tri: { pool: [...LARGE, ...DECIMAL], letters: 'any', orients: ALL_ORIENTS, bare: 1 },
    names: localized(
      'Ohne Bild: Hypotenuse selbst finden',
      'Sans image : trouver soi-même l’hypoténuse',
      'Senza figura: trovare l’ipotenusa',
      'Without a picture: find the hypotenuse yourself',
      'Senza maletg: chattar sez l’ipotenusa',
    ),
  },
]

export const legGenerator = defineGenerator({
  id: 'geo.pyth.leg.basic',
  skill: 'geo.pyth.leg',
  levels: LEG_LEVELS,
  generate(level, rng): LegData {
    return { tri: makeTri(rng, level.tri), asked: rng.chance(0.5) ? 0 : 1 }
  },
  check(d, level) {
    const problems = triProblems(d.tri, level.tri)
    if (level.tri.bare === 1 && !d.tri.bare) problems.push('text-only items in the level')
    return problems
  },
  answer: (d) => ({ kind: 'number', value: Q(d.tri.legs[d.asked]) }),
  bugs(d) {
    const c = d.tri.hyp
    const b = d.tri.legs[1 - d.asked]!
    return distinctBugs(numberValue(Q(d.tri.legs[d.asked])), [
      { tag: 'geo.pyth.leg.added', answer: numberValue(Q(r1(Math.sqrt(c * c + b * b)))) },
      { tag: 'geo.pyth.leg.no-root', answer: numberValue(R.sub(sq(c), sq(b))) },
      { tag: 'geo.pyth.leg.subtracted', answer: numberValue(Q(round2(c - b))) },
    ])
  },
  render(d, t) {
    const tri = d.tri
    const other = (1 - d.asked) as 0 | 1
    const unit = { text: t.msg(`geo.pythagoras.unit.${tri.unit}`) }
    if (tri.bare) {
      return {
        ...t.say('geo.pyth.leg.prompt.bare', {
          l1: letter(t, tri.names[0]),
          l2: letter(t, tri.names[1]),
          g1: named(t, tri.names[other], tri.legs[other], tri.unit),
          g2: named(t, tri.names[2], tri.hyp, tri.unit),
          x: letter(t, tri.names[d.asked]),
        }),
        input: { kind: 'number', unit },
      }
    }
    return {
      ...t.say('geo.pyth.leg.prompt.picture'),
      scenes: [triScene(t, tri, d.asked)],
      input: { kind: 'number', unit },
    }
  },
  explain(d, t) {
    const tri = d.tri
    const x = tri.names[d.asked]
    const b = tri.legs[1 - d.asked]!
    return [
      findHypStep(t, tri),
      ...pythSteps(t, x, [tri.hyp, b], 'sub'),
      t.say('geo.pythagoras.step.check-leg', {
        res: named(t, x, tri.legs[d.asked], tri.unit),
        c: len(t, tri.hyp, tri.unit),
      }),
    ]
  },
  hints(d, t) {
    const tri = d.tri
    const x = tri.names[d.asked]
    const y = tri.names[1 - d.asked]!
    return [
      t.say('geo.pyth.leg.hint.find'),
      t.say('geo.pyth.leg.hint.formula', {
        eq: E.eq(squareOf(x), E.sub(squareOf(tri.names[2]), squareOf(y))),
      }),
    ]
  },
  feedback: (tag, _d, t) => sharedFeedback(tag, t),
})
