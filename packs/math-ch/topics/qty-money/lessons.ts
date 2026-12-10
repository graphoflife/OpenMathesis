/**
 * Lessons of qty.money (theory.md sections 5 and 8). The key skill `change` has two variants:
 * counting up like a cashier (A) and changing one franc into 100 rappen (B).
 */
import { defineLesson, localized, moneyArgs } from '@openmathesis/pack-sdk'
import { countUpLine, type ChangeData } from './change.ts'
import { purse } from './common.ts'
import { placeTable, type ConvertData } from './convert.ts'
import type { Count100Data, Count20Data } from './count.ts'

const EIGHTEEN: Count20Data = { form: 'count', pieces: [200, 1000, 100, 500] }
const MIXED: Count100Data = { form: 'count', unit: 'frrp', pieces: [200, 20, 100, 50, 5, 200] }
const PAY_3_40: ChangeData = { paid: 1000, prices: [340], items: [] }
const THREE_O_FIVE: ConvertData = { dir: 'to-fr', amount: 305 }

export const lessons = [
  defineLesson({
    id: 'qty.money.count20.largest',
    skill: 'qty.money.count20',
    names: localized(
      'Vom grössten Stück an zählen',
      'Compter à partir de la plus grande pièce',
      'Contare dal pezzo più grande',
      'Counting from the largest piece',
      'Dumbrar a partir dal toc il pli grond',
    ),
    cards: (t) => [
      {
        kind: 'explain',
        said: t.say('qty.money.count20.lesson.explain'),
        scene: purse([1000, 500, 200, 100]),
      },
      {
        kind: 'example',
        generator: 'qty.money.count20.basic',
        level: 1,
        seed: 'lesson',
        data: EIGHTEEN,
      },
      {
        kind: 'practice',
        generator: 'qty.money.count20.basic',
        level: 0,
        said: t.say('common.your-turn'),
      },
    ],
  }),
  defineLesson({
    id: 'qty.money.count100.rows',
    skill: 'qty.money.count100',
    names: localized(
      'Franken und Rappen zählen',
      'Compter les francs et les centimes',
      'Contare franchi e centesimi',
      'Counting francs and rappen',
      'Dumbrar francs e raps',
    ),
    cards: (t) => [
      {
        kind: 'explain',
        said: t.say('qty.money.count100.lesson.explain'),
        scene: purse([200, 200, 100, 50, 20, 5]),
      },
      {
        kind: 'example',
        generator: 'qty.money.count100.basic',
        level: 3,
        seed: 'lesson',
        data: MIXED,
      },
      {
        kind: 'practice',
        generator: 'qty.money.count100.basic',
        level: 1,
        said: t.say('common.your-turn'),
      },
    ],
  }),
  defineLesson({
    id: 'qty.money.change.count-up',
    skill: 'qty.money.change',
    names: localized(
      'Rückgeld: hochzählen',
      'Rendre la monnaie : compter en avançant',
      'Il resto: contare in avanti',
      'Change: counting up',
      'Returnar daners: dumbrar ensi',
    ),
    cards: (t) => [
      {
        kind: 'explain',
        said: t.say('qty.money.change.lesson.explain', moneyArgs(t, [340, 400, 660, 1000])),
        scene: countUpLine(t, 340, 1000),
      },
      {
        kind: 'example',
        generator: 'qty.money.change.basic',
        level: 1,
        seed: 'lesson',
        data: PAY_3_40,
      },
      {
        kind: 'practice',
        generator: 'qty.money.change.basic',
        level: 0,
        said: t.say('common.your-turn'),
      },
    ],
  }),
  defineLesson({
    id: 'qty.money.change.exchange',
    skill: 'qty.money.change',
    names: localized(
      'Rückgeld: einen Franken wechseln',
      'Rendre la monnaie : changer un franc',
      'Il resto: cambiare un franco',
      'Change: changing one franc',
      'Returnar daners: midar in franc',
    ),
    cards: (t) => [
      {
        kind: 'explain',
        said: t.say('qty.money.change.lesson.exchange'),
        scene: purse([500, 200, 200, 50, 20, 20, 10]),
      },
      {
        kind: 'explain',
        said: t.say('qty.money.change.lesson.exchange-take', moneyArgs(t, [660])),
      },
      {
        kind: 'practice',
        generator: 'qty.money.change.basic',
        level: 1,
        said: t.say('common.your-turn'),
      },
    ],
  }),
  defineLesson({
    id: 'qty.money.convert.columns',
    skill: 'qty.money.convert',
    names: localized(
      'Zwei Ziffern für die Rappen',
      'Deux chiffres pour les centimes',
      'Due cifre per i centesimi',
      'Two digits for the rappen',
      'Duas cifras per ils raps',
    ),
    cards: (t) => [
      {
        kind: 'explain',
        said: t.say('qty.money.convert.lesson.explain', moneyArgs(t, [305])),
        scene: placeTable(t, 305),
      },
      {
        kind: 'example',
        generator: 'qty.money.convert.basic',
        level: 2,
        seed: 'lesson',
        data: THREE_O_FIVE,
      },
      {
        kind: 'practice',
        generator: 'qty.money.convert.basic',
        level: 0,
        said: t.say('common.your-turn'),
      },
    ],
  }),
]
