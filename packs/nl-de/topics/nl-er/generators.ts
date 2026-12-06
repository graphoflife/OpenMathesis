/**
 * Generators of nl.er (theory.md sections 3, 6 and 7):
 * - nl.er.uses.basic: level 1 chooses er is / er zijn for the gap (`choice`,
 *   against het is and het geeft); level 2 types er + number for a known noun
 *   (`text`, «Ik heb er twee»); level 3 builds existence sentences, questions
 *   and sentences with a time word in front from tiles; level 4 chooses the
 *   right sentence for place, quantity and a definite subject (`choice`);
 *   level 5 types the whole sentence from German.
 * - nl.er.pronominal.basic: level 1 chooses the fused form (erover, ermee);
 *   level 2 types it; level 3 chooses between er- (thing) and a pronoun
 *   (person); level 4 builds the split fixed phrases from tiles (Ik ben er
 *   blij mee); level 5 types thing or person mixed.
 */
import type { AnswerValue } from '@openmathesis/core'
import {
  defineGenerator,
  distinctBugs,
  untranslated,
  type BugDef,
  type LevelDef,
  type Said,
  type Toolkit,
} from '@openmathesis/pack-sdk'
import {
  AMOUNTS,
  amountByNl,
  asSentence,
  DEFINITE,
  erAt,
  EXIST,
  EXIST_MORE,
  EXIST_OTHER,
  existById,
  existOrders,
  finiteAt,
  frameById,
  FRAMES,
  GEVEN,
  NL,
  OTHER_NUMBER,
  PLACE,
  QNOUNS,
  qnounByNl,
  QUANTITY,
  wholeById,
  type ExistSentence,
  type WholeSentence,
} from './data.ts'
import {
  ER_FORMS,
  erForm,
  PERSON,
  personById,
  SPLIT,
  splitById,
  THING,
  thingById,
  type PersonItem,
  type SplitItem,
  type ThingItem,
} from './pronominal.ts'

const U = 'nl.er.uses'
const P = 'nl.er.pronominal'

const nl = (t: Toolkit, words: readonly string[] | string): Said =>
  t.foreign(NL, typeof words === 'string' ? words : words.join(' '))

/** The Dutch words the messages name, marked for the Dutch voice. */
export const common = (t: Toolkit) => ({
  er: nl(t, 'er'),
  het: nl(t, 'het'),
  ze: nl(t, 'ze'),
  daar: nl(t, 'daar'),
  erIs: nl(t, 'er is'),
  erZijn: nl(t, 'er zijn'),
  geeft: nl(t, 'het geeft'),
  geven: nl(t, 'geven'),
  met: nl(t, 'met'),
  mee: nl(t, 'mee'),
  naar: nl(t, 'naar'),
  aan: nl(t, 'aan'),
  definite: nl(t, 'de, het, mijn'),
  indefinite: nl(t, 'een, geen, twee, veel'),
  blijMet: nl(t, 'blij met'),
})
const text = (s: string): AnswerValue => ({ kind: 'text', text: s })
const tilesValue = (words: readonly string[]): AnswerValue => ({ kind: 'tiles', words })
const fill = (s: string, args: Record<string, string>) =>
  s.replace(/\{(\w+)\}/g, (_, k: string) => args[k] ?? '')

/** A message with the common Dutch words as arguments. */
const say = (t: Toolkit, key: string, args: Record<string, Said | string> = {}): Said =>
  t.say(key, { ...common(t), ...args })

/** True when `words` can be laid with `tiles` (each tile once). */
function layable(words: readonly string[], tiles: readonly string[]): boolean {
  const pool = tiles.map((x) => x.toLowerCase())
  for (const w of words) {
    const i = pool.indexOf(w.toLowerCase())
    if (i < 0) return false
    pool.splice(i, 1)
  }
  return true
}

type Mistake = { readonly tag: string; readonly words: readonly string[] }

const without = (words: readonly string[], i: number) => words.filter((_, k) => k !== i)
const replaceAt = (words: readonly string[], i: number, w: string) =>
  words.map((x, k) => (k === i ? w : x))
const insertAt = (words: readonly string[], i: number, w: readonly string[]) => [
  ...words.slice(0, i),
  ...w,
  ...words.slice(i),
]

