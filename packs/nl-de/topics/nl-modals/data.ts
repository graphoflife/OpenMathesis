/**
 * The modal verbs, frames and sentences of nl.modals (theory.md sections 1, 6
 * and 7). Tiles are lowercase except names, so the capital letter does not give
 * away the first word. Netherlands Dutch; unreviewed by a native speaker (gate
 * in PLAN.md phase 15).
 */

/** The voice and language of the pack's Dutch words. */
export const NL = 'nl-NL'

export const capital = (s: string) => s.charAt(0).toUpperCase() + s.slice(1)

/** Words as a sentence: first letter capital, `end` appended. */
export const asSentence = (words: readonly string[], end: string) => capital(words.join(' ')) + end

// Forms (nl.modals.forms) ------------------------------------------------------------

/**
 * The slot an item asks: a person in a statement, or an inverted question
 * (`jeInv`: «Kun je …?», `uInv`: «Kunt u …?», `ikInv`: «Mag ik …?», `weInv`:
 * «Zullen we …?»).
 */
export type Slot =
  | 'ik'
  | 'jij'
  | 'u'
  | 'hij'
  | 'zij'
  | 'wij'
  | 'jullie'
  | 'zijPl'
  | 'jeInv'
  | 'uInv'
  | 'ikInv'
  | 'weInv'

export type ModalId = 'kunnen' | 'moeten' | 'willen' | 'mogen' | 'zullen'

export interface Modal {
  readonly inf: ModalId
  /** ik and hij/zij/het. */
  readonly sg: string
  /** jij in a statement: accepted forms, the one with -t first. */
  readonly jij: readonly string[]
  /** u (statement and question): accepted forms, the one with -t first. */
  readonly u: readonly string[]
  /** je after the verb: accepted forms, the standard one first. */
  readonly jeInv: readonly string[]
  /** The German verb and its forms for ich, du, er, wir, ihr. */
  readonly german: {
    readonly inf: string
    readonly ich: string
    readonly du: string
    readonly wir: string
    readonly ihr: string
  }
}

export const MODALS: readonly Modal[] = [
  {
    inf: 'kunnen',
    sg: 'kan',
    jij: ['kunt', 'kan'],
    u: ['kunt', 'kan'],
    jeInv: ['kun', 'kan'],
    german: { inf: 'können', ich: 'kann', du: 'kannst', wir: 'können', ihr: 'könnt' },
  },
  {
    inf: 'moeten',
    sg: 'moet',
    jij: ['moet'],
    u: ['moet'],
    jeInv: ['moet'],
    german: { inf: 'müssen', ich: 'muss', du: 'musst', wir: 'müssen', ihr: 'müsst' },
  },
  {
    inf: 'willen',
    sg: 'wil',
    jij: ['wilt', 'wil'],
    u: ['wilt', 'wil'],
    jeInv: ['wil'],
    german: { inf: 'wollen', ich: 'will', du: 'willst', wir: 'wollen', ihr: 'wollt' },
  },
  {
    inf: 'mogen',
    sg: 'mag',
    jij: ['mag'],
    u: ['mag'],
    jeInv: ['mag'],
    german: { inf: 'dürfen', ich: 'darf', du: 'darfst', wir: 'dürfen', ihr: 'dürft' },
  },
  {
    inf: 'zullen',
    sg: 'zal',
    jij: ['zult', 'zal'],
    u: ['zult', 'zal'],
    jeInv: ['zul', 'zal'],
    german: { inf: 'sollen', ich: 'soll', du: 'sollst', wir: 'sollen', ihr: 'sollt' },
  },
]

export const modalById = (id: string): Modal => {
  const m = MODALS.find((x) => x.inf === id)
  if (!m) throw new Error(`unknown modal ${id}`)
  return m
}

/** The column of the table a slot belongs to; also the fact key's second half. */
export type Column = 'ik' | 'hij' | 'jij' | 'u' | 'plural' | 'jeInv' | 'uInv' | 'ikInv' | 'weInv'

export function column(slot: Slot): Column {
  switch (slot) {
    case 'zij':
      return 'hij'
    case 'wij':
    case 'jullie':
    case 'zijPl':
      return 'plural'
    default:
      return slot
  }
}

/** The accepted forms of a modal in a slot, the main one first. */
export function modalForms(m: Modal, slot: Slot): readonly string[] {
  switch (column(slot)) {
    case 'ik':
    case 'hij':
    case 'ikInv':
      return [m.sg]
    case 'jij':
      return m.jij
    case 'u':
    case 'uInv':
      return m.u
    case 'jeInv':
      return m.jeInv
    case 'plural':
    case 'weInv':
      return [m.inf]
  }
}

