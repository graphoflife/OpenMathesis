/**
 * Nouns and sentences of nl.relative (theory.md sections 1 and 7). Words are
 * lowercase except names, so a tile's capital letter does not give away the
 * first word. Netherlands Dutch; unreviewed by a native speaker (gate in
 * PLAN.md phase 15).
 */

/** The voice and language of the pack's Dutch words. */
export const NL = 'nl-NL'

export const capital = (s: string) => s.charAt(0).toUpperCase() + s.slice(1)

const split = (s: string) => (s === '' ? [] : s.split(' '))

/** German gender of the noun (m, f, n) or plural. */
export type Gender = 'm' | 'f' | 'n'

// Nouns for die/dat --------------------------------------------------------------------

export interface Noun {
  readonly id: string
  readonly art: 'de' | 'het'
  readonly sg: string
  readonly pl?: string
  /** The German noun with its article (der Tisch). */
  readonly german: string
  readonly germanPlural?: string
  readonly gender: Gender
}

const noun = (
  art: Noun['art'],
  sg: string,
  pl: string | undefined,
  german: string,
  germanPlural?: string,
): Noun => {
  const g = german.split(' ')[0]
  return {
    id: sg,
    art,
    sg,
    ...(pl ? { pl } : {}),
    german,
    ...(germanPlural ? { germanPlural } : {}),
    gender: g === 'der' ? 'm' : g === 'die' ? 'f' : 'n',
  }
}

/** theory.md section 7, «Nouns for nl.relative.diedat». */
export const NOUNS: readonly Noun[] = [
  noun('de', 'man', 'mannen', 'der Mann', 'die Männer'),
  noun('de', 'vrouw', 'vrouwen', 'die Frau', 'die Frauen'),
  noun('het', 'kind', 'kinderen', 'das Kind', 'die Kinder'),
  noun('het', 'meisje', 'meisjes', 'das Mädchen', 'die Mädchen'),
  noun('de', 'jongen', 'jongens', 'der Junge', 'die Jungen'),
  noun('de', 'student', 'studenten', 'der Student', 'die Studenten'),
  noun('de', 'leraar', 'leraren', 'der Lehrer', 'die Lehrer'),
  noun('de', 'buurman', 'buren', 'der Nachbar', 'die Nachbarn'),
  noun('de', 'vriend', 'vrienden', 'der Freund', 'die Freunde'),
  noun('de', 'hond', 'honden', 'der Hund', 'die Hunde'),
  noun('de', 'kat', 'katten', 'die Katze', 'die Katzen'),
  noun('het', 'huis', 'huizen', 'das Haus', 'die Häuser'),
  noun('het', 'boek', 'boeken', 'das Buch', 'die Bücher'),
  noun('het', 'brood', 'broden', 'das Brot', 'die Brote'),
  noun('het', 'water', undefined, 'das Wasser'),
  noun('het', 'werk', undefined, 'die Arbeit'),
  noun('het', 'plan', 'plannen', 'der Plan', 'die Pläne'),
  noun('het', 'probleem', 'problemen', 'das Problem', 'die Probleme'),
  noun('het', 'land', 'landen', 'das Land', 'die Länder'),
  noun('het', 'café', 'cafés', 'das Café', 'die Cafés'),
  noun('de', 'auto', "auto's", 'das Auto', 'die Autos'),
  noun('de', 'fiets', 'fietsen', 'das Fahrrad', 'die Fahrräder'),
  noun('de', 'tafel', 'tafels', 'der Tisch', 'die Tische'),
  noun('de', 'stoel', 'stoelen', 'der Stuhl', 'die Stühle'),
  noun('de', 'tas', 'tassen', 'die Tasche', 'die Taschen'),
  noun('de', 'trein', 'treinen', 'der Zug', 'die Züge'),
  noun('de', 'bus', 'bussen', 'der Bus', 'die Busse'),
  noun('de', 'stad', 'steden', 'die Stadt', 'die Städte'),
  noun('de', 'straat', 'straten', 'die Strasse', 'die Strassen'),
  noun('de', 'tijd', undefined, 'die Zeit'),
  noun('de', 'brief', 'brieven', 'der Brief', 'die Briefe'),
  noun('de', 'film', 'films', 'der Film', 'die Filme'),
  noun('het', 'eten', undefined, 'das Essen'),
  noun('het', 'weer', undefined, 'das Wetter'),
  noun('het', 'mes', 'messen', 'das Messer', 'die Messer'),
  noun('de', 'vraag', 'vragen', 'die Frage', 'die Fragen'),
  noun('het', 'antwoord', 'antwoorden', 'die Antwort', 'die Antworten'),
  noun('het', 'feest', 'feesten', 'das Fest', 'die Feste'),
  noun('het', 'cadeau', 'cadeaus', 'das Geschenk', 'die Geschenke'),
]

