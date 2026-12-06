/**
 * The words of nl.sounds (theory.md sections 1 and 7): letter groups (ui, ij,
 * ei, oe, eu, ou/au) and long and short vowels. Netherlands Dutch; unreviewed
 * by a native speaker (gate in PLAN.md phase 15).
 */

/** The voice and language of the pack's Dutch words. */
export const NL = 'nl-NL'

// Letter groups -----------------------------------------------------------------------

export const GROUPS = ['ui', 'ij', 'ei', 'oe', 'eu', 'ou', 'au'] as const
export type Group = (typeof GROUPS)[number]

/** The mistakes of nl.sounds.letters (theory.md section 6). */
export type LetterTag = 'ij-ei' | 'ui-au' | 'oe-u' | 'eu-ui' | 'ou-au'

/**
 * Wrong spellings of a group, the first occurrence replaced: the first is
 * the swap of the confusable pair (tagged), the second another reflex
 * (tagged when the note has a rule for it).
 */
export const VARIANTS: Readonly<Record<Group, readonly { to: string; tag?: LetterTag }[]>> = {
  ui: [
    { to: 'eu', tag: 'eu-ui' },
    { to: 'au', tag: 'ui-au' },
  ],
  ij: [{ to: 'ei', tag: 'ij-ei' }, { to: 'y' }],
  ei: [{ to: 'ij', tag: 'ij-ei' }, { to: 'ai' }],
  oe: [{ to: 'u', tag: 'oe-u' }, { to: 'oo' }],
  eu: [{ to: 'ui', tag: 'eu-ui' }, { to: 'ö' }],
  ou: [{ to: 'au', tag: 'ou-au' }, { to: 'o' }],
  au: [{ to: 'ou', tag: 'ou-au' }, { to: 'o' }],
}

export interface LetterWord {
  readonly word: string
  /** German gloss, as a Swiss reader says it. */
  readonly german: string
  readonly group: Group
  /** Picture name from the picture set, for level 1. */
  readonly picture?: string
}

const w = (word: string, german: string, group: Group, picture?: string): LetterWord =>
  picture ? { word, german, group, picture } : { word, german, group }

export const LETTER_WORDS: readonly LetterWord[] = [
  w('huis', 'Haus', 'ui', 'house'),
  w('tuin', 'Garten', 'ui', 'garden'),
  w('uit', 'aus', 'ui'),
  w('muis', 'Maus', 'ui', 'mouse'),
  w('bruin', 'braun', 'ui', 'brown'),
  w('buiten', 'draussen', 'ui'),
  w('fruit', 'Obst', 'ui'),
  w('duif', 'Taube', 'ui'),
  w('kruis', 'Kreuz', 'ui'),
  w('ruim', 'geräumig', 'ui'),
  w('wijn', 'Wein', 'ij', 'wine'),
  w('tijd', 'Zeit', 'ij'),
  w('mijn', 'mein', 'ij'),
  w('prijs', 'Preis', 'ij'),
  w('vijf', 'fünf', 'ij'),
  w('ijs', 'Glace', 'ij', 'ice-cream'),
  w('kijken', 'schauen', 'ij'),
  w('zijn', 'sein', 'ij'),
  w('rijst', 'Reis', 'ij'),
  w('pijn', 'Schmerz', 'ij'),
  w('tijger', 'Tiger', 'ij'),
  w('wijs', 'weise', 'ij'),
  w('ei', 'Ei', 'ei', 'egg'),
  w('klein', 'klein', 'ei'),
  w('trein', 'Zug', 'ei', 'train'),
  w('reis', 'Reise', 'ei'),
  w('meisje', 'Mädchen', 'ei', 'girl'),
  w('eigen', 'eigen', 'ei'),
  w('eind', 'Ende', 'ei'),
  w('veilig', 'sicher', 'ei'),
  w('plein', 'Platz', 'ei'),
  w('boek', 'Buch', 'oe', 'book'),
  w('goed', 'gut', 'oe'),
  w('moe', 'müde', 'oe'),
  w('voet', 'Fuss', 'oe', 'foot'),
  w('stoel', 'Stuhl', 'oe', 'chair'),
  w('doen', 'tun', 'oe'),
  w('zoeken', 'suchen', 'oe'),
  w('groen', 'grün', 'oe', 'green'),
  w('hoe', 'wie', 'oe'),
  w('koe', 'Kuh', 'oe', 'cow'),
  w('neus', 'Nase', 'eu', 'nose'),
  w('deur', 'Tür', 'eu', 'door'),
  w('leuk', 'toll', 'eu'),
  w('kleur', 'Farbe', 'eu'),
  w('keuken', 'Küche', 'eu', 'kitchen'),
  w('reus', 'Riese', 'eu'),
  w('koud', 'kalt', 'ou'),
  w('oud', 'alt', 'ou'),
  w('vrouw', 'Frau', 'ou'),
  w('zout', 'Salz', 'ou'),
  w('hout', 'Holz', 'ou'),
  w('bouwen', 'bauen', 'ou'),
  w('blauw', 'blau', 'au', 'blue'),
  w('auto', 'Auto', 'au', 'car'),
  w('pauze', 'Pause', 'au'),
  w('saus', 'Sauce', 'au'),
]

