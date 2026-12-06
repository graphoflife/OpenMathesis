/**
 * The sentences of nl.negation (theory.md sections 1, 6 and 7): niet or geen,
 * and where niet stands. Netherlands Dutch; unreviewed by a native speaker
 * (gate in PLAN.md phase 15).
 */

/** The voice and language of the pack's Dutch words. */
export const NL = 'nl-NL'

/** The words with the first one capitalized, as tiles show a sentence's first word. */
export function capitalized(words: readonly string[]): string[] {
  return words.map((w, i) => (i === 0 ? w.charAt(0).toUpperCase() + w.slice(1) : w))
}

/** Words as a sentence: first letter capital, a full stop. */
export function asSentence(words: readonly string[]): string {
  return `${capitalized(words).join(' ')}.`
}

// niet or geen (nl.negation.choice) ---------------------------------------------------

/**
 * What the negation stands with: a noun without article (`bare`) or with
 * `een`, so geen; else niet: the verb, an adjective, a place or direction, a
 * noun with de/het/mijn or a name (`definite`).
 */
export type NegationKind = 'bare' | 'een' | 'verb' | 'adjective' | 'place' | 'definite'

export interface ChoiceItem {
  readonly id: string
  readonly kind: NegationKind
  /** The sentence before the negation, capitalized. */
  readonly before: string
  /** The sentence after the negation, without the full stop (may be empty). */
  readonly after: string
  /** Definite items with niet at the end: the noun phrase at the end of `before`. */
  readonly np?: string
  /** The negative sentence in German. */
  readonly german: string
  /** geen items: the German form of kein in that sentence. */
  readonly kein?: string
  /** False when the positive sentence is not natural on its own (no typed item). */
  readonly typed?: false
}

export const GEEN = (kind: NegationKind) => kind === 'bare' || kind === 'een'

const item = (
  id: string,
  kind: NegationKind,
  before: string,
  after: string,
  german: string,
  extra: Partial<Pick<ChoiceItem, 'np' | 'kein' | 'typed'>> = {},
): ChoiceItem => ({ id, kind, before, after, german, ...extra })

export const CHOICE_ITEMS: readonly ChoiceItem[] = [
  // geen: no article
  item('tijd', 'bare', 'Ik heb', 'tijd', 'Ich habe keine Zeit.', { kein: 'keine' }),
  item('honger', 'bare', 'Ik heb', 'honger', 'Ich habe keinen Hunger.', { kein: 'keinen' }),
  item('brood', 'bare', 'Ik eet', 'brood', 'Ich esse kein Brot.', { kein: 'kein' }),
  item('melk', 'bare', 'Ik drink', 'melk', 'Ich trinke keine Milch.', { kein: 'keine' }),
  item('koffie', 'bare', 'Ik drink', 'koffie', 'Ich trinke keinen Kaffee.', { kein: 'keinen' }),
  item('kinderen', 'bare', 'Zij heeft', 'kinderen', 'Sie hat keine Kinder.', { kein: 'keine' }),
  item('frans', 'bare', 'Ik spreek', 'Frans', 'Ich spreche kein Französisch.', { kein: 'kein' }),
  item('zin', 'bare', 'Ik heb', 'zin', 'Ich habe keine Lust.', { kein: 'keine', typed: false }),
  item('er-melk', 'bare', 'Er is', 'melk', 'Es gibt keine Milch.', { kein: 'keine' }),
  item('leraar', 'bare', 'Hij is', 'leraar', 'Er ist kein Lehrer.', { kein: 'kein' }),
  item('dokter', 'bare', 'Zij is', 'dokter', 'Sie ist keine Ärztin.', { kein: 'keine' }),
  // geen: een
  item('auto', 'een', 'Ik heb', 'auto', 'Ich habe kein Auto.', { kein: 'kein' }),
  item('fiets', 'een', 'Hij heeft', 'fiets', 'Er hat kein Velo.', { kein: 'kein' }),
  item('huis', 'een', 'Wij hebben', 'huis', 'Wir haben kein Haus.', { kein: 'kein' }),
  item('hond', 'een', 'Dit is', 'hond', 'Das ist kein Hund.', { kein: 'kein' }),
  // niet: verb
  item('werk', 'verb', 'Ik werk', '', 'Ich arbeite nicht.'),
  item('regent', 'verb', 'Het regent', '', 'Es regnet nicht.'),
  // niet: adjective
  item('moe', 'adjective', 'Wij zijn', 'moe', 'Wir sind nicht müde.'),
  item('groot', 'adjective', 'Het is', 'groot', 'Es ist nicht gross.'),
  item('ziek', 'adjective', 'Hij is', 'ziek', 'Er ist nicht krank.'),
  // niet: place or direction
  item('utrecht', 'place', 'Hij woont', 'in Utrecht', 'Er wohnt nicht in Utrecht.'),
  item('duitsland', 'place', 'Zij komt', 'uit Duitsland', 'Sie kommt nicht aus Deutschland.'),
  item('school', 'place', 'Ik ga', 'naar school', 'Ich gehe nicht zur Schule.'),
  item(
    'morgen-school',
    'place',
    'Ik ga morgen',
    'naar school',
    'Ich gehe morgen nicht zur Schule.',
  ),
  // niet: definite noun, name, possessive
  item('man', 'definite', 'Ik ken de man', '', 'Ich kenne den Mann nicht.', { np: 'de man' }),
  item('boek', 'definite', 'Ik heb het boek', '', 'Ich habe das Buch nicht.', { np: 'het boek' }),
  item('appel', 'definite', 'Ik eet de appel', '', 'Ich esse den Apfel nicht.', { np: 'de appel' }),
  item('anna', 'definite', 'Ik ken Anna', '', 'Ich kenne Anna nicht.', { np: 'Anna' }),
  item('bus', 'definite', 'Ik zie de bus', '', 'Ich sehe den Bus nicht.', { np: 'de bus' }),
  item('mijn-fiets', 'definite', 'Dat is', 'mijn fiets', 'Das ist nicht mein Velo.'),
]

