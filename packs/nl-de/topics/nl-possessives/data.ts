/**
 * Data of nl.possessives (theory.md sections 1 and 7): the persons with their
 * possessive and object forms, the nouns with article and German gloss, and
 * the sentence frames. Netherlands Dutch; unreviewed by a native speaker
 * (gate in PLAN.md phase 15).
 */

/** The voice and language of the pack's Dutch words. */
export const NL = 'nl-NL'

export const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1)

// Possessive -----------------------------------------------------------------------------

export type Owner = 'ik' | 'jij' | 'u' | 'hij' | 'zij' | 'wij' | 'jullie' | 'zij-pl'

export interface OwnerInfo {
  readonly id: Owner
  /** The Dutch subject pronoun. */
  readonly subject: string
  /** The German pronoun as the owner cue ("sie (eine Frau)"). */
  readonly german: string
  /** The German possessive stem (mein, dein, Ihr, …). */
  readonly stem: string
  readonly plural: boolean
}

export const OWNERS: readonly OwnerInfo[] = [
  { id: 'ik', subject: 'ik', german: 'ich', stem: 'mein', plural: false },
  { id: 'jij', subject: 'jij', german: 'du', stem: 'dein', plural: false },
  { id: 'u', subject: 'u', german: 'Sie, höflich', stem: 'Ihr', plural: false },
  { id: 'hij', subject: 'hij', german: 'er', stem: 'sein', plural: false },
  { id: 'zij', subject: 'zij', german: 'sie, eine Frau', stem: 'ihr', plural: false },
  { id: 'wij', subject: 'wij', german: 'wir', stem: 'unser', plural: true },
  { id: 'jullie', subject: 'jullie', german: 'ihr', stem: 'euer', plural: true },
  { id: 'zij-pl', subject: 'zij', german: 'sie, mehrere', stem: 'ihr', plural: true },
]

export const ownerById = (id: string): OwnerInfo => {
  const o = OWNERS.find((x) => x.id === id)
  if (!o) throw new Error(`unknown owner ${id}`)
  return o
}

/** German gender of the noun as it decides the German ending. */
export type Gender = 'm' | 'f' | 'n' | 'pl'

export interface Noun {
  readonly id: string
  /** The Dutch article: de, het; plurals are de. */
  readonly article: 'de' | 'het'
  readonly plural: boolean
  /** German noun without article. */
  readonly german: string
  readonly gender: Gender
  /** Natural gender of a person or animal noun (for zijn/haar contrasts). */
  readonly sex?: 'm' | 'f'
  /** Fits "Ik zoek ___ …" (a thing or a person one can look for). */
  readonly find: boolean
}

const n = (
  id: string,
  article: 'de' | 'het',
  german: string,
  gender: Gender,
  find: boolean,
  sex?: 'm' | 'f',
): Noun => ({
  id,
  article,
  plural: gender === 'pl',
  german,
  gender,
  find,
  ...(sex ? { sex } : {}),
})

export const NOUNS: readonly Noun[] = [
  // het-words: ons
  n('huis', 'het', 'Haus', 'n', false),
  n('boek', 'het', 'Buch', 'n', true),
  n('kind', 'het', 'Kind', 'n', true),
  n('paard', 'het', 'Pferd', 'n', true),
  n('bed', 'het', 'Bett', 'n', false),
  n('brood', 'het', 'Brot', 'n', true),
  n('water', 'het', 'Wasser', 'n', false),
  n('raam', 'het', 'Fenster', 'n', false),
  n('geld', 'het', 'Geld', 'n', true),
  n('meisje', 'het', 'Mädchen', 'n', true, 'f'),
  n('werk', 'het', 'Arbeit', 'f', false),
  n('eten', 'het', 'Essen', 'n', false),
  // de-words: onze
  n('fiets', 'de', 'Velo', 'n', true),
  n('auto', 'de', 'Auto', 'n', true),
  n('kat', 'de', 'Katze', 'f', true),
  n('hond', 'de', 'Hund', 'm', true),
  n('school', 'de', 'Schule', 'f', false),
  n('moeder', 'de', 'Mutter', 'f', true, 'f'),
  n('vader', 'de', 'Vater', 'm', true, 'm'),
  n('zus', 'de', 'Schwester', 'f', true, 'f'),
  n('broer', 'de', 'Bruder', 'm', true, 'm'),
  n('tafel', 'de', 'Tisch', 'm', false),
  n('stoel', 'de', 'Stuhl', 'm', false),
  n('tas', 'de', 'Tasche', 'f', true),
  // plurals: onze
  n('kinderen', 'de', 'Kinder', 'pl', true),
  n('huizen', 'de', 'Häuser', 'pl', false),
  n('boeken', 'de', 'Bücher', 'pl', true),
  n('katten', 'de', 'Katzen', 'pl', true),
]

