/**
 * The verbs and sentence frames of nl.present (theory.md sections 1 and 6):
 * regular Netherlands Dutch verbs with their stem and the form with -t, the
 * spelling rules the stem needs, and short sentences (pronoun + verb +
 * complement) with their German translation. Unreviewed by a native speaker
 * (gate in PLAN.md phase 15).
 */

/** The voice and language of the pack's Dutch words. */
export const NL = 'nl-NL'

/** The spelling rules from infinitive to stem (theory.md section 1). */
export type StemRule = 'vowel' | 'consonant' | 'vz' | 'short'

export interface Verb {
  /** The infinitive, also the id. */
  readonly inf: string
  /** The stem: the ik form. */
  readonly stem: string
  /** The form of jij, u, hij, zij (singular): stem + t, written correctly. */
  readonly t: string
  /** German infinitive. */
  readonly german: string
  /** Theory group A–E for the stem items; `undefined` keeps the verb out of them. */
  readonly group?: 'A' | 'B' | 'C' | 'D' | 'E'
  /** The spelling rules between infinitive and stem, in the order they apply. */
  readonly rules: readonly StemRule[]
}

const v = (
  inf: string,
  stem: string,
  german: string,
  group: Verb['group'],
  rules: readonly StemRule[] = [],
  t = stem.endsWith('t') ? stem : `${stem}t`,
): Verb => ({ inf, stem, t, german, group, rules })

export const VERBS: readonly Verb[] = [
  // A: remove -en, nothing else changes.
  v('werken', 'werk', 'arbeiten', 'A'),
  v('kijken', 'kijk', 'schauen', 'A'),
  v('helpen', 'help', 'helfen', 'A'),
  v('drinken', 'drink', 'trinken', 'A'),
  v('fietsen', 'fiets', 'Velo fahren', 'A'),
  v('wandelen', 'wandel', 'wandern', 'A'),
  v('dansen', 'dans', 'tanzen', 'A'),
  v('zingen', 'zing', 'singen', 'A'),
  v('luisteren', 'luister', 'zuhören', 'A'),
  v('huilen', 'huil', 'weinen', 'A'),
  v('lachen', 'lach', 'lachen', 'A'),
  v('bouwen', 'bouw', 'bauen', 'A'),
  v('wachten', 'wacht', 'warten', 'A'),
  v('vinden', 'vind', 'finden', 'A'),
  v('worden', 'word', 'werden', 'A'),
  // komen → kom keeps a short vowel (an exception to the doubling): not a stem item.
  v('komen', 'kom', 'kommen', undefined),
  // houden: (check) in theory.md section 10, only in the endings items.
  v('houden', 'houd', 'lieben (houden van)', undefined),
  // B: the long vowel is written double.
  v('maken', 'maak', 'machen', 'B', ['vowel']),
  v('eten', 'eet', 'essen', 'B', ['vowel']),
  v('lopen', 'loop', 'gehen, laufen', 'B', ['vowel']),
  v('slapen', 'slaap', 'schlafen', 'B', ['vowel']),
  v('wonen', 'woon', 'wohnen', 'B', ['vowel']),
  v('spelen', 'speel', 'spielen', 'B', ['vowel']),
  v('leren', 'leer', 'lernen', 'B', ['vowel']),
  v('kopen', 'koop', 'kaufen', 'B', ['vowel']),
  v('nemen', 'neem', 'nehmen', 'B', ['vowel']),
  v('vragen', 'vraag', 'fragen', 'B', ['vowel']),
  v('praten', 'praat', 'sprechen, reden', 'B', ['vowel']),
  v('betalen', 'betaal', 'bezahlen', 'B', ['vowel']),
  v('huren', 'huur', 'mieten', 'B', ['vowel']),
  v('vergeten', 'vergeet', 'vergessen', 'B', ['vowel']),
  v('studeren', 'studeer', 'studieren', 'B', ['vowel']),
  v('heten', 'heet', 'heissen', 'B', ['vowel']),
  v('dragen', 'draag', 'tragen', 'B', ['vowel']),
  // C: the double consonant becomes single.
  v('zitten', 'zit', 'sitzen', 'C', ['consonant']),
  v('zetten', 'zet', 'setzen, stellen', 'C', ['consonant']),
  v('stoppen', 'stop', 'anhalten', 'C', ['consonant']),
  v('zwemmen', 'zwem', 'schwimmen', 'C', ['consonant']),
  v('rennen', 'ren', 'rennen', 'C', ['consonant']),
  v('bakken', 'bak', 'backen', 'C', ['consonant']),
  v('wassen', 'was', 'waschen', 'C', ['consonant']),
  v('kennen', 'ken', 'kennen', 'C', ['consonant']),
  v('stappen', 'stap', 'steigen, treten', 'C', ['consonant']),
  v('bellen', 'bel', 'anrufen', 'C', ['consonant']),
  v('beginnen', 'begin', 'beginnen', 'C', ['consonant']),
  v('zeggen', 'zeg', 'sagen', 'C', ['consonant']),
  v('bestellen', 'bestel', 'bestellen', 'C', ['consonant']),
  // D: v → f and z → s at the end (some also double the vowel).
  v('schrijven', 'schrijf', 'schreiben', 'D', ['vz']),
  v('blijven', 'blijf', 'bleiben', 'D', ['vz']),
  v('leven', 'leef', 'leben', 'D', ['vowel', 'vz']),
  v('geven', 'geef', 'geben', 'D', ['vowel', 'vz']),
  v('reizen', 'reis', 'reisen', 'D', ['vz']),
  v('verhuizen', 'verhuis', 'umziehen', 'D', ['vz']),
  v('lezen', 'lees', 'lesen', 'D', ['vowel', 'vz']),
  v('kiezen', 'kies', 'wählen', 'D', ['vz']),
  v('geloven', 'geloof', 'glauben', 'D', ['vowel', 'vz']),
  // E: no -en to remove.
  v('gaan', 'ga', 'gehen, fahren', 'E', ['short'], 'gaat'),
  v('staan', 'sta', 'stehen', 'E', ['short'], 'staat'),
  v('doen', 'doe', 'tun, machen', 'E', ['short'], 'doet'),
  v('zien', 'zie', 'sehen', 'E', ['short'], 'ziet'),
  v('slaan', 'sla', 'schlagen', 'E', ['short'], 'slaat'),
]

