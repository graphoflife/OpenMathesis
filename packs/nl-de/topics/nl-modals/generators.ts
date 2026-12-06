/**
 * Generators of nl.modals (theory.md sections 3, 6 and 7):
 * - nl.modals.forms.basic: the modal's form in a gap sentence, one fact per
 *   modal and person column. Level 1 chooses among four forms for ik and
 *   hij/zij (`choice`); level 2 types ik, hij/zij and the plural; level 3
 *   types all persons with jij and u (kunt/kan both accepted); level 4 types
 *   the verb of a question (kun je, kunt u, mag ik, zullen we); level 5
 *   chooses the Dutch sentence for German «mögen» or «dürfen» (the false
 *   friend mogen).
 * - nl.modals.sentence.basic: a German sentence built in Dutch (`tiles`), the
 *   infinitive at the end. Level 1 subject, modal, infinitive with one
 *   distractor; level 2 more words in the middle, two distractors; level 3
 *   something else in front, three; level 4 questions and niet, three;
 *   level 5 the sentence typed (`text`).
 * - nl.modals.future.basic: the future with gaan. Level 1 chooses the gaan
 *   form for a gap (`choice`); levels 2–4 build sentences from tiles (subject
 *   first, fronted time word, questions); level 5 types the sentence.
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
  asSentence,
  capital,
  column,
  DUTCH_SUBJECT,
  dutchSentence,
  frameById,
  FRAMES,
  FUTURE_SENTENCES,
  GAAN,
  germanForm,
  germanSentence,
  isQuestion,
  modalById,
  modalForms,
  MODAL_SENTENCES,
  MOGEN_ITEMS,
  mogenById,
  NL,
  sentenceIn,
  subjectWords,
  typedVariants,
  verbAt,
  WORDEN,
  WRONG_GAAN,
  type Column,
  type ModalId,
  type Slot,
  type VerbSentence,
} from './data.ts'

const F = 'nl.modals.forms'
const S = 'nl.modals.sentence'
const Z = 'nl.modals.future'

const nl = (t: Toolkit, words: readonly string[] | string): Said =>
  t.foreign(NL, typeof words === 'string' ? words : words.join(' '))
const text = (s: string): AnswerValue => ({ kind: 'text', text: s })
const tilesValue = (words: readonly string[]): AnswerValue => ({ kind: 'tiles', words })

/** Dutch words the German messages name, marked for the Dutch voice. */
const WORDS: Record<string, string> = {
  ik: 'ik',
  hij: 'hij',
  jij: 'jij',
  u: 'u',
  je: 'je',
  kunnen: 'kunnen',
  moeten: 'moeten',
  willen: 'willen',
  mogen: 'mogen',
  zullen: 'zullen',
  wjz: 'wij, jullie, zij',
  kunJe: 'kun je',
  kuntJe: 'kunt je',
  kuntU: 'kunt u',
}
const dutchWords = (t: Toolkit) =>
  Object.fromEntries(Object.entries(WORDS).map(([k, w]) => [k, nl(t, w)]))

/** The five ik forms, marked for the Dutch voice. */
const ikForms = (t: Toolkit) => ({
  kan: nl(t, 'kan'),
  moet: nl(t, 'moet'),
  wil: nl(t, 'wil'),
  mag: nl(t, 'mag'),
  zal: nl(t, 'zal'),
})

/** Bugs for a choice item: each wrong text that is an option becomes its index. */
function choiceBugs(
  options: readonly string[],
  right: string,
  bugs: readonly { tag: string; text: string }[],
): BugDef[] {
  const out: BugDef[] = []
  for (const b of bugs) {
    const index = options.indexOf(b.text)
    if (
      index >= 0 &&
      b.text !== right &&
      !out.some((o) => o.answer.kind === 'choice' && o.answer.index === index)
    )
      out.push({ tag: b.tag, answer: { kind: 'choice', index } })
  }
  return out
}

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