/** Choice options: the right one first in the data, shuffled by `generate`. */
function choiceBugs(options: readonly string[], wrong: readonly { tag: string; text: string }[]) {
  return wrong
    .filter((w) => options.includes(w.text))
    .map((w): BugDef => ({
      tag: w.tag,
      answer: { kind: 'choice', index: options.indexOf(w.text) },
    }))
}

// nl.er.uses -------------------------------------------------------------------------

const endOf = (x: ExistSentence) => (x.shape === 'question' ? '?' : '.')

/** The existence mistakes of theory.md section 6 that apply to the sentence. */
function existMistakes(x: ExistSentence): Mistake[] {
  const w = x.words
  const e = erAt(x)
  const v = finiteAt(x)
  const finite = w[v]!
  const out: Mistake[] = []
  const add = (tag: string, words: readonly string[]) => out.push({ tag: `${U}.${tag}`, words })
  if (x.shape !== 'fronted') {
    add('omit-er-existence', without(w, e))
    add('het-for-er', replaceAt(w, e, 'het'))
  }
  const geeft = GEVEN[finite]
  if (geeft) {
    const rest = w.slice(Math.max(e, v) + 1)
    if (x.shape === 'straight') add('geven', ['het', geeft, ...rest])
    if (x.shape === 'question') add('geven', [geeft, 'het', ...rest])
    if (x.shape === 'fronted') add('geven', [...w.slice(0, v), geeft, 'het', ...rest])
  }
  add('agreement', replaceAt(w, v, OTHER_NUMBER[finite]!))
  return out
}

/** Place, quantity and definite mistakes (levels 4 and 5). */
function wholeMistakes(x: WholeSentence): Mistake[] {
  const w = x.words
  const out: Mistake[] = []
  const add = (tag: string, words: readonly string[]) => out.push({ tag: `${U}.${tag}`, words })
  const subject = w.slice(0, x.subject)
  const finite = w[x.subject]!
  if (x.use === 'definite') {
    const rest = w.slice(x.subject + 1)
    add('er-with-definite', ['er', finite, ...subject, ...rest])
    add('het-for-er', ['het', finite, ...subject, ...rest])
    return out
  }
  const e = x.er!
  const late = x.late !== undefined ? insertAt(without(w, e), x.late - 1, ['er']) : undefined
  if (x.use === 'place') {
    add('er-first', ['er', finite, ...subject, ...without(w, e).slice(x.subject + 1)])
    if (late) add('er-position', late)
    return out
  }
  const a = x.amount!
  add('omit-er-quantity', without(w, e))
  add('noun-stays', insertAt(w, a + 1, [x.noun!]))
  if (w[a] !== 'geen') add('number-lost', without(w, a))
  add('ze-for-er', replaceAt(w, e, 'ze'))
  if (late) add('er-position', late)
  return out
}

export interface UsesData {
  /** Levels 1, 3, 5 (existence): the sentence id. */
  readonly exist?: string
  /** Levels 4, 5 (place, quantity, definite): the sentence id. */
  readonly whole?: string
  /** Level 2: frame, noun and amount. */
  readonly frame?: string
  readonly noun?: string
  readonly amount?: string
  /** Choice options in display order (levels 1 and 4). */
  readonly options?: readonly string[]
  /** Tiles in display order (level 3). */
  readonly tiles?: readonly string[]
}

interface UsesLevel extends LevelDef {
  readonly form: 'gap' | 'quantity' | 'tiles' | 'choose' | 'text'
}

const isPlural = (finite: string) => finite === 'zijn' || finite.endsWith('en')
const isZijn = (x: ExistSentence) => x.words[1] === 'is' || x.words[1] === 'zijn'
const GAP_SENTENCES = EXIST.filter(isZijn).map((x) => x.id)
const TILE_SENTENCES = [...EXIST, ...EXIST_OTHER, ...EXIST_MORE].map((x) => x.id)
const TYPED_EXIST = [...EXIST, ...EXIST_OTHER].map((x) => x.id)
const CHOOSE = [...PLACE, ...QUANTITY, ...DEFINITE].map((x) => x.id)
const TYPED_WHOLE = [...PLACE, ...QUANTITY].map((x) => x.id)