/** The German form of the modal for the slot's person. */
export function germanForm(m: Modal, slot: Slot): string {
  switch (slot) {
    case 'ik':
    case 'ikInv':
    case 'hij':
    case 'zij':
      return m.german.ich
    case 'jij':
    case 'jeInv':
      return m.german.du
    case 'jullie':
      return m.german.ihr
    default:
      return m.german.wir
  }
}

/** The Dutch subject word of a slot (lowercase). */
export const DUTCH_SUBJECT: Record<Slot, string> = {
  ik: 'ik',
  jij: 'jij',
  u: 'u',
  hij: 'hij',
  zij: 'zij',
  wij: 'wij',
  jullie: 'jullie',
  zijPl: 'zij',
  jeInv: 'je',
  uInv: 'u',
  ikInv: 'ik',
  weInv: 'we',
}

const GERMAN_SUBJECT: Record<Slot, string> = {
  ik: 'ich',
  jij: 'du',
  u: 'Sie',
  hij: 'er',
  zij: 'sie',
  wij: 'wir',
  jullie: 'ihr',
  zijPl: 'sie',
  jeInv: 'du',
  uInv: 'Sie',
  ikInv: 'ich',
  weInv: 'wir',
}

export const isQuestion = (slot: Slot) =>
  slot === 'jeInv' || slot === 'uInv' || slot === 'ikInv' || slot === 'weInv'

/**
 * A gap sentence: the modal's complement after the verb (and the subject), in
 * Dutch and German. `slots` are the persons it reads naturally with.
 */
export interface Frame {
  readonly id: string
  readonly modal: ModalId
  readonly rest: string
  readonly german: string
  readonly slots: readonly Slot[]
}

const STATEMENT: readonly Slot[] = ['ik', 'jij', 'u', 'hij', 'zij', 'wij', 'jullie', 'zijPl']
const ALL_BUT_WE: readonly Slot[] = [...STATEMENT, 'jeInv', 'uInv', 'ikInv']

export const FRAMES: readonly Frame[] = [
  {
    id: 'zwemmen',
    modal: 'kunnen',
    rest: 'goed zwemmen',
    german: 'gut schwimmen',
    slots: ALL_BUT_WE,
  },
  {
    id: 'wachten',
    modal: 'kunnen',
    rest: 'hier wachten',
    german: 'hier warten',
    slots: ALL_BUT_WE,
  },
  {
    id: 'helpen',
    modal: 'kunnen',
    rest: 'morgen helpen',
    german: 'morgen helfen',
    slots: ALL_BUT_WE,
  },
  { id: 'komen', modal: 'kunnen', rest: 'niet komen', german: 'nicht kommen', slots: STATEMENT },
  {
    id: 'werken',
    modal: 'moeten',
    rest: 'vandaag werken',
    german: 'heute arbeiten',
    slots: ALL_BUT_WE,
  },
  {
    id: 'naar-huis',
    modal: 'moeten',
    rest: 'naar huis gaan',
    german: 'nach Hause gehen',
    slots: ALL_BUT_WE,
  },
  { id: 'leren', modal: 'moeten', rest: 'veel leren', german: 'viel lernen', slots: STATEMENT },
  {
    id: 'koffie',
    modal: 'willen',
    rest: 'koffie drinken',
    german: 'Kaffee trinken',
    slots: [...STATEMENT, 'jeInv', 'uInv'],
  },
  {
    id: 'pizza',
    modal: 'willen',
    rest: 'pizza eten',
    german: 'Pizza essen',
    slots: [...STATEMENT, 'jeInv', 'uInv'],
  },
  {
    id: 'utrecht',
    modal: 'willen',
    rest: 'in Utrecht wonen',
    german: 'in Utrecht wohnen',
    slots: [...STATEMENT, 'jeInv', 'uInv'],
  },
  {
    id: 'parkeren',
    modal: 'mogen',
    rest: 'hier parkeren',
    german: 'hier parken',
    slots: ALL_BUT_WE,
  },
  { id: 'roken', modal: 'mogen', rest: 'niet roken', german: 'nicht rauchen', slots: STATEMENT },
  { id: 'blijven', modal: 'mogen', rest: 'blijven', german: 'bleiben', slots: ALL_BUT_WE },
  {
    id: 'buiten',
    modal: 'mogen',
    rest: 'buiten spelen',
    german: 'draussen spielen',
    slots: STATEMENT,
  },
  // zullen only for offers and suggestions (theory.md section 1): Zal ik …? Zullen we …?
  {
    id: 'deur',
    modal: 'zullen',
    rest: 'de deur dichtdoen',
    german: 'die Tür zumachen',
    slots: ['ikInv'],
  },
  { id: 'help', modal: 'zullen', rest: 'je helpen', german: 'dir helfen', slots: ['ikInv'] },
  {
    id: 'koffie-zetten',
    modal: 'zullen',
    rest: 'koffie zetten',
    german: 'Kaffee machen',
    slots: ['ikInv'],
  },
  { id: 'gaan', modal: 'zullen', rest: 'gaan', german: 'gehen', slots: ['weInv'] },
  {
    id: 'koken',
    modal: 'zullen',
    rest: 'samen koken',
    german: 'zusammen kochen',
    slots: ['weInv'],
  },
  {
    id: 'fietsen',
    modal: 'zullen',
    rest: 'morgen fietsen',
    german: 'morgen Velo fahren',
    slots: ['weInv'],
  },
]

