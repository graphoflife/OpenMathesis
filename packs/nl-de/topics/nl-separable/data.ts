/**
 * The separable verbs and sentences of nl.separable (theory.md sections 1, 6
 * and 7). Tiles are lowercase except names, so the capital letter does not give
 * away the first word. Netherlands Dutch; unreviewed by a native speaker (gate
 * in PLAN.md phase 15).
 */

/** The voice and language of the pack's Dutch words. */
export const NL = 'nl-NL'

export const capital = (s: string) => s.charAt(0).toUpperCase() + s.slice(1)

/** Words as a sentence: first letter capital, `end` appended. */
export const asSentence = (words: readonly string[], end: string) => capital(words.join(' ')) + end

// Verbs ------------------------------------------------------------------------------

export interface SepVerb {
  /** The infinitive, also the id. */
  readonly inf: string
  readonly prefix: string
  /** The base verb's infinitive (bellen). */
  readonly base: string
  /** The base verb's stem: the ik form (bel). */
  readonly stem: string
  /** The form of jij, u, hij, zij (belt). */
  readonly t: string
  readonly participle: string
  readonly aux: 'hebben' | 'zijn'
  /** German infinitive and participle. */
  readonly german: string
  readonly germanParticiple: string
  /** The German prefix where it differs from the Dutch one (an for op in anrufen). */
  readonly germanPrefix?: string
  /** A Dutch word made from the German prefix (aan for an: «Ik bel je aan»). */
  readonly wrongPrefix?: string
  /** Strong verbs: the participle with a regular ending (perfect.strong-weak). */
  readonly weakGuess?: string
}

const v = (
  inf: string,
  prefix: string,
  stem: string,
  t: string,
  participle: string,
  aux: SepVerb['aux'],
  german: string,
  germanParticiple: string,
  extra: Pick<SepVerb, 'germanPrefix' | 'wrongPrefix' | 'weakGuess'> = {},
): SepVerb => ({
  inf,
  prefix,
  base: inf.slice(prefix.length),
  stem,
  t,
  participle,
  aux,
  german,
  germanParticiple,
  ...extra,
})