/** Level 1: the four forms for the gap; the right one first. */
function gapOptions(x: ExistSentence): { right: string; wrong: { tag: string; text: string }[] } {
  const v = x.words[1]!
  return {
    right: `er ${v}`,
    wrong: [
      { tag: `${U}.agreement`, text: `er ${OTHER_NUMBER[v]!}` },
      { tag: `${U}.het-for-er`, text: `het ${v}` },
      { tag: `${U}.geven`, text: 'het geeft' },
    ],
  }
}

/** Typed answers: also with ja/nee in front, and the stressed daar for a place. */
function wholeAccepted(x: WholeSentence): string[] {
  const orders: (readonly string[])[] = [x.words]
  if (x.use === 'place') {
    const e = x.er!
    const rest = without(x.words, e)
    orders.push(replaceAt(x.words, e, 'daar'), [
      'daar',
      x.words[x.subject]!,
      ...x.words.slice(0, x.subject),
      ...rest.slice(x.subject + 1),
    ])
  }
  const out = orders.map((w) => asSentence(w, '.'))
  // A yes/no question may be answered with «Ja,» or «Nee,» in front.
  if (x.context && !x.context.startsWith('Hoeveel')) {
    const word = x.words.includes('geen') || x.words.includes('niet') ? 'Nee' : 'Ja'
    for (const w of orders) out.push(`${word}, ${w.join(' ')}.`, `${word} ${w.join(' ')}.`)
  }
  return out
}

/** Level 4: the right sentence and its wrong versions as text. */
function wholeOptions(x: WholeSentence) {
  const right = asSentence(x.words, '.')
  const wrong = wholeMistakes(x)
    .filter((m) => m.tag !== `${U}.number-lost` && m.tag !== `${U}.ze-for-er`)
    .slice(0, 3)
    .map((m) => ({ tag: m.tag, text: asSentence(m.words, '.') }))
  return { right, wrong }
}

/** The answer of a level-2 item: er + amount. */
const quantityAnswer = (d: UsesData) => `er ${d.amount}`

function quantityBugs(d: UsesData): BugDef[] {
  const a = d.amount!
  return distinctBugs(text(quantityAnswer(d)), [
    { tag: `${U}.omit-er-quantity`, answer: text(a) },
    { tag: `${U}.noun-stays`, answer: text(`er ${a} ${d.noun}`) },
    ...(a !== 'geen' ? [{ tag: `${U}.number-lost`, answer: text('er') }] : []),
    { tag: `${U}.ze-for-er`, answer: text(`ze ${a}`) },
  ])
}

const capitalFirst = (words: readonly string[]) =>
  words.map((w, i) => (i === 0 ? w.charAt(0).toUpperCase() + w.slice(1) : w))

/** The tiles the asked order shows (first word capitalised). */
const askedTiles = (x: ExistSentence) => capitalFirst(x.words)

function existDistractors(x: ExistSentence): string[] {
  const finite = x.words[finiteAt(x)]!
  const out = ['het', OTHER_NUMBER[finite]!]
  if (GEVEN[finite]) out.push(GEVEN[finite])
  return out
}

/** The quantity item's German and Dutch question. */
function quantityTexts(d: UsesData) {
  const frame = frameById(d.frame!)
  const noun = qnounByNl(d.noun!)
  const amount = d.amount === 'geen' ? { nl: 'geen', de: 'keine' } : amountByNl(d.amount!)
  return {
    frame,
    question: fill(frame.q, { n: noun.nl }),
    german: fill(frame.german, { g: noun.de, a: amount.de }),
  }
}