export const frameById = (id: string): Frame => {
  const f = FRAMES.find((x) => x.id === id)
  if (!f) throw new Error(`unknown frame ${id}`)
  return f
}

/** The Dutch sentence with the main form. */
export function dutchSentence(f: Frame, slot: Slot): string {
  const form = modalForms(modalById(f.modal), slot)[0]!
  const subject = DUTCH_SUBJECT[slot]
  return isQuestion(slot)
    ? `${capital(form)} ${subject} ${f.rest}?`
    : `${capital(subject)} ${form} ${f.rest}.`
}

/** The German sentence ("Kannst du hier warten?"). */
export function germanSentence(f: Frame, slot: Slot, mark = ''): string {
  const m = modalById(f.modal)
  const subject = GERMAN_SUBJECT[slot] + mark
  const form = slot === 'u' || slot === 'uInv' ? m.german.wir : germanForm(m, slot)
  return isQuestion(slot)
    ? `${capital(form)} ${subject} ${f.german}?`
    : `${capital(subject)} ${form} ${f.german}.`
}

/** mogen or mögen: German sentence, Dutch options (the right one first) and the false friend. */
export interface MogenItem {
  readonly id: string
  readonly german: string
  /** Dutch options, the right one first. */
  readonly options: readonly string[]
  /** Index in `options` of the sentence with mogen for German «mögen», if any. */
  readonly falseFriend?: number
}

export const MOGEN_ITEMS: readonly MogenItem[] = [
  {
    id: 'kaas',
    german: 'Ich mag Käse.',
    options: ['Ik vind kaas lekker.', 'Ik mag kaas.', 'Ik wil kaas.'],
    falseFriend: 1,
  },
  {
    id: 'thee',
    german: 'Ich mag Tee.',
    options: ['Ik hou van thee.', 'Ik mag thee.', 'Ik wil thee.'],
    falseFriend: 1,
  },
  {
    id: 'voetbal',
    german: 'Wir mögen Fussball.',
    options: ['Wij houden van voetbal.', 'Wij mogen voetbal.', 'Wij willen voetbal.'],
    falseFriend: 1,
  },
  {
    id: 'pizza',
    german: 'Magst du Pizza?',
    options: ['Vind je pizza lekker?', 'Mag je pizza?', 'Eet je pizza?'],
    falseFriend: 1,
  },
  {
    id: 'honden',
    german: 'Er mag Hunde.',
    options: ['Hij houdt van honden.', 'Hij mag honden.', 'Hij wil honden.'],
    falseFriend: 1,
  },
  {
    id: 'chocola',
    german: 'Sie mag Schokolade.',
    options: ['Zij vindt chocola lekker.', 'Zij mag chocola.', 'Zij eet chocola.'],
    falseFriend: 1,
  },
  {
    id: 'buiten',
    german: 'Darfst du heute draussen spielen?',
    options: [
      'Mag je vandaag buiten spelen?',
      'Moet je vandaag buiten spelen?',
      'Wil je vandaag buiten spelen?',
    ],
  },
  {
    id: 'zwemmen',
    german: 'Wir dürfen hier schwimmen.',
    options: ['Wij mogen hier zwemmen.', 'Wij moeten hier zwemmen.', 'Wij houden van zwemmen.'],
  },
  {
    id: 'parkeren',
    german: 'Darf ich hier parken?',
    options: ['Mag ik hier parkeren?', 'Moet ik hier parkeren?', 'Wil ik hier parkeren?'],
  },
  {
    id: 'roken',
    german: 'Du darfst hier nicht rauchen.',
    options: ['Je mag hier niet roken.', 'Je wilt hier niet roken.'],
  },
  {
    id: 'binnenkomen',
    german: 'Darf ich hereinkommen?',
    options: ['Mag ik binnenkomen?', 'Moet ik binnenkomen?', 'Wil ik binnenkomen?'],
  },
]

