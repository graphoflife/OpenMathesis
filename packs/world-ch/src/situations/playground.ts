/**
 * The playground, year 1: Noah at the swing asks for missing numbers to 20
 * (num.missing20): how many more swings, how many children went home, how many
 * were there at the start. Levels and b follow num-add-sub-20.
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

const Q = ' ?'
const EX = ' !'

type MissingForm = 'add' | 'sub' | 'min'
type MissingStage = 'nocross' | 'add' | 'sub' | 'min' | 'mixed'

interface MissingLevel extends LevelDef {
  readonly stage: MissingStage
}

/**
 * add: p + □ = q (swings so far, swings wanted); sub: p − □ = q (children
 * before, children left); min: □ − p = q (children gone, children left).
 */
export interface MissingData {
  readonly form: MissingForm
  readonly p: number
  readonly q: number
}

const missingAnswer = (d: MissingData) =>
  d.form === 'add' ? d.q - d.p : d.form === 'sub' ? d.p - d.q : d.p + d.q

/** The two numbers counted between: from the smaller up to the larger. */
const span = (d: MissingData): [number, number] =>
  d.form === 'add' ? [d.p, d.q] : d.form === 'sub' ? [d.q, d.p] : [d.q, d.p + d.q]

function addForm(rng: { int(a: number, b: number): number }): MissingData {
  const p = rng.int(3, 9)
  return { form: 'add', p, q: p + rng.int(11 - p, 9) }
}

function subForm(rng: { int(a: number, b: number): number }): MissingData {
  const p = rng.int(11, 18)
  return { form: 'sub', p, q: p - rng.int(p - 9, 9) }
}

function minForm(rng: { int(a: number, b: number): number }): MissingData {
  const p = rng.int(2, 9)
  return { form: 'min', p, q: rng.int(11 - p, 9) }
}