export const usesGenerator = defineGenerator<UsesData, UsesLevel>({
  id: `${U}.basic`,
  skill: U,
  levels: [
    { b: -1.2, form: 'gap', names: untranslated('er is oder er zijn?') },
    { b: -0.5, form: 'quantity', names: untranslated('Ik heb er twee: er und die Zahl') },
    { b: 0.1, form: 'tiles', names: untranslated('Sätze mit er bauen') },
    { b: 0.7, form: 'choose', names: untranslated('Ort, Anzahl oder gar kein er?') },
    { b: 1.3, form: 'text', names: untranslated('Den Satz schreiben') },
  ],
  generate(level, rng) {
    if (level.form === 'gap') {
      const x = existById(rng.pick(GAP_SENTENCES))
      const o = gapOptions(x)
      return { exist: x.id, options: rng.shuffle([o.right, ...o.wrong.map((w) => w.text)]) }
    }
    if (level.form === 'quantity') {
      const frame = rng.pick(FRAMES)
      const noun = rng.pick(QNOUNS.filter((n) => n.kind === frame.kind))
      if (frame.amount) return { frame: frame.id, noun: noun.nl, amount: frame.amount }
      const pool = AMOUNTS.filter((a, i) =>
        frame.words ? true : i < (frame.kind === 'have' ? 4 : 11),
      )
      return { frame: frame.id, noun: noun.nl, amount: rng.pick(pool).nl }
    }
    if (level.form === 'tiles') {
      const x = existById(rng.pick(TILE_SENTENCES))
      return { exist: x.id, tiles: rng.shuffle([...askedTiles(x), ...existDistractors(x)]) }
    }
    if (level.form === 'choose') {
      const x = wholeById(rng.pick(CHOOSE))
      const o = wholeOptions(x)
      return { whole: x.id, options: rng.shuffle([o.right, ...o.wrong.map((w) => w.text)]) }
    }
    // Typed: half existence, half place and quantity.
    if (rng.chance(0.5)) return { exist: rng.pick(TYPED_EXIST) }
    return { whole: rng.pick(TYPED_WHOLE) }
  },
  answer(d) {
    if (d.frame) return { kind: 'text', accept: [quantityAnswer(d)] }
    if (d.exist) {
      const x = existById(d.exist)
      if (d.options)
        return {
          kind: 'choice',
          count: d.options.length,
          correct: d.options.indexOf(gapOptions(x).right),
        }
      const orders = existOrders(x)
      if (d.tiles)
        return { kind: 'tiles', tiles: d.tiles, accept: [askedTiles(x), ...orders.slice(1)] }
      return { kind: 'text', accept: orders.map((w) => asSentence(w, endOf(x))) }
    }
    const x = wholeById(d.whole!)
    if (d.options)
      return {
        kind: 'choice',
        count: d.options.length,
        correct: d.options.indexOf(wholeOptions(x).right),
      }
    return { kind: 'text', accept: wholeAccepted(x) }
  },
  bugs(d): readonly BugDef[] {
    if (d.frame) return quantityBugs(d)
    if (d.exist) {
      const x = existById(d.exist)
      if (d.options) return choiceBugs(d.options, gapOptions(x).wrong)
      const mistakes = existMistakes(x)
      if (d.tiles)
        return distinctBugs(
          tilesValue(askedTiles(x)),
          mistakes
            .filter((m) => layable(m.words, d.tiles!))
            .map((m) => ({ tag: m.tag, answer: tilesValue(m.words) })),
        )
      return distinctBugs(
        text(asSentence(x.words, endOf(x))),
        mistakes.map((m) => ({ tag: m.tag, answer: text(asSentence(m.words, endOf(x))) })),
      )
    }
    const x = wholeById(d.whole!)
    if (d.options) return choiceBugs(d.options, wholeOptions(x).wrong)
    return distinctBugs(
      text(asSentence(x.words, '.')),
      wholeMistakes(x).map((m) => ({ tag: m.tag, answer: text(asSentence(m.words, '.')) })),
    )
  },
  render(d, t) {
    if (d.frame) {
      const q = quantityTexts(d)
      return {
        ...say(t, `${U}.prompt.quantity`, { question: nl(t, q.question), german: q.german }),
        input: {
          kind: 'text',
          lang: NL,
          before: nl(t, q.frame.before).text,
          after: nl(t, q.frame.after ?? '.').text,
        },
      }
    }
    if (d.exist) {
      const x = existById(d.exist)
      if (d.options) {
        const gap = asSentence(['___', ...x.words.slice(2)], '.')
        return {
          ...say(t, `${U}.prompt.gap`, {
            gap: nl(t, gap),
            gapSpoken: nl(t, gap.replace('___', '…')),
            german: x.german,
          }),
          input: {
            kind: 'choice',
            options: d.options.map((o) => nl(t, o.charAt(0).toUpperCase() + o.slice(1)).text),
          },
        }
      }
      if (d.tiles)
        return {
          ...say(t, `${U}.prompt.tiles`, { german: x.german }),
          input: { kind: 'tiles', tiles: d.tiles, lang: NL },
        }
      return {
        ...say(t, `${U}.prompt.text.exist`, { german: x.german, nouns: nl(t, x.nouns ?? '') }),
        input: { kind: 'text', lang: NL },
      }
    }
    const x = wholeById(d.whole!)
    const args = { german: x.german, context: nl(t, x.context ?? '') }
    if (d.options) {
      const key = x.use === 'definite' ? `${U}.prompt.choose.definite` : `${U}.prompt.choose`
      return {
        ...say(t, key, args),
        input: { kind: 'choice', options: d.options.map((o) => nl(t, o).text) },
      }
    }
    return { ...say(t, `${U}.prompt.text.whole`, args), input: { kind: 'text', lang: NL } }
  },
  hints(d, t) {
    const er = nl(t, 'er')
    if (d.frame) {
      const noun = nl(t, d.noun!)
      return [say(t, `${U}.hint1.quantity`, { er }), say(t, `${U}.hint2.quantity`, { er, noun })]
    }
    if (d.exist) {
      const x = existById(d.exist)
      const finite = x.words[finiteAt(x)]!
      return [
        say(t, `${U}.hint1.exist`, { erIs: nl(t, 'er is'), erZijn: nl(t, 'er zijn') }),
        say(t, isPlural(finite) ? `${U}.hint2.plural` : `${U}.hint2.singular`, {
          finite: nl(t, finite),
        }),
      ]
    }
    const x = wholeById(d.whole!)
    if (x.use === 'place')
      return [
        say(t, `${U}.hint1.place`, { er, daar: nl(t, 'daar') }),
        say(t, `${U}.hint2.place`, { er }),
      ]
    if (x.use === 'quantity')
      return [
        say(t, `${U}.hint1.quantity`, { er }),
        say(t, `${U}.hint2.quantity`, { er, noun: nl(t, x.noun!) }),
      ]
    return [say(t, `${U}.hint1.definite`, { er }), say(t, `${U}.hint2.definite`, { er })]
  },
  feedback(tag, _d, t) {
    const key = tag.slice(U.length + 1)
    return say(t, `${U}.feedback.${key}`, {
      er: nl(t, 'er'),
      erIs: nl(t, 'er is'),
      erZijn: nl(t, 'er zijn'),
      het: nl(t, 'het'),
      ze: nl(t, 'ze'),
      daar: nl(t, 'daar'),
      example: nl(t, 'Daar woon ik.'),
    })
  },
  explain(d, t) {
    const er = nl(t, 'er')
    if (d.frame) {
      const q = quantityTexts(d)
      const full = `${q.frame.before} ${quantityAnswer(d)}${q.frame.after ? ` ${q.frame.after}` : '.'}`
      return [
        say(t, `${U}.step.quantity`, { er, noun: nl(t, d.noun!), amount: nl(t, d.amount!) }),
        say(t, `${U}.step.answer`, { dutch: nl(t, full) }),
      ]
    }
    if (d.exist) {
      const x = existById(d.exist)
      const finite = x.words[finiteAt(x)]!
      const subject = x.words
        .slice(Math.max(erAt(x), finiteAt(x)) + 1, x.words.length - x.place)
        .join(' ')
      const steps: Said[] = [
        say(t, `${U}.step.exist`, { er, finite: nl(t, finite), subject: nl(t, subject) }),
      ]
      if (x.shape === 'question')
        steps.push(say(t, `${U}.step.question`, { er, finite: nl(t, finite) }))
      if (x.shape === 'fronted')
        steps.push(say(t, `${U}.step.fronted`, { er, finite: nl(t, finite) }))
      steps.push(
        say(t, `${U}.step.answer.german`, {
          german: x.german,
          dutch: nl(t, asSentence(x.words, endOf(x))),
        }),
      )
      return steps
    }
    const x = wholeById(d.whole!)
    const dutch = nl(t, asSentence(x.words, '.'))
    const key =
      x.use === 'place'
        ? `${U}.step.place`
        : x.use === 'quantity'
          ? `${U}.step.quantity`
          : `${U}.step.definite`
    return [
      say(t, key, {
        er,
        noun: nl(t, x.noun ?? ''),
        amount: nl(t, x.amount !== undefined ? x.words[x.amount]! : ''),
        subject: nl(t, x.words.slice(0, x.subject).join(' ')),
      }),
      say(t, `${U}.step.answer.german`, { german: x.german, dutch }),
    ]
  },
  check(d, level) {
    const problems: string[] = []
    const want: Record<UsesLevel['form'], boolean> = {
      gap: Boolean(d.exist && d.options),
      quantity: Boolean(d.frame),
      tiles: Boolean(d.exist && d.tiles),
      choose: Boolean(d.whole && d.options),
      text: Boolean((d.exist || d.whole) && !d.options && !d.tiles),
    }
    if (!want[level.form]) problems.push(`data does not fit the level ${level.form}`)
    if (d.options && new Set(d.options).size !== d.options.length) problems.push('repeated options')
    if (d.options && (d.options.length < 2 || d.options.length > 4)) problems.push('2–4 options')
    if (level.form === 'gap' && d.exist && !isZijn(existById(d.exist)))
      problems.push('not er is/zijn')
    return problems
  },
})