export const VERBS: readonly SepVerb[] = [
  v('opbellen', 'op', 'bel', 'belt', 'opgebeld', 'hebben', 'anrufen', 'angerufen', {
    germanPrefix: 'an',
    wrongPrefix: 'aan',
  }),
  v('opstaan', 'op', 'sta', 'staat', 'opgestaan', 'zijn', 'aufstehen', 'aufgestanden', {
    germanPrefix: 'auf',
    weakGuess: 'opgestaad',
  }),
  v('opruimen', 'op', 'ruim', 'ruimt', 'opgeruimd', 'hebben', 'aufräumen', 'aufgeräumt', {
    germanPrefix: 'auf',
  }),
  v('ophangen', 'op', 'hang', 'hangt', 'opgehangen', 'hebben', 'aufhängen', 'aufgehängt', {
    germanPrefix: 'auf',
    weakGuess: 'opgehangd',
  }),
  v('opeten', 'op', 'eet', 'eet', 'opgegeten', 'hebben', 'aufessen', 'aufgegessen', {
    germanPrefix: 'auf',
    weakGuess: 'opgeëet',
  }),
  v(
    'opschrijven',
    'op',
    'schrijf',
    'schrijft',
    'opgeschreven',
    'hebben',
    'aufschreiben',
    'aufgeschrieben',
    { germanPrefix: 'auf', weakGuess: 'opgeschrijft' },
  ),
  v('aankomen', 'aan', 'kom', 'komt', 'aangekomen', 'zijn', 'ankommen', 'angekommen', {
    germanPrefix: 'an',
    weakGuess: 'aangekomd',
  }),
  v('aandoen', 'aan', 'doe', 'doet', 'aangedaan', 'hebben', 'anziehen (Kleider)', 'angezogen', {
    germanPrefix: 'an',
    weakGuess: 'aangedoed',
  }),
  v('aankijken', 'aan', 'kijk', 'kijkt', 'aangekeken', 'hebben', 'ansehen', 'angesehen', {
    germanPrefix: 'an',
    weakGuess: 'aangekijkt',
  }),
  v('uitgaan', 'uit', 'ga', 'gaat', 'uitgegaan', 'zijn', 'ausgehen', 'ausgegangen', {
    germanPrefix: 'aus',
    weakGuess: 'uitgegaad',
  }),
  v('uitnodigen', 'uit', 'nodig', 'nodigt', 'uitgenodigd', 'hebben', 'einladen', 'eingeladen', {
    germanPrefix: 'ein',
    wrongPrefix: 'in',
  }),
  v('uitstappen', 'uit', 'stap', 'stapt', 'uitgestapt', 'zijn', 'aussteigen', 'ausgestiegen', {
    germanPrefix: 'aus',
  }),
  v('instappen', 'in', 'stap', 'stapt', 'ingestapt', 'zijn', 'einsteigen', 'eingestiegen', {
    germanPrefix: 'ein',
  }),
  v('invullen', 'in', 'vul', 'vult', 'ingevuld', 'hebben', 'ausfüllen', 'ausgefüllt', {
    germanPrefix: 'aus',
    wrongPrefix: 'uit',
  }),
  v('inpakken', 'in', 'pak', 'pakt', 'ingepakt', 'hebben', 'einpacken', 'eingepackt', {
    germanPrefix: 'ein',
  }),
  v('meenemen', 'mee', 'neem', 'neemt', 'meegenomen', 'hebben', 'mitnehmen', 'mitgenommen', {
    germanPrefix: 'mit',
    weakGuess: 'meegeneemd',
  }),
  v('meekomen', 'mee', 'kom', 'komt', 'meegekomen', 'zijn', 'mitkommen', 'mitgekommen', {
    germanPrefix: 'mit',
    weakGuess: 'meegekomd',
  }),
  v('afwassen', 'af', 'was', 'wast', 'afgewassen', 'hebben', 'abwaschen', 'abgewaschen', {
    germanPrefix: 'ab',
    weakGuess: 'afgewast',
  }),
  v('afspreken', 'af', 'spreek', 'spreekt', 'afgesproken', 'hebben', 'abmachen', 'abgemacht', {
    germanPrefix: 'ab',
    weakGuess: 'afgespreekt',
  }),
  v('afdrogen', 'af', 'droog', 'droogt', 'afgedroogd', 'hebben', 'abtrocknen', 'abgetrocknet', {
    germanPrefix: 'ab',
  }),
  v(
    'terugkomen',
    'terug',
    'kom',
    'komt',
    'teruggekomen',
    'zijn',
    'zurückkommen',
    'zurückgekommen',
    { germanPrefix: 'zurück', weakGuess: 'teruggekomd' },
  ),
  v(
    'terugbellen',
    'terug',
    'bel',
    'belt',
    'teruggebeld',
    'hebben',
    'zurückrufen',
    'zurückgerufen',
    { germanPrefix: 'zurück' },
  ),
  v('weggaan', 'weg', 'ga', 'gaat', 'weggegaan', 'zijn', 'weggehen', 'weggegangen', {
    weakGuess: 'weggegaad',
  }),
  v('wegleggen', 'weg', 'leg', 'legt', 'weggelegd', 'hebben', 'weglegen', 'weggelegt'),
  v(
    'thuiskomen',
    'thuis',
    'kom',
    'komt',
    'thuisgekomen',
    'zijn',
    'nach Hause kommen',
    'heimgekommen',
    { germanPrefix: 'heim', weakGuess: 'thuisgekomd' },
  ),
  v(
    'binnenkomen',
    'binnen',
    'kom',
    'komt',
    'binnengekomen',
    'zijn',
    'hereinkommen',
    'hereingekommen',
    { germanPrefix: 'herein', weakGuess: 'binnengekomd' },
  ),
  v('overstappen', 'over', 'stap', 'stapt', 'overgestapt', 'zijn', 'umsteigen', 'umgestiegen', {
    germanPrefix: 'um',
    wrongPrefix: 'om',
  }),
  v('schoonmaken', 'schoon', 'maak', 'maakt', 'schoongemaakt', 'hebben', 'putzen', 'geputzt'),
]

