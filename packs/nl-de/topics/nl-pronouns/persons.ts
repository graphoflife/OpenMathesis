/**
 * The persons of nl.pronouns (theory.md section 1): each Dutch subject
 * pronoun with its German counterpart and its forms of zijn and hebben, and
 * the sentence parts the generators build from. Netherlands Dutch; unreviewed
 * by a native speaker (gate in PLAN.md phase 15).
 */

/** The voice and language of the pack's Dutch words. */
export const NL = 'nl-NL'

/** The ring of theory.md section 6 (`wrong-person`): ik → hij → wij → jij → ik. */
export type Position = 'ik' | 'jij' | 'hij' | 'wij'

export interface Person {
  /** Stable id, also the fact key. */
  readonly id: string
  /** The pronoun as it stands in a sentence (lower case). */
  readonly dutch: string
  /** The person's slot for facts and choice options (je → jij, ze → zij, we → wij). */
  readonly fact: string
  /** German pronoun as it starts a sentence, with a note where «Sie sind» is ambiguous. */
  readonly german: string
  /** Position in the ring of theory.md section 6. */
  readonly position: Position
  readonly zijn: string
  readonly hebben: string
  /** Also accepted (u hebt beside u heeft). */
  readonly hebbenAlso?: string
  readonly germanZijn: string
  readonly germanHebben: string
  /** jij/je: the inverted question drops the -t (ben je?, heb je?). */
  readonly drop?: boolean
}

export const PERSONS: readonly Person[] = [
  {
    id: 'ik',
    dutch: 'ik',
    fact: 'ik',
    german: 'Ich',
    position: 'ik',
    zijn: 'ben',
    hebben: 'heb',
    germanZijn: 'bin',
    germanHebben: 'habe',
  },
  {
    id: 'jij',
    dutch: 'jij',
    fact: 'jij',
    german: 'Du',
    position: 'jij',
    zijn: 'bent',
    hebben: 'hebt',
    germanZijn: 'bist',
    germanHebben: 'hast',
    drop: true,
  },
  {
    id: 'je',
    dutch: 'je',
    fact: 'jij',
    german: 'Du',
    position: 'jij',
    zijn: 'bent',
    hebben: 'hebt',
    germanZijn: 'bist',
    germanHebben: 'hast',
    drop: true,
  },
  {
    id: 'u',
    dutch: 'u',
    fact: 'u',
    german: 'Sie (höflich)',
    position: 'jij',
    zijn: 'bent',
    hebben: 'heeft',
    hebbenAlso: 'hebt',
    germanZijn: 'sind',
    germanHebben: 'haben',
  },
  {
    id: 'hij',
    dutch: 'hij',
    fact: 'hij',
    german: 'Er',
    position: 'hij',
    zijn: 'is',
    hebben: 'heeft',
    germanZijn: 'ist',
    germanHebben: 'hat',
  },
  {
    id: 'zij',
    dutch: 'zij',
    fact: 'zij',
    german: 'Sie',
    position: 'hij',
    zijn: 'is',
    hebben: 'heeft',
    germanZijn: 'ist',
    germanHebben: 'hat',
  },
  {
    id: 'ze',
    dutch: 'ze',
    fact: 'zij',
    german: 'Sie',
    position: 'hij',
    zijn: 'is',
    hebben: 'heeft',
    germanZijn: 'ist',
    germanHebben: 'hat',
  },
  {
    id: 'het',
    dutch: 'het',
    fact: 'het',
    german: 'Es',
    position: 'hij',
    zijn: 'is',
    hebben: 'heeft',
    germanZijn: 'ist',
    germanHebben: 'hat',
  },
  {
    id: 'wij',
    dutch: 'wij',
    fact: 'wij',
    german: 'Wir',
    position: 'wij',
    zijn: 'zijn',
    hebben: 'hebben',
    germanZijn: 'sind',
    germanHebben: 'haben',
  },
  {
    id: 'we',
    dutch: 'we',
    fact: 'wij',
    german: 'Wir',
    position: 'wij',
    zijn: 'zijn',
    hebben: 'hebben',
    germanZijn: 'sind',
    germanHebben: 'haben',
  },
  {
    id: 'jullie',
    dutch: 'jullie',
    fact: 'jullie',
    german: 'Ihr',
    position: 'wij',
    zijn: 'zijn',
    hebben: 'hebben',
    germanZijn: 'seid',
    germanHebben: 'habt',
  },
  {
    id: 'zij-pl',
    dutch: 'zij',
    fact: 'zij-pl',
    german: 'Sie (mehrere)',
    position: 'wij',
    zijn: 'zijn',
    hebben: 'hebben',
    germanZijn: 'sind',
    germanHebben: 'haben',
  },
  {
    id: 'ze-pl',
    dutch: 'ze',
    fact: 'zij-pl',
    german: 'Sie (mehrere)',
    position: 'wij',
    zijn: 'zijn',
    hebben: 'hebben',
    germanZijn: 'sind',
    germanHebben: 'haben',
  },
]