// nl.er.pronominal --------------------------------------------------------------------

export interface PronominalData {
  /** Thing item (levels 1, 2, 3, 5). */
  readonly thing?: string
  /** Person item (levels 3, 5). */
  readonly person?: string
  /** Split fixed phrase (level 4). */
  readonly split?: string
  readonly options?: readonly string[]
  /** Level 3: the options contrast thing and person. */
  readonly who?: boolean
  readonly tiles?: readonly string[]
}

interface PronominalLevel extends LevelDef {
  readonly form: 'choose' | 'type' | 'who' | 'split' | 'mixed'
}

/** The typed and chosen thing mistakes of theory.md section 6. */
function thingMistakes(x: ThingItem): { tag: string; text: string }[] {
  const part = x.prep === 'met' ? 'mee' : x.prep
  const out: { tag: string; text: string }[] = []
  const add = (tag: string, s: string) => out.push({ tag: `${P}.${tag}`, text: s })
  add('met-het', `${x.prep} het`)
  if (x.prep === 'met') add('met-spelling', 'ermet')
  add('split-wrong', `${x.prep} er`)
  add('prep-er-order', `${part}er`)
  if (part === 'mee') add('prep-er-order', 'meeër')
  add('german-da', `der${part}`)
  add('separate', `er ${part}`)
  if (x.pronoun && x.pronoun !== 'het') add('thing-pronoun', `${x.prep} ${x.pronoun}`)
  if (x.prep === 'naar' || x.prep === 'aan') add('naar', x.prep === 'naar' ? 'eraan' : 'ernaar')
  add('wrong-prep', x.wrong)
  for (const f of ER_FORMS) add('wrong-prep', f)
  return out
}

