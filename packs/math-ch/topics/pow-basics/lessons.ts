/**
 * Lessons of pow.basics (theory.md section 8): A shorthand and D who owns the
 * exponent for `pow.eval`, the place-value table for `pow.ten`, E short and
 * readable and F the size ladder for `pow.sci`.
 */
import { E, R, rat, type Equation, type Expr } from '@openmathesis/core'
import { defineLesson, type NumberLineScene } from '@openmathesis/pack-sdk'
import { listSaid, type PowEvalData } from './generators.ts'
import { sciExpr, shiftScene, type PowSciData, type PowTenData } from './ten.ts'

const names = (de: string, fr: string, it: string, en: string, rm: string) => ({
  'de-CH': de,
  'fr-CH': fr,
  'it-CH': it,
  en,
  rm,
})

/** The example of theory.md section 8 A: 3⁴ is not 12 but 81. */
const THREE_TO_FOUR: PowEvalData = { form: 'power', base: rat(3), exp: 4, shown: 'integer' }

/** −3², the contrast to (−3)² (section 8 D). */
const MINUS_THREE_SQUARED: PowEvalData = { form: 'neg-power', a: 3, exp: 2 }

const three = E.num(3)

/** (−a)ⁿ with the base in brackets. */
const negPower = (a: number, n: number): Expr => E.pow(E.group(E.num(-a)), n)

/** (−2)¹ … (−2)⁴ with their values. */
export const TWO_STAIRS: readonly Equation[] = [1, 2, 3, 4].map((n) =>
  E.eq(negPower(2, n), E.num((-2) ** n)),
)

/** (−2)¹ … (−2)⁴ on the number line: they land on alternating sides of 0. */
export const SIGN_LINE: NumberLineScene = {
  type: 'number-line',
  min: -10,
  max: 20,
  tick: 1,
  labelEvery: 5,
  marks: [1, 2, 3, 4].map((n) => ({
    at: (-2) ** n,
    tone: n % 2 === 0 ? ('a' as const) : ('b' as const),
  })),
}

/** 2.5 · 10³ = 2500 (section 6: not 25'000). */
const TWO_POINT_FIVE: PowTenData = { form: 'value', m: rat(5, 2), n: 3 }
const MILLION: PowTenData = { form: 'value', m: R.ONE, n: 6 }

/** 48'000'000 = 4.8 · 10⁷ (section 8 E). */
const FORTY_EIGHT: PowSciData = { form: 'to-exponent', m: rat(48, 10), n: 7 }

/** 9 · 10⁷ against 3 · 10⁸ (section 8 F). */
const LADDER: PowSciData = {
  form: 'compare',
  left: { m: rat(9), n: 7, plain: false },
  right: { m: rat(3), n: 8, plain: false },
}

