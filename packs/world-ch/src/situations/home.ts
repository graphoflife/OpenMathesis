/**
 * Home, year 1: Grosi in the kitchen needs eggs in the bowl, the student puts
 * the missing ones in (num.bonds10; levels from num-add-sub-20).
 */
import { E, rat } from '@openmathesis/core'
import {
  distinctBugs,
  localized,
  numberValue,
  type LevelDef,
  type Said,
  type Step,
} from '@openmathesis/pack-sdk'
import { defineSituation } from '@openmathesis/world'
import { messages } from '../text.ts'
import { n } from './shared.ts'

interface BondLevel extends LevelDef {
  readonly wholes: readonly number[]
}

export interface BondData {
  /** Eggs Grosi needs. */
  readonly w: number
  /** Eggs already in the bowl. */
  readonly g: number
}

export const kitchenEggs = defineSituation<BondData, BondLevel>({
  id: 'village.sit.kitchen-eggs',
  skill: 'num.bonds10',
  station: 'village.home.kitchen',
  interaction: 'pick',
  thing: 'village.item.egg',
  levels: [
    {
      b: -1,
      wholes: [10],
      names: localized(
        'Partner der 10',
        'Les compléments à 10',
        'Le coppie del 10',
        'Partners of ten',
        'Ils partenaris dal 10',
      ),
    },
    {
      b: -0.5,
      wholes: [3, 4, 5, 6],
      names: localized(
        'Zahlen bis 6 zerlegen',
        "Décomposer les nombres jusqu'à 6",
        'Scomporre i numeri fino a 6',
        'Splitting numbers up to 6',
        'Decumponer ils dumbers fin 6',
      ),
    },
    {
      b: 0,
      wholes: [7, 8, 9],
      names: localized(
        'Zahlen von 7 bis 9 zerlegen',
        'Décomposer les nombres de 7 à 9',
        'Scomporre i numeri da 7 a 9',
        'Splitting numbers from 7 to 9',
        'Decumponer ils dumbers da 7 fin 9',
      ),
    },
  ],
  generate(level, rng): BondData {
    const w = rng.pick(level.wholes)
    return { w, g: rng.int(1, w - 1) }
  },
  check(d, level) {
    const out: string[] = []
    if (!level.wholes.includes(d.w)) out.push('number not in the level')
    if (d.g < 1 || d.g >= d.w) out.push('part must be between 1 and the number')
    return out
  },
  fact: (d) => `${d.w}=${Math.min(d.g, d.w - d.g)}+${Math.max(d.g, d.w - d.g)}`,
  answer: (d) => ({ kind: 'number', value: rat(d.w - d.g) }),
  bugs(d) {
    return distinctBugs(numberValue(d.w - d.g), [
      { tag: 'num.bonds10.adds-given-numbers', answer: numberValue(d.w + d.g) },
      { tag: 'num.bonds10.part-given', answer: numberValue(d.g) },
    ])
  },
  render(d, t) {
    return {
      ...t.say('village.sit.kitchen-eggs.prompt', { w: d.w, g: d.g }),
      input: { kind: 'number' },
    }
  },
  explain(d, t): Step[] {
    const x = d.w - d.g
    return [
      t.say('village.sit.common.span', { from: d.g, to: d.w, d: x }),
      t.say('village.sit.kitchen-eggs.step.done', { eq: E.eq(E.add(n(d.g), n(x)), n(d.w)), x }),
    ]
  },
  hints(d, t): Said[] {
    return [
      t.say('village.sit.common.count-up', { from: d.g, to: d.w }),
      t.say('village.sit.kitchen-eggs.hint.fingers', { w: d.w, g: d.g }),
    ]
  },
  feedback(tag, d, t) {
    switch (tag) {
      case 'num.bonds10.adds-given-numbers':
        return t.say('village.sit.kitchen-eggs.feedback.adds', { w: d.w })
      case 'num.bonds10.part-given':
        return t.say('village.sit.kitchen-eggs.feedback.given', { w: d.w })
      default:
        return undefined
    }
  },
})

export const HOME_SITUATIONS = [kitchenEggs]

export const HOME_MESSAGES = messages({
  'village.sit.kitchen-eggs.prompt': [
    'Grosi braucht {w} Eier. {g, plural, one {# Ei ist} other {# Eier sind}} schon in der Schüssel. Leg die fehlenden dazu.',
    'Mamie a besoin de {w} œufs. {g, plural, one {# œuf est} other {# œufs sont}} déjà dans le bol. Ajoute ceux qui manquent.',
    'La nonna ha bisogno di {w} uova. {g, plural, one {# uovo è} other {# uova sono}} già nella ciotola. Aggiungi quelle che mancano.',
    'Grandma needs {w} eggs. {g, plural, one {# egg is} other {# eggs are}} already in the bowl. Add the missing ones.',
    'La tatta dovra {w} ovs. {g, plural, one {# ov è} other {# ovs èn}} gia en la scadella. Metta vitiers quels che mancan.',
  ],
  'village.sit.kitchen-eggs.step.done': [
    '{eq}. Es {x, plural, one {fehlt # Ei} other {fehlen # Eier}}.',
    '{eq}. Il manque {x, plural, one {# œuf} other {# œufs}}.',
    '{eq}. {x, plural, one {Manca # uovo} other {Mancano # uova}}.',
    '{eq}. {x, plural, one {# egg is} other {# eggs are}} missing.',
    '{eq}. I {x, plural, one {manca # ov} other {mancan # ovs}}.',
  ],
  'village.sit.kitchen-eggs.hint.fingers': [
    'Zeig {w} Finger. Klapp {g} weg.',
    'Montre {w} doigts. Replie-en {g}.',
    'Mostra {w} dita. Abbassane {g}.',
    'Show {w} fingers. Fold down {g}.',
    'Mussa {w} dets. Plaja {g} davent.',
  ],
  'village.sit.kitchen-eggs.feedback.adds': [
    'Das sind zu viele. Am Schluss sind es {w} Eier.',
    "C'est trop. À la fin, il y a {w} œufs.",
    'Sono troppe. Alla fine sono {w} uova.',
    'That is too many. In the end there are {w} eggs.',
    'Quai èn memia. A la fin èn i {w} ovs.',
  ],
  'village.sit.kitchen-eggs.feedback.given': [
    'Diese Eier sind schon da. Wie viele fehlen bis {w}?',
    "Ces œufs sont déjà là. Combien en manque-t-il jusqu'à {w} ?",
    'Queste uova ci sono già. Quante ne mancano fino a {w}?',
    'Those eggs are already there. How many more make {w}?',
    'Quels ovs èn gia qua. Quants mancan fin {w}?',
  ],
})