export const nounById = (id: string): Noun => {
  const x = NOUNS.find((y) => y.id === id)
  if (!x) throw new Error(`unknown noun ${id}`)
  return x
}

/** The right Dutch possessive: ons/onze by the noun (theory.md section 1). */
export function possessive(owner: Owner, noun: Noun): string {
  switch (owner) {
    case 'ik':
      return 'mijn'
    case 'jij':
      return 'jouw'
    case 'u':
      return 'uw'
    case 'hij':
      return 'zijn'
    case 'zij':
      return 'haar'
    case 'wij':
      return noun.article === 'het' && !noun.plural ? 'ons' : 'onze'
    case 'jullie':
      return 'jullie'
    case 'zij-pl':
      return 'hun'
  }
}

/** Also accepted: je for jouw; m'n, z'n are not taught but accepted (theory.md section 10). */
export const ALSO: Readonly<Record<string, readonly string[]>> = {
  mijn: ["m'n"],
  jouw: ['je'],
  zijn: ["z'n"],
}

export type Case = 'nom' | 'acc' | 'dat'

/** The German possessive as it stands before the noun ("seine", "unseren", "euer"). */
export function germanPossessive(owner: OwnerInfo, gender: Gender, c: Case): string {
  const ending = gender === 'f' || gender === 'pl' ? 'e' : gender === 'm' && c === 'acc' ? 'en' : ''
  if (!ending) return owner.stem
  return owner.stem === 'euer' ? `eur${ending}` : `${owner.stem}${ending}`
}

/** A sentence around the possessive: Dutch words with the gap, and the German. */
export interface PossFrame {
  readonly id: string
  /** Dutch words; "_" is the possessive, "N" the noun, "V" the verb (is/zijn). */
  readonly dutch: readonly string[]
  readonly end: '.' | '?'
  /** German with {p} the possessive and {n} the noun, {v} the verb (ist/sind). */
  readonly german: string
  readonly c: Case
  /** Only nouns that fit (Ik zoek …). */
  readonly findOnly?: boolean
}

export const POSS_FRAMES: readonly PossFrame[] = [
  { id: 'dit', dutch: ['Dit', 'V', '_', 'N'], end: '.', german: 'Das {v} {p} {n}.', c: 'nom' },
  { id: 'waar', dutch: ['Waar', 'V', '_', 'N'], end: '?', german: 'Wo {v} {p} {n}?', c: 'nom' },
  {
    id: 'zoek',
    dutch: ['Ik', 'zoek', '_', 'N'],
    end: '.',
    german: 'Ich suche {p} {n}.',
    c: 'acc',
    findOnly: true,
  },
]

export const possFrameById = (id: string): PossFrame => {
  const f = POSS_FRAMES.find((x) => x.id === id)
  if (!f) throw new Error(`unknown frame ${id}`)
  return f
}

/** "Wem gehört es?" items (theory.md section 3, step 2): an owner named in the first sentence. */
export interface WhoseOwner {
  readonly id: string
  readonly dutch: string
  readonly has: string
  readonly owner: 'hij' | 'zij' | 'zij-pl'
  readonly german: string
}

export const WHOSE_OWNERS: readonly WhoseOwner[] = [
  { id: 'tom', dutch: 'Tom', has: 'heeft', owner: 'hij', german: 'Tom, ein Mann' },
  { id: 'peter', dutch: 'Peter', has: 'heeft', owner: 'hij', german: 'Peter, ein Mann' },
  { id: 'anna', dutch: 'Anna', has: 'heeft', owner: 'zij', german: 'Anna, eine Frau' },
  { id: 'sara', dutch: 'Sara', has: 'heeft', owner: 'zij', german: 'Sara, eine Frau' },
  { id: 'buren', dutch: 'De buren', has: 'hebben', owner: 'zij-pl', german: 'die Nachbarn' },
  {
    id: 'tom-anna',
    dutch: 'Tom en Anna',
    has: 'hebben',
    owner: 'zij-pl',
    german: 'Tom und Anna',
  },
]

/** A thing to own; `id` is a noun of NOUNS. */
export interface WhoseThing {
  readonly id: string
  /** "een broer", "twee kinderen". */
  readonly has: string
  /** The second sentence after the gap. */
  readonly rest: readonly string[]
}