/** Sentence bugs as tiles (only those the tiles allow) or as typed text. */
function sentenceBugs(
  correct: readonly string[],
  bugs: readonly { tag: string; words: readonly string[] }[],
  tiles: readonly string[] | undefined,
  end: string,
): BugDef[] {
  if (tiles)
    return distinctBugs(
      tilesValue(correct),
      bugs
        .filter((b) => layable(b.words, tiles))
        .map((b) => ({ tag: b.tag, answer: tilesValue(b.words) })),
    )
  return distinctBugs(
    text(asSentence(correct, end)),
    bugs.map((b) => ({ tag: b.tag, answer: text(asSentence(b.words, end)) })),
  )
}

/** The infinitive moved right after the verb, and (verb first) right after the subject. */
function infinitiveEarly(x: VerbSentence): string[][] {
  const words = x.orders[0]!
  const body = words.slice(0, -1)
  const v = verbAt(x)
  const out = [[...body.slice(0, v + 1), x.inf, ...body.slice(v + 1)]]
  if (v > 0 && x.kind !== 'fronted') return out
  const after = v + 1 + x.subject
  if (after < body.length) out.push([...body.slice(0, after), x.inf, ...body.slice(after)])
  return out
}

/** The asked order's first word with a capital, as the tiles show it. */
const asked = (x: VerbSentence) => x.orders[0]!.map((w, i) => (i === 0 ? capital(w) : w))
const tileOrders = (x: VerbSentence) => [asked(x), ...x.orders.slice(1)]

const withTe = (x: VerbSentence) => [...x.orders[0]!.slice(0, -1), 'te', x.inf]
const replaceAt = (words: readonly string[], i: number, w: string) =>
  words.map((x, k) => (k === i ? w : x))
const endOf = (x: VerbSentence) => (x.kind === 'question' ? '?' : '.')

// Forms ------------------------------------------------------------------------------

export interface FormsData {
  /** A gap item: the frame and the slot asked. */
  readonly frame?: string
  readonly slot?: Slot
  /** A mogen/mögen item. */
  readonly mogen?: string
  /** Choice items: the options in display order. */
  readonly options?: readonly string[]
}

interface FormsLevel extends LevelDef {
  readonly slots: readonly Slot[]
  readonly modals: readonly ModalId[]
  readonly choice?: boolean
  /** jij with kunnen or willen: half the items choose «the form with -t» (forms.jij-ik-form). */
  readonly tForm?: boolean
  readonly mogen?: boolean
}

const NOT_ZULLEN: readonly ModalId[] = ['kunnen', 'moeten', 'willen', 'mogen']
const ALL_MODALS: readonly ModalId[] = [...NOT_ZULLEN, 'zullen']
const SG: readonly Slot[] = ['ik', 'ik', 'hij', 'zij']
const SG_PL: readonly Slot[] = ['ik', 'hij', 'zij', 'wij', 'jullie', 'zijPl']
/** All persons of a statement, jij and u twice as often (the t column). */
const ALL_STATEMENT: readonly Slot[] = [...SG_PL, 'jij', 'jij', 'u', 'u']
const QUESTIONS: readonly Slot[] = ['jeInv', 'jeInv', 'uInv', 'ikInv', 'weInv']

const framesFor = (slot: Slot, modals: readonly ModalId[]) =>
  FRAMES.filter((f) => f.slots.includes(slot) && modals.includes(f.modal))

/** The four choice options of level 1: right, infinitive, German form, and +t or +e. */
function formOptions(modal: ModalId, slot: Slot): string[] {
  const m = modalById(modal)
  const out = [m.sg, m.inf, germanForm(m, slot)]
  if (modal !== 'willen') out.push(`${m.sg}t`)
  else if (slot === 'ik') out.push(`${m.sg}e`)
  return out
}

/** jij with a modal that has a form with -t (kunt, wilt) beside the short one. */
const isTForm = (modal: ModalId, slot: Slot) =>
  slot === 'jij' && (modal === 'kunnen' || modal === 'willen')

/** «The form with -t» for jij: the t form, the ik form, the German -st and the infinitive. */
function tFormOptions(modal: ModalId): string[] {
  const m = modalById(modal)
  return [m.jij[0]!, m.sg, `${m.sg}st`, m.inf]
}

