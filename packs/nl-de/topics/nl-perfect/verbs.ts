/**
 * The verbs and sentences of nl.perfect (theory.md sections 1, 6 and 7):
 * weak verbs with their stem (participle computed with 't kofschip), strong
 * and mixed verbs with their participle learnt by heart, and perfect-tense
 * sentences with their auxiliary. Netherlands Dutch, unreviewed by a native
 * speaker (gate in PLAN.md phase 15). tekenen and glimlachen (marked *(check)*
 * in the note) and the -eren verbs are left out.
 */

/** The voice and language of the pack's Dutch words. */
export const NL = 'nl-NL'

export type Aux = 'hebben' | 'zijn'

// Weak verbs ---------------------------------------------------------------------------

/**
 * Item groups of the weak verbs (theory.md section 3): `easy` stems ending in
 * another consonant, `td` stems that end in t or d already, `vz` infinitives
 * with v or z before -en, `prefix` verbs with an unstressed prefix (no ge-).
 */
export type WeakGroup = 'easy' | 'td' | 'vz' | 'prefix'

export interface WeakVerb {
  readonly inf: string
  /** The stem: the ik form of the present. */
  readonly stem: string
  /** German infinitive (gloss). */
  readonly german: string
  /** The German participle a student might type back; absent where none fits. */
  readonly germanPart?: string
  readonly group: WeakGroup
  readonly aux: Aux
}

const w = (
  inf: string,
  stem: string,
  german: string,
  germanPart: string | undefined,
  group: WeakGroup,
  aux: Aux = 'hebben',
): WeakVerb =>
  germanPart ? { inf, stem, german, germanPart, group, aux } : { inf, stem, german, group, aux }

export const WEAK: readonly WeakVerb[] = [
  // -t: the infinitive's consonant before -en is in 't kofschip.
  w('werken', 'werk', 'arbeiten', 'gearbeitet', 'easy'),
  w('maken', 'maak', 'machen', 'gemacht', 'easy'),
  // koken: German "gekocht" is also the Dutch participle of kopen (theory.md 6): no German bug.
  w('koken', 'kook', 'kochen', undefined, 'easy'),
  w('fietsen', 'fiets', 'Velo fahren', undefined, 'easy'),
  w('stoppen', 'stop', 'anhalten, stoppen', 'gestoppt', 'easy'),
  w('hopen', 'hoop', 'hoffen', 'gehofft', 'easy'),
  w('dansen', 'dans', 'tanzen', 'getanzt', 'easy'),
  w('pakken', 'pak', 'nehmen, packen', 'gepackt', 'easy'),
  w('douchen', 'douch', 'duschen', 'geduscht', 'easy'),
  // -d: the consonant is not in 't kofschip.
  w('wonen', 'woon', 'wohnen', 'gewohnt', 'easy'),
  w('spelen', 'speel', 'spielen', 'gespielt', 'easy'),
  w('leren', 'leer', 'lernen', 'gelernt', 'easy'),
  w('huren', 'huur', 'mieten', 'gemietet', 'easy'),
  w('bellen', 'bel', 'anrufen', 'angerufen', 'easy'),
  w('horen', 'hoor', 'hören', 'gehört', 'easy'),
  w('vragen', 'vraag', 'fragen', 'gefragt', 'easy'),
  w('halen', 'haal', 'holen', 'geholt', 'easy'),
  // The stem ends in t or d already: nothing is added.
  w('praten', 'praat', 'reden', 'geredet', 'td'),
  w('wachten', 'wacht', 'warten', 'gewartet', 'td'),
  w('antwoorden', 'antwoord', 'antworten', 'geantwortet', 'td'),
  // v or z in the infinitive: -d, though the stem is written with f or s.
  w('leven', 'leef', 'leben', 'gelebt', 'vz'),
  w('reizen', 'reis', 'reisen', 'gereist', 'vz'),
  // Unstressed prefix: no ge-.
  w('bestellen', 'bestel', 'bestellen', 'bestellt', 'prefix'),
  w('verhuizen', 'verhuis', 'umziehen', 'umgezogen', 'prefix', 'zijn'),
  w('ontmoeten', 'ontmoet', 'treffen', 'getroffen', 'prefix'),
  w('herhalen', 'herhaal', 'wiederholen', 'wiederholt', 'prefix'),
  w('betalen', 'betaal', 'bezahlen', 'bezahlt', 'prefix'),
]

