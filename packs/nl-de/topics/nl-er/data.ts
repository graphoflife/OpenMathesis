/**
 * Sentences of nl.er (theory.md sections 1, 6 and 7). Words are lowercase
 * except names, so a tile's capital letter does not give away the first word.
 * Netherlands Dutch; unreviewed by a native speaker (gate in PLAN.md phase 15).
 */

/** The voice and language of the pack's Dutch words. */
export const NL = 'nl-NL'

export const capital = (s: string) => s.charAt(0).toUpperCase() + s.slice(1)

/** Words as a sentence: first letter capital, `end` appended. */
export const asSentence = (words: readonly string[], end: string) => capital(words.join(' ')) + end

const split = (s: string) => s.split(' ')

// Existence: er is / er zijn ----------------------------------------------------------

/** The other number of a finite verb (agreement mistake). */
export const OTHER_NUMBER: Record<string, string> = {
  is: 'zijn',
  zijn: 'is',
  was: 'waren',
  waren: 'was',
  staat: 'staan',
  staan: 'staat',
  ligt: 'liggen',
  liggen: 'ligt',
  komt: 'komen',
  komen: 'komt',
  woont: 'wonen',
  wonen: 'woont',
  werkt: 'werken',
  werken: 'werkt',
  rijdt: 'rijden',
  rijden: 'rijdt',
  hangt: 'hangen',
  hangen: 'hangt',
  zit: 'zitten',
  zitten: 'zit',
  spelen: 'speelt',
  speelt: 'spelen',
}

/** «es gibt» word for word: geeft (present) or gaf (past). */
export const GEVEN: Record<string, string> = {
  is: 'geeft',
  zijn: 'geeft',
  was: 'gaf',
  waren: 'gaf',
}

export interface ExistSentence {
  readonly id: string
  /** The sentence; `er` and the finite verb at the indices below. */
  readonly words: readonly string[]
  /** straight: Er is …; question: Is er …?; fronted: Gisteren was er … */
  readonly shape: 'straight' | 'question' | 'fronted'
  /** Number of words in front of the finite verb (fronted only). */
  readonly front: number
  /** Number of words at the end that form a place (may stand in front). */
  readonly place: number
  readonly german: string
  /** Dutch nouns for the typed level (only the straight sentences). */
  readonly nouns?: string
}

const exist = (
  id: string,
  sentence: string,
  german: string,
  place: number,
  nouns?: string,
): ExistSentence => ({
  id,
  words: split(sentence),
  shape: 'straight',
  front: 0,
  place,
  german,
  ...(nouns ? { nouns } : {}),
})

const question = (id: string, sentence: string, german: string): ExistSentence => ({
  id,
  words: split(sentence),
  shape: 'question',
  front: 0,
  place: 0,
  german,
})

const fronted = (id: string, sentence: string, front: number, german: string): ExistSentence => ({
  id,
  words: split(sentence),
  shape: 'fronted',
  front,
  place: 0,
  german,
})