export function personById(id: string): Person {
  const p = PERSONS.find((x) => x.id === id)
  if (!p) throw new Error(`unknown person ${id}`)
  return p
}

/**
 * The pronoun slots as a student learns them (choice options and facts):
 * the Dutch shown, the German, and how many people.
 */
export interface Slot {
  readonly id: string
  /** Shown as an option: "jij / je". */
  readonly shown: string
  /** Accepted when typed. */
  readonly accept: readonly string[]
  /** German as asked: "du", "sie (eine Frau)". */
  readonly german: string
  /** The German pronoun alone, the `german-pronoun` answer. */
  readonly germanWord: string
  /** The slot of the other number (`sing-plural`), if its words differ. */
  readonly other?: string
}

export const SLOTS: readonly Slot[] = [
  { id: 'ik', shown: 'ik', accept: ['ik'], german: 'ich', germanWord: 'ich', other: 'wij' },
  {
    id: 'jij',
    shown: 'jij / je',
    accept: ['jij', 'je'],
    german: 'du',
    germanWord: 'du',
    other: 'jullie',
  },
  { id: 'u', shown: 'u', accept: ['u'], german: 'Sie (höflich)', germanWord: 'Sie' },
  { id: 'hij', shown: 'hij', accept: ['hij'], german: 'er', germanWord: 'er', other: 'zij-pl' },
  {
    id: 'zij',
    shown: 'zij / ze',
    accept: ['zij', 'ze'],
    german: 'sie (eine Frau)',
    germanWord: 'sie',
  },
  { id: 'het', shown: 'het', accept: ['het'], german: 'es', germanWord: 'es', other: 'zij-pl' },
  {
    id: 'wij',
    shown: 'wij / we',
    accept: ['wij', 'we'],
    german: 'wir',
    germanWord: 'wir',
    other: 'ik',
  },
  {
    id: 'jullie',
    shown: 'jullie',
    accept: ['jullie'],
    german: 'ihr',
    germanWord: 'ihr',
    other: 'jij',
  },
  {
    id: 'zij-pl',
    shown: 'zij / ze',
    accept: ['zij', 'ze'],
    german: 'sie (mehrere)',
    germanWord: 'sie',
    other: 'hij',
  },
]

export function slotById(id: string): Slot {
  const s = SLOTS.find((x) => x.id === id)
  if (!s) throw new Error(`unknown pronoun ${id}`)
  return s
}

/**
 * Situations for "who is meant?" (theory.md section 3, step 1): a German
 * description and the pronoun slot it calls for. `formal` situations ask
 * jij or u (section 7, level 3).
 */
export interface Situation {
  readonly id: string
  readonly german: string
  readonly slot: string
}