export function letterWord(word: string): LetterWord {
  const found = LETTER_WORDS.find((x) => x.word === word)
  if (!found) throw new Error(`unknown word ${word}`)
  return found
}

/** The word with the first occurrence of its group replaced by `to`. */
export const respell = (x: LetterWord, to: string): string => x.word.replace(x.group, to)

/** "ij" and "ei" are one family, as are "ou" and "au": they share a hint and a rule. */
export const family = (g: Group): string => (g === 'ei' ? 'ij' : g === 'au' ? 'ou' : g)

// Vowel length -------------------------------------------------------------------------

/** A minimal pair: short vowel and long vowel, with their German glosses. */
export interface LengthPair {
  readonly short: string
  readonly shortGerman: string
  readonly long: string
  readonly longGerman: string
}

const p = (short: string, shortGerman: string, long: string, longGerman: string): LengthPair => ({
  short,
  shortGerman,
  long,
  longGerman,
})

export const PAIRS: readonly LengthPair[] = [
  p('man', 'der Mann', 'maan', 'der Mond'),
  p('zon', 'die Sonne', 'zoon', 'der Sohn'),
  p('ben', '(ich) bin', 'been', 'das Bein'),
  p('tak', 'der Ast', 'taak', 'die Aufgabe'),
  p('lat', 'die Latte', 'laat', 'spät'),
  p('zak', 'der Sack', 'zaak', 'die Sache'),
  p('kop', 'der Kopf', 'koop', '(ich) kaufe'),
  p('bot', 'der Knochen', 'boot', 'das Boot'),
  p('pot', 'der Topf', 'poot', 'die Pfote'),
  p('bos', 'der Wald', 'boos', 'böse'),
]

/** A one-syllable word typed from its German gloss: long (double) or short (single) vowel. */
export interface LengthWord {
  readonly word: string
  readonly german: string
  readonly long: boolean
  readonly picture?: string
}

const l = (word: string, german: string, long: boolean, picture?: string): LengthWord =>
  picture ? { word, german, long, picture } : { word, german, long }

export const LENGTH_WORDS: readonly LengthWord[] = [
  l('boom', 'der Baum', true, 'tree'),
  l('vuur', 'das Feuer', true),
  l('jaar', 'das Jahr', true),
  l('raam', 'das Fenster', true, 'window'),
  l('kaas', 'der Käse', true, 'cheese'),
  l('brood', 'das Brot', true, 'bread'),
  l('rood', 'rot', true, 'red'),
  l('groot', 'gross', true),
  l('zee', 'das Meer', true),
  l('twee', 'zwei', true),
  l('muur', 'die Mauer', true),
  l('kat', 'die Katze', false, 'cat'),
  l('bus', 'der Bus', false, 'bus'),
  l('vis', 'der Fisch', false, 'fish'),
  l('bal', 'der Ball', false, 'ball'),
  l('bed', 'das Bett', false, 'bed'),
  l('pen', 'der Stift', false, 'pen'),
]