export const verbByInf = (inf: string): SepVerb => {
  const x = VERBS.find((y) => y.inf === inf)
  if (!x) throw new Error(`unknown verb ${inf}`)
  return x
}

export const isStrong = (x: SepVerb) => x.weakGuess !== undefined

/** The participle of the base verb (gebeld) and without ge- (beld). */
export function baseParticiple(x: SepVerb): string {
  return x.participle.slice(x.prefix.length)
}
export const participleCore = (x: SepVerb) => baseParticiple(x).slice(2)

/** The weak participle's ending, t or d. */
export const ending = (x: SepVerb) => x.participle.slice(-1)

// Present sentences ------------------------------------------------------------------

/** Who the finite verb agrees with: ik, the t column, je after the verb, the plural. */
export type Person = 'ik' | 't' | 'jijInv' | 'plural'

/**
 * A sentence. `orders` are the accepted word orders, the asked one first.
 * `shape` places the finite verb: after the subject (straight), after `front`
 * words (fronted) or first (verbFirst). `subject` is the subject's length.
 */
export interface SepSentence {
  readonly id: string
  readonly verb: string
  readonly german: string
  readonly orders: readonly (readonly string[])[]
  readonly shape: 'straight' | 'fronted' | 'verbFirst'
  readonly subject: number
  readonly front?: number
  readonly question?: boolean
  readonly person: Person
  /** Level group: present short, with an object, fronted or a question, with a modal or gaan. */
  readonly group: 'short' | 'object' | 'front' | 'modal'
}

type Extra = Partial<Pick<SepSentence, 'subject' | 'front' | 'question'>> & {
  readonly alt?: readonly (readonly string[])[]
}

const p = (
  id: string,
  verb: string,
  group: SepSentence['group'],
  shape: SepSentence['shape'],
  person: Person,
  german: string,
  words: readonly string[],
  extra: Extra = {},
): SepSentence => ({
  id,
  verb,
  group,
  shape,
  person,
  german,
  orders: [words, ...(extra.alt ?? [])],
  subject: extra.subject ?? 1,
  ...(extra.front === undefined ? {} : { front: extra.front }),
  ...(extra.question ? { question: true } : {}),
})

