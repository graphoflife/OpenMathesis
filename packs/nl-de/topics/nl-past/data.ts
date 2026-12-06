/**
 * The verbs and sentences of nl.past (theory.md sections 1, 6 and 7): weak
 * verbs with their stem (past computed with 't kofschip), strong, mixed and
 * modal verbs with their past learnt by heart, sentences in the past for word
 * tiles, and the tense-choice items (past or perfect). Netherlands Dutch,
 * unreviewed by a native speaker (gate in PLAN.md phase 15). Left out as the
 * note asks: zullen (zou), wou, separable verbs in the past; the use items
 * "Mix", "Bericht" and "Zwang" (marked *(check)* or with a perfect that is
 * also correct Dutch: "Ik heb moeten werken").
 */

/** The voice and language of the pack's Dutch words. */
export const NL = 'nl-NL'

export const words = (s: string) => s.split(' ')
export const capital = (x: string) => x.charAt(0).toUpperCase() + x.slice(1)

/** The German plural of a German past singular (arbeitete → arbeiteten, kam → kamen). */
export const germanPlural = (sg: string) => (sg.endsWith('e') ? `${sg}n` : `${sg}en`)

// Persons ------------------------------------------------------------------------------

/**
 * The subject of a form item or a sentence: `ik`, `jij` (before the verb),
 * `inv` (je after the verb: woonde je), `sg` (hij, u, a singular noun), `pl`.
 */
export type Person = 'ik' | 'jij' | 'inv' | 'sg' | 'pl'

/** Subjects of the form items with their person. */
export const SUBJECTS: readonly { readonly subject: string; readonly person: Person }[] = [
  { subject: 'ik', person: 'ik' },
  { subject: 'jij', person: 'jij' },
  { subject: 'hij', person: 'sg' },
  { subject: 'u', person: 'sg' },
  { subject: 'mijn moeder', person: 'sg' },
  { subject: 'wij', person: 'pl' },
  { subject: 'jullie', person: 'pl' },
  { subject: 'de kinderen', person: 'pl' },
]

export const personOf = (subject: string): Person =>
  SUBJECTS.find((x) => x.subject === subject)?.person ?? 'sg'

export const isPlural = (p: Person) => p === 'pl'

// Weak verbs ---------------------------------------------------------------------------

/**
 * Item groups (theory.md section 3): `te` and `de` plain stems, `td` stems
 * that end in t or d already (praatte, antwoordde), `vz` infinitives with v
 * or z (leefde, reisde), `watch` weak past with a strong participle (lachte,
 * waste), only in the sentence level.
 */
export type WeakGroup = 'te' | 'de' | 'td' | 'vz' | 'watch'

export interface WeakVerb {
  readonly inf: string
  /** The stem: the ik form of the present. */
  readonly stem: string
  readonly german: string
  /** The German past (Swiss spelling), one word; absent where none fits. */
  readonly germanPast?: string
  readonly group: WeakGroup
  /** Unstressed prefix: the participle has no ge- (betaald, ontmoet). */
  readonly noGe?: boolean
  /** A strong participle (gelachen, gewassen). */
  readonly part?: string
}

const w = (
  inf: string,
  stem: string,
  german: string,
  germanPast: string | undefined,
  group: WeakGroup,
  more: { noGe?: boolean; part?: string } = {},
): WeakVerb => ({ inf, stem, german, group, ...(germanPast ? { germanPast } : {}), ...more })

