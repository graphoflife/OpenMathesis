/**
 * The verbs and sentences of nl.passive (theory.md sections 1 and 7). Words
 * are lowercase except names, so a tile's capital letter does not give away
 * the first word. Netherlands Dutch; unreviewed by a native speaker (gate in
 * PLAN.md phase 15).
 */

/** The voice and language of the pack's Dutch words. */
export const NL = 'nl-NL'

export const capital = (s: string) => s.charAt(0).toUpperCase() + s.slice(1)

const split = (s: string) => (s ? s.split(' ') : [])

// Verbs ------------------------------------------------------------------------------

export interface PassiveVerb {
  readonly inf: string
  readonly participle: string
  /** The active form of hij/zij/het (bouwt); absent for separable verbs. */
  readonly t?: string
  readonly german: string
  /** The German participle (gebaut), where there is a single one. */
  readonly germanParticiple?: string
  /** Weak: the participle ends in -t/-d by 't kofschip (participle-form). */
  readonly weak?: boolean
  /** Unstressed prefix (be-, ver-, ont-): no ge- (ge-after-prefix). */
  readonly noGe?: boolean
  /** Separable prefix (schoon-ge-maakt): ge- between prefix and stem. */
  readonly prefix?: string
  /** «De winkel sluit», «Het brood bakt» are right in the active: no `active` mistake. */
  readonly intransitive?: boolean
}

const v = (
  inf: string,
  participle: string,
  t: string | undefined,
  german: string,
  germanParticiple: string | undefined,
  extra: Pick<PassiveVerb, 'weak' | 'noGe' | 'prefix' | 'intransitive'> = {},
): PassiveVerb => ({
  inf,
  participle,
  ...(t ? { t } : {}),
  german,
  ...(germanParticiple ? { germanParticiple } : {}),
  ...extra,
})

export const VERBS: readonly PassiveVerb[] = [
  v('bouwen', 'gebouwd', 'bouwt', 'bauen', 'gebaut', { weak: true }),
  v('maken', 'gemaakt', 'maakt', 'machen', 'gemacht', { weak: true }),
  v('lezen', 'gelezen', 'leest', 'lesen', 'gelesen'),
  v('schrijven', 'geschreven', 'schrijft', 'schreiben', 'geschrieben'),
  v('eten', 'gegeten', 'eet', 'essen', 'gegessen'),
  v('drinken', 'gedronken', 'drinkt', 'trinken', 'getrunken'),
  v('kopen', 'gekocht', 'koopt', 'kaufen', 'gekauft'),
  v('verkopen', 'verkocht', 'verkoopt', 'verkaufen', 'verkauft', { noGe: true }),
  v('sluiten', 'gesloten', 'sluit', 'schliessen', 'geschlossen', { intransitive: true }),
  v('openen', 'geopend', 'opent', 'öffnen', 'geöffnet', { weak: true, intransitive: true }),
  v('bestellen', 'besteld', 'bestelt', 'bestellen', 'bestellt', { weak: true, noGe: true }),
  v('betalen', 'betaald', 'betaalt', 'bezahlen', 'bezahlt', { weak: true, noGe: true }),
  v('repareren', 'gerepareerd', 'repareert', 'reparieren', 'repariert', { weak: true }),
  v('wassen', 'gewassen', 'wast', 'waschen', 'gewaschen'),
  v('koken', 'gekookt', 'kookt', 'kochen', 'gekocht', { weak: true, intransitive: true }),
  v('bakken', 'gebakken', 'bakt', 'backen', 'gebacken', { intransitive: true }),
  v('snijden', 'gesneden', 'snijdt', 'schneiden', 'geschnitten'),
  v('schoonmaken', 'schoongemaakt', undefined, 'putzen', 'geputzt', {
    weak: true,
    prefix: 'schoon',
  }),
  v('uitnodigen', 'uitgenodigd', undefined, 'einladen', 'eingeladen', {
    weak: true,
    prefix: 'uit',
  }),
  v('helpen', 'geholpen', 'helpt', 'helfen, bedienen', 'geholfen'),
  v('vinden', 'gevonden', 'vindt', 'finden', 'gefunden'),
  v('spreken', 'gesproken', 'spreekt', 'sprechen', 'gesprochen'),
  v('plannen', 'gepland', 'plant', 'planen', 'geplant', { weak: true }),
  v('bezoeken', 'bezocht', 'bezoekt', 'besuchen', 'besucht', { noGe: true }),
  v('brengen', 'gebracht', 'brengt', 'bringen', 'gebracht'),
  v('bezorgen', 'bezorgd', 'bezorgt', 'liefern', 'geliefert', { weak: true, noGe: true }),
  v('vertalen', 'vertaald', 'vertaalt', 'übersetzen', 'übersetzt', { weak: true, noGe: true }),
  v('halen', 'gehaald', 'haalt', 'holen', 'geholt', { weak: true }),
  v('dansen', 'gedanst', undefined, 'tanzen', 'getanzt', { weak: true }),
  v('werken', 'gewerkt', undefined, 'arbeiten', 'gearbeitet', { weak: true }),
  v('fietsen', 'gefietst', undefined, 'Velo fahren', undefined, { weak: true }),
]

