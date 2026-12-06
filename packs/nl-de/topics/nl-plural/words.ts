/**
 * The nouns of nl.plural (theory.md section 1): singular with article,
 * plural, German gloss and the spelling rule that makes the plural.
 * Netherlands Dutch; unreviewed by a native speaker (gate in PLAN.md
 * phase 15). Words with variants (café, cadeau, lied, museum) are left out
 * (theory.md section 10).
 */

/** The voice and language of the pack's Dutch words. */
export const NL = 'nl-NL'

interface Noun {
  readonly id: string
  readonly article: 'de' | 'het'
  readonly plural: string
  /** German with article, as a Swiss reader says it. */
  readonly german: string
}

/**
 * Spelling rules of `-en` (theory.md section 1): nothing changes, short
 * vowel (double the consonant), long vowel (single vowel), s → z, f → v,
 * -ee → -eeën.
 */
export type EnRule = 'none' | 'short' | 'long' | 'z' | 'v' | 'ee'

export interface EnNoun extends Noun {
  readonly rule: EnRule
}

const en = (
  id: string,
  article: 'de' | 'het',
  plural: string,
  german: string,
  rule: EnRule,
): EnNoun => ({
  id,
  article,
  plural,
  german,
  rule,
})

export const EN_NOUNS: readonly EnNoun[] = [
  en('hond', 'de', 'honden', 'der Hund', 'none'),
  en('boek', 'het', 'boeken', 'das Buch', 'none'),
  en('tuin', 'de', 'tuinen', 'der Garten', 'none'),
  en('deur', 'de', 'deuren', 'die Tür', 'none'),
  en('stoel', 'de', 'stoelen', 'der Stuhl', 'none'),
  en('voet', 'de', 'voeten', 'der Fuss', 'none'),
  en('hand', 'de', 'handen', 'die Hand', 'none'),
  en('dier', 'het', 'dieren', 'das Tier', 'none'),
  en('kaart', 'de', 'kaarten', 'die Karte', 'none'),
  en('vriend', 'de', 'vrienden', 'der Freund', 'none'),
  en('bloem', 'de', 'bloemen', 'die Blume', 'none'),
  en('vrouw', 'de', 'vrouwen', 'die Frau', 'none'),
  en('bal', 'de', 'ballen', 'der Ball', 'short'),
  en('man', 'de', 'mannen', 'der Mann', 'short'),
  en('kat', 'de', 'katten', 'die Katze', 'short'),
  en('pen', 'de', 'pennen', 'der Stift', 'short'),
  en('bed', 'het', 'bedden', 'das Bett', 'short'),
  en('kop', 'de', 'koppen', 'die Tasse', 'short'),
  en('vis', 'de', 'vissen', 'der Fisch', 'short'),
  en('bus', 'de', 'bussen', 'der Bus', 'short'),
  en('les', 'de', 'lessen', 'die Lektion', 'short'),
  en('tas', 'de', 'tassen', 'die Tasche', 'short'),
  en('boom', 'de', 'bomen', 'der Baum', 'long'),
  en('maan', 'de', 'manen', 'der Mond', 'long'),
  en('raam', 'het', 'ramen', 'das Fenster', 'long'),
  en('jaar', 'het', 'jaren', 'das Jahr', 'long'),
  en('straat', 'de', 'straten', 'die Strasse', 'long'),
  en('week', 'de', 'weken', 'die Woche', 'long'),
  en('been', 'het', 'benen', 'das Bein', 'long'),
  en('oor', 'het', 'oren', 'das Ohr', 'long'),
  en('oog', 'het', 'ogen', 'das Auge', 'long'),
  en('brood', 'het', 'broden', 'das Brot', 'long'),
  en('banaan', 'de', 'bananen', 'die Banane', 'long'),
  en('huis', 'het', 'huizen', 'das Haus', 'z'),
  en('muis', 'de', 'muizen', 'die Maus', 'z'),
  en('reis', 'de', 'reizen', 'die Reise', 'z'),
  en('kaas', 'de', 'kazen', 'der Käse', 'z'),
  en('roos', 'de', 'rozen', 'die Rose', 'z'),
  en('brief', 'de', 'brieven', 'der Brief', 'v'),
  en('zee', 'de', 'zeeën', 'das Meer', 'ee'),
  en('idee', 'het', 'ideeën', 'die Idee', 'ee'),
]

/** Endings that take `-s` (theory.md section 1): -el/-er/-en and loans, -e, -je, vowel + 's. */
export type SRule = 'el' | 'e' | 'je' | 'apo'

export interface SNoun extends Noun {
  readonly rule: SRule
}

const s = (
  id: string,
  article: 'de' | 'het',
  plural: string,
  german: string,
  rule: SRule,
): SNoun => ({
  id,
  article,
  plural,
  german,
  rule,
})