export const nounById = (id: string): Noun => {
  const x = NOUNS.find((n) => n.id === id)
  if (!x) throw new Error(`unknown noun ${id}`)
  return x
}

/** The relative pronoun: die for de-words and every plural, dat for het-words. */
export const pronounOf = (art: Noun['art'], plural: boolean) =>
  plural || art === 'de' ? 'die' : 'dat'

/** The Dutch word a German speaker reaches for from the German gender (das → dat). */
export const germanPronoun = (gender: Gender | 'pl') => (gender === 'n' ? 'dat' : 'die')

// Sentences with die/dat --------------------------------------------------------------

export interface RelSentence {
  readonly id: string
  /** The described noun with its article. */
  readonly ante: readonly string[]
  readonly art: Noun['art']
  readonly plural: boolean
  readonly gender: Gender | 'pl'
  /** A person: wie is a likely mistake. */
  readonly person: boolean
  /** The relative clause after the pronoun, finite verb last. */
  readonly clause: readonly string[]
  /** The other accepted order of the clause (perfect: gelezen heb). */
  readonly alt?: readonly string[]
  /** Index of the finite verb in the clause. */
  readonly finite: number
  /** Subject relative: the verb's other number and the personal pronoun. */
  readonly other?: string
  readonly personal?: string
  /** Perfect with a time word: its index in the clause (verb-early). */
  readonly adverb?: number
  /** The main clause after the comma. */
  readonly main: readonly string[]
  readonly german: string
  /** The Dutch words to use, as dictionary forms (German → Dutch level). */
  readonly lemmas: string
}

interface RelOptions {
  readonly plural?: boolean
  readonly person?: boolean
  readonly other?: string
  readonly personal?: string
  readonly alt?: string
  readonly adverb?: number
}

const rel = (
  id: string,
  ante: string,
  art: Noun['art'],
  gender: Gender | 'pl',
  clause: string,
  main: string,
  german: string,
  lemmas: string,
  o: RelOptions = {},
): RelSentence => {
  const c = split(clause)
  const perfect = o.alt !== undefined
  return {
    id,
    ante: split(ante),
    art,
    plural: o.plural ?? false,
    gender,
    person: o.person ?? false,
    clause: c,
    ...(o.alt ? { alt: split(o.alt) } : {}),
    finite: perfect ? c.length - 2 : c.length - 1,
    ...(o.other ? { other: o.other } : {}),
    ...(o.personal ? { personal: o.personal } : {}),
    ...(o.adverb !== undefined ? { adverb: o.adverb } : {}),
    main: split(main),
    german,
    lemmas,
  }
}