/** About whom or to whom: the person and the number. */
export const ABOUT: readonly Situation[] = [
  { id: 'self', german: 'Du sprichst über dich selbst.', slot: 'ik' },
  { id: 'brother', german: 'Du sprichst über deinen Bruder.', slot: 'hij' },
  { id: 'sister', german: 'Du sprichst über deine Schwester.', slot: 'zij' },
  { id: 'parents', german: 'Du sprichst über deine Eltern.', slot: 'zij-pl' },
  { id: 'us', german: 'Du sprichst über dich und deinen Freund.', slot: 'wij' },
  { id: 'friend', german: 'Du sprichst mit einer Freundin.', slot: 'jij' },
  { id: 'friends', german: 'Du sprichst mit zwei Freunden.', slot: 'jullie' },
  { id: 'weather', german: 'Du sprichst über das Wetter: «… ist kalt.»', slot: 'het' },
  { id: 'neighbours', german: 'Du sprichst über die Nachbarn.', slot: 'zij-pl' },
  { id: 'father', german: 'Du sprichst über deinen Vater.', slot: 'hij' },
]

/** Formal or informal: jij or u. */
export const FORMAL: readonly Situation[] = [
  { id: 'shop', german: 'Du sprichst mit einer Verkäuferin im Laden.', slot: 'u' },
  { id: 'police', german: 'Du fragst einen Polizisten nach dem Weg.', slot: 'u' },
  { id: 'older', german: 'Du sprichst mit einer älteren Frau im Zug.', slot: 'u' },
  { id: 'doctor', german: 'Du sprichst mit deiner Ärztin.', slot: 'u' },
  { id: 'waiter', german: 'Du bestellst bei einem Kellner im Restaurant.', slot: 'u' },
  { id: 'sister', german: 'Du sprichst mit deiner Schwester.', slot: 'jij' },
  { id: 'friend', german: 'Du sprichst mit einem guten Freund.', slot: 'jij' },
  { id: 'child', german: 'Du sprichst mit einem Kind.', slot: 'jij' },
  { id: 'colleague', german: 'Du sprichst mit einer jungen Kollegin, ihr duzt euch.', slot: 'jij' },
]

/**
 * What follows the verb (theory.md section 7: A1 words only): Dutch words,
 * German, and who can say it.
 */
export interface Complement {
  readonly id: string
  readonly dutch: readonly string[]
  readonly german: string
  /** Only with `het` (weather and time), or only with persons. */
  readonly it: boolean
}

export const ZIJN_PARTS: readonly Complement[] = [
  { id: 'moe', dutch: ['moe'], german: 'müde', it: false },
  { id: 'thuis', dutch: ['thuis'], german: 'zu Hause', it: false },
  { id: 'klaar', dutch: ['klaar'], german: 'fertig', it: false },
  { id: 'ziek', dutch: ['ziek'], german: 'krank', it: false },
  { id: 'blij', dutch: ['blij'], german: 'froh', it: false },
  { id: 'te-laat', dutch: ['te', 'laat'], german: 'zu spät', it: false },
  { id: 'utrecht', dutch: ['in', 'Utrecht'], german: 'in Utrecht', it: false },
  { id: 'koud', dutch: ['koud'], german: 'kalt', it: true },
  { id: 'warm', dutch: ['warm'], german: 'warm', it: true },
  { id: 'laat', dutch: ['laat'], german: 'spät', it: true },
]

export const HEBBEN_PARTS: readonly Complement[] = [
  { id: 'fiets', dutch: ['een', 'fiets'], german: 'ein Velo', it: false },
  { id: 'hond', dutch: ['een', 'hond'], german: 'einen Hund', it: false },
  { id: 'kat', dutch: ['een', 'kat'], german: 'eine Katze', it: false },
  { id: 'auto', dutch: ['een', 'auto'], german: 'ein Auto', it: false },
  { id: 'huis', dutch: ['een', 'huis'], german: 'ein Haus', it: false },
  { id: 'tijd', dutch: ['tijd'], german: 'Zeit', it: false },
  { id: 'honger', dutch: ['honger'], german: 'Hunger', it: false },
  { id: 'dorst', dutch: ['dorst'], german: 'Durst', it: false },
  { id: 'kinderen', dutch: ['twee', 'kinderen'], german: 'zwei Kinder', it: false },
]