/** Existence with er is / er zijn (level 1 choice, level 3 tiles, level 5 typed). */
export const EXIST: readonly ExistSentence[] = [
  exist('kat', 'er is een kat in de tuin', 'Es gibt eine Katze im Garten.', 3, 'kat, tuin'),
  exist(
    'probleem',
    'er is een probleem met de computer',
    'Es gibt ein Problem mit dem Computer.',
    0,
    'probleem, computer',
  ),
  exist(
    'winkels',
    'er zijn twee winkels in de straat',
    'Es gibt zwei Läden in der Strasse.',
    3,
    'winkel, straat',
  ),
  exist(
    'mensen',
    'er zijn veel mensen in de stad',
    'Es sind viele Leute in der Stadt.',
    3,
    'mensen, stad',
  ),
  exist('melk', 'er is geen melk meer', 'Es gibt keine Milch mehr.', 0, 'melk'),
  exist('koffie', 'er is koffie in de keuken', 'Es gibt Kaffee in der Küche.', 3, 'koffie, keuken'),
  exist('kaartjes', 'er zijn nog tien kaartjes', 'Es gibt noch zehn Billette.', 0, 'kaartje'),
  exist(
    'supermarkt',
    'er is een supermarkt in het dorp',
    'Es gibt einen Supermarkt im Dorf.',
    3,
    'supermarkt, dorp',
  ),
  exist(
    'lift',
    'er is een lift in het gebouw',
    'Es gibt einen Lift im Gebäude.',
    3,
    'lift, gebouw',
  ),
  exist(
    'slaapkamers',
    'er zijn drie slaapkamers in het huis',
    'Es gibt drei Schlafzimmer im Haus.',
    3,
    'slaapkamer, huis',
  ),
  exist('cafe', 'er is een café op het plein', 'Es gibt ein Café auf dem Platz.', 3, 'café, plein'),
  exist(
    'fietsen',
    'er zijn veel fietsen in Amsterdam',
    'Es gibt viele Fahrräder in Amsterdam.',
    2,
    'fiets',
  ),
  exist(
    'bakker',
    'er is een bakker in de straat',
    'Es gibt einen Bäcker in der Strasse.',
    3,
    'bakker, straat',
  ),
  exist('kinderen', 'er zijn kinderen in het park', 'Es sind Kinder im Park.', 3, 'kinderen, park'),
  exist('iemand', 'er is iemand aan de deur', 'Es ist jemand an der Tür.', 3, 'deur'),
  exist(
    'treinen',
    'er zijn twee treinen per uur',
    'Es gibt zwei Züge pro Stunde.',
    0,
    'trein, uur',
  ),
]

/** Existence with other verbs (level 3 tiles, level 5 typed). */
export const EXIST_OTHER: readonly ExistSentence[] = [
  exist(
    'fiets',
    'er staat een fiets voor de deur',
    'Vor der Tür steht ein Fahrrad.',
    3,
    'fiets, deur',
  ),
  exist('iemand-komt', 'er komt iemand', 'Es kommt jemand.', 0, 'iemand'),
  exist(
    'man',
    'er woont een oude man in dit huis',
    'In diesem Haus wohnt ein alter Mann.',
    3,
    'man, huis',
  ),
  exist(
    'plein',
    'er staan veel mensen op het plein',
    'Auf dem Platz stehen viele Leute.',
    3,
    'mensen, plein',
  ),
  exist('boek', 'er ligt een boek op de tafel', 'Auf dem Tisch liegt ein Buch.', 3, 'boek, tafel'),
  exist(
    'kantoor',
    'er werken tien mensen op kantoor',
    'Im Büro arbeiten zehn Leute.',
    2,
    'mensen, kantoor',
  ),
  exist(
    'bus',
    'er rijdt een bus naar het station',
    'Es fährt ein Bus zum Bahnhof.',
    3,
    'bus, station',
  ),
  exist('foto', 'er hangt een foto aan de muur', 'An der Wand hängt ein Foto.', 3, 'foto, muur'),
  exist('vogel', 'er zit een vogel op het dak', 'Auf dem Dach sitzt ein Vogel.', 3, 'vogel, dak'),
  exist(
    'spelen',
    'er spelen kinderen in de tuin',
    'Im Garten spielen Kinder.',
    3,
    'kinderen, tuin',
  ),
]

/** Questions and sentences with a time word in front (level 3 tiles). */
export const EXIST_MORE: readonly ExistSentence[] = [
  question('q-koffie', 'is er koffie', 'Gibt es Kaffee?'),
  question('q-kaartjes', 'zijn er nog kaartjes', 'Gibt es noch Billette?'),
  question('q-lift', 'is er een lift', 'Gibt es einen Lift?'),
  question('q-apotheek', 'is er een apotheek in de buurt', 'Gibt es eine Apotheke in der Nähe?'),
  question('q-vragen', 'zijn er vragen', 'Gibt es Fragen?'),
  question('q-brood', 'is er nog brood', 'Gibt es noch Brot?'),
  fronted('f-feest', 'gisteren was er een feest', 1, 'Gestern gab es ein Fest.'),
  fronted('f-school', 'vandaag is er geen school', 1, 'Heute ist keine Schule.'),
  fronted('f-markt', 'morgen is er een markt', 1, 'Morgen gibt es einen Markt.'),
  fronted('f-concert', 'vanavond is er een concert', 1, 'Heute Abend gibt es ein Konzert.'),
  fronted(
    'f-toeristen',
    'in de zomer zijn er veel toeristen',
    3,
    'Im Sommer gibt es viele Touristen.',
  ),
]