export const weakByInf = (inf: string): WeakVerb => {
  const verb = WEAK.find((x) => x.inf === inf)
  if (!verb) throw new Error(`unknown weak verb ${inf}`)
  return verb
}

const KOFSCHIP = ['t', 'k', 'f', 's', 'ch', 'p']

/** The infinitive without -en, as written (lev, reiz, stopp). */
export const rawStem = (verb: WeakVerb) => verb.inf.slice(0, -2)

/** The infinitive's last consonant before -en (k, n, v, ch). */
export const lastSound = (verb: WeakVerb) => {
  const raw = rawStem(verb)
  return raw.endsWith('ch') ? 'ch' : raw.slice(-1)
}

/** The ending by 't kofschip: t or d; empty when the stem ends in t or d already. */
export const ending = (verb: WeakVerb): '' | 't' | 'd' => {
  if (verb.stem.endsWith('t') || verb.stem.endsWith('d')) return ''
  return KOFSCHIP.includes(lastSound(verb)) ? 't' : 'd'
}

/** The ending 't kofschip would give, ignoring that the stem ends in t or d. */
export const kofschipEnding = (verb: WeakVerb): 't' | 'd' =>
  KOFSCHIP.includes(lastSound(verb)) ? 't' : 'd'

export const hasGe = (verb: WeakVerb) => verb.group !== 'prefix'

export const weakParticiple = (verb: WeakVerb) =>
  `${hasGe(verb) ? 'ge' : ''}${verb.stem}${ending(verb)}`

/** The unstressed prefix of a prefix verb (be, ver, ont, her). */
export const prefixOf = (inf: string) =>
  ['be', 'ver', 'ont', 'her'].find((p) => inf.startsWith(p)) ?? ''

// Strong and mixed verbs ---------------------------------------------------------------

/**
 * Item groups (theory.md section 7): `alike` participles that look like the
 * German one, `vowel` a different vowel or letter, `mixed` the mixed verbs
 * (-cht) and the verbs without ge-.
 */
export type StrongGroup = 'alike' | 'vowel' | 'mixed'

export interface StrongVerb {
  readonly inf: string
  readonly part: string
  readonly german: string
  /** The auxiliary; absent where both are usual (ik ben / heb het vergeten). */
  readonly aux?: Aux
  readonly group: StrongGroup
  /** The German participle when it differs from the Dutch one. */
  readonly germanPart?: string
  /** `vowel`: the German form differs only in letters (geschrieben); `word`: another word (gegessen). */
  readonly germanKind?: 'vowel' | 'word'
  /** The regular rule applied wrongly (geschrijft, gegaand). */
  readonly weak?: string
  /** Mixed verb (gekocht, gebracht). */
  readonly mixed?: boolean
  /** Unstressed prefix: no ge- (begonnen, vergeten). */
  readonly noGe?: boolean
}

interface StrongOptions {
  readonly germanPart?: string
  readonly germanKind?: 'vowel' | 'word'
  readonly weak?: string
  readonly mixed?: boolean
  readonly noGe?: boolean
  readonly aux?: Aux
  readonly noAux?: boolean
}

const s = (
  inf: string,
  part: string,
  german: string,
  group: StrongGroup,
  o: StrongOptions,
): StrongVerb => {
  const { noAux, ...rest } = o
  return noAux
    ? { inf, part, german, group, ...rest }
    : { inf, part, german, group, aux: 'hebben', ...rest }
}