export const WHOSE_THINGS: readonly WhoseThing[] = [
  {
    id: 'broer',
    has: 'een broer',
    rest: ['broer', 'woont', 'in', 'Utrecht'],
  },
  {
    id: 'zus',
    has: 'een zus',
    rest: ['zus', 'werkt', 'in', 'een', 'winkel'],
  },
  { id: 'hond', has: 'een hond', rest: ['hond', 'is', 'klein'] },
  { id: 'kat', has: 'een kat', rest: ['kat', 'is', 'zwart'] },
  { id: 'fiets', has: 'een fiets', rest: ['fiets', 'staat', 'buiten'] },
  { id: 'auto', has: 'een auto', rest: ['auto', 'is', 'nieuw'] },
  {
    id: 'kinderen',
    has: 'twee kinderen',
    rest: ['kinderen', 'spelen', 'buiten'],
  },
]

export const whoseOwnerById = (id: string): WhoseOwner => {
  const o = WHOSE_OWNERS.find((x) => x.id === id)
  if (!o) throw new Error(`unknown owner ${id}`)
  return o
}

export const whoseThingById = (id: string): WhoseThing => {
  const o = WHOSE_THINGS.find((x) => x.id === id)
  if (!o) throw new Error(`unknown thing ${id}`)
  return o
}

// Object pronouns -------------------------------------------------------------------------

export type Obj = 'me' | 'je' | 'u' | 'hem' | 'haar' | 'ons' | 'jullie' | 'ze'

export interface ObjInfo {
  readonly id: Obj
  /** The usual form after a verb, then the other accepted forms. */
  readonly accept: readonly string[]
  /** After a preposition: the stressed form first. */
  readonly afterPrep: readonly string[]
  /** Subject form of the same person (`subject-form`, `ons-wij`). */
  readonly subject: string
  /** Possessive of the same person (`possessive-form`), if different from the object. */
  readonly possessive?: string
  readonly germanAcc: string
  readonly germanDat: string
  /** Shown beside an ambiguous German "sie". */
  readonly note?: string
  readonly plural: boolean
  readonly sex?: 'm' | 'f'
}

export const OBJECTS: readonly ObjInfo[] = [
  {
    id: 'me',
    accept: ['me', 'mij'],
    afterPrep: ['mij', 'me'],
    subject: 'ik',
    possessive: 'mijn',
    germanAcc: 'mich',
    germanDat: 'mir',
    plural: false,
  },
  {
    id: 'je',
    accept: ['je', 'jou'],
    afterPrep: ['jou', 'je'],
    subject: 'jij',
    possessive: 'jouw',
    germanAcc: 'dich',
    germanDat: 'dir',
    plural: false,
  },
  {
    id: 'u',
    accept: ['u'],
    afterPrep: ['u'],
    subject: 'u',
    possessive: 'uw',
    germanAcc: 'Sie',
    germanDat: 'Ihnen',
    plural: false,
  },
  {
    id: 'hem',
    accept: ['hem'],
    afterPrep: ['hem'],
    subject: 'hij',
    possessive: 'zijn',
    germanAcc: 'ihn',
    germanDat: 'ihm',
    plural: false,
    sex: 'm',
  },
  {
    id: 'haar',
    // ze is also heard as the unstressed object for a woman; accepted.
    accept: ['haar', 'ze'],
    afterPrep: ['haar'],
    subject: 'zij',
    germanAcc: 'sie',
    germanDat: 'ihr',
    note: 'eine Frau',
    plural: false,
    sex: 'f',
  },
  {
    id: 'ons',
    accept: ['ons'],
    afterPrep: ['ons'],
    subject: 'wij',
    possessive: 'onze',
    germanAcc: 'uns',
    germanDat: 'uns',
    plural: true,
  },
  {
    id: 'jullie',
    accept: ['jullie'],
    afterPrep: ['jullie'],
    subject: 'jullie',
    germanAcc: 'euch',
    germanDat: 'euch',
    plural: true,
  },
  {
    id: 'ze',
    // hen is the prescriptive form; accepted at A2 (theory.md section 10).
    accept: ['ze', 'hen'],
    afterPrep: ['ze', 'hen'],
    subject: 'zij',
    possessive: 'hun',
    germanAcc: 'sie',
    germanDat: 'ihnen',
    note: 'mehrere',
    plural: true,
  },
]