export function verbByInf(inf: string): PassiveVerb {
  const x = VERBS.find((y) => y.inf === inf)
  if (!x) throw new Error(`unknown verb ${inf}`)
  return x
}

/** The participle with the other of -t/-d ('t kofschip mistake), weak verbs only. */
export function otherEnding(verb: PassiveVerb): string | undefined {
  if (!verb.weak) return undefined
  const p = verb.participle
  return p.endsWith('t') ? `${p.slice(0, -1)}d` : `${p.slice(0, -1)}t`
}

/** The participle without ge- (ge-missing); for separable verbs ge- after the prefix. */
export function withoutGe(verb: PassiveVerb): string | undefined {
  if (verb.noGe) return undefined
  const pre = verb.prefix ?? ''
  return pre + verb.participle.slice(pre.length + 2)
}

// Sentences ------------------------------------------------------------------------

export interface PassiveSentence {
  readonly id: string
  /** The subject with its article (het huis); «er» in the impersonal passive; absent without a subject. */
  readonly subj?: readonly string[]
  readonly plural: boolean
  readonly verb: string
  /** Words in front of the verb (hier, in Nederland, elke dag): the subject follows the verb. */
  readonly pre?: readonly string[]
  /** Words between the verb and the participle (door de kok, om tien uur, veel). */
  readonly mid: readonly string[]
  /** `mid` is a phrase with a preposition: it may also follow the participle. */
  readonly midPP?: boolean
  /** The active sentence for the conversion items, if there is one. */
  readonly active?: string
  /** True when the perfect passive is natural for this sentence. */
  readonly perfect: boolean
  readonly german: string
  readonly germanPerfect?: string
}

function s(
  id: string,
  subj: string,
  verb: string,
  german: string,
  germanPerfect: string | undefined,
  extra: { plural?: boolean; pre?: string; mid?: string; active?: string } = {},
): PassiveSentence {
  const mid = split(extra.mid ?? '')
  return {
    id,
    ...(subj ? { subj: split(subj) } : {}),
    plural: Boolean(extra.plural),
    verb,
    ...(extra.pre ? { pre: split(extra.pre) } : {}),
    mid,
    ...(mid.length > 0 && ['door', 'om', 'in', 'op'].includes(mid[0]!) ? { midPP: true } : {}),
    ...(extra.active ? { active: extra.active } : {}),
    perfect: Boolean(germanPerfect),
    german,
    ...(germanPerfect ? { germanPerfect } : {}),
  }
}