export const mogenById = (id: string): MogenItem => {
  const m = MOGEN_ITEMS.find((x) => x.id === id)
  if (!m) throw new Error(`unknown mogen item ${id}`)
  return m
}

// Sentences (nl.modals.sentence and nl.modals.future) --------------------------------

/**
 * A sentence with a finite verb (a modal or gaan) and an infinitive at the
 * end. `orders` are the accepted word orders, the asked one first; `subject`
 * is the subject's length in words (it follows the verb when the sentence
 * does not start with it).
 */
export interface VerbSentence {
  readonly id: string
  readonly german: string
  readonly orders: readonly (readonly string[])[]
  readonly kind: 'short' | 'middle' | 'fronted' | 'question' | 'niet'
  /** The finite verb as it stands in the sentence. */
  readonly verb: string
  readonly subject: number
  /** Fronted sentences: how many words stand before the verb (default 1). */
  readonly front?: number
  /** The infinitive, the last word. */
  readonly inf: string
  /** The infinitive conjugated for the subject (sentence.two-conjugated). */
  readonly conj: string
  /** The German finite verb (a German tile). */
  readonly germanVerb: string
  /** Another Dutch modal (a wrong tile without a tag), for modal sentences. */
  readonly wrongModal?: string
  /** gaan sentences: the participle (future.participle) and the person for worden/ga forms. */
  readonly participle?: string
  readonly person?: 'ik' | 'jij' | 'hij' | 'plural' | 'jeInv'
}

const s = (
  id: string,
  kind: VerbSentence['kind'],
  german: string,
  orders: readonly string[],
  extra: Omit<VerbSentence, 'id' | 'kind' | 'german' | 'orders' | 'verb' | 'inf'> & {
    readonly alt?: readonly (readonly string[])[]
  },
): VerbSentence => {
  const words = orders.slice()
  const { alt, ...rest } = extra
  const at = kind === 'question' ? 0 : kind === 'fronted' ? (rest.front ?? 1) : rest.subject
  return {
    id,
    kind,
    german,
    orders: [words, ...(alt ?? [])],
    verb: words[at]!,
    inf: words[words.length - 1]!,
    ...rest,
  }
}