function personMistakes(x: PersonItem): { tag: string; text: string }[] {
  return [{ tag: `${P}.person`, text: erForm(x.prep) }]
}

const personAccept = (x: PersonItem) =>
  x.pronoun === 'hen' ? [`${x.prep} hen`, `${x.prep} ze`] : [`${x.prep} ${x.pronoun}`]

/** Choice options (right first) for the thing and person items. */
function pronominalOptions(d: PronominalData) {
  if (d.person) {
    const x = personById(d.person)
    return {
      right: personAccept(x)[0]!,
      wrong: [
        { tag: `${P}.person`, text: erForm(x.prep) },
        { tag: '', text: `${x.prep} het` },
      ],
    }
  }
  const x = thingById(d.thing!)
  const m = thingMistakes(x)
  const pick = (tag: string) => m.find((b) => b.tag === `${P}.${tag}`)
  if (d.who)
    return {
      right: erForm(x.prep),
      wrong: [pick('thing-pronoun') ?? pick('wrong-prep')!, pick('met-het')!],
    }
  return {
    right: erForm(x.prep),
    wrong: [
      pick('met-het')!,
      { tag: `${P}.wrong-prep`, text: x.wrong },
      pick('met-spelling') ?? pick('split-wrong')!,
    ],
  }
}