export const SENTENCES: readonly PassiveSentence[] = [
  s('huis', 'het huis', 'bouwen', 'Das Haus wird gebaut.', 'Das Haus ist gebaut worden.', {
    active: 'ze bouwen het huis',
  }),
  s(
    'huizen',
    'de huizen',
    'bouwen',
    'Die Häuser werden gebaut.',
    'Die Häuser sind gebaut worden.',
    { plural: true, active: 'ze bouwen de huizen' },
  ),
  s('brood', 'het brood', 'bakken', 'Das Brot wird gebacken.', 'Das Brot ist gebacken worden.', {
    active: 'ze bakken het brood',
  }),
  s(
    'brief',
    'de brief',
    'schrijven',
    'Der Brief wird geschrieben.',
    'Der Brief ist geschrieben worden.',
    { active: 'ze schrijven de brief' },
  ),
  s(
    'winkel',
    'de winkel',
    'sluiten',
    'Der Laden wird geschlossen.',
    'Der Laden ist geschlossen worden.',
    { active: 'ze sluiten de winkel' },
  ),
  s(
    'pizza',
    'de pizza',
    'bakken',
    'Die Pizza wird vom Koch gebacken.',
    'Die Pizza ist vom Koch gebacken worden.',
    { mid: 'door de kok', active: 'de kok bakt de pizza' },
  ),
  s(
    'fiets',
    'de fiets',
    'repareren',
    'Das Velo wird repariert.',
    'Das Velo ist repariert worden.',
    { active: 'ze repareren de fiets' },
  ),
  s(
    'kamer',
    'de kamer',
    'schoonmaken',
    'Das Zimmer wird geputzt.',
    'Das Zimmer ist geputzt worden.',
  ),
  s(
    'gasten',
    'de gasten',
    'uitnodigen',
    'Die Gäste werden eingeladen.',
    'Die Gäste sind eingeladen worden.',
    { plural: true },
  ),
  s('auto', 'de auto', 'verkopen', 'Das Auto wird verkauft.', 'Das Auto ist verkauft worden.', {
    active: 'ze verkopen de auto',
  }),
  s('klant', 'de klant', 'helpen', 'Der Kunde wird bedient.', 'Der Kunde ist bedient worden.', {
    active: 'ze helpen de klant',
  }),
  s(
    'rekening',
    'de rekening',
    'betalen',
    'Die Rechnung wird bezahlt.',
    'Die Rechnung ist bezahlt worden.',
    { active: 'ze betalen de rekening' },
  ),
  s(
    'museum',
    'het museum',
    'openen',
    'Das Museum wird um zehn Uhr geöffnet.',
    'Das Museum ist um zehn Uhr geöffnet worden.',
    { mid: 'om tien uur', active: 'ze openen het museum om tien uur' },
  ),
  s(
    'boodschappen',
    'de boodschappen',
    'bezorgen',
    'Die Einkäufe werden geliefert.',
    'Die Einkäufe sind geliefert worden.',
    { plural: true, active: 'ze bezorgen de boodschappen' },
  ),
  s('hier', 'Nederlands', 'spreken', 'Hier wird Niederländisch gesprochen.', undefined, {
    pre: 'hier',
  }),
  s('dansen', 'er', 'dansen', 'Es wird getanzt.', 'Es ist getanzt worden.'),
  s('fietsen', '', 'fietsen', 'In den Niederlanden wird viel Velo gefahren.', undefined, {
    pre: 'in Nederland',
    mid: 'veel',
  }),
  s('werken', 'er', 'werken', 'Es wird hart gearbeitet.', 'Es ist hart gearbeitet worden.', {
    mid: 'hard',
  }),
  s(
    'boek',
    'het boek',
    'lezen',
    'Das Buch wird vom Lehrer gelesen.',
    'Das Buch ist vom Lehrer gelesen worden.',
    { mid: 'door de leraar', active: 'de leraar leest het boek' },
  ),
  s(
    'koffie',
    'de koffie',
    'drinken',
    'Der Kaffee wird getrunken.',
    'Der Kaffee ist getrunken worden.',
  ),
  s('soep', 'de soep', 'eten', 'Die Suppe wird gegessen.', 'Die Suppe ist gegessen worden.', {
    active: 'ze eten de soep',
  }),
  s(
    'snijden',
    'het brood',
    'snijden',
    'Das Brot wird geschnitten.',
    'Das Brot ist geschnitten worden.',
    { active: 'ze snijden het brood' },
  ),
  s(
    'kleren',
    'de kleren',
    'wassen',
    'Die Kleider werden gewaschen.',
    'Die Kleider sind gewaschen worden.',
    { plural: true, active: 'ze wassen de kleren' },
  ),
  s(
    'groenten',
    'de groenten',
    'koken',
    'Das Gemüse wird gekocht.',
    'Das Gemüse ist gekocht worden.',
    { plural: true, active: 'ze koken de groenten' },
  ),
  s(
    'sleutel',
    'de sleutel',
    'vinden',
    'Der Schlüssel wird gefunden.',
    'Der Schlüssel ist gefunden worden.',
  ),
  s(
    'pakketjes',
    'de pakketjes',
    'brengen',
    'Die Päckchen werden gebracht.',
    'Die Päckchen sind gebracht worden.',
    { plural: true, active: 'ze brengen de pakketjes' },
  ),
  s(
    'bestellen',
    'de pizza',
    'bestellen',
    'Die Pizza wird bestellt.',
    'Die Pizza ist bestellt worden.',
    { active: 'ze bestellen de pizza' },
  ),
  s('tekst', 'de tekst', 'vertalen', 'Der Text wird übersetzt.', 'Der Text ist übersetzt worden.', {
    active: 'ze vertalen de tekst',
  }),
  s('vers', 'het brood', 'bakken', 'Jeden Tag wird das Brot frisch gebacken.', undefined, {
    pre: 'elke dag',
    mid: 'vers',
  }),
  s('zes', 'de winkel', 'sluiten', 'Um sechs Uhr wird der Laden geschlossen.', undefined, {
    pre: 'om zes uur',
  }),
  s(
    'toeristen',
    'het museum',
    'bezoeken',
    'Das Museum wird von vielen Touristen besucht.',
    'Das Museum ist von vielen Touristen besucht worden.',
    { mid: 'door veel toeristen', active: 'veel toeristen bezoeken het museum' },
  ),
  s('reis', 'de reis', 'plannen', 'Die Reise wird geplant.', 'Die Reise ist geplant worden.', {
    active: 'ze plannen de reis',
  }),
  s('post', 'de post', 'halen', 'Die Post wird geholt.', 'Die Post ist geholt worden.'),
  s(
    'monteur',
    'de auto',
    'repareren',
    'Das Auto wird vom Mechaniker repariert.',
    'Das Auto ist vom Mechaniker repariert worden.',
    { mid: 'door de monteur', active: 'de monteur repareert de auto' },
  ),
  s(
    'moeder',
    'de rekening',
    'betalen',
    'Die Rechnung wird von meiner Mutter bezahlt.',
    'Die Rechnung ist von meiner Mutter bezahlt worden.',
    { mid: 'door mijn moeder', active: 'mijn moeder betaalt de rekening' },
  ),
]