/** Modal sentences (nl.modals.sentence, theory.md section 7). */
export const MODAL_SENTENCES: readonly VerbSentence[] = [
  // Subject, modal, infinitive.
  s('zwemmen', 'short', 'Ich kann schwimmen.', ['ik', 'kan', 'zwemmen'], {
    subject: 1,
    conj: 'zwem',
    germanVerb: 'kann',
    wrongModal: 'moet',
  }),
  s('werken', 'short', 'Ich muss arbeiten.', ['ik', 'moet', 'werken'], {
    subject: 1,
    conj: 'werk',
    germanVerb: 'muss',
    wrongModal: 'wil',
  }),
  s('eten', 'short', 'Wir wollen essen.', ['wij', 'willen', 'eten'], {
    subject: 1,
    conj: 'eet',
    germanVerb: 'wollen',
    wrongModal: 'mogen',
  }),
  s('wachten', 'short', 'Ihr müsst warten.', ['jullie', 'moeten', 'wachten'], {
    subject: 1,
    conj: 'wacht',
    germanVerb: 'müsst',
    wrongModal: 'willen',
  }),
  s('blijven', 'short', 'Er darf bleiben.', ['hij', 'mag', 'blijven'], {
    subject: 1,
    conj: 'blijft',
    germanVerb: 'darf',
    wrongModal: 'moet',
  }),
  s('koken', 'short', 'Sie kann kochen.', ['zij', 'kan', 'koken'], {
    subject: 1,
    conj: 'kookt',
    germanVerb: 'kann',
    wrongModal: 'wil',
  }),
  // Subject first, more words before the infinitive.
  s('fietsen', 'middle', 'Ich will morgen Velo fahren.', ['ik', 'wil', 'morgen', 'fietsen'], {
    subject: 1,
    conj: 'fiets',
    germanVerb: 'will',
    wrongModal: 'moet',
    alt: [['morgen', 'wil', 'ik', 'fietsen']],
  }),
  s('vandaag', 'middle', 'Wir müssen heute arbeiten.', ['wij', 'moeten', 'vandaag', 'werken'], {
    subject: 1,
    conj: 'werkt',
    germanVerb: 'müssen',
    wrongModal: 'willen',
    alt: [['vandaag', 'moeten', 'wij', 'werken']],
  }),
  s(
    'utrecht',
    'middle',
    'Wir wollen gern in Utrecht wohnen.',
    ['wij', 'willen', 'graag', 'in', 'Utrecht', 'wonen'],
    {
      subject: 1,
      conj: 'woont',
      germanVerb: 'wollen',
      wrongModal: 'moeten',
      alt: [
        ['in', 'Utrecht', 'willen', 'wij', 'graag', 'wonen'],
        ['graag', 'willen', 'wij', 'in', 'Utrecht', 'wonen'],
      ],
    },
  ),
  s(
    'nederlands',
    'middle',
    'Sie kann gut Niederländisch sprechen.',
    ['zij', 'kan', 'goed', 'Nederlands', 'spreken'],
    {
      subject: 1,
      conj: 'spreekt',
      germanVerb: 'kann',
      wrongModal: 'moet',
    },
  ),
  s(
    'lang',
    'middle',
    'Er muss heute lange arbeiten.',
    ['hij', 'moet', 'vandaag', 'lang', 'werken'],
    {
      subject: 1,
      conj: 'werkt',
      germanVerb: 'muss',
      wrongModal: 'wil',
      alt: [['vandaag', 'moet', 'hij', 'lang', 'werken']],
    },
  ),
  s('boek', 'middle', 'Ich will ein Buch kaufen.', ['ik', 'wil', 'een', 'boek', 'kopen'], {
    subject: 1,
    conj: 'koop',
    germanVerb: 'will',
    wrongModal: 'mag',
  }),
  s(
    'brief',
    'middle',
    'Ich muss noch einen Brief schreiben.',
    ['ik', 'moet', 'nog', 'een', 'brief', 'schrijven'],
    {
      subject: 1,
      conj: 'schrijf',
      germanVerb: 'muss',
      wrongModal: 'wil',
    },
  ),
  s(
    'broer',
    'middle',
    'Mein Bruder kann sehr gut kochen.',
    ['mijn', 'broer', 'kan', 'heel', 'goed', 'koken'],
    {
      subject: 2,
      conj: 'kookt',
      germanVerb: 'kann',
      wrongModal: 'moet',
    },
  ),
  s('hier', 'middle', 'Ihr müsst hier warten.', ['jullie', 'moeten', 'hier', 'wachten'], {
    subject: 1,
    conj: 'wacht',
    germanVerb: 'müsst',
    wrongModal: 'mogen',
    alt: [['hier', 'moeten', 'jullie', 'wachten']],
  }),
  // Something else in front: modal, subject, rest, infinitive.
  s(
    'morgen-fietsen',
    'fronted',
    'Morgen will ich Velo fahren.',
    ['morgen', 'wil', 'ik', 'fietsen'],
    {
      subject: 1,
      conj: 'fiets',
      germanVerb: 'will',
      wrongModal: 'moet',
      alt: [['ik', 'wil', 'morgen', 'fietsen']],
    },
  ),
  s(
    'vandaag-werken',
    'fronted',
    'Heute müssen wir arbeiten.',
    ['vandaag', 'moeten', 'wij', 'werken'],
    {
      subject: 1,
      conj: 'werkt',
      germanVerb: 'müssen',
      wrongModal: 'willen',
      alt: [['wij', 'moeten', 'vandaag', 'werken']],
    },
  ),
  s(
    'morgen-komen',
    'fronted',
    'Morgen kann ich nicht kommen.',
    ['morgen', 'kan', 'ik', 'niet', 'komen'],
    {
      subject: 1,
      conj: 'kom',
      germanVerb: 'kann',
      wrongModal: 'wil',
      alt: [['ik', 'kan', 'morgen', 'niet', 'komen']],
    },
  ),
  s(
    'zomer',
    'fronted',
    'Im Sommer können wir schwimmen.',
    ['in', 'de', 'zomer', 'kunnen', 'wij', 'zwemmen'],
    {
      subject: 1,
      front: 3,
      conj: 'zwemt',
      germanVerb: 'können',
      wrongModal: 'moeten',
      alt: [['wij', 'kunnen', 'in', 'de', 'zomer', 'zwemmen']],
    },
  ),
  s(
    'hier-fietsen',
    'fronted',
    'Hier darfst du nicht Velo fahren.',
    ['hier', 'mag', 'je', 'niet', 'fietsen'],
    {
      subject: 1,
      conj: 'fietst',
      germanVerb: 'darfst',
      wrongModal: 'wil',
      alt: [['je', 'mag', 'hier', 'niet', 'fietsen']],
    },
  ),
  s(
    'vanavond-pizza',
    'fronted',
    'Heute Abend will ich Pizza essen.',
    ['vanavond', 'wil', 'ik', 'pizza', 'eten'],
    {
      subject: 1,
      conj: 'eet',
      germanVerb: 'will',
      wrongModal: 'moet',
      alt: [['ik', 'wil', 'vanavond', 'pizza', 'eten']],
    },
  ),
  // Yes/no questions: modal first.
  s('kun-je', 'question', 'Kannst du morgen kommen?', ['kun', 'je', 'morgen', 'komen'], {
    subject: 1,
    conj: 'komt',
    germanVerb: 'kannst',
    wrongModal: 'moet',
  }),
  s(
    'kopje',
    'question',
    'Darf ich eine Tasse Kaffee trinken?',
    ['mag', 'ik', 'een', 'kopje', 'koffie', 'drinken'],
    {
      subject: 1,
      conj: 'drink',
      germanVerb: 'darf',
      wrongModal: 'moet',
    },
  ),
  s('met-ons', 'question', 'Willst du mit uns essen?', ['wil', 'je', 'met', 'ons', 'eten'], {
    subject: 1,
    conj: 'eet',
    germanVerb: 'willst',
    wrongModal: 'moet',
  }),
  s('zal-ik', 'question', 'Soll ich dir helfen?', ['zal', 'ik', 'je', 'helpen'], {
    subject: 1,
    conj: 'help',
    germanVerb: 'soll',
    wrongModal: 'moet',
  }),
  s('samen', 'question', 'Sollen wir zusammen kochen?', ['zullen', 'wij', 'samen', 'koken'], {
    subject: 1,
    conj: 'kookt',
    germanVerb: 'sollen',
    wrongModal: 'moeten',
  }),
  s(
    'weg',
    'question',
    'Können Sie mir den Weg zeigen?',
    ['kunt', 'u', 'mij', 'de', 'weg', 'wijzen'],
    {
      subject: 1,
      conj: 'wijst',
      germanVerb: 'können',
      wrongModal: 'moet',
    },
  ),
  s('raam', 'question', 'Darf ich das Fenster öffnen?', ['mag', 'ik', 'het', 'raam', 'opendoen'], {
    subject: 1,
    conj: 'doe',
    germanVerb: 'darf',
    wrongModal: 'wil',
  }),
  // With niet before the infinitive.
  s('niet-komen', 'niet', 'Ich kann nicht kommen.', ['ik', 'kan', 'niet', 'komen'], {
    subject: 1,
    conj: 'kom',
    germanVerb: 'kann',
    wrongModal: 'wil',
  }),
  s('roken', 'niet', 'Er darf nicht rauchen.', ['hij', 'mag', 'niet', 'roken'], {
    subject: 1,
    conj: 'rookt',
    germanVerb: 'darf',
    wrongModal: 'wil',
  }),
  s(
    'niet-werken',
    'niet',
    'Wir wollen heute nicht arbeiten.',
    ['wij', 'willen', 'vandaag', 'niet', 'werken'],
    {
      subject: 1,
      conj: 'werkt',
      germanVerb: 'wollen',
      wrongModal: 'moeten',
      alt: [['vandaag', 'willen', 'wij', 'niet', 'werken']],
    },
  ),
  s(
    'niet-helpen',
    'niet',
    'Sie kann morgen nicht helfen.',
    ['zij', 'kan', 'morgen', 'niet', 'helpen'],
    {
      subject: 1,
      conj: 'helpt',
      germanVerb: 'kann',
      wrongModal: 'wil',
      alt: [['morgen', 'kan', 'zij', 'niet', 'helpen']],
    },
  ),
]