export const ALL_EXIST = [...EXIST, ...EXIST_OTHER, ...EXIST_MORE]

export const existById = (id: string): ExistSentence => {
  const x = ALL_EXIST.find((s) => s.id === id)
  if (!x) throw new Error(`unknown er sentence ${id}`)
  return x
}

/** Index of the finite verb and of er. */
export function finiteAt(x: ExistSentence): number {
  return x.shape === 'question' ? 0 : x.shape === 'fronted' ? x.front : 1
}
export function erAt(x: ExistSentence): number {
  return x.shape === 'question' ? 1 : x.shape === 'fronted' ? x.front + 1 : 0
}

/** Every accepted order: the place may stand in front, with or without er. */
export function existOrders(x: ExistSentence): string[][] {
  const w = [...x.words]
  const out = [w]
  if (x.shape === 'straight' && x.place > 0) {
    const place = w.slice(w.length - x.place)
    const middle = w.slice(2, w.length - x.place)
    out.push([...place, w[1]!, 'er', ...middle], [...place, w[1]!, ...middle])
  }
  if (x.shape === 'fronted') {
    // «Er was gisteren een feest»: er in front, the time word after the verb.
    const front = w.slice(0, x.front)
    out.push(['er', w[x.front]!, ...front, ...w.slice(x.front + 2)])
  }
  return out
}

// Quantity: ik heb er twee -------------------------------------------------------------

export interface Amount {
  readonly nl: string
  readonly de: string
}

const NUMBERS: readonly Amount[] = [
  { nl: 'twee', de: 'zwei' },
  { nl: 'drie', de: 'drei' },
  { nl: 'vier', de: 'vier' },
  { nl: 'vijf', de: 'fünf' },
  { nl: 'zes', de: 'sechs' },
  { nl: 'zeven', de: 'sieben' },
  { nl: 'acht', de: 'acht' },
  { nl: 'negen', de: 'neun' },
  { nl: 'tien', de: 'zehn' },
  { nl: 'elf', de: 'elf' },
  { nl: 'twaalf', de: 'zwölf' },
]
const WORDS: readonly Amount[] = [
  { nl: 'veel', de: 'viele' },
  { nl: 'een paar', de: 'ein paar' },
  { nl: 'genoeg', de: 'genug' },
]
export const AMOUNTS: readonly Amount[] = [...NUMBERS, ...WORDS]
export const amountByNl = (nl: string): Amount => AMOUNTS.find((a) => a.nl === nl)!

export interface QNoun {
  readonly nl: string
  readonly de: string
  /** have: family, pets, rooms; want: things to buy. */
  readonly kind: 'have' | 'want'
}

export const QNOUNS: readonly QNoun[] = [
  { nl: 'broers', de: 'Brüder', kind: 'have' },
  { nl: 'zussen', de: 'Schwestern', kind: 'have' },
  { nl: 'kinderen', de: 'Kinder', kind: 'have' },
  { nl: 'katten', de: 'Katzen', kind: 'have' },
  { nl: 'honden', de: 'Hunde', kind: 'have' },
  { nl: 'fietsen', de: 'Fahrräder', kind: 'have' },
  { nl: 'kamers', de: 'Zimmer', kind: 'have' },
  { nl: 'appels', de: 'Äpfel', kind: 'want' },
  { nl: 'kaartjes', de: 'Billette', kind: 'want' },
  { nl: 'broodjes', de: 'Brötchen', kind: 'want' },
  { nl: 'boeken', de: 'Bücher', kind: 'want' },
  { nl: 'eieren', de: 'Eier', kind: 'want' },
  { nl: 'tomaten', de: 'Tomaten', kind: 'want' },
]

export interface Frame {
  readonly id: string
  readonly kind: QNoun['kind']
  /** The question, {n} the noun. */
  readonly q: string
  /** The answer before the gap. */
  readonly before: string
  /** The answer after the gap (default "."). */
  readonly after?: string
  readonly german: string
  /** Fixed amount (geen) instead of a number. */
  readonly amount?: 'geen'
  /** Allow the words veel, een paar, genoeg. */
  readonly words?: boolean
}