/** A noun with its plural (open syllable: long vowel single; short vowel: consonant doubled). */
export interface PluralWord {
  readonly singular: string
  readonly plural: string
  /** Other accepted plurals (zoon: zonen and zoons). */
  readonly also?: readonly string[]
  readonly german: string
  readonly germanPlural: string
  readonly long: boolean
}

/** Splits a one-syllable word: the start up to the vowel, the vowel letters, the final consonant. */
export function parts(word: string): { start: string; vowel: string; end: string } {
  const m = /^([^aeiou]*)([aeiou]+)([^aeiou]?)$/.exec(word)
  if (!m) throw new Error(`not a one-syllable word: ${word}`)
  return { start: m[1]!, vowel: m[2]!, end: m[3]! }
}

const plural = (
  singular: string,
  german: string,
  germanPlural: string,
  long: boolean,
  also?: readonly string[],
): PluralWord => {
  const { start, vowel, end } = parts(singular)
  const form = long ? `${start}${vowel[0]}${end}en` : `${start}${vowel}${end}${end}en`
  return also
    ? { singular, plural: form, also, german, germanPlural, long }
    : { singular, plural: form, german, germanPlural, long }
}

export const PLURALS: readonly PluralWord[] = [
  plural('boom', 'der Baum', 'die Bäume', true),
  plural('maan', 'der Mond', 'die Monde', true),
  plural('raam', 'das Fenster', 'die Fenster', true),
  plural('been', 'das Bein', 'die Beine', true),
  plural('jaar', 'das Jahr', 'die Jahre', true),
  plural('straat', 'die Strasse', 'die Strassen', true),
  plural('zoon', 'der Sohn', 'die Söhne', true, ['zoons']),
  plural('boot', 'das Boot', 'die Boote', true),
  plural('taak', 'die Aufgabe', 'die Aufgaben', true),
  plural('muur', 'die Mauer', 'die Mauern', true),
  plural('uur', 'die Stunde', 'die Stunden', true),
  plural('man', 'der Mann', 'die Männer', false),
  plural('bal', 'der Ball', 'die Bälle', false),
  plural('vis', 'der Fisch', 'die Fische', false),
  plural('kat', 'die Katze', 'die Katzen', false),
  plural('bus', 'der Bus', 'die Busse', false),
  plural('pot', 'der Topf', 'die Töpfe', false),
  plural('bos', 'der Wald', 'die Wälder', false),
  plural('zak', 'der Sack', 'die Säcke', false),
  plural('kop', 'der Kopf', 'die Köpfe', false),
  plural('pen', 'der Stift', 'die Stifte', false),
]

export function pluralWord(singular: string): PluralWord {
  const found = PLURALS.find((x) => x.singular === singular)
  if (!found) throw new Error(`unknown word ${singular}`)
  return found
}

export function lengthWord(word: string): LengthWord {
  const found = LENGTH_WORDS.find((x) => x.word === word)
  if (!found) throw new Error(`unknown word ${word}`)
  return found
}

/** The plural cut into syllables: "bo-men", "man-nen". */
export function sliced(x: PluralWord): string {
  const { start, vowel, end } = parts(x.singular)
  return x.long ? `${start}${vowel[0]}-${end}en` : `${start}${vowel}${end}-${end}en`
}

/** The long vowel written single (maan → man) or the short vowel written double (kat → kaat). */
export function otherLength(word: string, long: boolean): string | undefined {
  const { start, vowel, end } = parts(word)
  if (long) return `${start}${vowel[0]}${end}`
  // Only a, e, o, u are doubled in Dutch spelling (no "ii").
  return 'aeou'.includes(vowel) ? `${start}${vowel}${vowel}${end}` : undefined
}