/** gaan + infinitive (nl.modals.future, theory.md section 7). */
export const FUTURE_SENTENCES: readonly VerbSentence[] = [
  s('koken', 'short', 'Ich werde morgen kochen.', ['ik', 'ga', 'morgen', 'koken'], {
    subject: 1,
    conj: 'kook',
    germanVerb: 'werde',
    participle: 'gekookt',
    person: 'ik',
    alt: [['morgen', 'ga', 'ik', 'koken']],
  }),
  s('regenen', 'short', 'Es wird regnen.', ['het', 'gaat', 'regenen'], {
    subject: 1,
    conj: 'regent',
    germanVerb: 'wird',
    participle: 'geregend',
    person: 'hij',
  }),
  s('leren', 'short', 'Du wirst viel lernen.', ['jij', 'gaat', 'veel', 'leren'], {
    subject: 1,
    conj: 'leert',
    germanVerb: 'wirst',
    participle: 'geleerd',
    person: 'jij',
  }),
  s(
    'fiets',
    'short',
    'Er wird ein neues Velo kaufen.',
    ['hij', 'gaat', 'een', 'nieuwe', 'fiets', 'kopen'],
    {
      subject: 1,
      conj: 'koopt',
      germanVerb: 'wird',
      participle: 'gekocht',
      person: 'hij',
    },
  ),
  s(
    'brief',
    'short',
    'Ich werde einen Brief schreiben.',
    ['ik', 'ga', 'een', 'brief', 'schrijven'],
    {
      subject: 1,
      conj: 'schrijf',
      germanVerb: 'werde',
      participle: 'geschreven',
      person: 'ik',
    },
  ),
  s('juli', 'short', 'Sie werden im Juli umziehen.', ['zij', 'gaan', 'in', 'juli', 'verhuizen'], {
    subject: 1,
    conj: 'verhuist',
    germanVerb: 'werden',
    participle: 'verhuisd',
    person: 'plural',
    alt: [['in', 'juli', 'gaan', 'zij', 'verhuizen']],
  }),
  s(
    'zaterdag',
    'short',
    'Wir werden am Samstag Velo fahren.',
    ['wij', 'gaan', 'zaterdag', 'fietsen'],
    {
      subject: 1,
      conj: 'fietst',
      germanVerb: 'werden',
      participle: 'gefietst',
      person: 'plural',
      alt: [['zaterdag', 'gaan', 'wij', 'fietsen']],
    },
  ),
  s('lezen', 'short', 'Sie wird heute Abend lesen.', ['zij', 'gaat', 'vanavond', 'lezen'], {
    subject: 1,
    conj: 'leest',
    germanVerb: 'wird',
    participle: 'gelezen',
    person: 'hij',
    alt: [['vanavond', 'gaat', 'zij', 'lezen']],
  }),
  s('zwemmen', 'fronted', 'Morgen werden wir schwimmen.', ['morgen', 'gaan', 'wij', 'zwemmen'], {
    subject: 1,
    conj: 'zwemt',
    germanVerb: 'werden',
    participle: 'gezwommen',
    person: 'plural',
    alt: [['wij', 'gaan', 'morgen', 'zwemmen']],
  }),
  s('vanavond', 'fronted', 'Heute Abend werde ich kochen.', ['vanavond', 'ga', 'ik', 'koken'], {
    subject: 1,
    conj: 'kook',
    germanVerb: 'werde',
    participle: 'gekookt',
    person: 'ik',
    alt: [['ik', 'ga', 'vanavond', 'koken']],
  }),
  s('morgen-regen', 'fronted', 'Morgen wird es regnen.', ['morgen', 'gaat', 'het', 'regenen'], {
    subject: 1,
    conj: 'regent',
    germanVerb: 'wird',
    participle: 'geregend',
    person: 'hij',
    alt: [['het', 'gaat', 'morgen', 'regenen']],
  }),
  s(
    'volgende-week',
    'fronted',
    'Nächste Woche werden wir umziehen.',
    ['volgende', 'week', 'gaan', 'wij', 'verhuizen'],
    {
      subject: 1,
      front: 2,
      conj: 'verhuist',
      germanVerb: 'werden',
      participle: 'verhuisd',
      person: 'plural',
      alt: [['wij', 'gaan', 'volgende', 'week', 'verhuizen']],
    },
  ),
  s(
    'voetballen',
    'fronted',
    'Am Samstag wird er Fussball spielen.',
    ['zaterdag', 'gaat', 'hij', 'voetballen'],
    {
      subject: 1,
      conj: 'voetbalt',
      germanVerb: 'wird',
      participle: 'gevoetbald',
      person: 'hij',
      alt: [['hij', 'gaat', 'zaterdag', 'voetballen']],
    },
  ),
  s('ga-je', 'question', 'Wirst du morgen arbeiten?', ['ga', 'je', 'morgen', 'werken'], {
    subject: 1,
    conj: 'werkt',
    germanVerb: 'wirst',
    participle: 'gewerkt',
    person: 'jeInv',
  }),
  s('jullie', 'question', 'Werdet ihr heute Abend essen?', ['gaan', 'jullie', 'vanavond', 'eten'], {
    subject: 1,
    conj: 'eet',
    germanVerb: 'werdet',
    participle: 'gegeten',
    person: 'plural',
  }),
  s('gaat-hij', 'question', 'Wird er morgen arbeiten?', ['gaat', 'hij', 'morgen', 'werken'], {
    subject: 1,
    conj: 'werkt',
    germanVerb: 'wird',
    participle: 'gewerkt',
    person: 'hij',
  }),
  s(
    'nieuwe-fiets',
    'question',
    'Wirst du ein neues Velo kaufen?',
    ['ga', 'je', 'een', 'nieuwe', 'fiets', 'kopen'],
    {
      subject: 1,
      conj: 'koopt',
      germanVerb: 'wirst',
      participle: 'gekocht',
      person: 'jeInv',
    },
  ),
  s(
    'wij-koken',
    'question',
    'Werden wir heute Abend kochen?',
    ['gaan', 'wij', 'vanavond', 'koken'],
    {
      subject: 1,
      conj: 'kookt',
      germanVerb: 'werden',
      participle: 'gekookt',
      person: 'plural',
    },
  ),
]