export const STRONG: readonly StrongVerb[] = [
  // Look like the German participle.
  s('eten', 'gegeten', 'essen', 'alike', { germanPart: 'gegessen', germanKind: 'word' }),
  s('drinken', 'gedronken', 'trinken', 'alike', {
    germanPart: 'getrunken',
    germanKind: 'word',
    weak: 'gedrinkt',
  }),
  s('vinden', 'gevonden', 'finden', 'alike', {
    germanPart: 'gefunden',
    germanKind: 'word',
    weak: 'gevind',
  }),
  s('spreken', 'gesproken', 'sprechen', 'alike', {
    germanPart: 'gesprochen',
    germanKind: 'word',
    weak: 'gespreekt',
  }),
  s('slapen', 'geslapen', 'schlafen', 'alike', {
    germanPart: 'geschlafen',
    germanKind: 'word',
    weak: 'geslaapt',
  }),
  s('geven', 'gegeven', 'geben', 'alike', {
    germanPart: 'gegeben',
    germanKind: 'vowel',
    weak: 'gegeefd',
  }),
  s('helpen', 'geholpen', 'helfen', 'alike', {
    germanPart: 'geholfen',
    germanKind: 'word',
    weak: 'gehelpt',
  }),
  s('zingen', 'gezongen', 'singen', 'alike', {
    germanPart: 'gesungen',
    germanKind: 'word',
    weak: 'gezingd',
  }),
  s('wassen', 'gewassen', 'waschen', 'alike', {
    germanPart: 'gewaschen',
    germanKind: 'word',
    weak: 'gewast',
  }),
  s('liggen', 'gelegen', 'liegen', 'alike', { weak: 'geligd' }),
  // A different vowel or letter.
  s('schrijven', 'geschreven', 'schreiben', 'vowel', {
    germanPart: 'geschrieben',
    germanKind: 'vowel',
    weak: 'geschrijft',
  }),
  s('lezen', 'gelezen', 'lesen', 'vowel', {
    germanPart: 'gelesen',
    germanKind: 'vowel',
    weak: 'geleesd',
  }),
  s('nemen', 'genomen', 'nehmen', 'vowel', {
    germanPart: 'genommen',
    germanKind: 'vowel',
    weak: 'geneemd',
  }),
  s('komen', 'gekomen', 'kommen', 'vowel', {
    germanPart: 'gekommen',
    germanKind: 'vowel',
    weak: 'gekomd',
    aux: 'zijn',
  }),
  s('gaan', 'gegaan', 'gehen', 'vowel', {
    germanPart: 'gegangen',
    germanKind: 'word',
    weak: 'gegaand',
    aux: 'zijn',
  }),
  s('zien', 'gezien', 'sehen', 'vowel', {
    germanPart: 'gesehen',
    germanKind: 'word',
    weak: 'gezied',
  }),
  s('doen', 'gedaan', 'tun, machen', 'vowel', {
    germanPart: 'getan',
    germanKind: 'word',
    weak: 'gedoet',
  }),
  s('krijgen', 'gekregen', 'bekommen', 'vowel', { weak: 'gekrijgd' }),
  s('kijken', 'gekeken', 'schauen', 'vowel', {
    germanPart: 'geschaut',
    germanKind: 'word',
    weak: 'gekijkt',
  }),
  s('zitten', 'gezeten', 'sitzen', 'vowel', {
    germanPart: 'gesessen',
    germanKind: 'word',
    weak: 'gezit',
  }),
  s('staan', 'gestaan', 'stehen', 'vowel', {
    germanPart: 'gestanden',
    germanKind: 'word',
    weak: 'gestaand',
  }),
  s('blijven', 'gebleven', 'bleiben', 'vowel', {
    germanPart: 'geblieben',
    germanKind: 'vowel',
    weak: 'geblijfd',
    aux: 'zijn',
  }),
  s('worden', 'geworden', 'werden', 'vowel', { weak: 'geword', aux: 'zijn' }),
  s('zijn', 'geweest', 'sein', 'vowel', {
    germanPart: 'gewesen',
    germanKind: 'word',
    aux: 'zijn',
  }),
  s('hebben', 'gehad', 'haben', 'vowel', {
    germanPart: 'gehabt',
    germanKind: 'word',
    weak: 'gehebd',
  }),
  s('houden', 'gehouden', 'halten', 'vowel', {
    germanPart: 'gehalten',
    germanKind: 'vowel',
    weak: 'gehoud',
  }),
  s('vallen', 'gevallen', 'fallen', 'vowel', {
    germanPart: 'gefallen',
    germanKind: 'vowel',
    weak: 'gevald',
    aux: 'zijn',
  }),
  s('snijden', 'gesneden', 'schneiden', 'vowel', {
    germanPart: 'geschnitten',
    germanKind: 'word',
    weak: 'gesnijd',
  }),
  // Mixed verbs and verbs without ge-.
  s('kopen', 'gekocht', 'kaufen', 'mixed', {
    germanPart: 'gekauft',
    germanKind: 'word',
    weak: 'gekoopt',
    mixed: true,
  }),
  s('brengen', 'gebracht', 'bringen', 'mixed', { weak: 'gebrengd', mixed: true }),
  s('denken', 'gedacht', 'denken', 'mixed', { weak: 'gedenkt', mixed: true }),
  s('zoeken', 'gezocht', 'suchen', 'mixed', {
    germanPart: 'gesucht',
    germanKind: 'word',
    weak: 'gezoekt',
    mixed: true,
  }),
  s('bezoeken', 'bezocht', 'besuchen', 'mixed', {
    germanPart: 'besucht',
    germanKind: 'word',
    weak: 'bezoekt',
    noGe: true,
  }),
  // vergeten: ik ben … vergeten and ik heb … vergeten are both usual: no auxiliary shown.
  s('vergeten', 'vergeten', 'vergessen', 'mixed', {
    noAux: true,
    germanPart: 'vergessen',
    germanKind: 'word',
    noGe: true,
  }),
  s('verliezen', 'verloren', 'verlieren', 'mixed', { noGe: true }),
  // beginnen takes zijn (ik ben begonnen); theory.md section 7 lists hebben.
  s('beginnen', 'begonnen', 'beginnen', 'mixed', { noGe: true, aux: 'zijn' }),
  // begrijpen = verstehen; the German "begriffen" is not offered as a mistake (check).
  s('begrijpen', 'begrepen', 'verstehen', 'mixed', { noGe: true }),
]