export function verbByInf(inf: string): Verb {
  const verb = VERBS.find((x) => x.inf === inf)
  if (!verb) throw new Error(`unknown verb ${inf}`)
  return verb
}

/** The infinitive without -en (the first step of the stem recipe). */
export const withoutEn = (verb: Verb) => verb.inf.slice(0, -2)

/** How the form is built: plain, stem ends in t, stem ends in d, or a gaan/doen verb. */
export type EndingClass = 'plain' | 't' | 'd' | 'short'

export function endingClass(verb: Verb): EndingClass {
  if (verb.rules.includes('short')) return 'short'
  if (verb.stem.endsWith('t')) return 't'
  if (verb.stem.endsWith('d')) return 'd'
  return 'plain'
}

// Persons -----------------------------------------------------------------------------

export const PERSONS = [
  'ik',
  'jij',
  'je',
  'u',
  'hij',
  'zij',
  'wij',
  'we',
  'jullie',
  'zijPl',
] as const
export type Person = (typeof PERSONS)[number]

/** ik / t-column / plural (theory.md section 4, the three-column table). */
export type Column = 'stem' | 't' | 'plural'

export function column(p: Person): Column {
  if (p === 'ik') return 'stem'
  if (p === 'wij' || p === 'we' || p === 'jullie' || p === 'zijPl') return 'plural'
  return 't'
}

/** The pronoun as written. */
export const pronoun = (p: Person) => (p === 'zijPl' ? 'zij' : p)

/** The Dutch form of `verb` for `p` in a statement. */
export function form(verb: Verb, p: Person): string {
  const c = column(p)
  return c === 'stem' ? verb.stem : c === 't' ? verb.t : verb.inf
}

/** Index into the German forms: ich, du, er/sie, wir, ihr, sie/Sie. */
const GERMAN_INDEX: Readonly<Record<Person, number>> = {
  ik: 0,
  jij: 1,
  je: 1,
  u: 5,
  hij: 2,
  zij: 2,
  wij: 3,
  we: 3,
  jullie: 4,
  zijPl: 5,
}

const GERMAN_PRONOUN: Readonly<Record<Person, string>> = {
  ik: 'ich',
  jij: 'du',
  je: 'du',
  u: 'Sie',
  hij: 'er',
  zij: 'sie',
  wij: 'wir',
  we: 'wir',
  jullie: 'ihr',
  zijPl: 'sie',
}

// Frames ------------------------------------------------------------------------------

export interface Frame {
  readonly id: string
  readonly verb: string
  /** The Dutch complement after the verb. */
  readonly rest: string
  /** German forms: ich, du, er/sie, wir, ihr, sie/Sie. */
  readonly de: readonly [string, string, string, string, string, string]
  /** The German complement after the verb (and the subject, in a question). */
  readonly deRest: string
}

type Six = Frame['de']
const reg = (s: string): Six => [`${s}e`, `${s}st`, `${s}t`, `${s}en`, `${s}t`, `${s}en`]
const regT = (s: string): Six => [`${s}e`, `${s}est`, `${s}et`, `${s}en`, `${s}et`, `${s}en`]
const regS = (s: string): Six => [`${s}e`, `${s}t`, `${s}t`, `${s}en`, `${s}t`, `${s}en`]

const f = (id: string, verb: string, rest: string, de: Six, deRest: string): Frame => ({
  id,
  verb,
  rest,
  de,
  deRest,
})

