/**
 * Number words 1–1000 for the number-word items of num.place1000 (theory.md
 * sections 1 and 7). Swiss usage: German without ß, French with septante and
 * nonante (items avoid 80–89, see theory.md section 10), traditional French
 * spelling. Romansh (Rumantsch Grischun) is AI-written and unreviewed (G4).
 */
import type { Locale } from '@openmathesis/core'

const DE_ONES = ['', 'eins', 'zwei', 'drei', 'vier', 'fünf', 'sechs', 'sieben', 'acht', 'neun']
const DE_TEENS = [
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
]
const DE_TENS = [
  '',
  '',
  'zwanzig',
  'dreissig',
  'vierzig',
  'fünfzig',
  'sechzig',
  'siebzig',
  'achtzig',
  'neunzig',
]

function german(n: number): string {
  if (n === 1000) return 'tausend'
  const h = Math.floor(n / 100)
  const r = n % 100
  const head = h === 0 ? '' : h === 1 ? 'hundert' : `${DE_ONES[h]}hundert`
  if (r === 0) return head
  const t = Math.floor(r / 10)
  const u = r % 10
  const tail =
    r < 10
      ? DE_ONES[u]!
      : r < 20
        ? DE_TEENS[u]!
        : u === 0
          ? DE_TENS[t]!
          : `${u === 1 ? 'ein' : DE_ONES[u]}und${DE_TENS[t]}`
  return head + tail
}

const FR_ONES = ['', 'un', 'deux', 'trois', 'quatre', 'cinq', 'six', 'sept', 'huit', 'neuf']
const FR_TEENS = [
  'dix',
  'onze',
  'douze',
  'treize',
  'quatorze',
  'quinze',
  'seize',
  'dix-sept',
  'dix-huit',
  'dix-neuf',
]
const FR_TENS = [
  '',
  '',
  'vingt',
  'trente',
  'quarante',
  'cinquante',
  'soixante',
  'septante',
  'huitante',
  'nonante',
]

function french(n: number): string {
  if (n === 1000) return 'mille'
  const h = Math.floor(n / 100)
  const r = n % 100
  const head = h === 0 ? '' : h === 1 ? 'cent' : `${FR_ONES[h]} cent${r === 0 ? 's' : ''}`
  if (r === 0) return head
  const t = Math.floor(r / 10)
  const u = r % 10
  const tail =
    r < 10
      ? FR_ONES[u]!
      : r < 20
        ? FR_TEENS[u]!
        : u === 0
          ? FR_TENS[t]!
          : u === 1
            ? `${FR_TENS[t]} et un`
            : `${FR_TENS[t]}-${FR_ONES[u]}`
  return head ? `${head} ${tail}` : tail
}

const IT_ONES = ['', 'uno', 'due', 'tre', 'quattro', 'cinque', 'sei', 'sette', 'otto', 'nove']
const IT_TEENS = [
  'dieci',
  'undici',
  'dodici',
  'tredici',
  'quattordici',
  'quindici',
  'sedici',
  'diciassette',
  'diciotto',
  'diciannove',
]
const IT_TENS = [
  '',
  '',
  'venti',
  'trenta',
  'quaranta',
  'cinquanta',
  'sessanta',
  'settanta',
  'ottanta',
  'novanta',
]

function italian(n: number): string {
  if (n === 1000) return 'mille'
  const h = Math.floor(n / 100)
  const r = n % 100
  const head = h === 0 ? '' : h === 1 ? 'cento' : `${IT_ONES[h]}cento`
  if (r === 0) return head
  const t = Math.floor(r / 10)
  const u = r % 10
  let tail: string
  if (r < 10) tail = IT_ONES[u]!
  else if (r < 20) tail = IT_TEENS[u]!
  else if (u === 0) tail = IT_TENS[t]!
  else {
    // venti + uno → ventuno, venti + otto → ventotto; a final "tre" takes an accent.
    const tens = u === 1 || u === 8 ? IT_TENS[t]!.slice(0, -1) : IT_TENS[t]!
    tail = tens + (u === 3 ? 'tré' : IT_ONES[u]!)
  }
  if (r === 3 && head) tail = 'tré'
  // cento + otto → centotto, cento + ottanta → centottanta.
  const joined = head && /^o/.test(tail) ? head.slice(0, -1) + tail : head + tail
  return joined
}

const EN_ONES = ['', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine']
const EN_TEENS = [
  'ten',
  'eleven',
  'twelve',
  'thirteen',
  'fourteen',
  'fifteen',
  'sixteen',
  'seventeen',
  'eighteen',
  'nineteen',
]
const EN_TENS = [
  '',
  '',
  'twenty',
  'thirty',
  'forty',
  'fifty',
  'sixty',
  'seventy',
  'eighty',
  'ninety',
]

function english(n: number): string {
  if (n === 1000) return 'one thousand'
  const h = Math.floor(n / 100)
  const r = n % 100
  const head = h === 0 ? '' : `${EN_ONES[h]} hundred`
  if (r === 0) return head
  const t = Math.floor(r / 10)
  const u = r % 10
  const tail =
    r < 10
      ? EN_ONES[u]!
      : r < 20
        ? EN_TEENS[u]!
        : u === 0
          ? EN_TENS[t]!
          : `${EN_TENS[t]}-${EN_ONES[u]}`
  return head ? `${head} and ${tail}` : tail
}

const RM_ONES = ['', 'in', 'dus', 'trais', 'quatter', 'tschintg', 'sis', 'set', 'otg', 'nov']
const RM_TEENS = [
  'diesch',
  'endesch',
  'dudesch',
  'tredesch',
  'quattordesch',
  'quindesch',
  'sedesch',
  'deschset',
  'deschdotg',
  'deschnov',
]
const RM_TENS = [
  '',
  '',
  'ventg',
  'trenta',
  'quaranta',
  'tschuncanta',
  'sessanta',
  'settanta',
  'otganta',
  'nonanta',
]
const RM_HUNDREDS = [
  '',
  'tschient',
  'duatschient',
  'traitschient',
  'quattertschient',
  'tschintgtschient',
  'sistschient',
  'settschient',
  'otgtschient',
  'novtschient',
]

function romansh(n: number): string {
  if (n === 1000) return 'milli'
  const h = Math.floor(n / 100)
  const r = n % 100
  const head = RM_HUNDREDS[h]!
  if (r === 0) return head
  const t = Math.floor(r / 10)
  const u = r % 10
  let tail: string
  if (r < 10) tail = RM_ONES[u]!
  else if (r < 20) tail = RM_TEENS[u]!
  else if (u === 0) tail = RM_TENS[t]!
  else if (t === 2) tail = u === 1 || u === 8 ? `ventg${RM_ONES[u]}` : `ventga${RM_ONES[u]}`
  else {
    // trenta + in → trentin, quaranta + otg → quarantotg.
    const tens = RM_TENS[t]!
    tail = u === 1 || u === 8 ? tens.slice(0, -1) + RM_ONES[u]! : tens + RM_ONES[u]!
  }
  return head + tail
}

/** The number word of n (1–1000) in the locale. */
export function numberWord(n: number, locale: Locale): string {
  switch (locale) {
    case 'de-CH':
      return german(n)
    case 'fr-CH':
      return french(n)
    case 'it-CH':
      return italian(n)
    case 'en':
      return english(n)
    case 'rm':
      return romansh(n)
  }
}