export const objById = (id: string): ObjInfo => {
  const o = OBJECTS.find((x) => x.id === id)
  if (!o) throw new Error(`unknown object ${id}`)
  return o
}

/** A sentence with the object pronoun. */
export interface ObjFrame {
  readonly id: string
  /** Dutch words, "_" the pronoun. */
  readonly dutch: readonly string[]
  readonly end: '.' | '?'
  /** German with {o} the pronoun. */
  readonly german: string
  readonly c: 'acc' | 'dat'
  readonly prep: boolean
  /** Objects left out: the subject itself (no reflexives) or a confusing ze … ze. */
  readonly not: readonly Obj[]
}

export const OBJ_FRAMES: readonly ObjFrame[] = [
  {
    id: 'zie',
    dutch: ['Ik', 'zie', '_'],
    end: '.',
    german: 'Ich sehe {o}.',
    c: 'acc',
    prep: false,
    not: ['me', 'ons'],
  },
  {
    id: 'kent',
    dutch: ['Zij', 'kent', '_'],
    end: '.',
    german: 'Sie kennt {o}.',
    c: 'acc',
    prep: false,
    not: ['haar'],
  },
  {
    id: 'helpt',
    dutch: ['Hij', 'helpt', '_'],
    end: '.',
    german: 'Er hilft {o}.',
    c: 'dat',
    prep: false,
    not: ['hem'],
  },
  {
    id: 'help',
    dutch: ['Ik', 'help', '_', 'graag'],
    end: '.',
    german: 'Ich helfe {o} gern.',
    c: 'dat',
    prep: false,
    not: ['me', 'ons'],
  },
  {
    id: 'bellen',
    dutch: ['Wij', 'bellen', '_', 'morgen'],
    end: '.',
    german: 'Wir rufen {o} morgen an.',
    c: 'acc',
    prep: false,
    not: ['ons', 'me'],
  },
  {
    id: 'belt',
    dutch: ['Ze', 'belt', '_', 'elke', 'dag'],
    end: '.',
    german: 'Sie ruft {o} jeden Tag an.',
    c: 'acc',
    prep: false,
    not: ['haar', 'ze'],
  },
  {
    id: 'ziet',
    dutch: ['Hij', 'ziet', '_', 'niet'],
    end: '.',
    german: 'Er sieht {o} nicht.',
    c: 'acc',
    prep: false,
    not: ['hem'],
  },
  {
    id: 'voor',
    dutch: ['Dit', 'cadeau', 'is', 'voor', '_'],
    end: '.',
    german: 'Dieses Geschenk ist für {o}.',
    c: 'acc',
    prep: true,
    not: [],
  },
  {
    id: 'wacht',
    dutch: ['Ik', 'wacht', 'op', '_'],
    end: '.',
    german: 'Ich warte auf {o}.',
    c: 'acc',
    prep: true,
    not: ['me', 'ons'],
  },
  {
    id: 'bij',
    dutch: ['Hij', 'woont', 'bij', '_'],
    end: '.',
    german: 'Er wohnt bei {o}.',
    c: 'dat',
    prep: true,
    not: ['hem'],
  },
  {
    id: 'met',
    dutch: ['Ze', 'gaat', 'met', '_', 'naar', 'huis'],
    end: '.',
    german: 'Sie geht mit {o} nach Hause.',
    c: 'dat',
    prep: true,
    not: ['haar', 'ze'],
  },
  {
    id: 'zonder',
    dutch: ['Ik', 'ga', 'niet', 'zonder', '_'],
    end: '.',
    german: 'Ich gehe nicht ohne {o}.',
    c: 'acc',
    prep: true,
    not: ['me', 'ons'],
  },
  {
    id: 'naast',
    dutch: ['Anna', 'zit', 'naast', '_'],
    end: '.',
    german: 'Anna sitzt neben {o}.',
    c: 'dat',
    prep: true,
    not: ['haar'],
  },
  {
    id: 'aan',
    dutch: ['Hij', 'denkt', 'aan', '_'],
    end: '.',
    german: 'Er denkt an {o}.',
    c: 'acc',
    prep: true,
    not: ['hem'],
  },
  {
    id: 'brief',
    dutch: ['Is', 'deze', 'brief', 'voor', '_'],
    end: '?',
    german: 'Ist dieser Brief für {o}?',
    c: 'acc',
    prep: true,
    not: [],
  },
]

export const objFrameById = (id: string): ObjFrame => {
  const f = OBJ_FRAMES.find((x) => x.id === id)
  if (!f) throw new Error(`unknown frame ${id}`)
  return f
}
