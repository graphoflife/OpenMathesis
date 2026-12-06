/**
 * Words and clock phrases of nl.time (theory.md sections 1 and 6): the days,
 * the months, the other time words, and the Dutch clock time, which counts
 * like the German one (half vier = 3.30 Uhr, tien voor half vier = 3.20 Uhr).
 * Netherlands Dutch; unreviewed by a native speaker (gate in PLAN.md phase 15).
 */
import { inLanguage, type MessageArgs, type Said, type Toolkit } from '@openmathesis/pack-sdk'

/** The voice and language of the pack's Dutch words. */
export const NL = 'nl-NL'

export interface TimeWord {
  /** Stable id, also the fact key. */
  readonly id: string
  /** Accepted Dutch answers, the usual one first (nouns with and without article). */
  readonly dutch: readonly string[]
  /** German as the prompt shows it. */
  readonly german: string
  /** The German word typed back (lower case), when it differs from the Dutch. */
  readonly germanTyped?: string
}

const word = (id: string, german: string, germanTyped = german.toLowerCase()): TimeWord => ({
  id,
  dutch: [id],
  german,
  germanTyped,
})

/** Monday first, as in the Netherlands. */
export const DAYS: readonly TimeWord[] = [
  word('maandag', 'Montag'),
  word('dinsdag', 'Dienstag'),
  word('woensdag', 'Mittwoch'),
  word('donderdag', 'Donnerstag'),
  word('vrijdag', 'Freitag'),
  word('zaterdag', 'Samstag'),
  word('zondag', 'Sonntag'),
]

export const MONTHS: readonly TimeWord[] = [
  word('januari', 'Januar'),
  word('februari', 'Februar'),
  word('maart', 'März'),
  word('april', 'April'),
  word('mei', 'Mai'),
  word('juni', 'Juni'),
  word('juli', 'Juli'),
  word('augustus', 'August'),
  word('september', 'September'),
  word('oktober', 'Oktober'),
  word('november', 'November'),
  word('december', 'Dezember'),
]

const noun = (id: string, article: 'de' | 'het', german: string, typed: string): TimeWord => ({
  id,
  dutch: [`${article} ${id}`, id],
  german,
  germanTyped: typed,
})

/** The other time words (theory.md section 6, word lists). */
export const OTHERS: readonly TimeWord[] = [
  word('vandaag', 'heute'),
  { id: 'morgen', dutch: ['morgen'], german: 'morgen (der Tag nach heute)', germanTyped: 'morgen' },
  word('gisteren', 'gestern'),
  noun('week', 'de', 'die Woche', 'die woche'),
  noun('weekend', 'het', 'das Wochenende', 'das wochenende'),
  noun('maand', 'de', 'der Monat', 'der monat'),
  noun('jaar', 'het', 'das Jahr', 'das jahr'),
  {
    id: 'ochtend',
    // "de morgen" is correct Dutch too, only less usual; "morgen" alone is tomorrow.
    dutch: ['de ochtend', 'ochtend', 'de morgen'],
    german: 'der Morgen (die Tageszeit)',
    germanTyped: 'der morgen',
  },
  noun('middag', 'de', 'der Mittag, der Nachmittag', 'der mittag'),
  noun('avond', 'de', 'der Abend', 'der abend'),
  noun('nacht', 'de', 'die Nacht', 'die nacht'),
  noun('lente', 'de', 'der Frühling', 'der frühling'),
  noun('zomer', 'de', 'der Sommer', 'der sommer'),
  noun('herfst', 'de', 'der Herbst', 'der herbst'),
  noun('winter', 'de', 'der Winter', 'der winter'),
]

export const ALL_WORDS: readonly TimeWord[] = [...DAYS, ...MONTHS, ...OTHERS]

export function timeWord(id: string): TimeWord {
  const w = ALL_WORDS.find((x) => x.id === id)
  if (!w) throw new Error(`unknown time word ${id}`)
  return w
}

/** The list a day or month belongs to, or undefined for the other words. */
export function cycleOf(id: string): readonly TimeWord[] | undefined {
  if (DAYS.some((d) => d.id === id)) return DAYS
  if (MONTHS.some((d) => d.id === id)) return MONTHS
  return undefined
}

/** The word `step` places after `id` in its cycle (week or year). */
export function shifted(id: string, step: number): TimeWord {
  const list = cycleOf(id)!
  const i = list.findIndex((w) => w.id === id)
  return list[(i + step + list.length * 2) % list.length]!
}

// Clock ------------------------------------------------------------------------------

/** Hour words 1–12 for the clock; 1 with accents, as in "één uur". */
const HOURS = [
  '',
  'één',
  'twee',
  'drie',
  'vier',
  'vijf',
  'zes',
  'zeven',
  'acht',
  'negen',
  'tien',
  'elf',
  'twaalf',
]
const GERMAN_HOURS = [
  '',
  'eins',
  'zwei',
  'drei',
  'vier',
  'fünf',
  'sechs',
  'sieben',
  'acht',
  'neun',
  'zehn',
  'elf',
  'zwölf',
]

export const hourWord = (h: number) => HOURS[((h + 11) % 12) + 1]!
const germanHour = (h: number) => GERMAN_HOURS[((h + 11) % 12) + 1]!