export const strongByInf = (inf: string): StrongVerb => {
  const verb = STRONG.find((x) => x.inf === inf)
  if (!verb) throw new Error(`unknown strong verb ${inf}`)
  return verb
}

// Auxiliaries --------------------------------------------------------------------------

/**
 * The subject's person: `ik`, `jij` (before the verb), `inv` (jij/je after
 * the verb: heb je, ben je), `sg` (hij, zij, a singular noun), `pl` (wij,
 * jullie, zij).
 */
export type Person = 'ik' | 'jij' | 'inv' | 'sg' | 'pl'

const FORMS: Record<Aux, Record<Person, string>> = {
  hebben: { ik: 'heb', jij: 'hebt', inv: 'heb', sg: 'heeft', pl: 'hebben' },
  zijn: { ik: 'ben', jij: 'bent', inv: 'ben', sg: 'is', pl: 'zijn' },
}

/** The auxiliary in a wrong person (theory.md 6: hij hebt, ik heeft, wij is). */
const WRONG_PERSON: Record<Aux, Record<Person, string>> = {
  hebben: { ik: 'heeft', jij: 'heeft', inv: 'hebt', sg: 'hebt', pl: 'heeft' },
  zijn: { ik: 'is', jij: 'is', inv: 'bent', sg: 'ben', pl: 'is' },
}

export const auxForm = (aux: Aux, p: Person) => FORMS[aux][p]
export const wrongPersonForm = (aux: Aux, p: Person) => WRONG_PERSON[aux][p]
export const otherAux = (aux: Aux): Aux => (aux === 'hebben' ? 'zijn' : 'hebben')