/** Every mistake of theory.md section 6 that applies to a slot, as typed text. */
function formMistakes(modal: ModalId, slot: Slot): { tag: string; text: string }[] {
  const m = modalById(modal)
  const col = column(slot)
  const out: { tag: string; text: string }[] = []
  const add = (tag: string, s: string) => out.push({ tag: `${F}.${tag}`, text: s })
  if ((col === 'ik' || col === 'hij' || col === 'ikInv') && modal !== 'willen')
    add('ik-t', `${m.sg}t`)
  if (col === 'ik') add('ik-e', `${m.sg}e`)
  if (col === 'jij' || col === 'jeInv') add('jij-st', `${m.sg}st`)
  if (col !== 'plural' && col !== 'weInv') add('infinitive-singular', m.inf)
  if (col === 'plural' || col === 'weInv') add('plural-singular', m.sg)
  add('german-word', germanForm(m, slot))
  return out
}

/** The rule a slot follows, for hints and steps. */
const RULE: Record<Column, string> = {
  ik: 'sg',
  hij: 'sg',
  ikInv: 'sg',
  jij: 'jij',
  u: 'u',
  uInv: 'u',
  jeInv: 'je-inv',
  plural: 'plural',
  weInv: 'plural',
}

export const formsGenerator = defineGenerator<FormsData, FormsLevel>({
  id: `${F}.basic`,
  skill: F,
  levels: [
    {
      b: -1.2,
      slots: SG,
      modals: NOT_ZULLEN,
      choice: true,
      names: untranslated('ik und hij, auswählen'),
    },
    {
      b: -0.5,
      slots: SG_PL,
      modals: NOT_ZULLEN,
      names: untranslated('ik, hij und Mehrzahl, schreiben'),
    },
    {
      b: 0.1,
      slots: ALL_STATEMENT,
      modals: NOT_ZULLEN,
      tForm: true,
      names: untranslated('Alle Personen, auch jij und u'),
    },
    {
      b: 0.7,
      slots: QUESTIONS,
      modals: ALL_MODALS,
      names: untranslated('Fragen: kun je, mag ik, zullen we'),
    },
    {
      b: 1.3,
      slots: [],
      modals: [],
      mogen: true,
      names: untranslated('mogen heisst dürfen, nicht mögen'),
    },
  ],
  generate(level, rng) {
    if (level.mogen) {
      const item = rng.pick(MOGEN_ITEMS)
      return { mogen: item.id, options: rng.shuffle(item.options) }
    }
    const slot = rng.pick(level.slots)
    const frame = rng.pick(framesFor(slot, level.modals))
    if (level.tForm && isTForm(frame.modal, slot) && rng.chance(0.5))
      return { frame: frame.id, slot, options: rng.shuffle(tFormOptions(frame.modal)) }
    if (!level.choice) return { frame: frame.id, slot }
    return { frame: frame.id, slot, options: rng.shuffle(formOptions(frame.modal, slot)) }
  },
  fact(d) {
    if (d.mogen) return `mogen-moegen.${d.mogen}`
    return `${frameById(d.frame!).modal}.${column(d.slot!)}`
  },
  answer(d) {
    if (d.mogen) {
      const item = mogenById(d.mogen)
      return {
        kind: 'choice',
        count: d.options!.length,
        correct: d.options!.indexOf(item.options[0]!),
      }
    }
    const forms = modalForms(modalById(frameById(d.frame!).modal), d.slot!)
    if (d.options)
      return { kind: 'choice', count: d.options.length, correct: d.options.indexOf(forms[0]!) }
    // Questions start with the verb: capital letter, as the worked solution shows it.
    return { kind: 'text', accept: isQuestion(d.slot!) ? forms.map(capital) : [...forms] }
  },
  bugs(d): readonly BugDef[] {
    if (d.mogen) {
      const item = mogenById(d.mogen)
      if (item.falseFriend === undefined) return []
      const index = d.options!.indexOf(item.options[item.falseFriend]!)
      return [{ tag: `${F}.mogen-moegen`, answer: { kind: 'choice', index } }]
    }
    const frame = frameById(d.frame!)
    const forms = modalForms(modalById(frame.modal), d.slot!)
    if (d.options && d.slot === 'jij')
      // «The form with -t» asked: the short form counts as the ik form here (theory.md section 6).
      return choiceBugs(d.options, forms[0]!, [
        { tag: `${F}.jij-ik-form`, text: modalById(frame.modal).sg },
        ...formMistakes(frame.modal, d.slot),
      ])
    const mistakes = formMistakes(frame.modal, d.slot!).filter((b) => !forms.includes(b.text))
    if (d.options) return choiceBugs(d.options, forms[0]!, mistakes)
    return distinctBugs(
      text(forms[0]!),
      mistakes.map((b) => ({ tag: b.tag, answer: text(b.text) })),
    )
  },
  render(d, t) {
    if (d.mogen) {
      const item = mogenById(d.mogen)
      return {
        ...t.say(`${F}.prompt.mogen`, { german: item.german }),
        input: { kind: 'choice', options: d.options!.map((o) => nl(t, o).text) },
      }
    }
    const frame = frameById(d.frame!)
    const slot = d.slot!
    const subject = DUTCH_SUBJECT[slot]
    const mark =
      slot === 'u' || slot === 'uInv'
        ? t.msg(`${F}.polite`)
        : slot === 'zijPl'
          ? t.msg(`${F}.plural`)
          : ''
    const german = germanSentence(frame, slot, mark)
    const args = { inf: nl(t, frame.modal), german }
    if (d.options) {
      const gap = `${capital(subject)} ___ ${frame.rest}.`
      return {
        ...t.say(slot === 'jij' ? `${F}.prompt.t-form` : `${F}.prompt.choice`, {
          ...dutchWords(t),
          ...args,
          gap: nl(t, gap),
          gapSpoken: nl(t, gap.replace('___', '…')),
        }),
        input: { kind: 'choice', options: d.options.map((o) => nl(t, o).text) },
      }
    }
    if (isQuestion(slot))
      return {
        ...t.say(`${F}.prompt.question`, args),
        input: { kind: 'text', lang: NL, after: nl(t, `${subject} ${frame.rest}?`).text },
      }
    return {
      ...t.say(`${F}.prompt`, args),
      input: {
        kind: 'text',
        lang: NL,
        before: nl(t, capital(subject)).text,
        after: nl(t, `${frame.rest}.`).text,
      },
    }
  },
  hints(d, t) {
    if (d.mogen)
      return [
        t.say(`${F}.hint.mogen1`, { mogen: nl(t, 'mogen') }),
        t.say(`${F}.hint.mogen2`, { houden: nl(t, 'houden van'), lekker: nl(t, 'lekker vinden') }),
      ]
    const frame = frameById(d.frame!)
    const m = modalById(frame.modal)
    const rule = RULE[column(d.slot!)]
    const args = {
      ...dutchWords(t),
      ...ikForms(t),
      inf: nl(t, m.inf),
      sg: nl(t, m.sg),
      kunt: nl(t, 'kunt'),
      kunJe: nl(t, 'kun je'),
      kuntU: nl(t, 'kunt u'),
      ikKan: nl(t, 'ik kan'),
      hijKan: nl(t, 'hij kan'),
      wijKunnen: nl(t, 'wij kunnen'),
    }
    return [t.say(`${F}.hint1.${rule}`, args), t.say(`${F}.hint2.${rule}`, args)]
  },
  feedback(tag, d, t) {
    if (d.mogen) {
      if (tag !== `${F}.mogen-moegen`) return undefined
      return t.say(`${F}.feedback.mogen-moegen`, {
        ...dutchWords(t),
        mogen: nl(t, 'mogen'),
        right: nl(t, mogenById(d.mogen).options[0]!),
      })
    }
    const frame = frameById(d.frame!)
    const m = modalById(frame.modal)
    const forms = modalForms(m, d.slot!)
    const key = tag.slice(F.length + 1)
    return t.say(`${F}.feedback.${key}`, {
      ...dutchWords(t),
      inf: nl(t, m.inf),
      right: nl(t, forms[0]!),
      sg: nl(t, m.sg),
      germanInf: m.german.inf,
    })
  },
  explain(d, t) {
    if (d.mogen) {
      const item = mogenById(d.mogen)
      const steps = [
        t.say(item.falseFriend === undefined ? `${F}.step.duerfen` : `${F}.step.moegen`, {
          ...dutchWords(t),
          mogen: nl(t, 'mogen'),
          houden: nl(t, 'houden van'),
          lekker: nl(t, 'lekker vinden'),
        }),
      ]
      steps.push(t.say(`${F}.step.answer`, { german: item.german, dutch: nl(t, item.options[0]!) }))
      return steps
    }
    const frame = frameById(d.frame!)
    const slot = d.slot!
    const m = modalById(frame.modal)
    const forms = modalForms(m, slot)
    const rule = RULE[column(slot)]
    const args = {
      ...dutchWords(t),
      inf: nl(t, m.inf),
      sg: nl(t, m.sg),
      form: nl(t, forms[0]!),
      pron: nl(t, DUTCH_SUBJECT[slot]),
    }
    const steps = [t.say(`${F}.step.${rule}`, args)]
    if (forms.length > 1 && (slot === 'jij' || slot === 'u'))
      steps.push(t.say(`${F}.step.also`, { other: nl(t, `${DUTCH_SUBJECT[slot]} ${forms[1]!}`) }))
    if (slot === 'jeInv' && forms.length > 1)
      steps.push(t.say(`${F}.step.also`, { other: nl(t, `${forms[1]!} je`) }))
    steps.push(
      t.say(`${F}.step.answer`, {
        german: germanSentence(frame, slot),
        dutch: nl(t, dutchSentence(frame, slot)),
      }),
    )
    return steps
  },
  check(d, level) {
    const problems: string[] = []
    if (level.mogen) {
      if (!d.mogen) problems.push('not a mogen item')
      return problems
    }
    if (!d.frame || !d.slot) return ['no frame']
    const frame = frameById(d.frame)
    if (!level.slots.includes(d.slot)) problems.push(`${d.slot} is not asked at this level`)
    if (!level.modals.includes(frame.modal)) problems.push(`${frame.modal} not at this level`)
    if (!frame.slots.includes(d.slot)) problems.push(`${d.frame} does not read with ${d.slot}`)
    const choice = level.choice || (level.tForm && isTForm(frame.modal, d.slot))
    if (Boolean(d.options) && !choice) problems.push('a choice at a typed level')
    if (level.choice && !d.options) problems.push('typed at a choice level')
    if (d.options && new Set(d.options).size !== d.options.length) problems.push('options repeat')
    return problems
  },
})