export const lessons = [
  defineLesson({
    id: 'pow.eval.shorthand',
    skill: 'pow.eval',
    names: names(
      'Potenzen: gleiche Faktoren',
      'Puissances : des facteurs égaux',
      'Potenze: fattori uguali',
      'Powers: equal factors',
      'Potenzas: facturs egals',
    ),
    cards: (t) => [
      {
        kind: 'explain',
        said: t.say('pow.eval.lesson.explain', {
          sum: E.eq(E.add(three, three, three, three), E.mul(E.num(4), three)),
          prod: E.eq(E.mul(three, three, three, three), E.pow(three, 4)),
          p: E.pow(three, 4),
          wrong: 12,
          value: 81,
        }),
      },
      {
        kind: 'example',
        generator: 'pow.eval.basic',
        level: 1,
        seed: 'lesson',
        data: THREE_TO_FOUR,
      },
      {
        kind: 'practice',
        generator: 'pow.eval.basic',
        level: 0,
        said: t.say('common.your-turn'),
      },
    ],
  }),
  defineLesson({
    id: 'pow.eval.owner',
    skill: 'pow.eval',
    names: names(
      'Wem gehört die Hochzahl?',
      'Sur quoi porte l’exposant ?',
      'A chi appartiene l’esponente?',
      'Who owns the exponent?',
      'A tgi tutga l’exponent?',
    ),
    cards: (t) => [
      {
        kind: 'explain',
        said: t.say('pow.eval.lesson.owner', {
          neg: E.eq(E.neg(E.pow(three, 2)), E.num(-9)),
          sq: E.eq(E.pow(three, 2), E.num(9)),
          bracket: E.eq(negPower(3, 2), E.num(9)),
        }),
      },
      {
        kind: 'explain',
        said: t.say('pow.eval.lesson.signs', { list: listSaid(t, TWO_STAIRS) }),
        scene: SIGN_LINE,
      },
      {
        kind: 'example',
        generator: 'pow.eval.basic',
        level: 3,
        seed: 'lesson',
        data: MINUS_THREE_SQUARED,
      },
      {
        kind: 'practice',
        generator: 'pow.eval.basic',
        level: 2,
        said: t.say('common.your-turn'),
      },
    ],
  }),
  defineLesson({
    id: 'pow.ten.place-value',
    skill: 'pow.ten',
    names: names(
      'Zehnerpotenzen in der Stellenwerttafel',
      'Puissances de dix dans le tableau de numération',
      'Potenze di dieci nella tabella delle posizioni',
      'Powers of ten in the place-value table',
      'Potenzas da diesch en la tabella da las posiziuns',
    ),
    cards: (t) => [
      {
        kind: 'explain',
        said: t.say('pow.ten.lesson.zeros', {
          f: E.eq(E.pow(E.num(10), 3), E.mul(E.num(10), E.num(10), E.num(10))),
          p: E.pow(E.num(10), 3),
          n: 3,
          x: 1000,
        }),
      },
      { kind: 'example', generator: 'pow.ten.basic', level: 0, seed: 'lesson', data: MILLION },
      {
        kind: 'explain',
        said: t.say('pow.ten.lesson.table', {
          p: E.pow(E.num(10), 3),
          n: 3,
          eq: E.eq(sciExpr(rat(5, 2), 3), E.num(2500)),
          wrong: 25000,
        }),
        scene: shiftScene(rat(5, 2), rat(2500)),
      },
      {
        kind: 'example',
        generator: 'pow.ten.basic',
        level: 3,
        seed: 'lesson',
        data: TWO_POINT_FIVE,
      },
      {
        kind: 'practice',
        generator: 'pow.ten.basic',
        level: 2,
        said: t.say('common.your-turn'),
      },
    ],
  }),
  defineLesson({
    id: 'pow.sci.short',
    skill: 'pow.sci',
    names: names(
      'Grosse Zahlen kurz schreiben',
      'Écrire les grands nombres en bref',
      'Scrivere in breve i numeri grandi',
      'Writing large numbers short',
      'Scriver curt gronds dumbers',
    ),
    cards: (t) => [
      {
        kind: 'explain',
        said: t.say('pow.sci.lesson.short', {
          x: 48000000,
          eq: E.eq(E.num(48000000), sciExpr(rat(48, 10), 7)),
          n: 7,
        }),
        scene: shiftScene(rat(48, 10), rat(48000000)),
      },
      {
        kind: 'explain',
        said: t.say('pow.sci.lesson.rule', {
          good: sciExpr(rat(48, 10), 7),
          bad: sciExpr(rat(48), 6),
        }),
      },
      { kind: 'example', generator: 'pow.sci.basic', level: 1, seed: 'lesson', data: FORTY_EIGHT },
      {
        kind: 'practice',
        generator: 'pow.sci.basic',
        level: 1,
        said: t.say('common.your-turn'),
      },
    ],
  }),
  defineLesson({
    id: 'pow.sci.ladder',
    skill: 'pow.sci',
    names: names(
      'Die Grössenleiter',
      'L’échelle des grandeurs',
      'La scala delle grandezze',
      'The size ladder',
      'La stgala da las grondezzas',
    ),
    cards: (t) => [
      {
        kind: 'explain',
        said: t.say('pow.sci.lesson.ladder', {
          a: sciExpr(rat(9), 7),
          b: sciExpr(rat(3), 8),
          r: E.pow(E.num(10), 8),
        }),
      },
      { kind: 'example', generator: 'pow.sci.basic', level: 3, seed: 'lesson', data: LADDER },
      {
        kind: 'practice',
        generator: 'pow.sci.basic',
        level: 3,
        said: t.say('common.your-turn'),
      },
    ],
  }),
]