// Sentences ----------------------------------------------------------------------------

/**
 * Categories of the auxiliary items (theory.md section 3): `clear` objects or
 * no movement (hebben) and gaan, komen, vertrekken, vallen, verhuizen (zijn);
 * `state` blijven, worden, zijn; `posture` zitten, staan, liggen (always
 * hebben); `goal` fietsen, rijden, vliegen, zwemmen with or without a goal.
 */
export type Category = 'clear' | 'state' | 'posture' | 'goal'

export interface Sentence {
  readonly id: string
  /** The Dutch sentence without final punctuation; the participle is its last word. */
  readonly dutch: string
  /** Other accepted word orders (fronted time word). */
  readonly alt?: readonly string[]
  readonly question?: boolean
  readonly aux: Aux
  readonly person: Person
  readonly category: Category
  readonly inf: string
  readonly german: string
  /** The German participle, when it differs from the Dutch one (a tile distractor). */
  readonly germanPart?: string
}

const sen = (
  id: string,
  dutch: string,
  aux: Aux,
  person: Person,
  category: Category,
  inf: string,
  german: string,
  more: { alt?: string[]; question?: boolean; germanPart?: string } = {},
): Sentence => ({ id, dutch, aux, person, category, inf, german, ...more })

export const SENTENCES: readonly Sentence[] = [
  sen(
    'boek',
    'Ik heb een boek gelezen',
    'hebben',
    'ik',
    'clear',
    'lezen',
    'Ich habe ein Buch gelesen.',
  ),
  sen(
    'nacht',
    'Hij heeft de hele nacht geslapen',
    'hebben',
    'sg',
    'clear',
    'slapen',
    'Er hat die ganze Nacht geschlafen.',
    { germanPart: 'geschlafen' },
  ),
  sen(
    'utrecht',
    'Wij hebben in Utrecht gewoond',
    'hebben',
    'pl',
    'clear',
    'wonen',
    'Wir haben in Utrecht gewohnt.',
    { germanPart: 'gewohnt' },
  ),
  sen(
    'appels',
    'Zij heeft appels gekocht',
    'hebben',
    'sg',
    'clear',
    'kopen',
    'Sie hat Äpfel gekauft.',
    { germanPart: 'gekauft' },
  ),
  sen(
    'goed',
    'Jij hebt goed gewerkt',
    'hebben',
    'jij',
    'clear',
    'werken',
    'Du hast gut gearbeitet.',
    { germanPart: 'gearbeitet' },
  ),
  sen(
    'huis',
    'Ik ben naar huis gegaan',
    'zijn',
    'ik',
    'clear',
    'gaan',
    'Ich bin nach Hause gegangen.',
    { germanPart: 'gegangen' },
  ),
  sen(
    'gisteren-gekomen',
    'Zij is gisteren gekomen',
    'zijn',
    'sg',
    'clear',
    'komen',
    'Sie ist gestern gekommen.',
    { alt: ['Gisteren is zij gekomen'], germanPart: 'gekommen' },
  ),
  sen(
    'amsterdam',
    'Wij zijn in Amsterdam gebleven',
    'zijn',
    'pl',
    'state',
    'blijven',
    'Wir sind in Amsterdam geblieben.',
    { germanPart: 'geblieben' },
  ),
  sen('ziek', 'Hij is ziek geworden', 'zijn', 'sg', 'state', 'worden', 'Er ist krank geworden.'),
  sen(
    'spanje',
    'Ik ben in Spanje geweest',
    'zijn',
    'ik',
    'state',
    'zijn',
    'Ich bin in Spanien gewesen.',
    { germanPart: 'gewesen' },
  ),
  sen(
    'laat',
    'Jullie zijn te laat gekomen',
    'zijn',
    'pl',
    'clear',
    'komen',
    'Ihr seid zu spät gekommen.',
    { germanPart: 'gekommen' },
  ),
  sen(
    'trein',
    'De trein is om negen uur vertrokken',
    'zijn',
    'sg',
    'clear',
    'vertrekken',
    'Der Zug ist um neun Uhr abgefahren.',
    { germanPart: 'abgefahren' },
  ),
  sen(
    'school',
    'Ik ben naar school gefietst',
    'zijn',
    'ik',
    'goal',
    'fietsen',
    'Ich bin mit dem Velo zur Schule gefahren.',
    { germanPart: 'gefahren' },
  ),
  sen(
    'uur-fietsen',
    'Ik heb een uur gefietst',
    'hebben',
    'ik',
    'goal',
    'fietsen',
    'Ich bin eine Stunde Velo gefahren.',
    { germanPart: 'gefahren' },
  ),
  sen(
    'lang-gezeten',
    'Wij hebben lang gezeten',
    'hebben',
    'pl',
    'posture',
    'zitten',
    'Wir haben lange gesessen.',
    { germanPart: 'gesessen' },
  ),
  sen(
    'raam',
    'Hij heeft bij het raam gestaan',
    'hebben',
    'sg',
    'posture',
    'staan',
    'Er hat am Fenster gestanden.',
    { germanPart: 'gestanden' },
  ),
  sen(
    'rotterdam',
    'Zij zijn naar Rotterdam verhuisd',
    'zijn',
    'pl',
    'clear',
    'verhuizen',
    'Sie sind nach Rotterdam umgezogen.',
    { germanPart: 'umgezogen' },
  ),
  sen(
    'koffie',
    'Ik heb koffie gedronken',
    'hebben',
    'ik',
    'clear',
    'drinken',
    'Ich habe Kaffee getrunken.',
    { germanPart: 'getrunken' },
  ),
  sen('gegeten', 'Hebben jullie gegeten', 'hebben', 'pl', 'clear', 'eten', 'Habt ihr gegessen?', {
    question: true,
    germanPart: 'gegessen',
  }),
  sen(
    'al-utrecht',
    'Ben je al in Utrecht geweest',
    'zijn',
    'inv',
    'state',
    'zijn',
    'Warst du schon in Utrecht?',
    { question: true, germanPart: 'gewesen' },
  ),
  sen(
    'zon',
    'Ik heb in de zon gelegen',
    'hebben',
    'ik',
    'posture',
    'liggen',
    'Ich habe in der Sonne gelegen.',
  ),
  sen(
    'bank',
    'Hij heeft op de bank gezeten',
    'hebben',
    'sg',
    'posture',
    'zitten',
    'Er hat auf dem Sofa gesessen.',
    { germanPart: 'gesessen' },
  ),
  sen(
    'fiets',
    'Zij is van de fiets gevallen',
    'zijn',
    'sg',
    'clear',
    'vallen',
    'Sie ist vom Velo gefallen.',
    { germanPart: 'gefallen' },
  ),
  sen(
    'moeder',
    'Ik heb mijn moeder gebeld',
    'hebben',
    'ik',
    'clear',
    'bellen',
    'Ich habe meine Mutter angerufen.',
    { germanPart: 'angerufen' },
  ),
  sen(
    'gereden',
    'Hij is naar Amsterdam gereden',
    'zijn',
    'sg',
    'goal',
    'rijden',
    'Er ist nach Amsterdam gefahren.',
    { germanPart: 'gefahren' },
  ),
  sen(
    'gevlogen',
    'Wij zijn naar Spanje gevlogen',
    'zijn',
    'pl',
    'goal',
    'vliegen',
    'Wir sind nach Spanien geflogen.',
    { germanPart: 'geflogen' },
  ),
  sen(
    'film',
    'Heb jij de film gezien',
    'hebben',
    'inv',
    'clear',
    'zien',
    'Hast du den Film gesehen?',
    { question: true, germanPart: 'gesehen' },
  ),
  sen(
    'thuis',
    'Ik ben thuis gebleven',
    'zijn',
    'ik',
    'state',
    'blijven',
    'Ich bin zu Hause geblieben.',
    { germanPart: 'geblieben' },
  ),
  sen(
    'groot',
    'Jij bent groot geworden',
    'zijn',
    'jij',
    'state',
    'worden',
    'Du bist gross geworden.',
  ),
  sen(
    'dag',
    'Ik heb gisteren de hele dag gewerkt',
    'hebben',
    'ik',
    'clear',
    'werken',
    'Ich habe gestern den ganzen Tag gearbeitet.',
    { alt: ['Gisteren heb ik de hele dag gewerkt'], germanPart: 'gearbeitet' },
  ),
  sen(
    'pizza',
    'Wij hebben pizza gegeten',
    'hebben',
    'pl',
    'clear',
    'eten',
    'Wir haben Pizza gegessen.',
    { germanPart: 'gegessen' },
  ),
  sen(
    'brief',
    'Zij heeft een brief geschreven',
    'hebben',
    'sg',
    'clear',
    'schrijven',
    'Sie hat einen Brief geschrieben.',
    { germanPart: 'geschrieben' },
  ),
  sen(
    'naar-utrecht',
    'Wij zijn naar Utrecht gegaan',
    'zijn',
    'pl',
    'clear',
    'gaan',
    'Wir sind nach Utrecht gegangen.',
    { germanPart: 'gegangen' },
  ),
  sen(
    'jullie-koffie',
    'Hebben jullie koffie gedronken',
    'hebben',
    'pl',
    'clear',
    'drinken',
    'Habt ihr Kaffee getrunken?',
    { question: true, germanPart: 'getrunken' },
  ),
  sen(
    'gezwommen',
    'Ik heb een uur gezwommen',
    'hebben',
    'ik',
    'goal',
    'zwemmen',
    'Ich bin eine Stunde geschwommen.',
    { germanPart: 'geschwommen' },
  ),
  sen(
    'lang-geslapen',
    'Jij hebt lang geslapen',
    'hebben',
    'jij',
    'clear',
    'slapen',
    'Du hast lange geschlafen.',
    { germanPart: 'geschlafen' },
  ),
  sen(
    'wacht',
    'Ik heb op de trein gewacht',
    'hebben',
    'ik',
    'clear',
    'wachten',
    'Ich habe auf den Zug gewartet.',
    { germanPart: 'gewartet' },
  ),
  sen(
    'gisteren-gewerkt',
    'Ik heb gisteren gewerkt',
    'hebben',
    'ik',
    'clear',
    'werken',
    'Ich habe gestern gearbeitet.',
    { alt: ['Gisteren heb ik gewerkt'], germanPart: 'gearbeitet' },
  ),
]