export const PRESENT: readonly SepSentence[] = [
  // Subject, verb, a time or place word perhaps, prefix.
  p(
    'vroeg',
    'opstaan',
    'short',
    'straight',
    'ik',
    'Ich stehe früh auf.',
    ['ik', 'sta', 'vroeg', 'op'],
    {
      alt: [['vroeg', 'sta', 'ik', 'op']],
    },
  ),
  p(
    'zeven',
    'opstaan',
    'short',
    'straight',
    'ik',
    'Ich stehe um sieben Uhr auf.',
    ['ik', 'sta', 'om', 'zeven', 'uur', 'op'],
    { alt: [['om', 'zeven', 'uur', 'sta', 'ik', 'op']] },
  ),
  p(
    'uitgaan',
    'uitgaan',
    'short',
    'straight',
    'plural',
    'Wir gehen am Samstag aus.',
    ['wij', 'gaan', 'zaterdag', 'uit'],
    { alt: [['zaterdag', 'gaan', 'wij', 'uit']] },
  ),
  p('afwassen', 'afwassen', 'short', 'straight', 't', 'Er wäscht ab.', ['hij', 'wast', 'af']),
  p('meekomen', 'meekomen', 'short', 'straight', 't', 'Sie kommt mit.', ['zij', 'komt', 'mee']),
  p(
    'trein',
    'aankomen',
    'short',
    'straight',
    't',
    'Der Zug kommt um neun Uhr an.',
    ['de', 'trein', 'komt', 'om', 'negen', 'uur', 'aan'],
    { subject: 2, alt: [['om', 'negen', 'uur', 'komt', 'de', 'trein', 'aan']] },
  ),
  p(
    'thuis',
    'thuiskomen',
    'short',
    'straight',
    't',
    'Er kommt um sechs Uhr nach Hause.',
    ['hij', 'komt', 'om', 'zes', 'uur', 'thuis'],
    { alt: [['om', 'zes', 'uur', 'komt', 'hij', 'thuis']] },
  ),
  p(
    'terug',
    'terugkomen',
    'short',
    'straight',
    't',
    'Sie kommt morgen zurück.',
    ['zij', 'komt', 'morgen', 'terug'],
    { alt: [['morgen', 'komt', 'zij', 'terug']] },
  ),
  p('instappen', 'instappen', 'short', 'straight', 'ik', 'Ich steige ein.', ['ik', 'stap', 'in']),
  p(
    'uitstappen',
    'uitstappen',
    'short',
    'straight',
    'plural',
    'Ihr steigt hier aus.',
    ['jullie', 'stappen', 'hier', 'uit'],
    { alt: [['hier', 'stappen', 'jullie', 'uit']] },
  ),
  // With an object or a place: the prefix goes after them.
  p(
    'bellen',
    'opbellen',
    'object',
    'straight',
    'ik',
    'Ich rufe dich morgen an.',
    ['ik', 'bel', 'je', 'morgen', 'op'],
    { alt: [['morgen', 'bel', 'ik', 'je', 'op']] },
  ),
  p('tas', 'meenemen', 'object', 'straight', 't', 'Er nimmt seine Tasche mit.', [
    'hij',
    'neemt',
    'zijn',
    'tas',
    'mee',
  ]),
  p('kamer', 'opruimen', 'object', 'straight', 't', 'Sie räumt das Zimmer auf.', [
    'zij',
    'ruimt',
    'de',
    'kamer',
    'op',
  ]),
  p('jullie', 'uitnodigen', 'object', 'straight', 'ik', 'Ich lade euch ein.', [
    'ik',
    'nodig',
    'jullie',
    'uit',
  ]),
  p(
    'utrecht',
    'overstappen',
    'object',
    'straight',
    'plural',
    'Wir steigen in Utrecht um.',
    ['wij', 'stappen', 'in', 'Utrecht', 'over'],
    { alt: [['in', 'Utrecht', 'stappen', 'wij', 'over']] },
  ),
  p('formulier', 'invullen', 'object', 'straight', 'ik', 'Ich fülle das Formular aus.', [
    'ik',
    'vul',
    'het',
    'formulier',
    'in',
  ]),
  p('moeder', 'opbellen', 'object', 'straight', 't', 'Er ruft seine Mutter an.', [
    'hij',
    'belt',
    'zijn',
    'moeder',
    'op',
  ]),
  p('ons', 'uitnodigen', 'object', 'straight', 't', 'Sie lädt uns ein.', [
    'zij',
    'nodigt',
    'ons',
    'uit',
  ]),
  p('koffers', 'inpakken', 'object', 'straight', 'plural', 'Wir packen die Koffer ein.', [
    'wij',
    'pakken',
    'de',
    'koffers',
    'in',
  ]),
  p('jas', 'aandoen', 'object', 'straight', 'ik', 'Ich ziehe meine Jacke an.', [
    'ik',
    'doe',
    'mijn',
    'jas',
    'aan',
  ]),
  p('nummer', 'opschrijven', 'object', 'straight', 't', 'Du schreibst die Nummer auf.', [
    'jij',
    'schrijft',
    'het',
    'nummer',
    'op',
  ]),
  // Something else in front, and questions.
  p(
    'morgen',
    'opbellen',
    'front',
    'fronted',
    'ik',
    'Morgen rufe ich dich an.',
    ['morgen', 'bel', 'ik', 'je', 'op'],
    { alt: [['ik', 'bel', 'je', 'morgen', 'op']] },
  ),
  p(
    'zaterdag',
    'uitgaan',
    'front',
    'fronted',
    'plural',
    'Am Samstag gehen wir aus.',
    ['zaterdag', 'gaan', 'wij', 'uit'],
    { alt: [['wij', 'gaan', 'zaterdag', 'uit']] },
  ),
  p(
    'om-zeven',
    'opstaan',
    'front',
    'fronted',
    'ik',
    'Um sieben Uhr stehe ich auf.',
    ['om', 'zeven', 'uur', 'sta', 'ik', 'op'],
    { front: 3, alt: [['ik', 'sta', 'om', 'zeven', 'uur', 'op']] },
  ),
  p(
    'vanavond',
    'afwassen',
    'front',
    'fronted',
    't',
    'Heute Abend wäscht er ab.',
    ['vanavond', 'wast', 'hij', 'af'],
    { alt: [['hij', 'wast', 'vanavond', 'af']] },
  ),
  p(
    'bel-je',
    'opbellen',
    'front',
    'verbFirst',
    'jijInv',
    'Rufst du mich heute Abend an?',
    ['bel', 'je', 'me', 'vanavond', 'op'],
    { question: true },
  ),
  p('kom-je', 'meekomen', 'front', 'verbFirst', 'jijInv', 'Kommst du mit?', ['kom', 'je', 'mee'], {
    question: true,
  }),
  p(
    'paraplu',
    'meenemen',
    'front',
    'verbFirst',
    'jijInv',
    'Nimmst du einen Regenschirm mit?',
    ['neem', 'je', 'een', 'paraplu', 'mee'],
    { question: true },
  ),
  p(
    'staat-hij',
    'opstaan',
    'front',
    'verbFirst',
    't',
    'Steht er früh auf?',
    ['staat', 'hij', 'vroeg', 'op'],
    { question: true },
  ),
  p('wie', 'afwassen', 'front', 'straight', 't', 'Wer wäscht ab?', ['wie', 'wast', 'af'], {
    question: true,
  }),
  p(
    'wanneer',
    'thuiskomen',
    'front',
    'fronted',
    'jijInv',
    'Wann kommst du nach Hause?',
    ['wanneer', 'kom', 'je', 'thuis'],
    { question: true },
  ),
  // With a modal or gaan the verb stays together at the end.
  p('graag', 'opbellen', 'modal', 'straight', 'ik', 'Ich möchte dich gern anrufen.', [
    'ik',
    'wil',
    'je',
    'graag',
    'opbellen',
  ]),
  p(
    'vroeg-opstaan',
    'opstaan',
    'modal',
    'straight',
    'ik',
    'Ich muss morgen früh aufstehen.',
    ['ik', 'moet', 'morgen', 'vroeg', 'opstaan'],
    { alt: [['morgen', 'moet', 'ik', 'vroeg', 'opstaan']] },
  ),
  p(
    'schoonmaken',
    'schoonmaken',
    'modal',
    'straight',
    'ik',
    'Ich werde morgen putzen.',
    ['ik', 'ga', 'morgen', 'schoonmaken'],
    { alt: [['morgen', 'ga', 'ik', 'schoonmaken']] },
  ),
  p(
    'kun-je',
    'meekomen',
    'modal',
    'verbFirst',
    'jijInv',
    'Kannst du morgen mitkommen?',
    ['kun', 'je', 'morgen', 'meekomen'],
    { question: true },
  ),
  p('willen', 'uitnodigen', 'modal', 'straight', 'plural', 'Wir wollen euch einladen.', [
    'wij',
    'willen',
    'jullie',
    'uitnodigen',
  ]),
  p(
    'gaat',
    'afwassen',
    'modal',
    'straight',
    't',
    'Er wird heute Abend abwaschen.',
    ['hij', 'gaat', 'vanavond', 'afwassen'],
    { alt: [['vanavond', 'gaat', 'hij', 'afwassen']] },
  ),
]

