/** Lessons (theory.md section 8): the grid and the unit table for areas, layers for volumes, land as squares. */
import { rat } from '@openmathesis/core'
import {
  defineLesson,
  type FigureScene,
  type TableScene,
  type Toolkit,
  localized,
} from '@openmathesis/pack-sdk'
import type { AreaData } from './area.ts'
import type { VolumeData } from './volume.ts'
import type { HaData } from './ha.ts'
import { gridScene, mixedSay, qtySay, unitTable, unitText, type Unit } from './units.ts'

/** 1 big unit as 10 × 10 small squares, with its counts shown (not concealed). */
export const gridPicture = (t: Toolkit, small: Unit): FigureScene => ({
  ...gridScene(t, 1, small),
  conceal: false,
})

/** One row of a unit table: 1 of the first unit and how many of each next one. */
export function chainTable(
  t: Toolkit,
  units: readonly Unit[],
  values: readonly number[],
): TableScene {
  return { type: 'table', header: units.map((u) => unitText(t, u)), rows: [[...values]] }
}

export const lessons = [
  defineLesson({
    id: 'qty.area.units.grid',
    skill: 'qty.area.units',
    names: localized(
      'Flächenmasse: 10 Reihen zu 10',
      'Unités d’aire : 10 rangées de 10',
      'Unità di superficie: 10 file da 10',
      'Area units: 10 rows of 10',
      'Unitads da surfatscha: 10 lingias da 10',
    ),
    cards: (t) => [
      { kind: 'explain', said: t.say('qty.area.units.lesson.grid'), scene: gridPicture(t, 'cm2') },
      { kind: 'explain', said: t.say('qty.area.units.lesson.steps') },
      {
        kind: 'example',
        generator: 'qty.area.units.basic',
        level: 0,
        seed: 'lesson',
        data: { form: 'convert', v: rat(4), from: 'dm2', to: 'cm2' } satisfies AreaData,
      },
      {
        kind: 'example',
        generator: 'qty.area.units.basic',
        level: 0,
        seed: 'lesson-up',
        data: { form: 'convert', v: rat(700), from: 'cm2', to: 'dm2' } satisfies AreaData,
      },
      {
        kind: 'practice',
        generator: 'qty.area.units.basic',
        level: 0,
        said: t.say('common.your-turn'),
      },
    ],
  }),
  defineLesson({
    id: 'qty.area.units.table',
    skill: 'qty.area.units',
    names: localized(
      'Flächenmasse: zwei Stellen pro Einheit',
      'Unités d’aire : deux chiffres par unité',
      'Unità di superficie: due cifre per unità',
      'Area units: two places per unit',
      'Unitads da surfatscha: duas posiziuns per unitad',
    ),
    cards: (t) => [
      {
        kind: 'explain',
        said: t.say('qty.area.units.lesson.table', {
          q: mixedSay(t, 3, 'm2', 5, 'dm2'),
          r: qtySay(t, 305, 'dm2'),
          s: qtySay(t, rat(305, 100), 'm2'),
        }),
        scene: unitTable(t, 'm2', 'dm2', 305)!,
      },
      {
        kind: 'example',
        generator: 'qty.area.units.basic',
        level: 2,
        seed: 'lesson',
        data: {
          form: 'mixed',
          a: 3,
          b: 5,
          big: 'm2',
          small: 'dm2',
          to: 'small',
        } satisfies AreaData,
      },
      {
        kind: 'example',
        generator: 'qty.area.units.basic',
        level: 3,
        seed: 'lesson',
        data: { form: 'convert', v: rat(7, 2), from: 'm2', to: 'dm2' } satisfies AreaData,
      },
      {
        kind: 'practice',
        generator: 'qty.area.units.basic',
        level: 2,
        said: t.say('common.your-turn'),
      },
    ],
  }),
  defineLesson({
    id: 'qty.volume.units.layers',
    skill: 'qty.volume.units',
    names: localized(
      'Raummasse: 10 Schichten zu 100',
      'Unités de volume : 10 couches de 100',
      'Unità di volume: 10 strati da 100',
      'Volume units: 10 layers of 100',
      'Unitads da volumen: 10 stresas da 100',
    ),
    cards: (t) => [
      { kind: 'explain', said: t.say('qty.volume.units.lesson.layers') },
      {
        kind: 'explain',
        said: t.say('qty.volume.units.lesson.litre'),
        scene: chainTable(t, ['m3', 'dm3', 'cm3'], [1, 1000, 1000000]),
      },
      {
        kind: 'example',
        generator: 'qty.volume.units.basic',
        level: 1,
        seed: 'lesson',
        data: { v: rat(5, 2), from: 'l', to: 'cm3' } satisfies VolumeData,
      },
      {
        kind: 'practice',
        generator: 'qty.volume.units.basic',
        level: 0,
        said: t.say('common.your-turn'),
      },
    ],
  }),
  defineLesson({
    id: 'qty.area.ha.squares',
    skill: 'qty.area.ha',
    names: localized(
      'Aren und Hektaren als Quadrate',
      'Ares et hectares comme carrés',
      'Are ed ettari come quadrati',
      'Ares and hectares as squares',
      'Aras e hectaras sco quadrats',
    ),
    cards: (t) => [
      { kind: 'explain', said: t.say('qty.area.ha.lesson.squares'), scene: gridPicture(t, 'm2') },
      {
        kind: 'explain',
        said: t.say('qty.area.ha.lesson.table'),
        scene: chainTable(t, ['km2', 'ha', 'a', 'm2'], [1, 100, 10000, 1000000]),
      },
      {
        kind: 'example',
        generator: 'qty.area.ha.basic',
        level: 1,
        seed: 'lesson',
        data: { form: 'convert', v: rat(5, 2), from: 'ha', to: 'm2' } satisfies HaData,
      },
      {
        kind: 'practice',
        generator: 'qty.area.ha.basic',
        level: 0,
        said: t.say('common.your-turn'),
      },
    ],
  }),
]