/** theory.md section 7, «Sentences, diedat». */
export const DIEDAT: readonly RelSentence[] = [
  rel(
    'man',
    'de man',
    'de',
    'm',
    'naast mij woont',
    'is aardig',
    'Der Mann, der neben mir wohnt, ist nett.',
    'aardig, man, mij, naast, wonen, zijn',
    { person: true, other: 'wonen', personal: 'hij' },
  ),
  rel(
    'vrouw',
    'de vrouw',
    'de',
    'f',
    'ik ken',
    'werkt in het ziekenhuis',
    'Die Frau, die ich kenne, arbeitet im Spital.',
    'het ziekenhuis, ik, in, kennen, vrouw, werken',
    { person: true },
  ),
  rel(
    'huis',
    'het huis',
    'het',
    'n',
    'zij kopen',
    'is groot',
    'Das Haus, das sie kaufen, ist gross.',
    'groot, huis, kopen, zij, zijn',
  ),
  rel(
    'kind',
    'het kind',
    'het',
    'n',
    'daar speelt',
    'is mijn zoon',
    'Das Kind, das dort spielt, ist mein Sohn.',
    'daar, kind, mijn, spelen, zijn, zoon',
    { person: true, other: 'spelen' },
  ),
  rel(
    'hond',
    'de hond',
    'de',
    'm',
    'blaft',
    'is van de buren',
    'Der Hund, der bellt, gehört den Nachbarn.',
    'blaffen, de buren, hond, van, zijn',
    { other: 'blaffen', personal: 'hij' },
  ),
  rel(
    'auto',
    'de auto',
    'de',
    'n',
    'voor de deur staat',
    'is nieuw',
    'Das Auto, das vor der Tür steht, ist neu.',
    'auto, de deur, nieuw, staan, voor, zijn',
    { other: 'staan', personal: 'hij' },
  ),
  rel(
    'boek',
    'het boek',
    'het',
    'n',
    'ik gisteren heb gelezen',
    'was mooi',
    'Das Buch, das ich gestern gelesen habe, war schön.',
    'boek, gisteren, hebben, ik, lezen, mooi, zijn',
    { alt: 'ik gisteren gelezen heb', adverb: 1 },
  ),
  rel(
    'trein',
    'de trein',
    'de',
    'm',
    'om negen uur vertrekt',
    'is vol',
    'Der Zug, der um neun Uhr abfährt, ist voll.',
    'negen, om, trein, uur, vertrekken, vol, zijn',
    { other: 'vertrekken', personal: 'hij' },
  ),
  rel(
    'kinderen',
    'de kinderen',
    'het',
    'pl',
    'buiten spelen',
    'zijn blij',
    'Die Kinder, die draussen spielen, sind froh.',
    'blij, buiten, kind, spelen, zijn',
    { plural: true, person: true, other: 'speelt', personal: 'ze' },
  ),
  rel(
    'huizen',
    'de huizen',
    'het',
    'pl',
    'zij bouwen',
    'zijn duur',
    'Die Häuser, die sie bauen, sind teuer.',
    'bouwen, duur, huis, zij, zijn',
    { plural: true },
  ),
  rel(
    'tafel',
    'de tafel',
    'de',
    'm',
    'ik heb gekocht',
    'is te groot',
    'Der Tisch, den ich gekauft habe, ist zu gross.',
    'groot, hebben, ik, kopen, tafel, te, zijn',
    { alt: 'ik gekocht heb' },
  ),
  rel(
    'brood',
    'het brood',
    'het',
    'n',
    'ik eet',
    'is vers',
    'Das Brot, das ich esse, ist frisch.',
    'brood, eten, ik, vers, zijn',
  ),
  rel(
    'meisje',
    'het meisje',
    'het',
    'n',
    'ik help',
    'heet Lisa',
    'Das Mädchen, dem ich helfe, heisst Lisa.',
    'helpen, heten, ik, Lisa, meisje',
    { person: true },
  ),
  rel(
    'collegas',
    "de collega's",
    'de',
    'pl',
    'vandaag werken',
    'zijn moe',
    'Die Kollegen, die heute arbeiten, sind müde.',
    'collega, moe, vandaag, werken, zijn',
    { plural: true, person: true, other: 'werkt', personal: 'ze' },
  ),
  rel(
    'weer',
    'het weer',
    'het',
    'n',
    'we hebben',
    'is slecht',
    'Das Wetter, das wir haben, ist schlecht.',
    'hebben, slecht, we, weer, zijn',
  ),
  rel(
    'film',
    'de film',
    'de',
    'm',
    'we gisteren hebben gezien',
    'was lang',
    'Der Film, den wir gestern gesehen haben, war lang.',
    'film, gisteren, hebben, lang, we, zien, zijn',
    { alt: 'we gisteren gezien hebben', adverb: 1 },
  ),
  rel(
    'cadeau',
    'het cadeau',
    'het',
    'n',
    'hij krijgt',
    'is klein',
    'Das Geschenk, das er bekommt, ist klein.',
    'cadeau, hij, klein, krijgen, zijn',
  ),
  rel(
    'plan',
    'het plan',
    'het',
    'm',
    'zij maken',
    'is goed',
    'Der Plan, den sie machen, ist gut.',
    'goed, maken, plan, zij, zijn',
  ),
  rel(
    'fiets',
    'de fiets',
    'de',
    'n',
    'ik gebruik',
    'is oud',
    'Das Fahrrad, das ich benutze, ist alt.',
    'fiets, gebruiken, ik, oud, zijn',
  ),
  rel(
    'werk',
    'het werk',
    'het',
    'f',
    'hij doet',
    'is zwaar',
    'Die Arbeit, die er macht, ist schwer.',
    'doen, hij, werk, zijn, zwaar',
  ),
  rel(
    'studenten',
    'de studenten',
    'de',
    'pl',
    'Nederlands leren',
    'komen uit Duitsland',
    'Die Studenten, die Niederländisch lernen, kommen aus Deutschland.',
    'Duitsland, komen, leren, Nederlands, student, uit',
    { plural: true, person: true, other: 'leert', personal: 'ze' },
  ),
  rel(
    'antwoord',
    'het antwoord',
    'het',
    'f',
    'je geeft',
    'is juist',
    'Die Antwort, die du gibst, ist richtig.',
    'antwoord, geven, je, juist, zijn',
  ),
]