export const swingTurns = defineSituation<MissingData, MissingLevel>({
  id: 'village.sit.swing-turns',
  skill: 'num.missing20',
  station: 'village.playground.swing',
  interaction: 'type',
  levels: [
    {
      b: -1.2,
      stage: 'nocross',
      names: localized(
        'Ohne Zehnerübergang, bis 20',
        "Sans passage de la dizaine, jusqu'à 20",
        'Senza passaggio della decina, fino a 20',
        'No crossing, making 20',
        'Senza passar la dieschina, fin 20',
      ),
    },
    {
      b: -0.5,
      stage: 'add',
      names: localized(
        'Ergänzen über die 10',
        'Compléter en passant 10',
        'Completare oltre il 10',
        'Addition across ten',
        'Cumplettar sur il 10',
      ),
    },
    {
      b: 0.1,
      stage: 'sub',
      names: localized(
        'Fehlende Zahl nach minus',
        'Nombre manquant après moins',
        'Numero mancante dopo meno',
        'Missing number after minus',
        'Dumber che manca suenter main',
      ),
    },
    {
      b: 0.7,
      stage: 'min',
      names: localized(
        'Fehlende Startzahl',
        'Nombre de départ manquant',
        'Numero di partenza mancante',
        'Missing start number',
        'Dumber da partenza che manca',
      ),
    },
    {
      b: 1.3,
      stage: 'mixed',
      names: localized('Gemischt', 'Mélangé', 'Misto', 'Mixed', 'Maschadà'),
    },
  ],
  generate(level, rng): MissingData {
    switch (level.stage) {
      case 'nocross': {
        const p = rng.int(11, 17)
        return { form: 'add', p, q: p + rng.int(2, 20 - p) }
      }
      case 'add':
        return addForm(rng)
      case 'sub':
        return subForm(rng)
      case 'min':
        return minForm(rng)
      case 'mixed': {
        const form = rng.pick(['add', 'sub', 'min'] as const)
        return form === 'add' ? addForm(rng) : form === 'sub' ? subForm(rng) : minForm(rng)
      }
    }
  },
  check(d, level) {
    const out: string[] = []
    const x = missingAnswer(d)
    const [lo, hi] = span(d)
    const crosses = lo < 10 && hi > 10
    if (x < 1 || hi > 20) out.push('numbers to 20, a positive answer')
    if (level.stage === 'nocross') {
      if (d.form !== 'add' || lo < 10) out.push('no crossing in this level')
    } else {
      if (!crosses) out.push('the numbers must cross ten')
      if (d.form !== 'min' && x > 9) out.push('the missing number has one digit')
      if (level.stage !== 'mixed' && d.form !== level.stage) out.push('form not in the level')
    }
    return out
  },
  answer: (d) => ({ kind: 'number', value: rat(missingAnswer(d)) }),
  bugs(d) {
    const x = missingAnswer(d)
    if (d.form === 'min') {
      return distinctBugs(numberValue(x), [
        d.p === d.q
          ? undefined
          : { tag: 'num.missing20.minuend-subtracted', answer: numberValue(Math.abs(d.q - d.p)) },
      ])
    }
    return distinctBugs(numberValue(x), [
      { tag: 'num.missing20.added-both', answer: numberValue(d.p + d.q) },
      { tag: 'num.missing20.counts-both-ends', answer: numberValue(x + 1) },
    ])
  },
  render(d, t) {
    return {
      ...t.say(`village.sit.swing-turns.prompt.${d.form}`, { p: d.p, q: d.q }),
      input: { kind: 'number' },
    }
  },
  explain(d, t): Step[] {
    const x = missingAnswer(d)
    const [lo, hi] = span(d)
    const steps: Step[] = []
    if (d.form === 'min') steps.push(t.say('village.sit.swing-turns.step.back', { p: d.p }))
    else if (lo < 10 && hi > 10) {
      steps.push(
        t.say('village.sit.common.span', { from: lo, to: 10, d: 10 - lo }),
        t.say('village.sit.common.span', { from: 10, to: hi, d: hi - 10 }),
        t.say('village.sit.common.join', { eq: E.eq(E.add(n(10 - lo), n(hi - 10)), n(x)) }),
      )
    } else steps.push(t.say('village.sit.common.span', { from: lo, to: hi, d: x }))
    const eq =
      d.form === 'add'
        ? E.eq(E.add(n(d.p), n(x)), n(d.q))
        : d.form === 'sub'
          ? E.eq(E.sub(n(d.p), n(x)), n(d.q))
          : E.eq(E.add(n(d.q), n(d.p)), n(x))
    steps.push(t.say(`village.sit.swing-turns.step.${d.form}`, { eq, x }))
    return steps
  },
  hints(d, t): Said[] {
    if (d.form === 'min') {
      return [
        t.say('village.sit.swing-turns.hint.gone'),
        t.say('village.sit.common.calc', { expr: E.add(n(d.q), n(d.p)) }),
      ]
    }
    const [lo, hi] = span(d)
    return [
      t.say('village.sit.common.count-up', { from: lo, to: hi }),
      lo < 10 && hi > 10
        ? t.say('village.sit.common.to-ten')
        : t.say('village.sit.common.calc', { expr: E.sub(n(hi), n(lo)) }),
    ]
  },
  feedback(tag, _d, t) {
    switch (tag) {
      case 'num.missing20.added-both':
        return t.say('village.sit.swing-turns.feedback.added')
      case 'num.missing20.counts-both-ends':
        return t.say('village.sit.swing-turns.feedback.ends')
      case 'num.missing20.minuend-subtracted':
        return t.say('village.sit.swing-turns.feedback.start')
      default:
        return undefined
    }
  },
})

export const PLAYGROUND_SITUATIONS = [swingTurns]