export const WEAK: readonly WeakVerb[] = [
  // -te: the infinitive's consonant before -en is in 't kofschip.
  w('werken', 'werk', 'arbeiten', 'arbeitete', 'te'),
  w('maken', 'maak', 'machen', 'machte', 'te'),
  w('koken', 'kook', 'kochen', 'kochte', 'te'),
  w('fietsen', 'fiets', 'Velo fahren', undefined, 'te'),
  w('dansen', 'dans', 'tanzen', 'tanzte', 'te'),
  w('hopen', 'hoop', 'hoffen', 'hoffte', 'te'),
  w('douchen', 'douch', 'duschen', 'duschte', 'te'),
  w('stoppen', 'stop', 'anhalten, stoppen', 'stoppte', 'te'),
  w('pakken', 'pak', 'nehmen, packen', 'packte', 'te'),
  w('glimlachen', 'glimlach', 'lächeln', 'lächelte', 'te'),
  // -de: the consonant is not in 't kofschip.
  w('wonen', 'woon', 'wohnen', 'wohnte', 'de'),
  w('spelen', 'speel', 'spielen', 'spielte', 'de'),
  w('leren', 'leer', 'lernen', 'lernte', 'de'),
  w('huren', 'huur', 'mieten', 'mietete', 'de'),
  w('horen', 'hoor', 'hören', 'hörte', 'de'),
  w('bellen', 'bel', 'anrufen', undefined, 'de'),
  w('halen', 'haal', 'holen', 'holte', 'de'),
  w('betalen', 'betaal', 'bezahlen', 'bezahlte', 'de', { noGe: true }),
  w('bestellen', 'bestel', 'bestellen', 'bestellte', 'de', { noGe: true }),
  w('herhalen', 'herhaal', 'wiederholen', 'wiederholte', 'de', { noGe: true }),
  w('tekenen', 'teken', 'zeichnen', 'zeichnete', 'de'),
  w('leggen', 'leg', 'legen', 'legte', 'de'),
  w('openen', 'open', 'öffnen', 'öffnete', 'de'),
  w('studeren', 'studeer', 'studieren', 'studierte', 'de'),
  // The stem ends in t or d already: the ending comes all the same.
  w('praten', 'praat', 'reden, sprechen', 'redete', 'td'),
  w('wachten', 'wacht', 'warten', 'wartete', 'td'),
  w('zetten', 'zet', 'setzen, stellen', 'setzte', 'td'),
  w('heten', 'heet', 'heissen', 'hiess', 'td', { part: 'geheten' }),
  w('ontmoeten', 'ontmoet', 'treffen', 'traf', 'td', { noGe: true }),
  w('antwoorden', 'antwoord', 'antworten', 'antwortete', 'td'),
  w('landen', 'land', 'landen', 'landete', 'td'),
  // v or z in the infinitive: -de, though the stem is written with f or s.
  w('leven', 'leef', 'leben', 'lebte', 'vz'),
  w('reizen', 'reis', 'reisen', 'reiste', 'vz'),
  w('verhuizen', 'verhuis', 'umziehen', undefined, 'vz', { noGe: true }),
  // Weak past, strong participle (theory.md 1.2 "watch out").
  w('lachen', 'lach', 'lachen', undefined, 'watch', { part: 'gelachen' }),
  w('wassen', 'was', 'waschen', 'wusch', 'watch', { part: 'gewassen' }),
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

/** The ending by 't kofschip: te or de. */
export const ending = (verb: WeakVerb): 'te' | 'de' =>
  KOFSCHIP.includes(lastSound(verb)) ? 'te' : 'de'

/** The past of a weak verb, singular or plural (werkte, woonden, praatte). */
export const weakPast = (verb: WeakVerb, plural: boolean) =>
  `${verb.stem}${ending(verb)}${plural ? 'n' : ''}`

/** The participle, for contrast (gewerkt, gepraat, betaald, gelachen). */
export const weakParticiple = (verb: WeakVerb) => {
  if (verb.part) return verb.part
  const end = verb.stem.endsWith('t') || verb.stem.endsWith('d') ? '' : ending(verb).charAt(0)
  return `${verb.noGe ? '' : 'ge'}${verb.stem}${end}`
}

/** The present for a person (werk, werkt, werken; praat for hij). */
export const weakPresent = (verb: WeakVerb, p: Person) => {
  if (p === 'pl') return verb.inf
  if (p === 'ik' || p === 'inv' || verb.stem.endsWith('t')) return verb.stem
  return `${verb.stem}t`
}

// Strong, mixed and modal verbs ---------------------------------------------------------

/**
 * Item groups (theory.md section 7): `core` was, had, ging, kwam, zag, deed,
 * at, dronk; `alike` other strong verbs like the German; `spelling` a
 * different spelling in the plural (las/lazen); `mixed` -cht (kocht);
 * `modal` kon, wilde, moest, mocht; `odd` vroeg, zei.
 */
export type StrongGroup = 'core' | 'alike' | 'spelling' | 'mixed' | 'modal' | 'odd'

export interface StrongVerb {
  readonly inf: string
  /** Present, ik form (ga, kan). */
  readonly ik: string
  /** Present, hij form (gaat, kan). */
  readonly pres: string
  readonly sg: string
  readonly pl: string
  /** The participle; absent for the modals (not asked, theory.md 10). */
  readonly part?: string
  readonly german: string
  /** German Präteritum, singular, one word (Swiss spelling); absent where it is no help. */
  readonly germanPast?: string
  /** The weak rule wrongly applied, singular (geefde, koopte, konte). */
  readonly weak?: string
  /** The plural with the singular's spelling (lasen, schreeven, nammen). */
  readonly plBug?: string
  readonly group: StrongGroup
}

const s = (
  group: StrongGroup,
  inf: string,
  ik: string,
  pres: string,
  sg: string,
  pl: string,
  part: string | undefined,
  german: string,
  germanPast: string | undefined,
  weak?: string,
  plBug?: string,
): StrongVerb => ({
  group,
  inf,
  ik,
  pres,
  sg,
  pl,
  german,
  ...(part ? { part } : {}),
  ...(germanPast ? { germanPast } : {}),
  ...(weak ? { weak } : {}),
  ...(plBug ? { plBug } : {}),
})

export const STRONG: readonly StrongVerb[] = [
  // The most frequent ones.
  s('core', 'zijn', 'ben', 'is', 'was', 'waren', 'geweest', 'sein', 'war'),
  s('core', 'hebben', 'heb', 'heeft', 'had', 'hadden', 'gehad', 'haben', 'hatte', 'hebde', 'haden'),
  s('core', 'gaan', 'ga', 'gaat', 'ging', 'gingen', 'gegaan', 'gehen', undefined),
  s(
    'core',
    'komen',
    'kom',
    'komt',
    'kwam',
    'kwamen',
    'gekomen',
    'kommen',
    'kam',
    'komde',
    'kwammen',
  ),
  s('core', 'zien', 'zie', 'ziet', 'zag', 'zagen', 'gezien', 'sehen', 'sah', undefined, 'zaggen'),
  s(
    'core',
    'doen',
    'doe',
    'doet',
    'deed',
    'deden',
    'gedaan',
    'tun, machen',
    'tat',
    undefined,
    'deeden',
  ),
  s('core', 'eten', 'eet', 'eet', 'at', 'aten', 'gegeten', 'essen', 'ass', 'eette', 'atten'),
  s(
    'core',
    'drinken',
    'drink',
    'drinkt',
    'dronk',
    'dronken',
    'gedronken',
    'trinken',
    'trank',
    'drinkte',
  ),
  // Like the German, the same spelling in both numbers or an easy plural.
  s(
    'alike',
    'geven',
    'geef',
    'geeft',
    'gaf',
    'gaven',
    'gegeven',
    'geben',
    'gab',
    'geefde',
    'gafen',
  ),
  s(
    'alike',
    'nemen',
    'neem',
    'neemt',
    'nam',
    'namen',
    'genomen',
    'nehmen',
    'nahm',
    'neemde',
    'nammen',
  ),
  s('alike', 'vinden', 'vind', 'vindt', 'vond', 'vonden', 'gevonden', 'finden', 'fand', 'vindde'),
  s(
    'alike',
    'spreken',
    'spreek',
    'spreekt',
    'sprak',
    'spraken',
    'gesproken',
    'sprechen',
    'sprach',
    'spreekte',
    'sprakken',
  ),
  s(
    'alike',
    'zitten',
    'zit',
    'zit',
    'zat',
    'zaten',
    'gezeten',
    'sitzen',
    'sass',
    undefined,
    'zatten',
  ),
  s('alike', 'staan', 'sta', 'staat', 'stond', 'stonden', 'gestaan', 'stehen', 'stand'),
  s(
    'alike',
    'beginnen',
    'begin',
    'begint',
    'begon',
    'begonnen',
    'begonnen',
    'beginnen',
    'begann',
    'beginde',
  ),
  s(
    'alike',
    'blijven',
    'blijf',
    'blijft',
    'bleef',
    'bleven',
    'gebleven',
    'bleiben',
    'blieb',
    'blijfde',
    'bleeven',
  ),
  s('alike', 'helpen', 'help', 'helpt', 'hielp', 'hielpen', 'geholpen', 'helfen', 'half', 'helpte'),
  s('alike', 'zingen', 'zing', 'zingt', 'zong', 'zongen', 'gezongen', 'singen', 'sang', 'zingde'),
  s(
    'alike',
    'slapen',
    'slaap',
    'slaapt',
    'sliep',
    'sliepen',
    'geslapen',
    'schlafen',
    'schlief',
    'slaapte',
  ),
  s(
    'alike',
    'liggen',
    'lig',
    'ligt',
    'lag',
    'lagen',
    'gelegen',
    'liegen',
    undefined,
    'ligde',
    'laggen',
  ),
  s('alike', 'vallen', 'val', 'valt', 'viel', 'vielen', 'gevallen', 'fallen', 'fiel', 'valde'),
  s(
    'alike',
    'kijken',
    'kijk',
    'kijkt',
    'keek',
    'keken',
    'gekeken',
    'schauen',
    undefined,
    'kijkte',
    'keeken',
  ),
  s(
    'alike',
    'krijgen',
    'krijg',
    'krijgt',
    'kreeg',
    'kregen',
    'gekregen',
    'bekommen',
    'bekam',
    'krijgde',
    'kreegen',
  ),
  s('alike', 'worden', 'word', 'wordt', 'werd', 'werden', 'geworden', 'werden', 'wurde', 'wordde'),
  s(
    'alike',
    'houden',
    'houd',
    'houdt',
    'hield',
    'hielden',
    'gehouden',
    'halten',
    'hielt',
    'houdde',
  ),
  s(
    'alike',
    'lopen',
    'loop',
    'loopt',
    'liep',
    'liepen',
    'gelopen',
    'laufen, gehen',
    'lief',
    'loopte',
  ),
  s('alike', 'laten', 'laat', 'laat', 'liet', 'lieten', 'gelaten', 'lassen', 'liess', 'laatte'),
  s('alike', 'roepen', 'roep', 'roept', 'riep', 'riepen', 'geroepen', 'rufen', 'rief', 'roepte'),
  s(
    'alike',
    'vergeten',
    'vergeet',
    'vergeet',
    'vergat',
    'vergaten',
    'vergeten',
    'vergessen',
    'vergass',
    'vergeette',
    'vergatten',
  ),
  s(
    'alike',
    'verliezen',
    'verlies',
    'verliest',
    'verloor',
    'verloren',
    'verloren',
    'verlieren',
    'verlor',
    'verliesde',
    'verlooren',
  ),
  // begrijpen: German "begriff" or "verstand" (check): no German form offered.
  s(
    'alike',
    'begrijpen',
    'begrijp',
    'begrijpt',
    'begreep',
    'begrepen',
    'begrepen',
    'verstehen',
    undefined,
    'begrijpte',
    'begreepen',
  ),
  s(
    'alike',
    'snijden',
    'snijd',
    'snijdt',
    'sneed',
    'sneden',
    'gesneden',
    'schneiden',
    'schnitt',
    'snijdde',
    'sneeden',
  ),
  s('alike', 'trekken', 'trek', 'trekt', 'trok', 'trokken', 'getrokken', 'ziehen', 'zog', 'trekte'),
  s(
    'alike',
    'dragen',
    'draag',
    'draagt',
    'droeg',
    'droegen',
    'gedragen',
    'tragen',
    'trug',
    'draagde',
  ),
  s('alike', 'weten', 'weet', 'weet', 'wist', 'wisten', 'geweten', 'wissen', 'wusste', 'weette'),
  s(
    'alike',
    'zwemmen',
    'zwem',
    'zwemt',
    'zwom',
    'zwommen',
    'gezwommen',
    'schwimmen',
    'schwamm',
    'zwemde',
    'zwomen',
  ),
  s(
    'alike',
    'vertrekken',
    'vertrek',
    'vertrekt',
    'vertrok',
    'vertrokken',
    'vertrokken',
    'abfahren, abreisen',
    undefined,
    'vertrekte',
  ),
  // Another spelling in the plural.
  s(
    'spelling',
    'lezen',
    'lees',
    'leest',
    'las',
    'lazen',
    'gelezen',
    'lesen',
    undefined,
    'leesde',
    'lasen',
  ),
  s(
    'spelling',
    'schrijven',
    'schrijf',
    'schrijft',
    'schreef',
    'schreven',
    'geschreven',
    'schreiben',
    'schrieb',
    'schrijfde',
    'schreeven',
  ),
  s(
    'spelling',
    'kiezen',
    'kies',
    'kiest',
    'koos',
    'kozen',
    'gekozen',
    'wählen',
    'wählte',
    'kiesde',
    'koosen',
  ),
  s(
    'spelling',
    'rijden',
    'rijd',
    'rijdt',
    'reed',
    'reden',
    'gereden',
    'fahren',
    'fuhr',
    'rijdde',
    'reeden',
  ),
  s(
    'spelling',
    'vliegen',
    'vlieg',
    'vliegt',
    'vloog',
    'vlogen',
    'gevlogen',
    'fliegen',
    'flog',
    'vliegde',
    'vloogen',
  ),
  s(
    'spelling',
    'sterven',
    'sterf',
    'sterft',
    'stierf',
    'stierven',
    'gestorven',
    'sterben',
    'starb',
    'sterfde',
    'stierfen',
  ),
  // Mixed: new vowel and -cht, as in German.
  s('mixed', 'kopen', 'koop', 'koopt', 'kocht', 'kochten', 'gekocht', 'kaufen', 'kaufte', 'koopte'),
  s(
    'mixed',
    'brengen',
    'breng',
    'brengt',
    'bracht',
    'brachten',
    'gebracht',
    'bringen',
    'brachte',
    'brengde',
  ),
  s(
    'mixed',
    'denken',
    'denk',
    'denkt',
    'dacht',
    'dachten',
    'gedacht',
    'denken',
    'dachte',
    'denkte',
  ),
  s(
    'mixed',
    'zoeken',
    'zoek',
    'zoekt',
    'zocht',
    'zochten',
    'gezocht',
    'suchen',
    'suchte',
    'zoekte',
  ),
  s(
    'mixed',
    'bezoeken',
    'bezoek',
    'bezoekt',
    'bezocht',
    'bezochten',
    'bezocht',
    'besuchen',
    'besuchte',
    'bezoekte',
  ),
  // Modals (participles rare: not offered); willen has a weak past already.
  s('modal', 'kunnen', 'kan', 'kan', 'kon', 'konden', undefined, 'können', 'konnte', 'konte'),
  s('modal', 'willen', 'wil', 'wil', 'wilde', 'wilden', undefined, 'wollen', 'wollte'),
  s('modal', 'moeten', 'moet', 'moet', 'moest', 'moesten', undefined, 'müssen', 'musste', 'moeste'),
  s('modal', 'mogen', 'mag', 'mag', 'mocht', 'mochten', undefined, 'dürfen', 'durfte', 'mogte'),
  // Weak participle, strong past.
  s(
    'odd',
    'vragen',
    'vraag',
    'vraagt',
    'vroeg',
    'vroegen',
    'gevraagd',
    'fragen',
    'fragte',
    'vraagde',
  ),
  s('odd', 'zeggen', 'zeg', 'zegt', 'zei', 'zeiden', 'gezegd', 'sagen', 'sagte'),
]

export const strongByInf = (inf: string): StrongVerb => {
  const verb = STRONG.find((x) => x.inf === inf)
  if (!verb) throw new Error(`unknown strong verb ${inf}`)
  return verb
}

export const strongPast = (verb: StrongVerb, plural: boolean) => (plural ? verb.pl : verb.sg)

/** The present for a person (ga, gaat, gaan). */
export const strongPresent = (verb: StrongVerb, p: Person) =>
  p === 'pl' ? verb.inf : p === 'ik' || p === 'inv' ? verb.ik : verb.pres

/** The German past for the number (kam, kamen), when there is one. */
export const germanPastOf = (verb: { germanPast?: string }, plural: boolean) =>
  verb.germanPast && (plural ? germanPlural(verb.germanPast) : verb.germanPast)

// Sentences for tiles --------------------------------------------------------------------

export interface PastSentence {
  readonly id: string
  /** The Dutch sentence without final punctuation. */
  readonly dutch: string
  /** Other accepted word orders. */
  readonly alt?: readonly string[]
  readonly question?: boolean
  /** The infinitive of the verb in the past. */
  readonly verb: string
  readonly person: Person
  readonly german: string
}

const sen = (
  id: string,
  dutch: string,
  verb: string,
  person: Person,
  german: string,
  more: { alt?: string[]; question?: boolean } = {},
): PastSentence => ({ id, dutch, verb, person, german, ...more })

/** Sentences whose past verb is weak (theory.md section 7). */
export const WEAK_SENTENCES: readonly PastSentence[] = [
  sen(
    'werkte',
    'Gisteren werkte ik de hele dag',
    'werken',
    'ik',
    'Gestern arbeitete ich den ganzen Tag.',
    {
      alt: ['Ik werkte gisteren de hele dag'],
    },
  ),
  sen(
    'woonden',
    'Vroeger woonden wij in Rotterdam',
    'wonen',
    'pl',
    'Früher wohnten wir in Rotterdam.',
    {
      alt: ['Wij woonden vroeger in Rotterdam'],
    },
  ),
  sen('kookte', 'Hij kookte elke zaterdag soep', 'koken', 'sg', 'Er kochte jeden Samstag Suppe.', {
    alt: ['Elke zaterdag kookte hij soep'],
  }),
  sen(
    'speelden',
    'De kinderen speelden in de tuin',
    'spelen',
    'pl',
    'Die Kinder spielten im Garten.',
  ),
  sen('wachtte', 'Ik wachtte op de bus', 'wachten', 'ik', 'Ich wartete auf den Bus.'),
  sen(
    'fietsten',
    'Wij fietsten naar het meer',
    'fietsen',
    'pl',
    'Wir fuhren mit dem Velo zum See.',
  ),
  sen('waar-woonde', 'Waar woonde je vroeger', 'wonen', 'inv', 'Wo wohntest du früher?', {
    question: true,
  }),
  sen('betaalde', 'Zij betaalde de rekening', 'betalen', 'sg', 'Sie bezahlte die Rechnung.'),
  sen('praatten', 'Wij praatten de hele avond', 'praten', 'pl', 'Wir redeten den ganzen Abend.'),
  sen(
    'leerde',
    'Hij leerde elke dag tien woorden',
    'leren',
    'sg',
    'Er lernte jeden Tag zehn Wörter.',
  ),
  sen(
    'verhuisden',
    'Mijn ouders verhuisden naar Utrecht',
    'verhuizen',
    'pl',
    'Meine Eltern zogen nach Utrecht um.',
  ),
  sen(
    'antwoordde',
    'De leraar antwoordde niet',
    'antwoorden',
    'sg',
    'Der Lehrer antwortete nicht.',
  ),
  sen(
    'reisde',
    'Zij reisde met de trein naar Parijs',
    'reizen',
    'sg',
    'Sie reiste mit dem Zug nach Paris.',
  ),
  sen('belde', 'Ik belde mijn moeder', 'bellen', 'ik', 'Ich rief meine Mutter an.'),
  sen(
    'ontmoette',
    'Ik ontmoette haar in Amsterdam',
    'ontmoeten',
    'ik',
    'Ich traf sie in Amsterdam.',
  ),
  sen('huurden', 'Wij huurden een huis aan zee', 'huren', 'pl', 'Wir mieteten ein Haus am Meer.'),
  sen('zette', 'Hij zette koffie', 'zetten', 'sg', 'Er machte Kaffee.'),
  sen(
    'leefde',
    'Mijn opa leefde op een boerderij',
    'leven',
    'sg',
    'Mein Grossvater lebte auf einem Bauernhof.',
  ),
  sen(
    'stopte',
    'De bus stopte voor het station',
    'stoppen',
    'sg',
    'Der Bus hielt vor dem Bahnhof.',
  ),
  sen('lachte', 'Het meisje lachte hard', 'lachen', 'sg', 'Das Mädchen lachte laut.'),
  sen('waste', 'Ik waste de auto', 'wassen', 'ik', 'Ich wusch das Auto.'),
]

/** Sentences whose past verb is strong, mixed or a modal (theory.md section 7). */
export const STRONG_SENTENCES: readonly PastSentence[] = [
  sen('koud', 'Het was gisteren erg koud', 'zijn', 'sg', 'Gestern war es sehr kalt.', {
    alt: ['Gisteren was het erg koud'],
  }),
  sen('plezier', 'Wij hadden veel plezier', 'hebben', 'pl', 'Wir hatten viel Spass.'),
  sen(
    'school',
    'Zij ging om acht uur naar school',
    'gaan',
    'sg',
    'Sie ging um acht Uhr zur Schule.',
    {
      alt: ['Om acht uur ging zij naar school'],
    },
  ),
  sen('laat', 'Wij kwamen laat thuis', 'komen', 'pl', 'Wir kamen spät nach Hause.'),
  sen('vogel', 'Ik zag een mooie vogel', 'zien', 'ik', 'Ich sah einen schönen Vogel.'),
  sen('jas', 'Zij kocht een rode jas', 'kopen', 'sg', 'Sie kaufte eine rote Jacke.'),
  sen('slapen', 'Hij kon niet slapen', 'kunnen', 'sg', 'Er konnte nicht schlafen.'),
  sen('opstaan', 'Ik moest vroeg opstaan', 'moeten', 'ik', 'Ich musste früh aufstehen.'),
  sen('strand', 'Wij wilden naar het strand', 'willen', 'pl', 'Wir wollten an den Strand.'),
  sen('trein', 'De trein vertrok om negen uur', 'vertrekken', 'sg', 'Der Zug fuhr um neun Uhr ab.'),
  sen(
    'week',
    'Ze bleven een week in Utrecht',
    'blijven',
    'pl',
    'Sie blieben eine Woche in Utrecht.',
  ),
  sen('boek', 'Ik las een boek', 'lezen', 'ik', 'Ich las ein Buch.'),
  sen(
    'weg',
    'Hij vroeg de weg naar het station',
    'vragen',
    'sg',
    'Er fragte nach dem Weg zum Bahnhof.',
  ),
  sen('niets', 'Zij zei niets', 'zeggen', 'sg', 'Sie sagte nichts.'),
  sen('zeven', 'Zij begonnen om zeven uur', 'beginnen', 'pl', 'Sie begannen um sieben Uhr.'),
  sen('sleutel', 'Ik verloor mijn sleutel', 'verliezen', 'ik', 'Ich verlor meinen Schlüssel.'),
  sen('deed', 'Wat deed je gisteren', 'doen', 'inv', 'Was hast du gestern gemacht?', {
    question: true,
  }),
  sen('brief', 'Zij schreef een lange brief', 'schrijven', 'sg', 'Sie schrieb einen langen Brief.'),
  sen(
    'fiets',
    'Mijn ouders gaven mij een fiets',
    'geven',
    'pl',
    'Meine Eltern gaben mir ein Velo.',
  ),
  sen(
    'pannenkoeken',
    'De kinderen aten pannenkoeken',
    'eten',
    'pl',
    'Die Kinder assen Pfannkuchen.',
  ),
  sen('koffie', 'Hij dronk een kop koffie', 'drinken', 'sg', 'Er trank eine Tasse Kaffee.'),
  sen('kat', 'De kat sliep op de bank', 'slapen', 'sg', 'Die Katze schlief auf dem Sofa.'),
  sen('mocht', 'Mocht je dat doen', 'mogen', 'inv', 'Durftest du das tun?', { question: true }),
]

export const sentenceIn = (list: readonly PastSentence[], id: string): PastSentence => {
  const found = list.find((x) => x.id === id)
  if (!found) throw new Error(`unknown sentence ${id}`)
  return found
}

export const orders = (x: PastSentence) => [x.dutch, ...(x.alt ?? [])]

export const punctuated = (x: { question?: boolean }, s: string) => `${s}${x.question ? '?' : '.'}`

// Tense choice ------------------------------------------------------------------------------

/**
 * Why one tense (theory.md 1.3): `story` narration, `habit` a habit in the
 * past (vroeger, als), `state` was/had describing the past, `toen` the past
 * after toen, `news` a link to now (al, net, nog niet), `experience` ooit,
 * nog nooit.
 */
export type UseCategory = 'story' | 'habit' | 'state' | 'toen' | 'news' | 'experience'

export interface UseItem {
  readonly id: string
  readonly category: UseCategory
  /** A Dutch sentence before the item: the situation. */
  readonly context: string
  /** The item with the infinitive in brackets (typed and tiles levels). */
  readonly frame: string
  /** The sentence in the past, and in the perfect (all usual orders). */
  readonly past: string
  readonly perfect: readonly string[]
  readonly correct: 'past' | 'perfect'
  readonly inf: string
  /** The cue word of the item (vroeger, net, toen); absent in a story. */
  readonly cue?: string
  readonly question?: boolean
  /** German translation of context and item. */
  readonly german: string
}

const use = (
  id: string,
  category: UseCategory,
  correct: 'past' | 'perfect',
  inf: string,
  context: string,
  frame: string,
  past: string,
  perfect: string | string[],
  german: string,
  more: { cue?: string; question?: boolean } = {},
): UseItem => ({
  id,
  category,
  correct,
  inf,
  context,
  frame,
  past,
  perfect: typeof perfect === 'string' ? [perfect] : perfect,
  german,
  ...more,
})

export const USE_ITEMS: readonly UseItem[] = [
  // A story: the past.
  use(
    'koning',
    'story',
    'past',
    'wonen',
    'Er was eens een koning.',
    'Hij (wonen) in een groot kasteel',
    'Hij woonde in een groot kasteel',
    'Hij heeft in een groot kasteel gewoond',
    'Es war einmal ein König. Er wohnte in einem grossen Schloss.',
  ),
  use(
    'boer',
    'story',
    'past',
    'komen',
    'De koning zat alleen in zijn kasteel.',
    'Op een dag (komen) er een boer',
    'Op een dag kwam er een boer',
    'Op een dag is er een boer gekomen',
    'Der König sass allein in seinem Schloss. Eines Tages kam ein Bauer.',
  ),
  use(
    'niets',
    'story',
    'past',
    'zeggen',
    'De boer keek de koning lang aan.',
    'Hij (zeggen) niets',
    'Hij zei niets',
    'Hij heeft niets gezegd',
    'Der Bauer schaute den König lange an. Er sagte nichts.',
  ),
  use(
    'markt',
    'story',
    'past',
    'kopen',
    'Gisteren ging ik naar de markt.',
    'Ik (kopen) kaas en brood',
    'Ik kocht kaas en brood',
    'Ik heb kaas en brood gekocht',
    'Gestern ging ich auf den Markt. Ich kaufte Käse und Brot.',
  ),
  // A habit in the past.
  use(
    'fietste',
    'habit',
    'past',
    'fietsen',
    'Mijn school was niet ver van ons huis.',
    'Vroeger (fietsen) ik elke dag naar school',
    'Vroeger fietste ik elke dag naar school',
    'Vroeger ben ik elke dag naar school gefietst',
    'Meine Schule war nicht weit von unserem Haus. Früher fuhr ich jeden Tag mit dem Velo zur Schule.',
    { cue: 'vroeger' },
  ),
  use(
    'regen',
    'habit',
    'past',
    'blijven',
    'In de zomer speelden we altijd buiten.',
    'Als het regende, (blijven) we thuis',
    'Als het regende, bleven we thuis',
    ['Als het regende, zijn we thuis gebleven'],
    'Im Sommer spielten wir immer draussen. Wenn es regnete, blieben wir zu Hause.',
    { cue: 'als' },
  ),
  // A state in the past: was, had.
  use(
    'water',
    'state',
    'past',
    'zijn',
    'Vorige zomer gingen we naar zee.',
    'Het water (zijn) erg koud',
    'Het water was erg koud',
    'Het water is erg koud geweest',
    'Letzten Sommer fuhren wir ans Meer. Das Wasser war sehr kalt.',
  ),
  use(
    'honger',
    'state',
    'past',
    'hebben',
    'We liepen de hele dag door de stad.',
    "'s Avonds (hebben) we veel honger",
    "'s Avonds hadden we veel honger",
    "'s Avonds hebben we veel honger gehad",
    'Wir liefen den ganzen Tag durch die Stadt. Am Abend hatten wir grossen Hunger.',
  ),
  use(
    'moe',
    'state',
    'past',
    'zijn',
    'Gisteren werkte ik tot tien uur.',
    'Daarna (zijn) ik erg moe',
    'Daarna was ik erg moe',
    'Daarna ben ik erg moe geweest',
    'Gestern arbeitete ich bis zehn Uhr. Danach war ich sehr müde.',
  ),
  // toen: the past.
  use(
    'klein',
    'toen',
    'past',
    'zijn',
    'Ik ben in Delft geboren.',
    'Toen ik klein (zijn), woonden wij aan een gracht',
    'Toen ik klein was, woonden wij aan een gracht',
    [
      'Toen ik klein ben geweest, woonden wij aan een gracht',
      'Toen ik klein geweest ben, woonden wij aan een gracht',
    ],
    'Ich bin in Delft geboren. Als ich klein war, wohnten wir an einer Gracht.',
    { cue: 'toen' },
  ),
  use(
    'film',
    'toen',
    'past',
    'beginnen',
    'Mijn vader was erg moe.',
    'Toen de film (beginnen), sliep hij al',
    'Toen de film begon, sliep hij al',
    ['Toen de film is begonnen, sliep hij al', 'Toen de film begonnen is, sliep hij al'],
    'Mein Vater war sehr müde. Als der Film anfing, schlief er schon.',
    { cue: 'toen' },
  ),
  use(
    'delft',
    'toen',
    'past',
    'wonen',
    'Nu woon ik in Amsterdam.',
    'Toen ik in Delft (wonen), had ik geen auto',
    'Toen ik in Delft woonde, had ik geen auto',
    [
      'Toen ik in Delft heb gewoond, had ik geen auto',
      'Toen ik in Delft gewoond heb, had ik geen auto',
    ],
    'Jetzt wohne ich in Amsterdam. Als ich in Delft wohnte, hatte ich kein Auto.',
    { cue: 'toen' },
  ),
  // A link to now: the perfect.
  use(
    'net',
    'news',
    'perfect',
    'eten',
    'Wil je een broodje?',
    'Nee, dank je, ik (eten) net',
    'Nee, dank je, ik at net',
    'Nee, dank je, ik heb net gegeten',
    'Möchtest du ein Brötchen? Nein danke, ich habe gerade gegessen.',
    { cue: 'net' },
  ),
  use(
    'peter',
    'news',
    'perfect',
    'vertrekken',
    'Is Peter er nog?',
    'Nee, hij (vertrekken) al',
    'Nee, hij vertrok al',
    'Nee, hij is al vertrokken',
    'Ist Peter noch da? Nein, er ist schon gegangen.',
    { cue: 'al' },
  ),
  use(
    'gezien',
    'news',
    'perfect',
    'zien',
    'Ga je mee naar de nieuwe film?',
    'Nee, ik (zien) hem al',
    'Nee, ik zag hem al',
    'Nee, ik heb hem al gezien',
    'Kommst du mit in den neuen Film? Nein, ich habe ihn schon gesehen.',
    { cue: 'al' },
  ),
  use(
    'brief',
    'news',
    'perfect',
    'lezen',
    'Wat staat er in de brief van de gemeente?',
    'Dat weet ik niet, ik (lezen) hem nog niet',
    'Dat weet ik niet, ik las hem nog niet',
    'Dat weet ik niet, ik heb hem nog niet gelezen',
    'Was steht im Brief der Gemeinde? Das weiss ich nicht, ich habe ihn noch nicht gelesen.',
    { cue: 'nog niet' },
  ),
  use(
    'vandaag',
    'news',
    'perfect',
    'doen',
    'Je ziet er moe uit.',
    'Wat (doen) je vandaag al',
    'Wat deed je vandaag al',
    'Wat heb je vandaag al gedaan',
    'Du siehst müde aus. Was hast du heute schon gemacht?',
    { cue: 'al', question: true },
  ),
  // Experience: the perfect.
  use(
    'brussel',
    'experience',
    'perfect',
    'zijn',
    'Ik wil graag eens naar België.',
    'Ik (zijn) nog nooit in Brussel',
    'Ik was nog nooit in Brussel',
    'Ik ben nog nooit in Brussel geweest',
    'Ich möchte gern einmal nach Belgien. Ich bin noch nie in Brüssel gewesen.',
    { cue: 'nog nooit' },
  ),
  use(
    'paling',
    'experience',
    'perfect',
    'eten',
    'In Volendam eet je gerookte paling.',
    'Wie (eten) hier ooit paling',
    'Wie at hier ooit paling',
    'Wie heeft hier ooit paling gegeten',
    'In Volendam isst man geräucherten Aal. Wer hat hier schon einmal Aal gegessen?',
    { cue: 'ooit', question: true },
  ),
  use(
    'sushi',
    'experience',
    'perfect',
    'eten',
    'Zullen we vanavond Japans eten?',
    'Goed idee, ik (eten) nog nooit sushi',
    'Goed idee, ik at nog nooit sushi',
    'Goed idee, ik heb nog nooit sushi gegeten',
    'Wollen wir heute Abend japanisch essen? Gute Idee, ich habe noch nie Sushi gegessen.',
    { cue: 'nog nooit' },
  ),
  use(
    'amsterdam',
    'experience',
    'perfect',
    'zijn',
    'Mijn neef komt uit Canada.',
    'Hij (zijn) nog nooit in Amsterdam',
    'Hij was nog nooit in Amsterdam',
    'Hij is nog nooit in Amsterdam geweest',
    'Mein Cousin kommt aus Kanada. Er ist noch nie in Amsterdam gewesen.',
    { cue: 'nog nooit' },
  ),
  use(
    'telefoon',
    'story',
    'past',
    'gaan',
    'Ik zat rustig op de bank.',
    'Opeens (gaan) de telefoon',
    'Opeens ging de telefoon',
    'Opeens is de telefoon gegaan',
    'Ich sass ruhig auf dem Sofa. Plötzlich klingelte das Telefon.',
  ),
  use(
    'zus',
    'state',
    'past',
    'zijn',
    'Opeens ging de telefoon.',
    'Het (zijn) mijn zus',
    'Het was mijn zus',
    'Het is mijn zus geweest',
    'Plötzlich klingelte das Telefon. Es war meine Schwester.',
  ),
  use(
    'texel',
    'state',
    'past',
    'zijn',
    'Vorig jaar gingen we een week naar Texel.',
    'Het weer (zijn) prachtig',
    'Het weer was prachtig',
    'Het weer is prachtig geweest',
    'Letztes Jahr fuhren wir eine Woche nach Texel. Das Wetter war herrlich.',
  ),
  use(
    'oma',
    'habit',
    'past',
    'bezoeken',
    'Mijn oma woonde in Groningen.',
    'Elke zondag (bezoeken) wij haar',
    'Elke zondag bezochten wij haar',
    'Elke zondag hebben wij haar bezocht',
    'Meine Grossmutter wohnte in Groningen. Jeden Sonntag besuchten wir sie.',
    { cue: 'elke zondag' },
  ),
  use(
    'post',
    'toen',
    'past',
    'lezen',
    'Gisteren kreeg ik een brief van mijn oma.',
    'Toen ik de brief (lezen), werd ik blij',
    'Toen ik de brief las, werd ik blij',
    ['Toen ik de brief heb gelezen, werd ik blij', 'Toen ik de brief gelezen heb, werd ik blij'],
    'Gestern bekam ich einen Brief von meiner Grossmutter. Als ich den Brief las, wurde ich froh.',
    { cue: 'toen' },
  ),
  use(
    'huiswerk',
    'news',
    'perfect',
    'maken',
    'Eerst je huiswerk!',
    'Dat (maken) ik al',
    'Dat maakte ik al',
    'Dat heb ik al gemaakt',
    'Zuerst die Hausaufgaben! Die habe ich schon gemacht.',
    { cue: 'al' },
  ),
]

export const useById = (id: string): UseItem => {
  const found = USE_ITEMS.find((x) => x.id === id)
  if (!found) throw new Error(`unknown use item ${id}`)
  return found
}

export const rightSentence = (x: UseItem) => (x.correct === 'past' ? x.past : x.perfect[0]!)
export const wrongSentences = (x: UseItem): readonly string[] =>
  x.correct === 'past' ? x.perfect : [x.past]

/** The typed forms accepted for a sentence: with and without commas, wij/we and je/jij swapped. */
export function typedVariants(sentence: string): string[] {
  const out = new Set<string>()
  const swaps: Record<string, string> = { wij: 'we', we: 'wij', je: 'jij' }
  // Every comma kept or left out: split at the commas, join each gap with or without one.
  let base = ['']
  sentence.split(',').forEach((part, i) => {
    base = i === 0 ? [part] : base.flatMap((b) => [`${b},${part}`, `${b}${part}`])
  })
  for (const b of base) {
    out.add(b)
    const list = words(b)
    list.forEach((x, i) => {
      const other = list[i - 1]?.toLowerCase() === 'dank' ? undefined : swaps[x.toLowerCase()]
      if (other) out.add(list.map((y, k) => (k === i ? other : y)).join(' '))
    })
  }
  return [...out]
}