export const FRAMES: readonly Frame[] = [
  f('wonen-utrecht', 'wonen', 'in Utrecht', reg('wohn'), 'in Utrecht'),
  f('wonen-zurich', 'wonen', 'in Zürich', reg('wohn'), 'in Zürich'),
  f('werken-bakker', 'werken', 'bij de bakker', regT('arbeit'), 'beim Bäcker'),
  f('werken-amsterdam', 'werken', 'in Amsterdam', regT('arbeit'), 'in Amsterdam'),
  f(
    'fietsen-station',
    'fietsen',
    'naar het station',
    ['fahre', 'fährst', 'fährt', 'fahren', 'fahrt', 'fahren'],
    'mit dem Velo zum Bahnhof',
  ),
  f('drinken-koffie', 'drinken', 'koffie', reg('trink'), 'Kaffee'),
  f('drinken-thee', 'drinken', 'thee', reg('trink'), 'Tee'),
  f(
    'lezen-boek',
    'lezen',
    'een boek',
    ['lese', 'liest', 'liest', 'lesen', 'lest', 'lesen'],
    'ein Buch',
  ),
  f('spelen-buiten', 'spelen', 'buiten', reg('spiel'), 'draussen'),
  f(
    'slapen-goed',
    'slapen',
    'goed',
    ['schlafe', 'schläfst', 'schläft', 'schlafen', 'schlaft', 'schlafen'],
    'gut',
  ),
  f('leren-nederlands', 'leren', 'Nederlands', reg('lern'), 'Niederländisch'),
  f('kopen-kaas', 'kopen', 'kaas', reg('kauf'), 'Käse'),
  f('komen-duitsland', 'komen', 'uit Duitsland', reg('komm'), 'aus Deutschland'),
  f('kijken-tv', 'kijken', 'televisie', reg('schau'), 'fern'),
  f('luisteren-muziek', 'luisteren', 'naar muziek', reg('hör'), 'Musik'),
  f('zwemmen-zwembad', 'zwemmen', 'in het zwembad', reg('schwimm'), 'im Schwimmbad'),
  f('reizen-trein', 'reizen', 'met de trein', regS('reis'), 'mit dem Zug'),
  f('bellen-anna', 'bellen', 'Anna', reg('ruf'), 'Anna an'),
  f('zingen-lied', 'zingen', 'een lied', reg('sing'), 'ein Lied'),
  f('dansen-cafe', 'dansen', 'in het café', regS('tanz'), 'im Café'),
  f('schrijven-brief', 'schrijven', 'een brief', reg('schreib'), 'einen Brief'),
  // Stems ending in t or d, and gaan/staan/doen/zien.
  f('eten-brood', 'eten', 'brood', ['esse', 'isst', 'isst', 'essen', 'esst', 'essen'], 'Brot'),
  f('wachten-bus', 'wachten', 'op de bus', regT('wart'), 'auf den Bus'),
  f(
    'praten-buurman',
    'praten',
    'met de buurman',
    ['spreche', 'sprichst', 'spricht', 'sprechen', 'sprecht', 'sprechen'],
    'mit dem Nachbarn',
  ),
  f('zitten-trein', 'zitten', 'in de trein', regS('sitz'), 'im Zug'),
  f('vinden-boek', 'vinden', 'het boek leuk', regT('find'), 'das Buch gut'),
  f('houden-muziek', 'houden', 'van muziek', reg('lieb'), 'Musik'),
  f(
    'worden-moe',
    'worden',
    'moe',
    ['werde', 'wirst', 'wird', 'werden', 'werdet', 'werden'],
    'müde',
  ),
  f('gaan-huis', 'gaan', 'naar huis', reg('geh'), 'nach Hause'),
  f(
    'zien-zee',
    'zien',
    'de zee',
    ['sehe', 'siehst', 'sieht', 'sehen', 'seht', 'sehen'],
    'das Meer',
  ),
  f('staan-deur', 'staan', 'bij de deur', reg('steh'), 'an der Tür'),
  f('doen-afwas', 'doen', 'de afwas', reg('spül'), 'ab'),
]

export function frameById(id: string): Frame {
  const frame = FRAMES.find((x) => x.id === id)
  if (!frame) throw new Error(`unknown frame ${id}`)
  return frame
}

export const frameVerb = (frame: Frame) => verbByInf(frame.verb)

const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1)

/** "Jij werkt in Amsterdam." */
export const dutchStatement = (frame: Frame, p: Person) =>
  `${cap(pronoun(p))} ${form(frameVerb(frame), p)} ${frame.rest}.`

/** The question words: verb (jij/je without -t) first, then the pronoun and the rest. */
export function questionWords(frame: Frame, p: Person): string[] {
  const verb = frameVerb(frame)
  const head = p === 'jij' || p === 'je' ? verb.stem : form(verb, p)
  return [cap(head), pronoun(p), ...frame.rest.split(' ')]
}

/** "Werk jij in Amsterdam?" */
export const dutchQuestion = (frame: Frame, p: Person) => `${questionWords(frame, p).join(' ')}?`

/** "Du arbeitest in Amsterdam." */
export const germanStatement = (frame: Frame, p: Person) =>
  `${cap(GERMAN_PRONOUN[p])} ${frame.de[GERMAN_INDEX[p]]} ${frame.deRest}.`

/** "Arbeitest du in Amsterdam?" */
export const germanQuestion = (frame: Frame, p: Person) =>
  `${cap(frame.de[GERMAN_INDEX[p]]!)} ${GERMAN_PRONOUN[p]} ${frame.deRest}?`