/** The minutes 0–55 in five-minute steps: the minute word, the relation and the reference ("half"). */
interface Pattern {
  readonly words: readonly string[]
  /** The reference hour is the next one. */
  readonly next: boolean
}

const PATTERNS: Readonly<Record<number, Pattern>> = {
  0: { words: ['H', 'uur'], next: false },
  5: { words: ['vijf', 'over', 'H'], next: false },
  10: { words: ['tien', 'over', 'H'], next: false },
  15: { words: ['kwart', 'over', 'H'], next: false },
  20: { words: ['tien', 'voor', 'half', 'H'], next: true },
  25: { words: ['vijf', 'voor', 'half', 'H'], next: true },
  30: { words: ['half', 'H'], next: true },
  35: { words: ['vijf', 'over', 'half', 'H'], next: true },
  40: { words: ['tien', 'over', 'half', 'H'], next: true },
  45: { words: ['kwart', 'voor', 'H'], next: true },
  50: { words: ['tien', 'voor', 'H'], next: true },
  55: { words: ['vijf', 'voor', 'H'], next: true },
}

const GERMAN_FOR: Readonly<Record<string, string>> = {
  uur: 'Uhr',
  over: 'nach',
  voor: 'vor',
  half: 'halb',
  kwart: 'Viertel',
  vijf: 'fünf',
  tien: 'zehn',
}

/** The Dutch words for h:mm (h 1–12), e.g. 3:20 → tien voor half vier. */
export function clockWords(h: number, m: number): string[] {
  const p = PATTERNS[m]!
  const hour = hourWord(p.next ? h + 1 : h)
  return p.words.map((w) => (w === 'H' ? hour : w))
}

export const clockPhrase = (h: number, m: number) => clockWords(h, m).join(' ')

/** The other usual phrases: twintig over drie (3:20), twintig voor vier (3:40). */
export function clockAlternatives(h: number, m: number): string[] {
  if (m === 20) return [`twintig over ${hourWord(h)}`]
  if (m === 40) return [`twintig voor ${hourWord(h + 1)}`]
  return []
}

/** The German phrase for h:mm: "zehn vor halb vier", "ein Uhr". */
export function germanPhrase(h: number, m: number): string {
  const p = PATTERNS[m]!
  const ref = p.next ? h + 1 : h
  if (m === 0) return `${ref % 12 === 1 ? 'ein' : germanHour(ref)} Uhr`
  return p.words.map((w) => (w === 'H' ? germanHour(ref) : GERMAN_FOR[w]!)).join(' ')
}

/** The German word a Dutch clock word stands for (uur → Uhr), if it is one of the five. */
export const germanTile = (dutch: string): string | undefined =>
  ['uur', 'over', 'voor', 'half', 'kwart'].includes(dutch) ? GERMAN_FOR[dutch] : undefined

/** The words of a mistake rule, or undefined when the rule does not apply to h:mm. */
export const CLOCK_RULES = {
  /** half + the shown hour: 3:30 → half drie; 3:25 → vijf voor half drie. */
  halfSameHour(h: number, m: number): string[] | undefined {
    if (![20, 25, 30, 35, 40].includes(m)) return undefined
    return clockWords(h, m).map((w, i, all) => (i === all.length - 1 ? hourWord(h) : w))
  },
  /** over and voor swapped, the same reference hour. */
  overVoorSwap(h: number, m: number): string[] | undefined {
    const words = clockWords(h, m)
    if (!words.includes('over') && !words.includes('voor')) return undefined
    return words.map((w) => (w === 'over' ? 'voor' : w === 'voor' ? 'over' : w))
  },
  /** Without half for 20/25/35/40: 3:40 → tien over vier. */
  missingHalf(h: number, m: number): string[] | undefined {
    if (![20, 25, 35, 40].includes(m)) return undefined
    return clockWords(h, m).filter((w) => w !== 'half')
  },
  /** A full hour without uur. */
  uurMissing(h: number, m: number): string[] | undefined {
    return m === 0 ? [hourWord(h)] : undefined
  },
}

/** "3.20 Uhr", the Swiss way of writing a time. */
export const timeLabel = (h: number, m: number) => `${h}.${String(m).padStart(2, '0')} Uhr`

/** "«Viertel» → kwart, «nach» → over": the German words of a phrase and their Dutch ones. */
export function wordPairs(h: number, m: number): Said {
  const pairs = clockWords(h, m)
    .filter((w) => germanTile(w))
    .map((w) => `«${germanTile(w)}» → ${inLanguage(NL, w)}`)
  const text = pairs.join(', ')
  return { text, spoken: text }
}

/** Dutch words the messages name, marked for the Dutch voice. */
const MARKED = {
  uur: 'uur',
  half: 'half',
  over: 'over',
  voor: 'voor',
  kwart: 'kwart',
  dag: '-dag',
  ochtend: 'de ochtend',
  morgen: 'morgen',
  question: 'Hoe laat is het?',
} as const

/** `t.say` with the marked Dutch words of `MARKED` as arguments besides `args`. */
export function sayNl(t: Toolkit, key: string, args: MessageArgs = {}): Said {
  const words = Object.fromEntries(
    Object.entries(MARKED).map(([k, v]) => [k, t.foreign(NL, v)]),
  ) as MessageArgs
  return t.say(key, { ...words, ...args })
}