/** Question–answer frames; {n} the Dutch noun, {g} the German noun, {a} the German amount. */
export const FRAMES: readonly Frame[] = [
  {
    id: 'heb-je',
    kind: 'have',
    q: 'Heb je {n}?',
    before: 'Ja, ik heb',
    german: 'Hast du {g}? – Ja, ich habe {a}.',
  },
  {
    id: 'tom',
    kind: 'have',
    q: 'Hoeveel {n} heeft Tom?',
    before: 'Hij heeft',
    german: 'Wie viele {g} hat Tom? – Er hat {a}.',
  },
  {
    id: 'jullie',
    kind: 'have',
    q: 'Hoeveel {n} hebben jullie?',
    before: 'We hebben',
    german: 'Wie viele {g} habt ihr? – Wir haben {a}.',
  },
  {
    id: 'geen',
    kind: 'have',
    q: 'Heb je {n}?',
    before: 'Nee, ik heb',
    german: 'Hast du {g}? – Nein, ich habe keine.',
    amount: 'geen',
  },
  {
    id: 'wil',
    kind: 'want',
    q: 'Hoeveel {n} wil je?',
    before: 'Ik wil',
    german: 'Wie viele {g} willst du? – Ich will {a}.',
    words: true,
  },
  {
    id: 'koop',
    kind: 'want',
    q: 'Hoeveel {n} koop je?',
    before: 'Ik koop',
    german: 'Wie viele {g} kaufst du? – Ich kaufe {a}.',
    words: true,
  },
  {
    id: 'gekocht',
    kind: 'want',
    q: 'Hoeveel {n} heeft Anna gekocht?',
    before: 'Ze heeft',
    after: 'gekocht.',
    german: 'Wie viele {g} hat Anna gekauft? – Sie hat {a} gekauft.',
  },
  {
    id: 'nodig',
    kind: 'want',
    q: 'Hoeveel {n} heb je nodig?',
    before: 'Ik heb',
    after: 'nodig.',
    german: 'Wie viele {g} brauchst du? – Ich brauche {a}.',
    words: true,
  },
]

export const frameById = (id: string): Frame => FRAMES.find((f) => f.id === id)!
export const qnounByNl = (nl: string): QNoun => QNOUNS.find((n) => n.nl === nl)!

// Whole sentences: place, quantity, definite --------------------------------------------

export interface WholeSentence {
  readonly id: string
  readonly use: 'place' | 'quantity' | 'definite'
  /** The Dutch question before (place, quantity). */
  readonly context?: string
  readonly words: readonly string[]
  readonly german: string
  /** Number of subject words in front of the finite verb. */
  readonly subject: number
  /** Index of er (place, quantity). */
  readonly er?: number
  /** er-position: the index where a German speaker puts er instead. */
  readonly late?: number
  /** Quantity: the dropped noun and the index of the amount. */
  readonly noun?: string
  readonly amount?: number
}

const place = (
  id: string,
  context: string,
  sentence: string,
  german: string,
  late?: number,
): WholeSentence => {
  const words = split(sentence)
  return {
    id,
    use: 'place',
    context,
    words,
    german,
    subject: 1,
    er: words.indexOf('er'),
    ...(late !== undefined ? { late } : {}),
  }
}

const quantity = (
  id: string,
  context: string,
  sentence: string,
  german: string,
  noun: string,
  amount: string,
  options: { subject?: number; late?: number } = {},
): WholeSentence => {
  const words = split(sentence)
  return {
    id,
    use: 'quantity',
    context,
    words,
    german,
    subject: options.subject ?? 1,
    er: words.indexOf('er'),
    noun,
    amount: words.indexOf(amount),
    ...(options.late !== undefined ? { late: options.late } : {}),
  }
}

const definite = (
  id: string,
  sentence: string,
  german: string,
  subject: number,
): WholeSentence => ({
  id,
  use: 'definite',
  words: split(sentence),
  german,
  subject,
})

