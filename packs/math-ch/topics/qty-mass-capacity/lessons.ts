/**
 * Lessons of qty.mass-capacity (theory.md section 8): "kilo means thousand" and the unit
 * table for kg and g (two variants of the key skill), glasses for capacity, the steps of
 * 1000 for t and mg, and decimals in the unit table.
 */
import { defineLesson, localized } from '@openmathesis/pack-sdk'

import type { QtyData } from './generators.ts'
import { BASE, unitTable } from './quantity.ts'

export const lessons = [
  defineLesson({
    id: 'qty.mass.units.kilo',
    skill: 'qty.mass.units',
    names: localized(
      'Kilo heisst tausend',
      'Kilo veut dire mille',
      'Chilo vuol dire mille',
      'Kilo means thousand',
      'Kilo vul dir milli',
    ),
    cards: (t) => [
      { kind: 'explain', said: t.say('qty.mass.units.lesson.kilo') },
      {
        kind: 'example',
        generator: 'qty.mass.units.basic',
        level: 0,
        seed: 'lesson',
        data: { form: 'convert', base: 3 * BASE.kg, from: 'kg', to: 'g' } satisfies QtyData,
      },
      {
        kind: 'practice',
        generator: 'qty.mass.units.basic',
        level: 0,
        said: t.say('common.your-turn'),
      },
    ],
  }),
  defineLesson({
    id: 'qty.mass.units.table',
    skill: 'qty.mass.units',
    names: localized(
      'Mit der Einheitentabelle',
      'Avec le tableau des unités',
      'Con la tabella delle unità',
      'With the unit table',
      'Cun la tabella da las unitads',
    ),
    cards: (t) => [
      {
        kind: 'explain',
        said: t.say('qty.mass.units.lesson.table'),
        scene: unitTable(t, 'kg', 'g', 2 * BASE.kg + 50 * BASE.g)!,
      },
      {
        kind: 'example',
        generator: 'qty.mass.units.basic',
        level: 1,
        seed: 'lesson',
        data: {
          form: 'mixed',
          base: 3 * BASE.kg + 250 * BASE.g,
          big: 'kg',
          small: 'g',
          to: 'g',
        } satisfies QtyData,
      },
      {
        kind: 'practice',
        generator: 'qty.mass.units.basic',
        level: 1,
        said: t.say('common.your-turn'),
      },
    ],
  }),
  defineLesson({
    id: 'qty.capacity.units.glasses',
    skill: 'qty.capacity.units',
    names: localized(
      'Zehn Gläser füllen einen Liter',
      'Dix verres remplissent un litre',
      'Dieci bicchieri riempiono un litro',
      'Ten glasses fill a litre',
      'Diesch magiels emplenan in liter',
    ),
    cards: (t) => [
      {
        kind: 'explain',
        said: t.say('qty.capacity.units.lesson.glasses'),
        scene: unitTable(t, 'l', 'ml', BASE.l)!,
      },
      {
        kind: 'example',
        generator: 'qty.capacity.units.basic',
        level: 0,
        seed: 'lesson',
        data: { form: 'convert', base: 2 * BASE.l, from: 'l', to: 'dl' } satisfies QtyData,
      },
      {
        kind: 'practice',
        generator: 'qty.capacity.units.basic',
        level: 0,
        said: t.say('common.your-turn'),
      },
    ],
  }),
  defineLesson({
    id: 'qty.mass.tonnes.steps',
    skill: 'qty.mass.tonnes',
    names: localized(
      'Jeder Schritt ist 1000',
      'Chaque pas vaut 1000',
      'Ogni passo vale 1000',
      'Every step is 1000',
      'Mintga pass è 1000',
    ),
    cards: (t) => [
      { kind: 'explain', said: t.say('qty.mass.tonnes.lesson.steps') },
      {
        kind: 'example',
        generator: 'qty.mass.tonnes.basic',
        level: 2,
        seed: 'lesson',
        data: { form: 'truck', load: 12, crate: 250 } satisfies QtyData,
      },
      {
        kind: 'practice',
        generator: 'qty.mass.tonnes.basic',
        level: 0,
        said: t.say('common.your-turn'),
      },
    ],
  }),
  defineLesson({
    id: 'qty.units.decimal.table',
    skill: 'qty.units.decimal',
    names: localized(
      'Dezimalzahlen in der Einheitentabelle',
      'Nombres décimaux dans le tableau des unités',
      'Numeri decimali nella tabella delle unità',
      'Decimals in the unit table',
      'Dumbers decimals en la tabella da las unitads',
    ),
    cards: (t) => [
      {
        kind: 'explain',
        said: t.say('qty.units.decimal.lesson.table'),
        scene: unitTable(t, 'kg', 'g', 2500 * BASE.g)!,
      },
      {
        kind: 'example',
        generator: 'qty.units.decimal.basic',
        level: 2,
        seed: 'lesson',
        data: {
          form: 'mixed',
          base: BASE.kg + 50 * BASE.g,
          big: 'kg',
          small: 'g',
          to: 'kg',
        } satisfies QtyData,
      },
      {
        kind: 'practice',
        generator: 'qty.units.decimal.basic',
        level: 0,
        said: t.say('common.your-turn'),
      },
    ],
  }),
]
