/**
 * Lessons of qty.length (theory.md section 8): steps on the ruler (A), the unit table (B, first
 * choice for converting) and bundles of ten (C, the second variant of the key skill `units`).
 */
import { defineLesson, localized, type RulerScene, type TableScene } from '@openmathesis/pack-sdk'
import type { ConvertData } from './common.ts'
import type { MeasureData } from './measure.ts'
import type { KmData } from './km.ts'
import type { DecimalData } from './decimal.ts'
import { NBSP } from '../../src/lib.ts'
import { len, unitTable } from './length.ts'

/** A strip from 2 cm to 9 cm. */
export const STRIP_2_TO_9: RulerScene = {
  type: 'ruler',
  length: 12,
  unit: 'cm',
  object: { from: 20, to: 90, label: '7 cm' },
}

/** 3 m 5 cm in the unit table: m | dm | cm. */
export const TABLE_3M_5CM: TableScene = unitTable(3050, 'm', 'cm')!

export const lessons = [
  defineLesson({
    id: 'qty.length.measure.steps',
    skill: 'qty.length.measure',
    names: localized(
      'Messen: Schritte zählen',
      `Mesurer${NBSP}: compter les pas`,
      'Misurare: contare i passi',
      'Measuring: counting steps',
      'Mesirar: dumbrar ils pass',
    ),
    cards: (t) => [
      { kind: 'explain', said: t.say('qty.length.measure.lesson.explain'), scene: STRIP_2_TO_9 },
      {
        kind: 'example',
        generator: 'qty.length.measure.basic',
        level: 1,
        seed: 'lesson',
        data: { form: 'ruler', from: 20, to: 90, ticks: 'cm', ask: 'cm' } satisfies MeasureData,
      },
      {
        kind: 'practice',
        generator: 'qty.length.measure.basic',
        level: 0,
        said: t.say('common.your-turn'),
      },
    ],
  }),
  defineLesson({
    id: 'qty.length.units.table',
    skill: 'qty.length.units',
    names: localized(
      'Umwandeln mit der Stellenwerttafel',
      'Convertir avec le tableau',
      'Convertire con la tabella',
      'Converting with the unit table',
      'Convertir cun la tabella',
    ),
    cards: (t) => [
      { kind: 'explain', said: t.say('qty.length.units.lesson.table'), scene: TABLE_3M_5CM },
      {
        kind: 'example',
        generator: 'qty.length.units.basic',
        level: 2,
        seed: 'lesson',
        data: {
          form: 'convert',
          from: [len(3, 'm'), len(5, 'cm')],
          to: 'cm',
        } satisfies ConvertData,
      },
      {
        kind: 'practice',
        generator: 'qty.length.units.basic',
        level: 0,
        said: t.say('common.your-turn'),
      },
    ],
  }),
  defineLesson({
    id: 'qty.length.units.bundles',
    skill: 'qty.length.units',
    names: localized(
      'Umwandeln: immer mal 10',
      `Convertir${NBSP}: toujours fois 10`,
      'Convertire: sempre per 10',
      'Converting: always times 10',
      'Convertir: adina giada 10',
    ),
    cards: (t) => [
      { kind: 'explain', said: t.say('qty.length.units.lesson.bundles') },
      { kind: 'explain', said: t.say('qty.length.units.lesson.direction') },
      {
        kind: 'example',
        generator: 'qty.length.units.basic',
        level: 4,
        seed: 'lesson',
        data: { form: 'convert', from: [len(4, 'm')], to: 'mm' } satisfies ConvertData,
      },
      {
        kind: 'practice',
        generator: 'qty.length.units.basic',
        level: 1,
        said: t.say('common.your-turn'),
      },
    ],
  }),
  defineLesson({
    id: 'qty.length.km.kilo',
    skill: 'qty.length.km',
    names: localized(
      'Kilo heisst tausend',
      'Kilo veut dire mille',
      'Chilo vuol dire mille',
      'Kilo means thousand',
      'Kilo vul dir milli',
    ),
    cards: (t) => [
      {
        kind: 'explain',
        said: t.say('qty.length.km.lesson.explain'),
        scene: unitTable(2_050_000, 'km', 'm')!,
      },
      {
        kind: 'example',
        generator: 'qty.length.km.basic',
        level: 2,
        seed: 'lesson',
        data: { form: 'convert', from: [len(2, 'km'), len(50, 'm')], to: 'm' } satisfies KmData,
      },
      {
        kind: 'practice',
        generator: 'qty.length.km.basic',
        level: 0,
        said: t.say('common.your-turn'),
      },
    ],
  }),
  defineLesson({
    id: 'qty.length.decimal.table',
    skill: 'qty.length.decimal',
    names: localized(
      'Längen mit Punkt in der Stellenwerttafel',
      'Longueurs décimales dans le tableau',
      'Lunghezze decimali nella tabella',
      'Decimal lengths in the unit table',
      'Lunghezzas decimalas en la tabella',
    ),
    cards: (t) => [
      {
        kind: 'explain',
        said: t.say('qty.length.decimal.lesson.explain'),
        scene: unitTable(3450, 'm', 'cm')!,
      },
      {
        kind: 'example',
        generator: 'qty.length.decimal.basic',
        level: 2,
        seed: 'lesson',
        data: {
          form: 'convert',
          from: [{ mm: 2_050_000, u: 'km' }],
          to: 'm',
        } satisfies DecimalData,
      },
      {
        kind: 'practice',
        generator: 'qty.length.decimal.basic',
        level: 0,
        said: t.say('common.your-turn'),
      },
    ],
  }),
]