export const sentenceIn = (list: readonly VerbSentence[], id: string): VerbSentence => {
  const x = list.find((y) => y.id === id)
  if (!x) throw new Error(`unknown sentence ${id}`)
  return x
}

/** Index of the finite verb in the asked order. */
export function verbAt(x: VerbSentence): number {
  return x.orders[0]!.indexOf(x.verb)
}

/** The subject's words in the asked order. */
export function subjectWords(x: VerbSentence): readonly string[] {
  const words = x.orders[0]!
  const v = verbAt(x)
  return v === 0 || x.kind === 'fronted'
    ? words.slice(v + 1, v + 1 + x.subject)
    : words.slice(0, x.subject)
}

/** gaan and worden by person (future.ga-form, future.worden). */
export const GAAN: Record<NonNullable<VerbSentence['person']>, string> = {
  ik: 'ga',
  jij: 'gaat',
  hij: 'gaat',
  plural: 'gaan',
  jeInv: 'ga',
}
export const WORDEN: Record<NonNullable<VerbSentence['person']>, string> = {
  ik: 'word',
  jij: 'wordt',
  hij: 'wordt',
  plural: 'worden',
  jeInv: 'word',
}
/** The wrong gaan form a student picks (ik gaat, hij ga, wij gaat). */
export const WRONG_GAAN: Record<NonNullable<VerbSentence['person']>, string> = {
  ik: 'gaat',
  jij: 'ga',
  hij: 'ga',
  plural: 'gaat',
  jeInv: 'gaat',
}