export const PLAYGROUND_MESSAGES = messages({
  'village.sit.swing-turns.prompt.add': [
    'Noah hat schon {p}-mal geschaukelt. Er will {q}-mal schaukeln. Wie oft darf er noch?',
    `Noah s'est déjà balancé {p} fois. Il veut se balancer {q} fois. Combien de fois encore${Q}`,
    'Noah si è già dondolato {p} volte. Vuole dondolarsi {q} volte. Quante volte ancora?',
    'Noah has already swung {p} times. He wants to swing {q} times. How many more times?',
    'Noah è gia sa gigà {p} giadas. El vul sa gigar {q} giadas. Quantas giadas anc?',
  ],
  'village.sit.swing-turns.prompt.sub': [
    'Auf dem Spielplatz sind {p} Kinder. Einige gehen heim. Jetzt sind noch {q} da. Wie viele sind gegangen?',
    `Il y a {p} enfants sur la place de jeux. Quelques-uns rentrent. Il en reste {q}. Combien sont partis${Q}`,
    'Al parco giochi ci sono {p} bambini. Alcuni vanno a casa. Ora ne restano {q}. Quanti sono andati via?',
    'There are {p} children at the playground. Some go home. Now {q} are left. How many went home?',
    'Sin la plazza da giugar èn {p} uffants. Insaquants van a chasa. Ussa èn anc {q} qua. Quants èn ids?',
  ],
  'village.sit.swing-turns.prompt.min': [
    'Einige Kinder spielen. {p} gehen heim. Jetzt sind noch {q} da. Wie viele waren es am Anfang?',
    `Des enfants jouent. {p} rentrent. Il en reste {q}. Combien étaient-ils au début${Q}`,
    "Alcuni bambini giocano. {p} vanno a casa. Ora ne restano {q}. Quanti erano all'inizio?",
    'Some children are playing. {p} go home. Now {q} are left. How many were there at the start?',
    'Insaquants uffants giogan. {p} van a chasa. Ussa èn anc {q} qua. Quants eran i al cumenzament?',
  ],
  'village.sit.swing-turns.step.back': [
    'Zähl die {p} Kinder, die gegangen sind, wieder dazu.',
    'Rajoute les {p} enfants qui sont partis.',
    'Aggiungi di nuovo i {p} bambini che sono andati via.',
    'Add back the {p} children who went home.',
    "Agiunscha puspè ils {p} uffants ch'èn ids.",
  ],
  'village.sit.swing-turns.step.add': [
    '{eq}. Noah darf noch {x}-mal schaukeln.',
    '{eq}. Noah peut encore se balancer {x} fois.',
    '{eq}. Noah può dondolarsi ancora {x} volte.',
    '{eq}. Noah can swing {x} more times.',
    '{eq}. Noah dastga anc sa gigar {x} giadas.',
  ],
  'village.sit.swing-turns.step.sub': [
    '{eq}. {x} Kinder sind heimgegangen.',
    '{eq}. {x} enfants sont rentrés.',
    '{eq}. {x} bambini sono andati a casa.',
    '{eq}. {x} children went home.',
    '{eq}. {x} uffants èn ids a chasa.',
  ],
  'village.sit.swing-turns.step.min': [
    '{eq}. Am Anfang waren es {x} Kinder.',
    '{eq}. Au début, il y avait {x} enfants.',
    "{eq}. All'inizio c'erano {x} bambini.",
    '{eq}. There were {x} children at the start.',
    '{eq}. Al cumenzament eran i {x} uffants.',
  ],
  'village.sit.swing-turns.hint.gone': [
    'Die Kinder, die gegangen sind, gehören dazu.',
    'Les enfants partis comptent aussi.',
    'Anche i bambini andati via contano.',
    'The children who left count too.',
    "Ils uffants ch'èn ids tutgan era latiers.",
  ],
  'village.sit.swing-turns.feedback.added': [
    'Das ist zu viel. Zähl nur, was fehlt.',
    "C'est trop. Compte seulement ce qui manque.",
    'È troppo. Conta solo quello che manca.',
    'That is too many. Count only what is missing.',
    'Quai è memia. Dumbra mo quai che manca.',
  ],
  'village.sit.swing-turns.feedback.ends': [
    'Fast! Zähl die Schritte, nicht die Zahlen.',
    `Presque${EX} Compte les pas, pas les nombres.`,
    'Quasi! Conta i passi, non i numeri.',
    'Nearly! Count the steps, not the numbers.',
    'Prest! Dumbra ils pass, betg ils dumbers.',
  ],
  'village.sit.swing-turns.feedback.start': [
    'Am Anfang waren es mehr Kinder. Zähl dazu.',
    "Au début, il y avait plus d'enfants. Ajoute.",
    "All'inizio c'erano più bambini. Aggiungi.",
    'There were more children at the start. Add.',
    'Al cumenzament eran i dapli uffants. Agiunscha.',
  ],
})
