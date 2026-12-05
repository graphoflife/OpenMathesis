/**
 * Lessons of qty.proportion (theory.md section 8). The key skill, the Dreisatz, has two variants:
 * the double line (A) and the three lines through the unit (B).
 */
import {
  defineLesson,
  localized,
  type DoubleLineScene,
  type TableScene,
  type Toolkit,
} from '@openmathesis/pack-sdk'
import { NBSP } from '../../src/lib.ts'
import type { InverseData } from './inverse.ts'
import type { Rule3Data } from './rule3.ts'
import { money, moneyLabel } from './shared.ts'

/** 2 kg cost Fr. 5.–, 6 kg cost Fr. 15.– (theory note section 6). */
export function applesTable(t: Toolkit): TableScene {
  return {
    type: 'table',
    rows: [
      [t.msg('qty.prop.table.head.kg'), 2, 6],
      [t.msg('qty.prop.table.head.price'), 5, 15],
    ],
    firstColumnHeader: true,
  }
}

/** 3 kg for Fr. 7.20: 0, 1 kg, 3 kg, 5 kg on a double line. */
export function applesLine(t: Toolkit): DoubleLineScene {
  return {
    type: 'double-line',
    marks: [
      { at: 0, top: '0', bottom: '0' },
      { at: 0.2, top: '1', bottom: moneyLabel(t, 240) },
      { at: 0.6, top: '3', bottom: moneyLabel(t, 720) },
      { at: 1, top: '5', bottom: moneyLabel(t, 1200), tone: 'a' },
    ],
    topUnit: t.msg('qty.prop.rule3.unit.apples'),
    bottomUnit: t.msg('qty.prop.unit.fr'),
  }
}

/** 4 friends need 6 h, 3 friends 8 h: the product stays 24. */
export function fenceTable(t: Toolkit): TableScene {
  return {
    type: 'table',
    rows: [
      [t.msg('qty.prop.inverse.unit.x.fence'), 1, 2, 3, 4, 6],
      [t.msg('qty.prop.inverse.lesson.hours'), 24, 12, 8, 6, 4],
    ],
    firstColumnHeader: true,
  }
}

export const APPLES: Rule3Data = { ctx: 'apples', x1: 3, y1: 720, x2: 5, askedFirst: false }
export const FENCE: InverseData = {
  form: 'find-y',
  kind: 'inverse',
  ctx: 'fence',
  xs: [4, 3],
  ys: [6, 8],
}

export const lessons = [
  defineLesson({
    id: 'qty.prop.table.operator',
    skill: 'qty.prop.table',
    names: localized(
      'Proportionale Tabellen: oben und unten gleich rechnen',
      `Tableaux de proportionnalité${NBSP}: même calcul en haut et en bas`,
      'Tabelle di proporzionalità: stesso calcolo sopra e sotto',
      'Proportional tables: the same step on both rows',
      'Tabellas proporziunalas: il medem quint sura e sut',
    ),
    cards: (t) => [
      {
        kind: 'explain',
        said: t.say('qty.prop.table.lesson.explain', { p1: money(t, 500), p2: money(t, 1500) }),
        scene: applesTable(t),
      },
      { kind: 'example', generator: 'qty.prop.table.basic', level: 1, seed: 'lesson' },
      { kind: 'explain', said: t.say('qty.prop.table.lesson.check') },
      {
        kind: 'practice',
        generator: 'qty.prop.table.basic',
        level: 0,
        said: t.say('common.your-turn'),
      },
    ],
  }),
  defineLesson({
    id: 'qty.prop.rule3.double-line',
    skill: 'qty.prop.rule3',
    names: localized(
      'Dreisatz am doppelten Zahlenstrahl',
      'Règle de trois sur la double droite graduée',
      'Regola del tre sulla doppia retta numerica',
      'Unit rates on a double number line',
      'Regla da trais sin la dubla lingia da numers',
    ),
    cards: (t) => [
      { kind: 'explain', said: t.say('qty.prop.rule3.lesson.line'), scene: applesLine(t) },
      { kind: 'example', generator: 'qty.prop.rule3.basic', level: 0, seed: 'lesson' },
      {
        kind: 'practice',
        generator: 'qty.prop.rule3.basic',
        level: 0,
        said: t.say('common.your-turn'),
      },
    ],
  }),
  defineLesson({
    id: 'qty.prop.rule3.unit',
    skill: 'qty.prop.rule3',
    names: localized(
      'Dreisatz: zuerst der Wert für 1',
      `Règle de trois${NBSP}: d’abord la valeur pour 1`,
      'Regola del tre: prima il valore per 1',
      'Unit rates: first the value of one',
      'Regla da trais: l’emprim la valur per 1',
    ),
    cards: (t) => [
      {
        kind: 'explain',
        said: t.say('qty.prop.rule3.lesson.unit', {
          p3: money(t, 720),
          p1: money(t, 240),
          p5: money(t, 1200),
        }),
      },
      {
        kind: 'example',
        generator: 'qty.prop.rule3.basic',
        level: 1,
        seed: 'lesson',
        data: APPLES,
      },
      { kind: 'explain', said: t.say('qty.prop.rule3.lesson.estimate') },
      {
        kind: 'practice',
        generator: 'qty.prop.rule3.basic',
        level: 1,
        said: t.say('common.your-turn'),
      },
    ],
  }),
  defineLesson({
    id: 'qty.scale.map',
    skill: 'qty.scale',
    names: localized(
      'Massstab: die Karte als verkleinerte Welt',
      `Échelle${NBSP}: la carte, un monde rapetissé`,
      'Scala: la carta come mondo rimpicciolito',
      'Scale: the map as a shrunken world',
      'Scala: la charta sco mund empitschnì',
    ),
    cards: (t) => [
      { kind: 'explain', said: t.say('qty.scale.lesson.explain', { n: 25000, m: 250 }) },
      { kind: 'explain', said: t.say('qty.scale.lesson.km') },
      { kind: 'example', generator: 'qty.scale.basic', level: 0, seed: 'lesson' },
      {
        kind: 'practice',
        generator: 'qty.scale.basic',
        level: 0,
        said: t.say('common.your-turn'),
      },
    ],
  }),
  defineLesson({
    id: 'qty.prop.inverse.shared-work',
    skill: 'qty.prop.inverse',
    names: localized(
      'Umgekehrt proportional: die Arbeit wird geteilt',
      `Proportionnalité inverse${NBSP}: le travail se partage`,
      'Proporzionalità inversa: il lavoro si divide',
      'Inverse proportion: sharing the work',
      'Proporziunalitad inversa: la lavur vegn partida',
    ),
    cards: (t) => [
      { kind: 'explain', said: t.say('qty.prop.inverse.lesson.explain'), scene: fenceTable(t) },
      { kind: 'explain', said: t.say('qty.prop.inverse.lesson.ask') },
      {
        kind: 'example',
        generator: 'qty.prop.inverse.basic',
        level: 1,
        seed: 'lesson',
        data: FENCE,
      },
      {
        kind: 'practice',
        generator: 'qty.prop.inverse.basic',
        level: 1,
        said: t.say('common.your-turn'),
      },
    ],
  }),
]