export const diedatById = (id: string): RelSentence => {
  const x = DIEDAT.find((s) => s.id === id)
  if (!x) throw new Error(`unknown relative sentence ${id}`)
  return x
}

// Special antecedents: alles wat, het mooiste dat ---------------------------------------

export interface SpecialSentence {
  readonly id: string
  /** The sentence before and after the gap. */
  readonly before: string
  readonly after: string
  /** Accepted pronouns, the usual one first. */
  readonly accept: readonly string[]
  /** alles, iets, niets, veel, het enige …: die is the typical mistake. */
  readonly word: string | undefined
  readonly german: string
}

const special = (
  id: string,
  before: string,
  after: string,
  accept: readonly string[],
  word: string | undefined,
  german: string,
): SpecialSentence => ({ id, before, after, accept, word, german })

export const SPECIAL: readonly SpecialSentence[] = [
  special(
    'alles',
    'Alles',
    'ik weet, heb ik van hem geleerd.',
    ['wat', 'dat'],
    'alles',
    'Alles, was ich weiss, habe ich von ihm gelernt.',
  ),
  special(
    'iets',
    'Hij vertelt iets',
    'ik niet wist.',
    ['wat', 'dat'],
    'iets',
    'Er erzählt etwas, was ich nicht wusste.',
  ),
  special(
    'mooiste',
    'Dit is het mooiste',
    'ik ooit heb gezien.',
    ['wat', 'dat'],
    'het mooiste',
    'Das ist das Schönste, was ich je gesehen habe.',
  ),
  special(
    'niets',
    'Zij heeft niets',
    'ik nodig heb.',
    ['wat', 'dat'],
    'niets',
    'Sie hat nichts, was ich brauche.',
  ),
  special(
    'laat',
    'Hij is te laat,',
    'mij verbaast.',
    ['wat'],
    undefined,
    'Er ist zu spät, was mich wundert.',
  ),
  special(
    'heb',
    'Dat is alles',
    'ik heb.',
    ['wat', 'dat'],
    'alles',
    'Das ist alles, was ich habe.',
  ),
  special(
    'doen',
    'Is er iets',
    'ik kan doen?',
    ['wat', 'dat'],
    'iets',
    'Gibt es etwas, was ich tun kann?',
  ),
  special(
    'enige',
    'Het enige',
    'ik wil, is rust.',
    ['wat', 'dat'],
    'het enige',
    'Das Einzige, was ich will, ist Ruhe.',
  ),
  special(
    'trein',
    'Ze heeft de trein gemist,',
    'jammer is.',
    ['wat'],
    undefined,
    'Sie hat den Zug verpasst, was schade ist.',
  ),
  special(
    'eerste',
    'Het eerste',
    'ik doe, is koffie zetten.',
    ['wat', 'dat'],
    'het eerste',
    'Das Erste, was ich mache, ist Kaffee kochen.',
  ),
  special(
    'veel',
    'Er is veel',
    'ik niet begrijp.',
    ['wat', 'dat'],
    'veel',
    'Es gibt vieles, was ich nicht verstehe.',
  ),
  special(
    'regent',
    'Het regent al de hele week,',
    'niemand leuk vindt.',
    ['wat'],
    undefined,
    'Es regnet schon die ganze Woche, was niemand toll findet.',
  ),
]

