/**
 * The Dutch number words 0–1000 (theory.md sections 1 and 6), computed from
 * the units and tens: unit + en + tens in one word (eenentwintig), ën after
 * twee and drie (tweeëntwintig), hundreds without en (honderdvijftig).
 * Netherlands Dutch; unreviewed by a native speaker (gate in PLAN.md phase 15).
 */
import type { MessageArgs, Said, Toolkit } from '@openmathesis/pack-sdk'

/** The voice and language of the pack's Dutch words. */
export const NL = 'nl-NL'

/** 0–19. The digit 1 is also written één (`oneWords`). */
export const UNITS = [
  'nul',
  'een',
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
  'dertien',
  'veertien',
  'vijftien',
  'zestien',
  'zeventien',
  'achttien',
  'negentien',
] as const

/** The tens by their digit (index 2 = twintig). */
export const TENS = [
  '',
  'tien',
  'twintig',
  'dertig',
  'veertig',
  'vijftig',
  'zestig',
  'zeventig',
  'tachtig',
  'negentig',
] as const

/** German 0–20, lower case (the German word typed back is a known mistake). */
export const GERMAN = [
  'null',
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
  'dreizehn',
  'vierzehn',
  'fünfzehn',
  'sechzehn',
  'siebzehn',
  'achtzehn',
  'neunzehn',
  'zwanzig',
] as const

/** The linking "en" after a unit: "ën" after twee and drie, so the vowels are read apart. */
export const linkAfter = (unit: number): string => (unit === 2 || unit === 3 ? 'ën' : 'en')

/** 0–99 as one word. */
export function below100(n: number): string {
  if (n < 20) return UNITS[n]!
  const u = n % 10
  const tens = TENS[Math.floor(n / 10)]!
  return u === 0 ? tens : `${UNITS[u]}${linkAfter(u)}${tens}`
}

/** The hundreds part of 100–999: honderd, tweehonderd, … */
export const hundredsWord = (h: number): string => (h === 1 ? 'honderd' : `${UNITS[h]}honderd`)

/** 0–1000 as one word, the usual spelling. */
export function numberWord(n: number): string {
  if (n === 1000) return 'duizend'
  if (n < 100) return below100(n)
  const rest = n % 100
  const head = hundredsWord(Math.floor(n / 100))
  return rest === 0 ? head : `${head}${below100(rest)}`
}

/** Every accepted spelling, the usual one first: 1 also as één, 101 also as honderdéén. */
export function numberWords(n: number): string[] {
  const word = numberWord(n)
  if (n === 1) return [word, 'één']
  if (n > 100 && n % 100 === 1) return [word, `${word.slice(0, -3)}één`]
  return [word]
}

/** Dutch words the messages name, marked for the Dutch voice (`{een}`, `{en}`, … in every message). */
const MARKED = {
  een: 'een',
  een2: 'één',
  en: 'en',
  link: 'ën',
  twee: 'twee',
  drie: 'drie',
  vier: 'vier',
  acht: 'acht',
  tien: 'tien',
  der: 'der-',
  veer: 'veer-',
  dertig: 'dertig',
  veertig: 'veertig',
  tig: '-tig',
  stems: 'dertig, veertig, tachtig',
  honderd: 'honderd',
  duizend: 'duizend',
} as const

/** `t.say` with the marked Dutch words of `MARKED` as arguments besides `args`. */
export function sayNl(t: Toolkit, key: string, args: MessageArgs = {}): Said {
  const words = Object.fromEntries(
    Object.entries(MARKED).map(([k, v]) => [k, t.foreign(NL, v)]),
  ) as MessageArgs
  return t.say(key, { ...words, ...args })
}
