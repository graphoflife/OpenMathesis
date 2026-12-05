/** Lessons (theory.md section 8): A for tally charts, B and C for bar charts, fingers for tables, D for lines. */
import { defineLesson, localized } from '@openmathesis/pack-sdk'
import {
  barPicture,
  FRUIT_TALLY,
  LIBRARY,
  linePicture,
  MAY_DAY,
  SCHOOL_WAY,
  tablePicture,
  tallyPicture,
  TRIP_VOTES,
} from './examples.ts'

export const lessons = [
  defineLesson({
    id: 'data.tally.bundles',
    skill: 'data.tally',
    names: localized(
      'Strichliste mit Fünferbündeln',
      'Liste de pointage avec paquets de cinq',
      'Lista a tacche con gruppi di cinque',
      'Tally chart with bundles of five',
      'Glista da strivlas cun pachets da tschintg',
    ),
    cards: (t) => [
      {
        kind: 'explain',
        said: t.say('data.tally.lesson.explain'),
        scene: tallyPicture(t, FRUIT_TALLY),
      },
      {
        kind: 'example',
        generator: 'data.tally.basic',
        level: 1,
        seed: 'lesson',
        data: FRUIT_TALLY,
      },
      {
        kind: 'practice',
        generator: 'data.tally.basic',
        level: 0,
        said: t.say('common.your-turn'),
      },
    ],
  }),
  defineLesson({
    id: 'data.bar.read.towers',
    skill: 'data.bar.read',
    names: localized(
      'Säulen sind Türme',
      'Les colonnes sont des tours',
      'Le colonne sono torri',
      'Columns are towers',
      'Columnas èn turs',
    ),
    cards: (t) => [
      {
        kind: 'explain',
        said: t.say('data.bar.read.lesson.towers'),
        scene: barPicture(t, SCHOOL_WAY),
      },
      {
        kind: 'example',
        generator: 'data.bar.read.basic',
        level: 1,
        seed: 'lesson',
        data: SCHOOL_WAY,
      },
      {
        kind: 'practice',
        generator: 'data.bar.read.basic',
        level: 1,
        said: t.say('common.your-turn'),
      },
    ],
  }),
  defineLesson({
    id: 'data.bar.read.axis',
    skill: 'data.bar.read',
    names: localized(
      'Die Achse lesen, nicht die Kästchen',
      'Lire l’axe, pas les cases',
      'Leggere l’asse, non i quadretti',
      'Read the axis, not the squares',
      'Leger l’axa, betg ils quadrats',
    ),
    cards: (t) => [
      {
        kind: 'explain',
        said: t.say('data.bar.read.lesson.axis'),
        scene: barPicture(t, TRIP_VOTES),
      },
      {
        kind: 'example',
        generator: 'data.bar.read.basic',
        level: 2,
        seed: 'lesson',
        data: TRIP_VOTES,
      },
      {
        kind: 'practice',
        generator: 'data.bar.read.basic',
        level: 2,
        said: t.say('common.your-turn'),
      },
    ],
  }),
  defineLesson({
    id: 'data.table.read.fingers',
    skill: 'data.table.read',
    names: localized(
      'Zeile und Spalte treffen sich',
      'La ligne et la colonne se croisent',
      'Riga e colonna si incontrano',
      'Where row and column meet',
      'Lingia e colonna s’entaupan',
    ),
    cards: (t) => [
      {
        kind: 'explain',
        said: t.say('data.table.read.lesson.explain'),
        scene: tablePicture(t, LIBRARY),
      },
      {
        kind: 'example',
        generator: 'data.table.read.basic',
        level: 0,
        seed: 'lesson',
        data: LIBRARY,
      },
      {
        kind: 'practice',
        generator: 'data.table.read.basic',
        level: 0,
        said: t.say('common.your-turn'),
      },
    ],
  }),
  defineLesson({
    id: 'data.line.read.story',
    skill: 'data.line.read',
    names: localized(
      'Eine Linie erzählt',
      'Une ligne raconte',
      'Una linea racconta',
      'A line tells a story',
      'Ina lingia raquinta',
    ),
    cards: (t) => [
      {
        kind: 'explain',
        said: t.say('data.line.read.lesson.explain'),
        scene: linePicture(t, MAY_DAY),
      },
      {
        kind: 'example',
        generator: 'data.line.read.basic',
        level: 2,
        seed: 'lesson',
        data: MAY_DAY,
      },
      {
        kind: 'practice',
        generator: 'data.line.read.basic',
        level: 0,
        said: t.say('common.your-turn'),
      },
    ],
  }),
]