// Sentences --------------------------------------------------------------------------

export interface SentenceData {
  readonly sentence: string
  /** The tiles in display order, distractors included; absent when the sentence is typed. */
  readonly tiles?: readonly string[]
}

type Distractor = 'german' | 'te' | 'conj' | 'wrong'

interface SentenceLevel extends LevelDef {
  readonly kinds: readonly VerbSentence['kind'][]
  /** Distractor tiles; empty means the sentence is typed. */
  readonly distractors: readonly Distractor[]
}

const modalSentence = (id: string) => sentenceIn(MODAL_SENTENCES, id)
const sentencesOf = (kinds: readonly VerbSentence['kind'][]) =>
  MODAL_SENTENCES.filter((x) => kinds.includes(x.kind)).map((x) => x.id)

function modalDistractor(x: VerbSentence, kind: Distractor): string {
  switch (kind) {
    case 'german':
      return x.germanVerb
    case 'te':
      return 'te'
    case 'conj':
      return x.conj
    case 'wrong':
      return x.wrongModal!
  }
}

function modalMistakes(x: VerbSentence): { tag: string; words: readonly string[] }[] {
  const words = x.orders[0]!
  const v = verbAt(x)
  const out: { tag: string; words: readonly string[] }[] = [{ tag: `${S}.te`, words: withTe(x) }]
  for (const w of infinitiveEarly(x)) out.push({ tag: `${S}.infinitive-early`, words: w })
  if (x.kind === 'fronted') {
    const front = words.slice(0, v)
    const subject = subjectWords(x)
    const rest = words.slice(v + 1 + x.subject)
    out.push({ tag: `${S}.no-inversion`, words: [...front, ...subject, x.verb, ...rest] })
  }
  out.push({ tag: `${S}.two-conjugated`, words: replaceAt(words, words.length - 1, x.conj) })
  out.push({ tag: `${S}.german-word`, words: replaceAt(words, v, x.germanVerb) })
  return out
}