export function choiceItemById(id: string): ChoiceItem {
  const x = CHOICE_ITEMS.find((y) => y.id === id)
  if (!x) throw new Error(`unknown item ${id}`)
  return x
}

const join = (...parts: string[]) =>
  parts
    .filter((p) => p !== '')
    .join(' ')
    .concat('.')

/** The right negation of an item. */
export const negationOf = (x: ChoiceItem) => (GEEN(x.kind) ? 'geen' : 'niet')

/** The sentence with `word` in the negation's place. */
export const withWord = (x: ChoiceItem, word: string) => join(x.before, word, x.after)

/** The negative sentence. */
export const negative = (x: ChoiceItem) => withWord(x, negationOf(x))

/** The positive sentence (typed items start from it). */
export const positive = (x: ChoiceItem) => join(x.before, x.kind === 'een' ? 'een' : '', x.after)

/** The definite noun phrase with geen in front of it: «Ik ken geen de man». */
export function geenBeforeDefinite(x: ChoiceItem): string {
  if (!x.np) return withWord(x, 'geen')
  return join(x.before.slice(0, x.before.length - x.np.length).trim(), 'geen', x.np, x.after)
}

// Where niet stands (nl.negation.position) --------------------------------------------

export interface PositionItem {
  readonly id: string
  readonly german: string
  /** verb: niet at the end; object: niet after it; adjective, place: niet before it. */
  readonly kind: 'verb' | 'object' | 'adjective' | 'place'
  /** A part in front of the verb (then the subject follows the verb). */
  readonly front?: readonly string[]
  readonly subject: readonly string[]
  readonly verb: string
  /** Between verb (and subject) and niet: an object or a time word. */
  readonly mid: readonly string[]
  readonly midIs?: 'object' | 'time'
  /** After niet: the adjective or the place. */
  readonly after: readonly string[]
  /** Other accepted orders. */
  readonly alt?: readonly (readonly string[])[]
  /** The German word for the subject, a distractor. */
  readonly germanSubject: string
}