export function sentenceById(id: string): PassiveSentence {
  const x = SENTENCES.find((y) => y.id === id)
  if (!x) throw new Error(`unknown sentence ${id}`)
  return x
}

export type Tense = 'present' | 'perfect'

/** The auxiliary: wordt/worden (present) or is/zijn (perfect). */
export const auxOf = (x: PassiveSentence, tense: Tense) =>
  tense === 'present' ? (x.plural ? 'worden' : 'wordt') : x.plural ? 'zijn' : 'is'

/** The words before the auxiliary, and the subject words after it (after a fronted word). */
export function frame(x: PassiveSentence): { head: string[]; inverted: string[] } {
  if (x.pre) return { head: [...x.pre], inverted: [...(x.subj ?? [])] }
  return { head: [...(x.subj ?? [])], inverted: [] }
}

/** The sentence's words with a given auxiliary and participle (each may be several words). */
export function build(
  x: PassiveSentence,
  aux: readonly string[],
  participle: readonly string[],
  mid: readonly string[] = x.mid,
): string[] {
  const { head, inverted } = frame(x)
  return [...head, ...aux, ...inverted, ...mid, ...participle]
}

/** The usual word order and, for a phrase with a preposition, the one with it at the end. */
export function orders(x: PassiveSentence, tense: Tense): string[][] {
  const verb = verbByInf(x.verb)
  const aux = [auxOf(x, tense)]
  const main = build(x, aux, [verb.participle])
  if (!x.midPP) return [main]
  return [main, [...build(x, aux, [verb.participle], []), ...x.mid]]
}

/** Words as a sentence: first letter capital, full stop. */
export const written = (words: readonly string[]) => `${capital(words.join(' '))}.`