export const sentenceById = (id: string): Sentence => {
  const found = SENTENCES.find((x) => x.id === id)
  if (!found) throw new Error(`unknown sentence ${id}`)
  return found
}

export const words = (s: string) => s.split(' ')

/** The index of the auxiliary in the main word order. */
export const auxIndex = (sentence: Sentence) => {
  const list = words(sentence.dutch).map((x) => x.toLowerCase())
  const form = auxForm(sentence.aux, sentence.person)
  return list.indexOf(form)
}

/** The participle: the last word. */
export const participleOf = (sentence: Sentence) => words(sentence.dutch).at(-1) ?? ''

/** The subject: the words before the auxiliary, or the word after it in a question. */
export const subjectOf = (sentence: Sentence) => {
  const list = words(sentence.dutch)
  const a = auxIndex(sentence)
  const subject = a === 0 ? (list[1] ?? '') : list.slice(0, a).join(' ')
  return subject.charAt(0).toLowerCase() + subject.slice(1)
}

export const capital = (x: string) => x.charAt(0).toUpperCase() + x.slice(1)

/** The sentence with its auxiliary replaced (keeps capitals at the start). */
export const withAux = (sentence: string, index: number, form: string) =>
  words(sentence)
    .map((x, i) => (i === index ? (i === 0 ? capital(form) : form) : x))
    .join(' ')

export const punctuated = (sentence: Sentence, s: string) => `${s}${sentence.question ? '?' : '.'}`