export const POSITION_ITEMS: readonly PositionItem[] = [
  {
    id: 'werk',
    german: 'Ich arbeite nicht.',
    kind: 'verb',
    subject: ['ik'],
    verb: 'werk',
    mid: [],
    after: [],
    germanSubject: 'Ich',
  },
  {
    id: 'hem',
    german: 'Ich kenne ihn nicht.',
    kind: 'object',
    subject: ['ik'],
    verb: 'ken',
    mid: ['hem'],
    midIs: 'object',
    after: [],
    germanSubject: 'Ich',
  },
  {
    id: 'man',
    german: 'Ich kenne den Mann nicht.',
    kind: 'object',
    subject: ['ik'],
    verb: 'ken',
    mid: ['de', 'man'],
    midIs: 'object',
    after: [],
    germanSubject: 'Ich',
  },
  {
    id: 'fiets',
    german: 'Ich habe das Velo nicht.',
    kind: 'object',
    subject: ['ik'],
    verb: 'heb',
    mid: ['de', 'fiets'],
    midIs: 'object',
    after: [],
    germanSubject: 'Ich',
  },
  {
    id: 'anna',
    german: 'Ich kenne Anna nicht.',
    kind: 'object',
    subject: ['ik'],
    verb: 'ken',
    mid: ['Anna'],
    midIs: 'object',
    after: [],
    germanSubject: 'Ich',
  },
  {
    id: 'moe-wij',
    german: 'Wir sind nicht müde.',
    kind: 'adjective',
    subject: ['wij'],
    verb: 'zijn',
    mid: [],
    after: ['moe'],
    germanSubject: 'Wir',
  },
  {
    id: 'moe-jij',
    german: 'Du bist nicht müde.',
    kind: 'adjective',
    subject: ['jij'],
    verb: 'bent',
    mid: [],
    after: ['moe'],
    germanSubject: 'Du',
  },
  {
    id: 'duur',
    german: 'Es ist nicht teuer.',
    kind: 'adjective',
    subject: ['het'],
    verb: 'is',
    mid: [],
    after: ['duur'],
    germanSubject: 'Es',
  },
  {
    id: 'utrecht',
    german: 'Ich wohne nicht in Utrecht.',
    kind: 'place',
    subject: ['ik'],
    verb: 'woon',
    mid: [],
    after: ['in', 'Utrecht'],
    germanSubject: 'Ich',
  },
  {
    id: 'school',
    german: 'Er geht nicht zur Schule.',
    kind: 'place',
    subject: ['hij'],
    verb: 'gaat',
    mid: [],
    after: ['naar', 'school'],
    germanSubject: 'Er',
  },
  {
    id: 'thuis',
    german: 'Sie ist nicht zu Hause.',
    kind: 'place',
    subject: ['zij'],
    verb: 'is',
    mid: [],
    after: ['thuis'],
    germanSubject: 'Sie',
  },
  {
    id: 'morgen-werk',
    german: 'Morgen arbeite ich nicht.',
    kind: 'verb',
    front: ['morgen'],
    subject: ['ik'],
    verb: 'werk',
    mid: [],
    after: [],
    alt: [['ik', 'werk', 'morgen', 'niet']],
    germanSubject: 'Ich',
  },
  {
    id: 'morgen-huis',
    german: 'Ich gehe morgen nicht nach Hause.',
    kind: 'place',
    subject: ['ik'],
    verb: 'ga',
    mid: ['morgen'],
    midIs: 'time',
    after: ['naar', 'huis'],
    alt: [['morgen', 'ga', 'ik', 'niet', 'naar', 'huis']],
    germanSubject: 'Ich',
  },
  {
    id: 'morgen-school',
    german: 'Ich gehe morgen nicht zur Schule.',
    kind: 'place',
    subject: ['ik'],
    verb: 'ga',
    mid: ['morgen'],
    midIs: 'time',
    after: ['naar', 'school'],
    alt: [['morgen', 'ga', 'ik', 'niet', 'naar', 'school']],
    germanSubject: 'Ich',
  },
]

export function positionItemById(id: string): PositionItem {
  const x = POSITION_ITEMS.find((y) => y.id === id)
  if (!x) throw new Error(`unknown item ${id}`)
  return x
}

/** Verb and subject in V2 order: after a fronted part the subject follows the verb. */
const head = (x: PositionItem) =>
  x.front ? [...x.front, x.verb, ...x.subject] : [...x.subject, x.verb]

/** The right sentence as words. */
export const positionWords = (x: PositionItem): string[] => [
  ...head(x),
  ...x.mid,
  'niet',
  ...x.after,
]

/** The sentence without niet (typed items start from it). */
export const positionPositive = (x: PositionItem): string[] => [...head(x), ...x.mid, ...x.after]

/** The tagged wrong positions of niet (theory.md section 6), as words. */
export function wrongPositions(x: PositionItem): { tag: string; words: string[] }[] {
  const P = 'nl.negation.position'
  const out: { tag: string; words: string[] }[] = []
  // «Ik niet werk»: niet before the verb.
  const beforeVerb = x.front
    ? [...x.front, 'niet', x.verb, ...x.subject, ...x.mid, ...x.after]
    : [...x.subject, 'niet', x.verb, ...x.mid, ...x.after]
  out.push({ tag: `${P}.niet-before-verb`, words: beforeVerb })
  const atEnd = [...head(x), ...x.mid, ...x.after, 'niet']
  if (x.kind === 'place') out.push({ tag: `${P}.niet-after-place`, words: atEnd })
  if (x.kind === 'adjective') out.push({ tag: `${P}.niet-after-adjective`, words: atEnd })
  const beforeMid = [...head(x), 'niet', ...x.mid, ...x.after]
  if (x.midIs === 'object') out.push({ tag: `${P}.niet-before-object`, words: beforeMid })
  if (x.midIs === 'time') out.push({ tag: `${P}.niet-before-time`, words: beforeMid })
  return out
}
