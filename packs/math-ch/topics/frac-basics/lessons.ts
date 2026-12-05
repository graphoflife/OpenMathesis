import { E } from '@openmathesis/core'
import { defineLesson } from '@openmathesis/pack-sdk'
import { fracExpr, NNBSP } from '../../src/lib.ts'
import type { MixedData, OfQuantityData, PartsData } from './generators.ts'

const names = (de: string, fr: string, it: string, en: string, rm: string) => ({
  'de-CH': de,
  'fr-CH': fr,
  'it-CH': it,
  en,
  rm,
})

/** A half and two quarters, one quarter shaded: the picture of theory.md section 6. */
const HALF_AND_QUARTERS: PartsData = {
  form: 'name',
  shape: 'rect',
  pieces: [2, 1, 1],
  shaded: [1],
  claim: null,
}

/** 3/4 of Fr. 20.– (theory.md section 8 B). */
const THREE_QUARTERS_OF_20: OfQuantityData = {
  kind: 'bare',
  unit: 'chf',
  a: 3,
  b: 4,
  whole: 20,
  person: null,
}

/** 13/5 = 2 3/5 (theory.md section 8 D). */
const THIRTEEN_FIFTHS: MixedData = {
  form: 'to-mixed',
  n: 13,
  b: 5,
  picture: false,
  person: null,
}

export const lessons = [
  defineLesson({
    id: 'frac.parts.share',
    skill: 'frac.parts',
    names: names(
      'Gerecht teilen: Zähler und Nenner',
      'Partager équitablement : numérateur et dénominateur',
      'Dividere in modo equo: numeratore e denominatore',
      'Sharing fairly: numerator and denominator',
      'Parter gist: dumbrader e numnader',
    ),
    cards: (t) => [
      {
        kind: 'explain',
        said: t.say('frac.parts.lesson.explain', { u: fracExpr(1, 4), f: fracExpr(3, 4) }),
        scene: { type: 'fraction-shape', shape: 'circle', parts: 4, shaded: [0, 1, 2] },
      },
      { kind: 'example', generator: 'frac.parts.basic', level: 1, seed: 'lesson' },
      {
        kind: 'practice',
        generator: 'frac.parts.basic',
        level: 0,
        said: t.say('common.your-turn'),
      },
    ],
  }),
  defineLesson({
    id: 'frac.parts.equal-parts',
    skill: 'frac.parts',
    names: names(
      'Sind die Teile gleich gross?',
      `Les parts sont-elles égales${NNBSP}?`,
      'Le parti sono uguali?',
      'Are the parts equal?',
      'Èn las parts egualmain grondas?',
    ),
    cards: (t) => [
      {
        kind: 'explain',
        said: t.say('frac.parts.lesson.equal', { f: fracExpr(1, 3), g: fracExpr(1, 4) }),
        scene: { type: 'fraction-shape', shape: 'rect', parts: 3, shaded: [1], sizes: [2, 1, 1] },
      },
      {
        kind: 'example',
        generator: 'frac.parts.basic',
        level: 3,
        seed: 'lesson',
        data: HALF_AND_QUARTERS,
      },
      {
        kind: 'practice',
        generator: 'frac.parts.basic',
        level: 3,
        said: t.say('common.your-turn'),
      },
    ],
  }),
  defineLesson({
    id: 'frac.of-quantity.share',
    skill: 'frac.of-quantity',
    names: names(
      'Zuerst ein Teil, dann mehrere',
      'D’abord une part, puis plusieurs',
      'Prima una parte, poi diverse',
      'One part first, then several',
      'L’emprim ina part, lura pliras',
    ),
    cards: (t) => [
      {
        kind: 'explain',
        said: t.say('frac.of-quantity.lesson.explain', {
          f: fracExpr(3, 4),
          share: E.eq(E.divide(E.num(20), E.num(4)), E.num(5)),
          part: E.eq(E.mul(E.num(3), E.num(5)), E.num(15)),
        }),
        scene: {
          type: 'fraction-bars',
          bars: [
            { parts: 4, shaded: 3, label: t.msg('frac.of-quantity.label', { u: 'chf', v: 20 }) },
          ],
        },
      },
      {
        kind: 'example',
        generator: 'frac.of-quantity.basic',
        level: 1,
        seed: 'lesson',
        data: THREE_QUARTERS_OF_20,
      },
      {
        kind: 'practice',
        generator: 'frac.of-quantity.basic',
        level: 0,
        said: t.say('common.your-turn'),
      },
    ],
  }),
  defineLesson({
    id: 'frac.number-line.steps',
    skill: 'frac.number-line',
    names: names(
      'Schritte auf dem Zahlenstrahl',
      'Des pas sur la droite graduée',
      'Passi sulla retta numerica',
      'Steps on the number line',
      'Pass sin la lingia da dumbers',
    ),
    cards: (t) => [
      {
        kind: 'explain',
        said: t.say('frac.number-line.lesson.explain', {
          u: fracExpr(1, 4),
          f: fracExpr(3, 4),
          g: fracExpr(5, 4),
        }),
        scene: {
          type: 'number-line',
          min: 0,
          max: 2,
          tick: 1,
          labelEvery: 1,
          fractions: { den: 4 },
          marks: [
            { at: 0.75, tone: 'a' },
            { at: 1.25, tone: 'b' },
          ],
        },
      },
      { kind: 'example', generator: 'frac.number-line.basic', level: 0, seed: 'lesson' },
      {
        kind: 'practice',
        generator: 'frac.number-line.basic',
        level: 0,
        said: t.say('common.your-turn'),
      },
    ],
  }),
  defineLesson({
    id: 'frac.mixed.wholes',
    skill: 'frac.mixed',
    names: names(
      'Zuerst die Ganzen',
      'D’abord les entiers',
      'Prima gli interi',
      'Wholes first',
      'L’emprim ils entirs',
    ),
    cards: (t) => [
      {
        kind: 'explain',
        said: t.say('frac.mixed.lesson.explain', {
          f: fracExpr(13, 5),
          eq: E.eq(fracExpr(13, 5), E.mixed(2, 3, 5)),
        }),
        scene: {
          type: 'fraction-bars',
          bars: [
            { parts: 5, shaded: 5 },
            { parts: 5, shaded: 5 },
            { parts: 5, shaded: 3 },
          ],
        },
      },
      {
        kind: 'example',
        generator: 'frac.mixed.basic',
        level: 1,
        seed: 'lesson',
        data: THIRTEEN_FIFTHS,
      },
      {
        kind: 'practice',
        generator: 'frac.mixed.basic',
        level: 0,
        said: t.say('common.your-turn'),
      },
    ],
  }),
]