export const specialById = (id: string): SpecialSentence => {
  const x = SPECIAL.find((s) => s.id === id)
  if (!x) throw new Error(`unknown special sentence ${id}`)
  return x
}

// waar + preposition ----------------------------------------------------------------------

/** The preposition as it stands behind waar/er: met → mee, tot → toe. */
export const particle = (prep: string) => (prep === 'met' ? 'mee' : prep === 'tot' ? 'toe' : prep)
export const waarForm = (prep: string) => `waar${particle(prep)}`

export const WAAR_FORMS = [
  'waarmee',
  'waarover',
  'waarvoor',
  'waarop',
  'waarin',
  'waaraan',
  'waarbij',
  'waarvan',
  'waaruit',
  'waarom',
  'waartegen',
  'waarnaar',
]

export interface WaarSentence {
  readonly id: string
  readonly kind: 'thing' | 'person' | 'place' | 'alles'
  /** Words before the described word (Is er …). */
  readonly pre: readonly string[]
  readonly ante: readonly string[]
  /** The article for the German-style «met dat»: de, het or plural. */
  readonly art: 'de' | 'het' | 'pl'
  readonly prep?: string
  /** The clause after the relative word, the verbs last. */
  readonly clause: readonly string[]
  /** Number of verbs at the end of the clause (the split preposition goes before them). */
  readonly cluster: number
  readonly main: readonly string[]
  readonly end: '.' | '?'
  readonly german: string
  readonly lemmas: string
}

const waar = (
  id: string,
  kind: WaarSentence['kind'],
  ante: string,
  prep: string | undefined,
  clause: string,
  main: string,
  german: string,
  lemmas: string,
  o: { pre?: string; cluster?: number; end?: '.' | '?'; art?: WaarSentence['art'] } = {},
): WaarSentence => {
  const a = split(ante)
  return {
    id,
    kind,
    pre: split(o.pre ?? ''),
    ante: a,
    art: o.art ?? (a[0] === 'het' ? 'het' : 'de'),
    ...(prep ? { prep } : {}),
    clause: split(clause),
    cluster: o.cluster ?? 1,
    main: split(main),
    end: o.end ?? '.',
    german,
    lemmas,
  }
}