// Perfect sentences ------------------------------------------------------------------

export type AuxPerson = 'ik' | 'jij' | 'jijInv' | 'hij' | 'plural'

export const AUX: Record<SepVerb['aux'], Record<AuxPerson, string>> = {
  hebben: { ik: 'heb', jij: 'hebt', jijInv: 'heb', hij: 'heeft', plural: 'hebben' },
  zijn: { ik: 'ben', jij: 'bent', jijInv: 'ben', hij: 'is', plural: 'zijn' },
}

export interface PerfSentence {
  readonly id: string
  readonly verb: string
  readonly german: string
  readonly orders: readonly (readonly string[])[]
  readonly shape: 'straight' | 'fronted' | 'verbFirst'
  readonly subject: number
  readonly person: AuxPerson
  readonly question?: boolean
}

const e = (
  id: string,
  verb: string,
  person: AuxPerson,
  german: string,
  words: readonly string[],
  extra: Extra & { readonly shape?: PerfSentence['shape'] } = {},
): PerfSentence => ({
  id,
  verb,
  person,
  german,
  orders: [words, ...(extra.alt ?? [])],
  shape: extra.shape ?? 'straight',
  subject: extra.subject ?? 1,
  ...(extra.question ? { question: true } : {}),
})

export const PERFECT: readonly PerfSentence[] = [
  e(
    'gebeld',
    'opbellen',
    'ik',
    'Ich habe dich gestern angerufen.',
    ['ik', 'heb', 'je', 'gisteren', 'opgebeld'],
    { alt: [['gisteren', 'heb', 'ik', 'je', 'opgebeld']] },
  ),
  e(
    'opgestaan',
    'opstaan',
    'plural',
    'Wir sind um sieben Uhr aufgestanden.',
    ['wij', 'zijn', 'om', 'zeven', 'uur', 'opgestaan'],
    { alt: [['om', 'zeven', 'uur', 'zijn', 'wij', 'opgestaan']] },
  ),
  e(
    'trein',
    'aankomen',
    'hij',
    'Der Zug ist zu spät angekommen.',
    ['de', 'trein', 'is', 'te', 'laat', 'aangekomen'],
    { subject: 2 },
  ),
  e('kamer', 'opruimen', 'hij', 'Sie hat das Zimmer aufgeräumt.', [
    'zij',
    'heeft',
    'de',
    'kamer',
    'opgeruimd',
  ]),
  e('tas', 'meenemen', 'hij', 'Er hat seine Tasche mitgenommen.', [
    'hij',
    'heeft',
    'zijn',
    'tas',
    'meegenomen',
  ]),
  e('ons', 'uitnodigen', 'plural', 'Ihr habt uns eingeladen.', [
    'jullie',
    'hebben',
    'ons',
    'uitgenodigd',
  ]),
  e('borden', 'afwassen', 'ik', 'Ich habe die Teller abgewaschen.', [
    'ik',
    'heb',
    'de',
    'borden',
    'afgewassen',
  ]),
  e(
    'uitgegaan',
    'uitgaan',
    'plural',
    'Sie sind gestern ausgegangen.',
    ['zij', 'zijn', 'gisteren', 'uitgegaan'],
    { alt: [['gisteren', 'zijn', 'zij', 'uitgegaan']] },
  ),
  e(
    'thuis',
    'thuiskomen',
    'hij',
    'Er ist um fünf Uhr nach Hause gekommen.',
    ['hij', 'is', 'om', 'vijf', 'uur', 'thuisgekomen'],
    { alt: [['om', 'vijf', 'uur', 'is', 'hij', 'thuisgekomen']] },
  ),
  e(
    'formulier',
    'invullen',
    'jijInv',
    'Hast du das Formular ausgefüllt?',
    ['heb', 'je', 'het', 'formulier', 'ingevuld'],
    { shape: 'verbFirst', question: true },
  ),
  e(
    'utrecht',
    'overstappen',
    'plural',
    'Wir sind in Utrecht umgestiegen.',
    ['wij', 'zijn', 'in', 'Utrecht', 'overgestapt'],
    { alt: [['in', 'Utrecht', 'zijn', 'wij', 'overgestapt']] },
  ),
  e('moeder', 'terugbellen', 'ik', 'Ich habe meine Mutter zurückgerufen.', [
    'ik',
    'heb',
    'mijn',
    'moeder',
    'teruggebeld',
  ]),
  e(
    'terug',
    'terugkomen',
    'hij',
    'Sie ist gestern zurückgekommen.',
    ['zij', 'is', 'gisteren', 'teruggekomen'],
    { alt: [['gisteren', 'is', 'zij', 'teruggekomen']] },
  ),
  e('koffers', 'inpakken', 'hij', 'Er hat die Koffer eingepackt.', [
    'hij',
    'heeft',
    'de',
    'koffers',
    'ingepakt',
  ]),
  e('al', 'opstaan', 'jijInv', 'Bist du schon aufgestanden?', ['ben', 'je', 'al', 'opgestaan'], {
    shape: 'verbFirst',
    question: true,
  }),
  e('nummer', 'opschrijven', 'plural', 'Wir haben die Nummer aufgeschrieben.', [
    'wij',
    'hebben',
    'het',
    'nummer',
    'opgeschreven',
  ]),
  e(
    'kinderen',
    'binnenkomen',
    'plural',
    'Die Kinder sind hereingekommen.',
    ['de', 'kinderen', 'zijn', 'binnengekomen'],
    { subject: 2 },
  ),
  e(
    'amsterdam',
    'uitstappen',
    'ik',
    'Ich bin in Amsterdam ausgestiegen.',
    ['ik', 'ben', 'in', 'Amsterdam', 'uitgestapt'],
    { alt: [['in', 'Amsterdam', 'ben', 'ik', 'uitgestapt']] },
  ),
  e('afgesproken', 'afspreken', 'plural', 'Wir haben etwas abgemacht.', [
    'wij',
    'hebben',
    'iets',
    'afgesproken',
  ]),
  e('opgegeten', 'opeten', 'hij', 'Er hat alles aufgegessen.', [
    'hij',
    'heeft',
    'alles',
    'opgegeten',
  ]),
]