/**
 * The typed variants of a sentence: every accepted order, and the everyday
 * pronoun pairs swapped (wij/we, mij/me, jij/je as subject after the verb, kun
 * je/kan je).
 */
export function typedVariants(orders: readonly (readonly string[])[]): string[][] {
  const out: string[][] = []
  const add = (w: readonly string[]) => {
    if (!out.some((o) => o.join(' ') === w.join(' '))) out.push([...w])
  }
  const swaps: Record<string, string> = { wij: 'we', we: 'wij', mij: 'me', me: 'mij' }
  for (const order of orders) {
    let variants: string[][] = [[...order]]
    order.forEach((w, i) => {
      const other = swaps[w]
      if (other) variants = variants.flatMap((v) => [v, v.map((x, k) => (k === i ? other : x))])
      if (
        (w === 'je' || w === 'jij') &&
        i > 0 &&
        i === order.indexOf(w) &&
        isFiniteBefore(order, i)
      )
        variants = variants.flatMap((v) => [
          v,
          v.map((x, k) => (k === i ? (w === 'je' ? 'jij' : 'je') : x)),
        ])
    })
    for (const v of variants) {
      add(v)
      if (v[0] === 'kun' && v[1] === 'je') add(['kan', ...v.slice(1)])
    }
  }
  return out
}

const FINITE = new Set(['kun', 'kan', 'kunt', 'mag', 'wil', 'wilt', 'moet', 'zal', 'ga', 'gaat'])
const isFiniteBefore = (order: readonly string[], i: number) => FINITE.has(order[i - 1]!)