/** theory.md section 7, «waar». */
export const WAAR: readonly WaarSentence[] = [
  waar(
    'mes',
    'thing',
    'het mes',
    'met',
    'ik snij',
    'is scherp',
    'Das Messer, mit dem ich schneide, ist scharf.',
    'ik, mes, met, scherp, snijden, zijn',
  ),
  waar(
    'boek',
    'thing',
    'het boek',
    'over',
    'ik praat',
    'is nieuw',
    'Das Buch, über das ich spreche, ist neu.',
    'boek, ik, nieuw, over, praten, zijn',
  ),
  waar(
    'huis',
    'thing',
    'het huis',
    'in',
    'ik woon',
    'is oud',
    'Das Haus, in dem ich wohne, ist alt.',
    'huis, ik, in, oud, wonen, zijn',
  ),
  waar(
    'stoel',
    'thing',
    'de stoel',
    'op',
    'ik zit',
    'is hard',
    'Der Stuhl, auf dem ich sitze, ist hart.',
    'hard, ik, op, stoel, zitten, zijn',
  ),
  waar(
    'les',
    'thing',
    'de les',
    'voor',
    'ik leer',
    'is morgen',
    'Die Lektion, für die ich lerne, ist morgen.',
    'ik, leren, les, morgen, voor, zijn',
  ),
  waar(
    'pen',
    'thing',
    'de pen',
    'met',
    'ik schrijf',
    'is blauw',
    'Der Stift, mit dem ich schreibe, ist blau.',
    'blauw, ik, met, pen, schrijven, zijn',
  ),
  waar(
    'tas',
    'thing',
    'de tas',
    'uit',
    'hij het haalt',
    'is zwart',
    'Die Tasche, aus der er es holt, ist schwarz.',
    'halen, het, hij, tas, uit, zijn, zwart',
  ),
  waar(
    'plan',
    'thing',
    'het plan',
    'tegen',
    'ik ben',
    'is slecht',
    'Der Plan, gegen den ich bin, ist schlecht.',
    'ik, plan, slecht, tegen, zijn',
  ),
  waar(
    'computer',
    'thing',
    'de computer',
    'met',
    'ik werk',
    'is langzaam',
    'Der Computer, mit dem ich arbeite, ist langsam.',
    'computer, ik, langzaam, met, werken, zijn',
  ),
  waar(
    'bus-reis',
    'thing',
    'de bus',
    'met',
    'ik reis',
    'is vol',
    'Der Bus, mit dem ich reise, ist voll.',
    'bus, ik, met, reizen, vol, zijn',
  ),
  waar(
    'onderwerp',
    'thing',
    'het onderwerp',
    'over',
    'wij schrijven',
    'is moeilijk',
    'Das Thema, über das wir schreiben, ist schwierig.',
    'moeilijk, onderwerp, over, schrijven, wij, zijn',
  ),
  waar(
    'bus-wacht',
    'thing',
    'de bus',
    'op',
    'ik wacht',
    'is te laat',
    'Der Bus, auf den ich warte, ist zu spät.',
    'bus, ik, laat, op, te, wachten, zijn',
  ),
  waar(
    'vakantie',
    'thing',
    'de vakantie',
    'aan',
    'ik denk',
    'was mooi',
    'Die Ferien, an die ich denke, waren schön.',
    'aan, denken, ik, mooi, vakantie, zijn',
  ),
  waar(
    'project',
    'thing',
    'het project',
    'aan',
    'zij werkt',
    'is groot',
    'Das Projekt, an dem sie arbeitet, ist gross.',
    'aan, groot, project, werken, zij, zijn',
  ),
  waar(
    'sleutels',
    'thing',
    'de sleutels',
    'naar',
    'ik zoek',
    'liggen op tafel',
    'Die Schlüssel, nach denen ich suche, liegen auf dem Tisch.',
    'ik, liggen, naar, op, sleutel, tafel, zoeken',
    { art: 'pl' },
  ),
  waar(
    'film',
    'thing',
    'de film',
    'over',
    'we praten',
    'is spannend',
    'Der Film, über den wir sprechen, ist spannend.',
    'film, over, praten, spannend, we, zijn',
  ),
  waar(
    'alles',
    'alles',
    'alles',
    'over',
    'we praten',
    'blijft geheim',
    'Alles, worüber wir sprechen, bleibt geheim.',
    'alles, blijven, geheim, over, praten, we',
    { art: 'het' },
  ),
  waar(
    'iets',
    'alles',
    'iets',
    'met',
    'ik kan helpen',
    '',
    'Gibt es etwas, womit ich helfen kann?',
    'er, helpen, iets, ik, kunnen, met, zijn',
    { pre: 'is er', cluster: 2, end: '?', art: 'het' },
  ),
  waar(
    'enige',
    'alles',
    'het enige',
    'op',
    'ik wacht',
    'is de zomer',
    'Das Einzige, worauf ich warte, ist der Sommer.',
    'de zomer, enige, ik, op, wachten, zijn',
    { art: 'het' },
  ),
  waar(
    'man',
    'person',
    'de man',
    'met',
    'ik werk',
    'is mijn baas',
    'Der Mann, mit dem ich arbeite, ist mein Chef.',
    'baas, ik, man, met, mijn, werken, zijn',
  ),
  waar(
    'vrouw',
    'person',
    'de vrouw',
    'over',
    'wij praten',
    'is beroemd',
    'Die Frau, über die wir sprechen, ist berühmt.',
    'beroemd, over, praten, vrouw, wij, zijn',
  ),
  waar(
    'kinderen',
    'person',
    'de kinderen',
    'voor',
    'ik zorg',
    'zijn klein',
    'Die Kinder, für die ich sorge, sind klein.',
    'ik, kind, klein, voor, zijn, zorgen',
    { art: 'pl' },
  ),
  waar(
    'buurman',
    'person',
    'de buurman',
    'van',
    'ik de fiets leen',
    'is aardig',
    'Der Nachbar, von dem ich das Fahrrad leihe, ist nett.',
    'aardig, buurman, de fiets, ik, lenen, van, zijn',
  ),
  waar(
    'collega',
    'person',
    'de collega',
    'op',
    'ik wacht',
    'is te laat',
    'Die Kollegin, auf die ich warte, ist zu spät.',
    'collega, ik, laat, op, te, wachten, zijn',
  ),
  waar(
    'vriendin',
    'person',
    'de vriendin',
    'aan',
    'ik denk',
    'woont in Utrecht',
    'Die Freundin, an die ich denke, wohnt in Utrecht.',
    'aan, denken, ik, in, Utrecht, vriendin, wonen',
  ),
  waar(
    'meisje',
    'person',
    'het meisje',
    'met',
    'ik praat',
    'heet Sara',
    'Das Mädchen, mit dem ich spreche, heisst Sara.',
    'heten, ik, meisje, met, praten, Sara',
  ),
  waar(
    'leraar',
    'person',
    'de leraar',
    'bij',
    'ik les heb',
    'is streng',
    'Der Lehrer, bei dem ich Unterricht habe, ist streng.',
    'bij, hebben, ik, leraar, les, streng, zijn',
  ),
  waar(
    'stad',
    'place',
    'de stad',
    undefined,
    'ik woon',
    'is klein',
    'Die Stadt, in der ich wohne, ist klein.',
    'ik, klein, stad, wonen, zijn',
  ),
  waar(
    'cafe',
    'place',
    'het café',
    undefined,
    'wij elkaar ontmoeten',
    'is gezellig',
    'Das Café, wo wir uns treffen, ist gemütlich.',
    'café, elkaar, gezellig, ontmoeten, wij, zijn',
  ),
  waar(
    'dorp',
    'place',
    'het dorp',
    undefined,
    'mijn oma woont',
    'ligt aan zee',
    'Das Dorf, in dem meine Grossmutter wohnt, liegt am Meer.',
    'aan, dorp, liggen, mijn, oma, wonen, zee',
  ),
  waar(
    'school',
    'place',
    'de school',
    undefined,
    'ik werk',
    'is groot',
    'Die Schule, an der ich arbeite, ist gross.',
    'groot, ik, school, werken, zijn',
  ),
  waar(
    'winkel',
    'place',
    'de winkel',
    undefined,
    'ik brood koop',
    'is dicht',
    'Der Laden, wo ich Brot kaufe, ist zu.',
    'brood, dicht, ik, kopen, winkel, zijn',
  ),
]

export const waarById = (id: string): WaarSentence => {
  const x = WAAR.find((s) => s.id === id)
  if (!x) throw new Error(`unknown waar sentence ${id}`)
  return x
}

/** The relative part: waarmee, met wie or waar. */
export function relWords(x: WaarSentence): string[] {
  if (x.kind === 'person') return [x.prep!, 'wie']
  if (x.kind === 'place') return ['waar']
  return [waarForm(x.prep!)]
}

/** The sentence's words with a given relative part, in the usual order. */
export function waarSentence(x: WaarSentence, relative: readonly string[]): string[] {
  return [...x.pre, ...x.ante, ...relative, ...x.clause, ...x.main]
}

/** The split form: waar … mee, the preposition before the verbs. */
export function splitWaar(x: WaarSentence): string[] {
  const c = x.clause
  const verbsAt = c.length - x.cluster
  return [
    ...x.pre,
    ...x.ante,
    'waar',
    ...c.slice(0, verbsAt),
    particle(x.prep!),
    ...c.slice(verbsAt),
    ...x.main,
  ]
}