function splitMistakes(x: SplitItem): Mistake[] {
  const w = x.words
  const e = w.indexOf('er')
  const p = w.lastIndexOf(x.part)
  const out: Mistake[] = []
  const add = (tag: string, words: readonly string[]) => out.push({ tag: `${P}.${tag}`, words })
  add('er-missing', without(w, e))
  add('met-het', [...without(w, e).filter((_, k) => k !== p - 1), x.prep, 'het'])
  if (x.prep !== x.part) add('met-spelling', replaceAt(w, p, x.prep))
  add('german-da', replaceAt(w, e, 'dar'))
  add('split-wrong', insertAt(without(w, e), p, ['er']))
  return out
}

const splitDistractors = (x: SplitItem) => (x.prep !== x.part ? [x.prep, 'het'] : ['het', 'dar'])

const THINGS = THING.map((x) => x.id)
const PERSONS = PERSON.map((x) => x.id)
const SPLITS = SPLIT.map((x) => x.id)

export const pronominalGenerator = defineGenerator<PronominalData, PronominalLevel>({
  id: `${P}.basic`,
  skill: P,
  levels: [
    { b: -1.2, form: 'choose', names: untranslated('Welche er-Form passt?') },
    { b: -0.5, form: 'type', names: untranslated('erover, ermee schreiben') },
    { b: 0.1, form: 'who', names: untranslated('Sache oder Person?') },
    { b: 0.7, form: 'split', names: untranslated('Ik ben er blij mee: getrennt') },
    { b: 1.3, form: 'mixed', names: untranslated('Sache oder Person schreiben') },
  ],
  generate(level, rng) {
    if (level.form === 'split') {
      const x = splitById(rng.pick(SPLITS))
      return { split: x.id, tiles: rng.shuffle([...capitalFirst(x.words), ...splitDistractors(x)]) }
    }
    const person = (level.form === 'who' || level.form === 'mixed') && rng.chance(0.5)
    const d: PronominalData = person ? { person: rng.pick(PERSONS) } : { thing: rng.pick(THINGS) }
    if (level.form === 'type' || level.form === 'mixed') return d
    const asked = level.form === 'who' ? { ...d, who: true } : d
    const o = pronominalOptions(asked)
    return { ...asked, options: rng.shuffle([o.right, ...o.wrong.map((w) => w.text)]) }
  },
  answer(d) {
    if (d.split) {
      const x = splitById(d.split)
      return { kind: 'tiles', tiles: d.tiles!, accept: [capitalFirst(x.words)] }
    }
    if (d.options) {
      const o = pronominalOptions(d)
      return { kind: 'choice', count: d.options.length, correct: d.options.indexOf(o.right) }
    }
    if (d.person) return { kind: 'text', accept: personAccept(personById(d.person)) }
    const x = thingById(d.thing!)
    return { kind: 'text', accept: [erForm(x.prep), `daar${erForm(x.prep).slice(2)}`] }
  },
  bugs(d): readonly BugDef[] {
    if (d.split) {
      const x = splitById(d.split)
      return distinctBugs(
        tilesValue(capitalFirst(x.words)),
        splitMistakes(x)
          .filter((m) => layable(m.words, d.tiles!))
          .map((m) => ({ tag: m.tag, answer: tilesValue(m.words) })),
      )
    }
    if (d.options) {
      return choiceBugs(
        d.options,
        pronominalOptions(d).wrong.filter((w) => w.tag !== ''),
      )
    }
    if (d.person) {
      const x = personById(d.person)
      return distinctBugs(
        text(personAccept(x)[0]!),
        personMistakes(x).map((m) => ({ tag: m.tag, answer: text(m.text) })),
      )
    }
    const x = thingById(d.thing!)
    return distinctBugs(
      text(erForm(x.prep)),
      thingMistakes(x).map((m) => ({ tag: m.tag, answer: text(m.text) })),
    )
  },
  render(d, t) {
    if (d.split) {
      const x = splitById(d.split)
      return {
        ...say(t, `${P}.prompt.split`, { full: nl(t, x.full), german: x.german }),
        input: { kind: 'tiles', tiles: d.tiles!, lang: NL },
      }
    }
    const x = d.person ? personById(d.person) : thingById(d.thing!)
    const args = {
      full: nl(t, `${x.subject} ${x.prep} ${x.object}.`),
      object: nl(t, x.object),
      german: x.german,
    }
    const input = d.options
      ? { kind: 'choice' as const, options: d.options.map((o) => nl(t, o).text) }
      : {
          kind: 'text' as const,
          lang: NL,
          before: nl(t, x.subject).text,
          after: nl(t, '.').text,
        }
    return { ...say(t, d.options ? `${P}.prompt.choice` : `${P}.prompt.text`, args), input }
  },
  hints(d, t) {
    if (d.split) {
      const x = splitById(d.split)
      return [
        say(t, `${P}.hint1.split`, { er: nl(t, 'er') }),
        say(t, `${P}.hint2.split`, { er: nl(t, 'er'), part: nl(t, x.part), prep: nl(t, x.prep) }),
      ]
    }
    const x = d.person ? personById(d.person) : thingById(d.thing!)
    return [
      say(t, `${P}.hint1`, { er: nl(t, 'er'), hem: nl(t, `${x.prep} hem`) }),
      d.person
        ? say(t, `${P}.hint2.person`, {
            object: nl(t, x.object),
            prep: nl(t, x.prep),
            pronouns: nl(t, 'hem, haar, hen'),
          })
        : say(t, x.prep === 'met' ? `${P}.hint2.met` : `${P}.hint2`, {
            prep: nl(t, x.prep),
            form: nl(t, erForm(x.prep)),
            mee: nl(t, 'mee'),
          }),
    ]
  },
  feedback(tag, d, t) {
    const key = tag.slice(P.length + 1)
    const x = d.split ? splitById(d.split) : d.person ? personById(d.person) : thingById(d.thing!)
    const subject = 'subject' in x ? x.subject : ''
    const pronoun = d.person ? personById(d.person).pronoun : 'hem'
    return say(t, `${P}.feedback.${key}`, {
      prep: nl(t, x.prep),
      form: nl(t, erForm(x.prep)),
      er: nl(t, 'er'),
      daar: nl(t, `daar${erForm(x.prep).slice(2)}`),
      person: nl(t, `${x.prep} ${pronoun}`),
      verb: nl(t, `${subject} ${x.prep}`.trim()),
      mee: nl(t, 'mee'),
    })
  },
  explain(d, t) {
    if (d.split) {
      const x = splitById(d.split)
      return [
        say(t, `${P}.step.split`, { full: nl(t, x.full), er: nl(t, 'er'), part: nl(t, x.part) }),
        say(t, `${P}.step.answer`, { german: x.german, dutch: nl(t, asSentence(x.words, '.')) }),
      ]
    }
    if (d.person) {
      const x = personById(d.person)
      return [
        say(t, `${P}.step.person`, {
          object: nl(t, x.object),
          person: nl(t, `${x.prep} ${x.pronoun}`),
        }),
        say(t, `${P}.step.answer`, {
          german: x.german,
          dutch: nl(t, `${x.subject} ${x.prep} ${x.pronoun}.`),
        }),
      ]
    }
    const x = thingById(d.thing!)
    const steps: Said[] = [
      say(t, `${P}.step.thing`, { object: nl(t, x.object), er: nl(t, 'er'), prep: nl(t, x.prep) }),
    ]
    if (x.prep === 'met')
      steps.push(say(t, `${P}.step.met`, { met: nl(t, 'met'), mee: nl(t, 'mee') }))
    steps.push(
      say(t, `${P}.step.answer`, {
        german: x.german,
        dutch: nl(t, `${x.subject} ${erForm(x.prep)}.`),
      }),
    )
    return steps
  },
  check(d, level) {
    const problems: string[] = []
    if ((level.form === 'split') !== Boolean(d.split)) problems.push('split and level disagree')
    if ((level.form === 'choose' || level.form === 'who') !== Boolean(d.options))
      problems.push('choice and level disagree')
    if ((level.form === 'choose' || level.form === 'type') && d.person)
      problems.push('no person here')
    if ((level.form === 'who') !== Boolean(d.who)) problems.push('who and level disagree')
    if (d.options && new Set(d.options).size !== d.options.length) problems.push('repeated options')
    return problems
  },
})

export const generators = [usesGenerator, pronominalGenerator]