export const sentenceGenerator = defineGenerator<SentenceData, SentenceLevel>({
  id: `${S}.basic`,
  skill: S,
  levels: [
    {
      b: -1.2,
      kinds: ['short'],
      distractors: ['german'],
      names: untranslated('Subjekt, Modalverb, Infinitiv'),
    },
    {
      b: -0.5,
      kinds: ['middle'],
      distractors: ['german', 'te'],
      names: untranslated('Mehr Wörter in der Mitte'),
    },
    {
      b: 0.1,
      kinds: ['fronted'],
      distractors: ['german', 'te', 'conj'],
      names: untranslated('Etwas anderes vorn'),
    },
    {
      b: 0.7,
      kinds: ['question', 'niet'],
      distractors: ['german', 'conj', 'wrong'],
      names: untranslated('Fragen und niet'),
    },
    {
      b: 1.3,
      kinds: ['short', 'middle', 'fronted', 'question', 'niet'],
      distractors: [],
      names: untranslated('Den Satz schreiben'),
    },
  ],
  generate(level, rng) {
    const x = modalSentence(rng.pick(sentencesOf(level.kinds)))
    if (level.distractors.length === 0) return { sentence: x.id }
    return {
      sentence: x.id,
      tiles: rng.shuffle([...asked(x), ...level.distractors.map((k) => modalDistractor(x, k))]),
    }
  },
  answer(d) {
    const x = modalSentence(d.sentence)
    if (d.tiles) return { kind: 'tiles', tiles: d.tiles, accept: tileOrders(x) }
    return {
      kind: 'text',
      accept: typedVariants(x.orders).map((w) => asSentence(w, endOf(x))),
    }
  },
  bugs(d): readonly BugDef[] {
    const x = modalSentence(d.sentence)
    return sentenceBugs(x.orders[0]!, modalMistakes(x), d.tiles, endOf(x))
  },
  render(d, t) {
    const x = modalSentence(d.sentence)
    if (d.tiles)
      return {
        ...t.say(`${S}.prompt`, { german: x.german }),
        input: { kind: 'tiles', tiles: d.tiles, lang: NL },
      }
    return { ...t.say(`${S}.prompt.text`, { german: x.german }), input: { kind: 'text', lang: NL } }
  },
  hints(d, t) {
    const x = modalSentence(d.sentence)
    const args = { verb: nl(t, x.verb), inf: nl(t, x.inf), te: nl(t, 'te') }
    return [
      t.say(x.kind === 'question' ? `${S}.hint1.question` : `${S}.hint1`, args),
      t.say(`${S}.hint2`, args),
    ]
  },
  feedback(tag, d, t) {
    const x = modalSentence(d.sentence)
    const key = tag.slice(S.length + 1)
    return t.say(`${S}.feedback.${key}`, {
      verb: nl(t, x.verb),
      inf: nl(t, x.inf),
      te: nl(t, 'te'),
      word: x.germanVerb,
      front: nl(t, x.orders[0]!.slice(0, verbAt(x))),
    })
  },
  explain(d, t) {
    const x = modalSentence(d.sentence)
    const words = x.orders[0]!
    const v = verbAt(x)
    const args = {
      verb: nl(t, x.verb),
      inf: nl(t, x.inf),
      subject: nl(t, subjectWords(x)),
      front: nl(t, words.slice(0, v)),
      te: nl(t, 'te'),
    }
    const first =
      x.kind === 'question'
        ? `${S}.step.question`
        : x.kind === 'fronted'
          ? `${S}.step.fronted`
          : `${S}.step.straight`
    const steps = [t.say(first, args), t.say(`${S}.step.end`, args)]
    if (x.kind === 'niet') steps.push(t.say(`${S}.step.niet`, { ...args, niet: nl(t, 'niet') }))
    steps.push(
      t.say(`${S}.step.answer`, { german: x.german, dutch: nl(t, asSentence(words, endOf(x))) }),
    )
    return steps
  },
  check(d, level) {
    const x = modalSentence(d.sentence)
    const problems: string[] = []
    if (!level.kinds.includes(x.kind)) problems.push(`${x.id} is not asked at this level`)
    const extra = d.tiles ? d.tiles.length - x.orders[0]!.length : 0
    if (extra !== level.distractors.length) problems.push(`${extra} distractors`)
    if (d.tiles && new Set(d.tiles.map((w) => w.toLowerCase())).size !== d.tiles.length)
      problems.push('repeated tiles')
    return problems
  },
})