export const PLACE: readonly WholeSentence[] = [
  place(
    'utrecht',
    'Woon je in Utrecht?',
    'ik woon er al tien jaar',
    'Ich wohne schon zehn Jahre dort.',
  ),
  place(
    'amsterdam',
    'Ben je al in Amsterdam geweest?',
    'ik ben er vorige week geweest',
    'Ich war letzte Woche dort.',
    5,
  ),
  place('station', 'Ga je naar het station?', 'ik ga er nu naartoe', 'Ich gehe jetzt hin.', 4),
  place('thuis', 'Is Tom thuis?', 'hij is er niet', 'Er ist nicht da.'),
  place(
    'bank',
    'Werk je nog bij de bank?',
    'ik werk er al vijf jaar',
    'Ich arbeite schon fünf Jahre dort.',
  ),
  place(
    'markt',
    'Ken je de markt in Leiden?',
    'ik ben er gisteren geweest',
    'Ich war gestern dort.',
    4,
  ),
  place('park', 'Kom je ook naar het park?', 'ik ben er om drie uur', 'Ich bin um drei Uhr dort.'),
  place(
    'zwitserland',
    'Woont je zus in Zwitserland?',
    'ze woont er sinds mei',
    'Sie wohnt seit Mai dort.',
  ),
  place(
    'bibliotheek',
    'Ga je vaak naar de bibliotheek?',
    'ik ga er elke week naartoe',
    'Ich gehe jede Woche hin.',
    5,
  ),
]

export const QUANTITY: readonly WholeSentence[] = [
  quantity(
    'appels',
    'Hoeveel appels heb je gekocht?',
    'ik heb er gisteren drie gekocht',
    'Ich habe gestern drei gekauft.',
    'appels',
    'drie',
    { late: 4 },
  ),
  quantity('kinderen', 'Heb je kinderen?', 'ik heb er twee', 'Ich habe zwei.', 'kinderen', 'twee'),
  quantity(
    'kamers',
    'Hoeveel kamers heeft het huis?',
    'het huis heeft er vijf',
    'Das Haus hat fünf.',
    'kamers',
    'vijf',
    { subject: 2 },
  ),
  quantity('broers', 'Heb je broers?', 'ik heb er geen', 'Ich habe keine.', 'broers', 'geen'),
  quantity(
    'kaartjes',
    'Hoeveel kaartjes wil je?',
    'ik wil er vier',
    'Ich will vier.',
    'kaartjes',
    'vier',
  ),
  quantity(
    'boeken',
    'Hoeveel boeken heeft Anna?',
    'ze heeft er veel',
    'Sie hat viele.',
    'boeken',
    'veel',
  ),
  quantity(
    'stoelen',
    'Hebben jullie genoeg stoelen?',
    'we hebben er genoeg',
    'Wir haben genug.',
    'stoelen',
    'genoeg',
  ),
  quantity(
    'talen',
    'Hoeveel talen spreek je?',
    'ik spreek er drie',
    'Ich spreche drei.',
    'talen',
    'drie',
  ),
  quantity(
    'eieren',
    'Hoeveel eieren heb je nodig?',
    'ik heb er zes nodig',
    'Ich brauche sechs.',
    'eieren',
    'zes',
  ),
  quantity(
    'koekjes',
    'Hoeveel koekjes heb je gegeten?',
    'ik heb er vandaag al vier gegeten',
    'Ich habe heute schon vier gegessen.',
    'koekjes',
    'vier',
    { late: 5 },
  ),
  quantity(
    'postzegels',
    'Heb je nog postzegels?',
    'ik heb er nog twee',
    'Ich habe noch zwei.',
    'postzegels',
    'twee',
    { late: 4 },
  ),
]

export const DEFINITE: readonly WholeSentence[] = [
  definite('fiets', 'de fiets staat voor de deur', 'Das Fahrrad steht vor der Tür.', 2),
  definite('boek', 'het boek ligt op de tafel', 'Das Buch liegt auf dem Tisch.', 2),
  definite('zus', 'mijn zus woont in Utrecht', 'Meine Schwester wohnt in Utrecht.', 2),
  definite('bus', 'de bus komt om acht uur', 'Der Bus kommt um acht Uhr.', 2),
  definite('kinderen', 'de kinderen spelen in de tuin', 'Die Kinder spielen im Garten.', 2),
  definite('koffie', 'de koffie staat op tafel', 'Der Kaffee steht auf dem Tisch.', 2),
]

const WHOLE = [...PLACE, ...QUANTITY, ...DEFINITE]
export const wholeById = (id: string): WholeSentence => {
  const x = WHOLE.find((s) => s.id === id)
  if (!x) throw new Error(`unknown er sentence ${id}`)
  return x
}