export const presentById = (id: string): SepSentence => {
  const x = PRESENT.find((y) => y.id === id)
  if (!x) throw new Error(`unknown sentence ${id}`)
  return x
}
export const perfectById = (id: string): PerfSentence => {
  const x = PERFECT.find((y) => y.id === id)
  if (!x) throw new Error(`unknown sentence ${id}`)
  return x
}

/** Index of the finite verb in the asked order. */
export function finiteAt(x: { shape: string; subject: number; front?: number }): number {
  return x.shape === 'verbFirst' ? 0 : x.shape === 'fronted' ? (x.front ?? 1) : x.subject
}

/** Where the subject ends in the asked order (the index after it). */
export function subjectEnd(x: { shape: string; subject: number; front?: number }): number {
  const v = finiteAt(x)
  return x.shape === 'straight' ? x.subject : v + 1 + x.subject
}

/**
 * The typed variants of a sentence: every accepted order, with the everyday
 * pronoun pairs swapped (wij/we, mij/me, zij/ze, and je/jij as the subject next
 * to the finite verb).
 */
export function typedVariants(orders: readonly (readonly string[])[], finite: string): string[][] {
  const out: string[][] = []
  const add = (w: readonly string[]) => {
    if (!out.some((o) => o.join(' ') === w.join(' '))) out.push([...w])
  }
  const swaps: Record<string, string> = { wij: 'we', mij: 'me', me: 'mij' }
  for (const order of orders) {
    let variants: string[][] = [[...order]]
    order.forEach((w, i) => {
      const subjectJe = (w === 'je' || w === 'jij') && (order[i - 1] === finite || i === 0)
      const other = subjectJe ? (w === 'je' ? 'jij' : 'je') : swaps[w]
      if (other) variants = variants.flatMap((x) => [x, x.map((y, k) => (k === i ? other : y))])
    })
    for (const x of variants) {
      add(x)
      if (x[0] === 'kun' && x[1] === 'je') add(['kan', ...x.slice(1)])
    }
  }
  return out
}