// Future -----------------------------------------------------------------------------

export interface FutureData {
  readonly sentence: string
  /** Tiles levels: the tiles in display order, distractors included. */
  readonly tiles?: readonly string[]
  /** Level 1: the gaan forms to choose from, in display order. */
  readonly options?: readonly string[]
}

type FutureDistractor = 'worden' | 'te' | 'participle' | 'ga-form'

interface FutureLevel extends LevelDef {
  readonly kinds: readonly VerbSentence['kind'][]
  readonly form: 'choice' | 'tiles' | 'text'
  readonly distractors: readonly FutureDistractor[]
}

const futureSentence = (id: string) => sentenceIn(FUTURE_SENTENCES, id)
const futureOf = (kinds: readonly VerbSentence['kind'][]) =>
  FUTURE_SENTENCES.filter((x) => kinds.includes(x.kind)).map((x) => x.id)

function futureDistractor(x: VerbSentence, kind: FutureDistractor): string {
  const p = x.person!
  switch (kind) {
    case 'worden':
      return WORDEN[p]
    case 'te':
      return 'te'
    case 'participle':
      return x.participle!
    case 'ga-form':
      return WRONG_GAAN[p]
  }
}

function futureMistakes(x: VerbSentence): { tag: string; words: readonly string[] }[] {
  const words = x.orders[0]!
  const v = verbAt(x)
  const p = x.person!
  const out: { tag: string; words: readonly string[] }[] = [{ tag: `${Z}.te`, words: withTe(x) }]
  for (const w of infinitiveEarly(x)) out.push({ tag: `${Z}.infinitive-early`, words: w })
  out.push({ tag: `${Z}.worden`, words: replaceAt(words, v, WORDEN[p]) })
  out.push({ tag: `${Z}.participle`, words: replaceAt(words, words.length - 1, x.participle!) })
  out.push({ tag: `${Z}.ga-form`, words: replaceAt(words, v, WRONG_GAAN[p]) })
  return out
}