export const S_NOUNS: readonly SNoun[] = [
  s('tafel', 'de', 'tafels', 'der Tisch', 'el'),
  s('appel', 'de', 'appels', 'der Apfel', 'el'),
  s('vader', 'de', 'vaders', 'der Vater', 'el'),
  s('moeder', 'de', 'moeders', 'die Mutter', 'el'),
  s('broer', 'de', 'broers', 'der Bruder', 'el'),
  s('jongen', 'de', 'jongens', 'der Junge', 'el'),
  s('lepel', 'de', 'lepels', 'der Löffel', 'el'),
  s('sleutel', 'de', 'sleutels', 'der Schlüssel', 'el'),
  s('wekker', 'de', 'wekkers', 'der Wecker', 'el'),
  s('kamer', 'de', 'kamers', 'das Zimmer', 'el'),
  s('bakker', 'de', 'bakkers', 'der Bäcker', 'el'),
  s('vogel', 'de', 'vogels', 'der Vogel', 'el'),
  s('winkel', 'de', 'winkels', 'der Laden', 'el'),
  s('computer', 'de', 'computers', 'der Computer', 'el'),
  s('hotel', 'het', 'hotels', 'das Hotel', 'el'),
  s('tante', 'de', 'tantes', 'die Tante', 'e'),
  s('pauze', 'de', 'pauzes', 'die Pause', 'e'),
  s('meisje', 'het', 'meisjes', 'das Mädchen', 'je'),
  s('huisje', 'het', 'huisjes', 'das Häuschen', 'je'),
  s('kaartje', 'het', 'kaartjes', 'das Billett', 'je'),
  s('koekje', 'het', 'koekjes', 'das Guetzli', 'je'),
  s('kopje', 'het', 'kopjes', 'das Tässchen', 'je'),
  s('biertje', 'het', 'biertjes', 'das Bierchen', 'je'),
  s('auto', 'de', "auto's", 'das Auto', 'apo'),
  s('foto', 'de', "foto's", 'das Foto', 'apo'),
  s('radio', 'de', "radio's", 'das Radio', 'apo'),
  s('opa', 'de', "opa's", 'der Opa', 'apo'),
  s('oma', 'de', "oma's", 'die Oma', 'apo'),
  s('paraplu', 'de', "paraplu's", 'der Regenschirm', 'apo'),
  s('taxi', 'de', "taxi's", 'das Taxi', 'apo'),
  s('baby', 'de', "baby's", 'das Baby', 'apo'),
  s('menu', 'het', "menu's", 'das Menü', 'apo'),
]

/** Patterns of the special plurals (theory.md section 1, table). */
export type IrregularRule = 'eren' | 'vowel' | 'long' | 'no-double'

export interface IrregularNoun extends Noun {
  readonly rule: IrregularRule
  /** The German plural, for comparison. */
  readonly germanPlural: string
}

const irr = (
  id: string,
  article: 'de' | 'het',
  plural: string,
  german: string,
  germanPlural: string,
  rule: IrregularRule,
): IrregularNoun => ({ id, article, plural, german, germanPlural, rule })

export const IRREGULAR_NOUNS: readonly IrregularNoun[] = [
  irr('kind', 'het', 'kinderen', 'das Kind', 'die Kinder', 'eren'),
  irr('ei', 'het', 'eieren', 'das Ei', 'die Eier', 'eren'),
  irr('blad', 'het', 'bladeren', 'das Blatt', 'die Blätter', 'eren'),
  irr('koe', 'de', 'koeien', 'die Kuh', 'die Kühe', 'eren'),
  irr('stad', 'de', 'steden', 'die Stadt', 'die Städte', 'vowel'),
  irr('schip', 'het', 'schepen', 'das Schiff', 'die Schiffe', 'vowel'),
  irr('lid', 'het', 'leden', 'das Mitglied', 'die Mitglieder', 'vowel'),
  irr('glas', 'het', 'glazen', 'das Glas', 'die Gläser', 'vowel'),
  irr('school', 'de', 'scholen', 'die Schule', 'die Schulen', 'long'),
  irr('dag', 'de', 'dagen', 'der Tag', 'die Tage', 'no-double'),
  irr('weg', 'de', 'wegen', 'der Weg', 'die Wege', 'no-double'),
  irr('bad', 'het', 'baden', 'das Bad', 'die Bäder', 'no-double'),
  irr('spel', 'het', 'spelen', 'das Spiel', 'die Spiele', 'no-double'),
]

export function byId<T extends { readonly id: string }>(list: readonly T[], id: string): T {
  const w = list.find((x) => x.id === id)
  if (!w) throw new Error(`unknown word ${id}`)
  return w
}
