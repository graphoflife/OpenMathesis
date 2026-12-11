/** Lessons of num.patterns (theory.md section 8): one per skill, two for the number walls. */
import { E } from '@openmathesis/core'
import { defineLesson, type NumberLineScene, localized, NBSP } from '@openmathesis/pack-sdk'
import type { OperativeData } from './operative.ts'
import type { SequenceData } from './sequence.ts'
import { stepLabel } from './shared.ts'
import { triangleScene } from './triangles.ts'
import { wallScene, type WallData } from './walls.ts'

/** The focus examples of theory.md: base 3, 6, 5 under 20; 3, 8, 13, 18; 7 + 5, 7 + 6, 7 + 7. */
const KNOBEL_20: WallData = { form: 'knobel', base: [3, 6, 5] }
const STEPS_OF_5: SequenceData = {
  rule: 'constant',
  terms: [3, 8, 13, 18, 23],
  ask: 4,
  houses: false,
}
const GROWING: SequenceData = {
  rule: 'growing',
  terms: [1, 2, 4, 7, 11, 16],
  ask: 5,
  houses: false,
}
const SEVEN_PLUS: OperativeData = { op: 'add', x0: 7, dx: 0, y0: 5, dy: 1, form: 'next', shown: 3 }

const jumpLine = (terms: readonly number[]): NumberLineScene => ({
  type: 'number-line',
  min: terms[0]!,
  max: terms.at(-1)!,
  tick: 1,
  labelEvery: 1,
  empty: true,
  marks: terms.map((at) => ({ at, tone: 'a' as const })),
  jumps: terms.slice(1).map((to, i) => ({ from: terms[i]!, to, label: stepLabel(to - terms[i]!) })),
})

export const lessons = [
  defineLesson({
    id: 'num.walls.lean-on-two',
    skill: 'num.walls',
    names: localized(
      'Jeder Stein ruht auf zwei',
      'Chaque brique repose sur deux',
      'Ogni mattone poggia su due',
      'Every brick rests on two',
      'Mintga crap stat sin dus',
    ),
    cards: (t) => [
      {
        kind: 'explain',
        said: t.say('num.walls.lesson.up', { eq: E.eq(E.add(E.num(3), E.num(5)), E.num(8)) }),
        scene: wallScene([3, 5, 4], ([r, i]) => r === 0 || (r === 1 && i === 0)),
      },
      {
        kind: 'explain',
        said: t.say('num.walls.lesson.down', { eq: E.eq(E.sub(E.num(17), E.num(8)), E.num(9)) }),
        scene: wallScene([3, 5, 4], ([r, i]) => !(r === 1 && i === 1), [1, 1]),
      },
      { kind: 'example', generator: 'num.walls.basic', level: 1, seed: 'lesson' },
      {
        kind: 'practice',
        generator: 'num.walls.basic',
        level: 0,
        said: t.say('common.your-turn'),
      },
    ],
  }),
  defineLesson({
    id: 'num.walls.try-and-improve',
    skill: 'num.walls',
    names: localized(
      'Knobelmauern: probieren und verbessern',
      `Murs casse-tête${NBSP}: essayer et ajuster`,
      'Muri rompicapo: provare e correggere',
      'Puzzle walls: try and improve',
      'Mirs da pensar: empruvar e meglierar',
    ),
    cards: (t) => [
      {
        kind: 'explain',
        said: t.say('num.walls.lesson.knobel'),
        scene: wallScene([3, 6, 5], ([r, i]) => r === 2 || (r === 0 && i !== 1), [0, 1]),
      },
      {
        kind: 'explain',
        said: t.say('num.walls.lesson.twice', {
          eq: E.eq(E.add(E.num(3), E.num(6), E.num(6), E.num(5)), E.num(20)),
        }),
        scene: wallScene([3, 6, 5], () => true),
      },
      { kind: 'example', generator: 'num.walls.basic', level: 3, seed: 'lesson', data: KNOBEL_20 },
      {
        kind: 'practice',
        generator: 'num.walls.basic',
        level: 3,
        said: t.say('common.your-turn'),
      },
    ],
  }),
  defineLesson({
    id: 'num.sequence.write-jumps',
    skill: 'num.sequence',
    names: localized(
      'Die Sprünge aufschreiben',
      'Écrire les sauts',
      'Scrivere i salti',
      'Writing the jumps',
      'Scriver ils sigls',
    ),
    cards: (t) => [
      {
        kind: 'explain',
        said: t.say('num.sequence.lesson.jumps'),
        scene: jumpLine([3, 8, 13, 18]),
      },
      {
        kind: 'example',
        generator: 'num.sequence.basic',
        level: 2,
        seed: 'lesson',
        data: STEPS_OF_5,
      },
      {
        kind: 'explain',
        said: t.say('num.sequence.lesson.growing'),
        scene: jumpLine([1, 2, 4, 7, 11]),
      },
      { kind: 'example', generator: 'num.sequence.basic', level: 3, seed: 'lesson', data: GROWING },
      {
        kind: 'practice',
        generator: 'num.sequence.basic',
        level: 1,
        said: t.say('common.your-turn'),
      },
    ],
  }),
  defineLesson({
    id: 'num.triangles.two-sides',
    skill: 'num.triangles',
    names: localized(
      'Jedes Feld liegt an zwei Seiten',
      'Chaque case touche deux côtés',
      'Ogni casella tocca due lati',
      'Every field touches two sides',
      'Mintga champ è a duas varts',
    ),
    cards: (t) => [
      {
        kind: 'explain',
        said: t.say('num.triangles.lesson.sides'),
        scene: triangleScene([5, 3, 4], () => true, undefined, true),
      },
      {
        kind: 'explain',
        said: t.say('num.triangles.lesson.missing', {
          eq: E.eq(E.sub(E.num(9), E.num(5)), E.num(4)),
        }),
        scene: triangleScene([5, 3, 4], (i) => i !== 2, 2),
      },
      { kind: 'example', generator: 'num.triangles.basic', level: 2, seed: 'lesson' },
      {
        kind: 'practice',
        generator: 'num.triangles.basic',
        level: 0,
        said: t.say('common.your-turn'),
      },
    ],
  }),
  defineLesson({
    id: 'num.operative.line-to-line',
    skill: 'num.operative',
    names: localized(
      'Von Zeile zu Zeile schauen',
      'Regarder d’une ligne à l’autre',
      'Guardare da una riga all’altra',
      'Looking from line to line',
      'Guardar da lingia a lingia',
    ),
    cards: (t) => [
      {
        kind: 'explain',
        said: t.say('num.operative.lesson.grow', {
          first: E.eq(E.add(E.num(7), E.num(5)), E.num(12)),
          second: E.eq(E.add(E.num(7), E.num(6)), E.num(13)),
        }),
      },
      {
        kind: 'explain',
        said: t.say('num.operative.lesson.keep', {
          first: E.eq(E.add(E.num(9), E.num(5)), E.num(14)),
          second: E.eq(E.add(E.num(8), E.num(6)), E.num(14)),
          third: E.eq(E.add(E.num(7), E.num(7)), E.num(14)),
        }),
      },
      {
        kind: 'example',
        generator: 'num.operative.basic',
        level: 0,
        seed: 'lesson',
        data: SEVEN_PLUS,
      },
      {
        kind: 'practice',
        generator: 'num.operative.basic',
        level: 1,
        said: t.say('common.your-turn'),
      },
    ],
  }),
]