export const futureGenerator = defineGenerator<FutureData, FutureLevel>({
  id: `${Z}.basic`,
  skill: Z,
  levels: [
    {
      b: -1.2,
      kinds: ['short', 'question'],
      form: 'choice',
      distractors: [],
      names: untranslated('Die Form von gaan wählen'),
    },
    {
      b: -0.5,
      kinds: ['short'],
      form: 'tiles',
      distractors: ['worden', 'te'],
      names: untranslated('Subjekt, gaan, Infinitiv'),
    },
    {
      b: 0.1,
      kinds: ['fronted'],
      form: 'tiles',
      distractors: ['worden', 'te', 'participle'],
      names: untranslated('Eine Zeit vorn'),
    },
    {
      b: 0.7,
      kinds: ['question'],
      form: 'tiles',
      distractors: ['worden', 'ga-form', 'participle'],
      names: untranslated('Fragen'),
    },
    {
      b: 1.3,
      kinds: ['short', 'fronted', 'question'],
      form: 'text',
      distractors: [],
      names: untranslated('Den Satz schreiben'),
    },
  ],
  generate(level, rng) {
    const x = futureSentence(rng.pick(futureOf(level.kinds)))
    const p = x.person!
    if (level.form === 'choice')
      return { sentence: x.id, options: rng.shuffle([GAAN[p], WRONG_GAAN[p], WORDEN[p]]) }
    if (level.form === 'text') return { sentence: x.id }
    return {
      sentence: x.id,
      tiles: rng.shuffle([...asked(x), ...level.distractors.map((k) => futureDistractor(x, k))]),
    }
  },
  answer(d) {
    const x = futureSentence(d.sentence)
    if (d.options)
      return { kind: 'choice', count: d.options.length, correct: d.options.indexOf(x.verb) }
    if (d.tiles) return { kind: 'tiles', tiles: d.tiles, accept: tileOrders(x) }
    return { kind: 'text', accept: typedVariants(x.orders).map((w) => asSentence(w, endOf(x))) }
  },
  bugs(d): readonly BugDef[] {
    const x = futureSentence(d.sentence)
    if (d.options) {
      const p = x.person!
      return choiceBugs(d.options, x.verb, [
        { tag: `${Z}.ga-form`, text: WRONG_GAAN[p] },
        { tag: `${Z}.worden`, text: WORDEN[p] },
      ])
    }
    return sentenceBugs(x.orders[0]!, futureMistakes(x), d.tiles, endOf(x))
  },
  render(d, t) {
    const x = futureSentence(d.sentence)
    if (d.options) {
      const words = x.orders[0]!
      const gap = asSentence(replaceAt(words, verbAt(x), '___'), endOf(x))
      return {
        ...t.say(`${Z}.prompt.choice`, {
          german: x.german,
          gap: nl(t, gap),
          gapSpoken: nl(t, gap.replace('___', '…')),
        }),
        input: { kind: 'choice', options: d.options.map((o) => nl(t, o).text) },
      }
    }
    if (d.tiles)
      return {
        ...t.say(`${Z}.prompt`, { german: x.german }),
        input: { kind: 'tiles', tiles: d.tiles, lang: NL },
      }
    return {
      ...t.say(`${Z}.prompt.text`, { german: x.german, gaan: nl(t, 'gaan') }),
      input: { kind: 'text', lang: NL },
    }
  },
  hints(d, t) {
    const x = futureSentence(d.sentence)
    const args = {
      gaan: nl(t, 'gaan'),
      worden: nl(t, 'worden'),
      verb: nl(t, x.verb),
      inf: nl(t, x.inf),
      ex: nl(t, 'Ik ga koken.'),
      forms: nl(t, 'ik ga, jij gaat, hij gaat, wij gaan'),
      gaJe: nl(t, 'ga je'),
    }
    if (d.options) return [t.say(`${Z}.hint1`, args), t.say(`${Z}.hint2.choice`, args)]
    return [
      t.say(`${Z}.hint1`, args),
      t.say(x.kind === 'question' ? `${Z}.hint2.question` : `${Z}.hint2`, args),
    ]
  },
  feedback(tag, d, t) {
    const x = futureSentence(d.sentence)
    const key = tag.slice(Z.length + 1)
    return t.say(`${Z}.feedback.${key}`, {
      gaan: nl(t, 'gaan'),
      worden: nl(t, 'worden'),
      verb: nl(t, x.verb),
      inf: nl(t, x.inf),
      te: nl(t, 'te'),
      right: nl(
        t,
        verbAt(x) === 0 || x.kind === 'fronted'
          ? [x.verb, ...subjectWords(x)]
          : [...subjectWords(x), x.verb],
      ),
    })
  },
  explain(d, t) {
    const x = futureSentence(d.sentence)
    const words = x.orders[0]!
    const args = {
      gaan: nl(t, 'gaan'),
      worden: nl(t, 'worden'),
      verb: nl(t, x.verb),
      inf: nl(t, x.inf),
      subject: nl(t, subjectWords(x)),
      front: nl(t, words.slice(0, verbAt(x))),
    }
    const first =
      x.kind === 'question'
        ? `${Z}.step.question`
        : x.kind === 'fronted'
          ? `${Z}.step.fronted`
          : `${Z}.step.straight`
    return [
      t.say(`${Z}.step.gaan`, args),
      t.say(first, args),
      t.say(`${Z}.step.answer`, { german: x.german, dutch: nl(t, asSentence(words, endOf(x))) }),
    ]
  },
  check(d, level) {
    const x = futureSentence(d.sentence)
    const problems: string[] = []
    if (!level.kinds.includes(x.kind)) problems.push(`${x.id} is not asked at this level`)
    if ((level.form === 'choice') !== Boolean(d.options)) problems.push('choice and level disagree')
    if ((level.form === 'tiles') !== Boolean(d.tiles)) problems.push('tiles and level disagree')
    if (d.tiles && d.tiles.length - x.orders[0]!.length !== level.distractors.length)
      problems.push('wrong number of distractors')
    if (d.options && new Set(d.options).size !== 3) problems.push('options repeat')
    return problems
  },
})

export const generators = [formsGenerator, sentenceGenerator, futureGenerator]
