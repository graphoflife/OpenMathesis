/**
 * The sentences of nl.reflexive (theory.md sections 1, 6 and 7). Words are
 * lowercase except names; the sentence end is kept apart. Netherlands Dutch;
 * unreviewed by a native speaker (gate in PLAN.md phase 15).
 */

/** The voice and language of the pack's Dutch words. */
export const NL = 'nl-NL'

export const capital = (s: string) => s.charAt(0).toUpperCase() + s.slice(1)

/** Words as a sentence: first letter capital, `end` appended. */
export const asSentence = (words: readonly string[], end: string) => capital(words.join(' ')) + end

/** Who the pronoun points back to: plural is zij/ze (plural) and nouns in the plural. */
export type Person = 'ik' | 'jij' | 'u' | 'hij' | 'zij' | 'wij' | 'jullie' | 'plural'

/** The reflexive pronoun of each person (theory.md section 1.1). */
export const PRONOUN: Record<Person, string> = {
  ik: 'me',
  jij: 'je',
  u: 'zich',
  hij: 'zich',
  zij: 'zich',
  wij: 'ons',
  jullie: 'je',
  plural: 'zich',
}

/** The stressed forms also accepted (theory.md section 6: mij, jou). */
export const STRESSED: Partial<Record<Person, string>> = { ik: 'mij', jij: 'jou' }

/** The German pronoun of each person (accusative). */
export const GERMAN: Record<Person, string> = {
  ik: 'mich',
  jij: 'dich',
  u: 'sich',
  hij: 'sich',
  zij: 'sich',
  wij: 'uns',
  jullie: 'euch',
  plural: 'sich',
}

/** The German pronoun as the rule names it, for the explanation. */
export const PERSON_NAME: Record<Person, string> = {
  ik: 'ik',
  jij: 'jij',
  u: 'u',
  hij: 'hij',
  zij: 'zij',
  wij: 'wij',
  jullie: 'jullie',
  plural: 'zij',
}

/** The known wrong pronouns of a person, in teaching order (theory.md section 6 rules). */
export function pronounMistakes(person: Person, german: string): { tag: string; word: string }[] {
  const out: { tag: string; word: string }[] = []
  const add = (tag: string, word: string) => out.push({ tag, word })
  switch (person) {
    case 'ik':
      add('zich-for-me', 'zich')
      add('number-swap', 'ons')
      break
    case 'jij':
      add('zich-for-me', 'zich')
      break
    case 'wij':
      add('zich-for-me', 'zich')
      add('number-swap', 'me')
      break
    case 'jullie':
      add('zich-for-me', 'zich')
      add('jullie-pronoun', 'jullie')
      add('jullie-pronoun', 'jou')
      break
    case 'hij':
      add('hem-for-zich', 'hem')
      add('me-for-zich', 'me')
      break
    case 'zij':
      add('hem-for-zich', 'haar')
      add('me-for-zich', 'me')
      break
    case 'plural':
      add('hem-for-zich', 'hen')
      add('me-for-zich', 'ons')
      break
    case 'u':
      add('me-for-zich', 'me')
      break
  }
  add('german-sich', german)
  return out
}

// Forms -----------------------------------------------------------------------------------

/**
 * A sentence with a reflexive pronoun at `pron`. `group`: present items for
 * the gap, position items (perfect, modal, inversion, subordinate clause,
 * question, imperative). `tiles`: also built from tiles; `late` is where the
 * pronoun lands when moved to the end of its clause (default: the end), `alt`
 * other accepted orders, `subj` the subject's index for its short form.
 */
export interface FormItem {
  readonly id: string
  readonly person: Person
  readonly german: string
  readonly words: readonly string[]
  readonly end: '.' | '?' | '!'
  readonly pron: number
  readonly group: 'present' | 'position'
  readonly tiles?: boolean
  readonly late?: number
  readonly alt?: readonly (readonly string[])[]
  readonly subj?: number
  /** The German pronoun when it is not the accusative (mir). */
  readonly germanPronoun?: string
  /** A yes/no question with jij after the verb. */
  readonly question?: boolean
}

type FormExtra = Partial<
  Pick<FormItem, 'tiles' | 'late' | 'alt' | 'subj' | 'germanPronoun' | 'question'>
>

function f(
  id: string,
  group: FormItem['group'],
  person: Person,
  german: string,
  sentence: string,
  extra: FormExtra = {},
): FormItem {
  const end = sentence.slice(-1) as FormItem['end']
  const words = sentence.slice(0, -1).split(' ')
  const pron = words.findIndex((w, i) => w === PRONOUN[person] && i > 0)
  return { id, group, person, german, words, end, pron, subj: 0, ...extra }
}

export const FORMS: readonly FormItem[] = [
  f('ik-haast', 'present', 'ik', 'Ich beeile mich.', 'ik haast me.'),
  f('jij-haast', 'present', 'jij', 'Du beeilst dich.', 'jij haast je.'),
  f('hij-haast', 'present', 'hij', 'Er beeilt sich.', 'hij haast zich.'),
  f('zij-haast', 'present', 'zij', 'Sie beeilt sich.', 'zij haast zich.'),
  f('wij-haasten', 'present', 'wij', 'Wir beeilen uns.', 'wij haasten ons.'),
  f('jullie-haasten', 'present', 'jullie', 'Ihr beeilt euch.', 'jullie haasten je.'),
  f(
    'kinderen-haasten',
    'present',
    'plural',
    'Die Kinder beeilen sich.',
    'de kinderen haasten zich.',
    {
      subj: -1,
    },
  ),
  f('u-haast', 'present', 'u', 'Sie beeilen sich. (höflich, eine Person)', 'u haast zich.'),
  f('voel', 'present', 'ik', 'Ich fühle mich gut.', 'ik voel me goed.', { tiles: true }),
  f(
    'schaamt',
    'present',
    'hij',
    'Er schämt sich für seinen Fehler.',
    'hij schaamt zich voor zijn fout.',
    {
      tiles: true,
    },
  ),
  f(
    'vervelen',
    'present',
    'wij',
    'Wir langweilen uns auf der Party.',
    'wij vervelen ons op het feest.',
    {
      tiles: true,
    },
  ),
  f('amuseren', 'present', 'plural', 'Sie amüsieren sich gut.', 'zij amuseren zich goed.', {
    tiles: true,
  }),
  f('kleed', 'present', 'ik', 'Ich ziehe mich an.', 'ik kleed me aan.'),
  f('wast', 'present', 'zij', 'Sie wäscht sich jeden Morgen.', 'zij wast zich elke ochtend.', {
    tiles: true,
    alt: [['elke', 'ochtend', 'wast', 'zij', 'zich']],
  }),
  f('herinner', 'present', 'ik', 'Ich erinnere mich an die Reise.', 'ik herinner me de reis.'),
  f('zorgen-hij', 'present', 'hij', 'Er macht sich Sorgen.', 'hij maakt zich zorgen.'),
  f('zorgen-ik', 'present', 'ik', 'Ich mache mir Sorgen.', 'ik maak me zorgen.', {
    germanPronoun: 'mir',
  }),
  f('vraag', 'present', 'ik', 'Ich frage mich, wo er ist.', 'ik vraag me af waar hij is.'),
  f('thuis', 'present', 'jullie', 'Fühlt ihr euch zu Hause?', 'voelen jullie je thuis?', {
    subj: 1,
  }),
  f('vergist', 'position', 'ik', 'Ich habe mich geirrt.', 'ik heb me vergist.', { tiles: true }),
  f('verslapen', 'position', 'hij', 'Er hat verschlafen.', 'hij heeft zich verslapen.', {
    tiles: true,
  }),
  f(
    'ontspannen',
    'position',
    'wij',
    'Wir haben uns gut entspannt.',
    'wij hebben ons goed ontspannen.',
    {
      tiles: true,
    },
  ),
  f('voorstellen', 'position', 'ik', 'Ich möchte mich vorstellen.', 'ik wil me voorstellen.', {
    tiles: true,
  }),
  f(
    'voorbereiden',
    'position',
    'jullie',
    'Ihr müsst euch vorbereiten.',
    'jullie moeten je voorbereiden.',
    {
      tiles: true,
    },
  ),
  f(
    'omdat',
    'position',
    'ik',
    'Weil ich mich beeile, bin ich zu früh.',
    'omdat ik me haast, ben ik te vroeg.',
    {
      subj: 1,
    },
  ),
  f(
    'schaamt-dat',
    'position',
    'zij',
    'Ich weiss, dass sie sich schämt.',
    'ik weet dat zij zich schaamt.',
    {
      tiles: true,
      subj: 3,
      late: 5,
    },
  ),
  f('vandaag', 'position', 'ik', 'Heute beeile ich mich nicht.', 'vandaag haast ik me niet.', {
    tiles: true,
    subj: 2,
    alt: [['ik', 'haast', 'me', 'vandaag', 'niet']],
  }),
  f('haast-imp', 'position', 'jij', 'Beeil dich!', 'haast je!', { subj: -1 }),
  f('gedraag', 'position', 'jij', 'Benimm dich!', 'gedraag je!', { subj: -1 }),
  f('voel-jij', 'position', 'jij', 'Fühlst du dich gut?', 'voel jij je goed?', {
    tiles: true,
    subj: 1,
    question: true,
  }),
  f('heb-jij', 'position', 'jij', 'Hast du dich geirrt?', 'heb jij je vergist?', {
    tiles: true,
    subj: 1,
    question: true,
  }),
]

export const formById = (id: string): FormItem => {
  const x = FORMS.find((y) => y.id === id)
  if (!x) throw new Error(`unknown form item ${id}`)
  return x
}

// Verbs -----------------------------------------------------------------------------------

/**
 * A German sentence and its Dutch: `refl` a Dutch reflexive verb (the
 * pronoun at `pron`), `not` a German reflexive verb that is not reflexive in
 * Dutch, `body` a body part with the possessive. `lemma` is the fact.
 */
export interface VerbItem {
  readonly id: string
  readonly kind: 'refl' | 'not' | 'body'
  readonly lemma: string
  readonly germanLemma: string
  readonly german: string
  readonly words: readonly string[]
  readonly end: '.' | '?' | '!'
  readonly person: Person
  readonly pron?: number
  /** Perfect: index of the auxiliary, the participle (the last word). */
  readonly aux?: number
  /** The participle takes no ge- (ver-, be-, ont-): the mistake adds it. */
  readonly noGe?: boolean
  /** `not`: the sentence with the German reflexive pronoun added (verbs.reflexive-added). */
  readonly added?: readonly string[]
  /** `body`: the German dative construction (verbs.body-part-dative). */
  readonly dative?: readonly string[]
  readonly alt?: readonly (readonly string[])[]
  /** Index of the subject (short form accepted), -1 for none. */
  readonly subj: number
  readonly perfect?: boolean
  /** A preposition the German verb has and the Dutch not (herinneren: aan). */
  readonly prep?: string
}

type VerbExtra = Partial<
  Pick<VerbItem, 'aux' | 'noGe' | 'added' | 'dative' | 'alt' | 'subj' | 'perfect' | 'prep'>
>

const split = (s: string) => {
  const end = s.slice(-1) as VerbItem['end']
  return { words: s.slice(0, -1).split(' '), end }
}

/** A reflexive Dutch verb. */
function r(
  id: string,
  lemma: string,
  germanLemma: string,
  person: Person,
  german: string,
  sentence: string,
  extra: VerbExtra = {},
): VerbItem {
  const { words, end } = split(sentence)
  const pron = words.findIndex((w, i) => w === PRONOUN[person] && i > 0)
  return {
    id,
    kind: 'refl',
    lemma,
    germanLemma,
    person,
    german,
    words,
    end,
    pron,
    subj: 0,
    ...extra,
  }
}

/** Not reflexive in Dutch: `added` puts the German pronoun after the word at `at` - 1. */
function n(
  id: string,
  lemma: string,
  germanLemma: string,
  person: Person,
  german: string,
  sentence: string,
  at: number,
  extra: VerbExtra = {},
): VerbItem {
  const { words, end } = split(sentence)
  const added = [...words.slice(0, at), PRONOUN[person], ...words.slice(at)]
  return {
    id,
    kind: 'not',
    lemma,
    germanLemma,
    person,
    german,
    words,
    end,
    added,
    subj: 0,
    ...extra,
  }
}

/** A body part: possessive in Dutch, dative pronoun + article in German. */
function b(
  id: string,
  lemma: string,
  germanLemma: string,
  person: Person,
  german: string,
  sentence: string,
  dative: string,
): VerbItem {
  const { words, end } = split(sentence)
  return {
    id,
    kind: 'body',
    lemma,
    germanLemma,
    person,
    german,
    words,
    end,
    dative: dative.split(' '),
    added: [...words.slice(0, 2), PRONOUN[person], ...words.slice(2)],
    subj: 0,
  }
}

export const VERBS: readonly VerbItem[] = [
  // Reflexive in both languages.
  r('haasten', 'zich haasten', 'sich beeilen', 'ik', 'Ich beeile mich.', 'ik haast me.'),
  r('vergissen', 'zich vergissen', 'sich irren', 'hij', 'Er irrt sich.', 'hij vergist zich.'),
  r('schamen', 'zich schamen', 'sich schämen', 'plural', 'Sie schämen sich.', 'zij schamen zich.'),
  r(
    'herinneren',
    'zich herinneren',
    'sich erinnern',
    'wij',
    'Wir erinnern uns an den Urlaub.',
    'wij herinneren ons de vakantie.',
    { prep: 'aan' },
  ),
  r('gedragen', 'zich gedragen', 'sich benehmen', 'jij', 'Benimm dich!', 'gedraag je!', {
    subj: -1,
  }),
  r('ontspannen', 'zich ontspannen', 'sich entspannen', 'jij', 'Entspann dich!', 'ontspan je!', {
    subj: -1,
  }),
  r('vervelen', 'zich vervelen', 'sich langweilen', 'ik', 'Ich langweile mich.', 'ik verveel me.'),
  r(
    'amuseren',
    'zich amuseren',
    'sich amüsieren',
    'zij',
    'Sie amüsiert sich.',
    'zij amuseert zich.',
  ),
  r(
    'concentreren',
    'zich concentreren',
    'sich konzentrieren',
    'hij',
    'Er konzentriert sich.',
    'hij concentreert zich.',
  ),
  r(
    'voorstellen',
    'zich voorstellen',
    'sich vorstellen',
    'wij',
    'Wir stellen uns vor.',
    'wij stellen ons voor.',
  ),
  r(
    'voorbereiden',
    'zich voorbereiden',
    'sich vorbereiten',
    'ik',
    'Ich bereite mich vor.',
    'ik bereid me voor.',
  ),
  r('verbazen', 'zich verbazen', 'sich wundern', 'zij', 'Sie wundert sich.', 'zij verbaast zich.'),
  r(
    'afvragen',
    'zich afvragen',
    'sich fragen',
    'ik',
    'Ich frage mich, ob er kommt.',
    'ik vraag me af of hij komt.',
  ),
  r(
    'zorgen',
    'zich zorgen maken',
    'sich Sorgen machen',
    'ik',
    'Ich mache mir Sorgen.',
    'ik maak me zorgen.',
  ),
  r(
    'interesseren',
    'zich interesseren voor',
    'sich interessieren für',
    'ik',
    'Ich interessiere mich für Sport.',
    'ik interesseer me voor sport.',
  ),
  r('voelen', 'zich voelen', 'sich fühlen', 'hij', 'Er fühlt sich gut.', 'hij voelt zich goed.'),
  // Reflexive in German, not in Dutch.
  n('blij', 'blij zijn', 'sich freuen', 'ik', 'Ich freue mich.', 'ik ben blij.', 2),
  n(
    'uitkijken',
    'uitkijken naar',
    'sich freuen auf',
    'ik',
    'Ich freue mich darauf.',
    'ik kijk ernaar uit.',
    2,
  ),
  n('zitten', 'gaan zitten', 'sich setzen', 'hij', 'Er setzt sich.', 'hij gaat zitten.', 2),
  n('zitten-imp', 'gaan zitten', 'sich setzen', 'jij', 'Setz dich!', 'ga zitten!', 1, { subj: -1 }),
  n('uitrusten', 'uitrusten', 'sich ausruhen', 'wij', 'Wir ruhen uns aus.', 'wij rusten uit.', 2),
  n(
    'bedanken',
    'bedanken',
    'sich bedanken',
    'ik',
    'Ich bedanke mich bei dir.',
    'ik bedank je.',
    2,
    {
      added: ['ik', 'bedank', 'me', 'bij', 'je'],
      alt: [['ik', 'bedank', 'jou']],
    },
  ),
  n(
    'beslissen',
    'beslissen',
    'sich entscheiden',
    'zij',
    'Sie entscheidet sich.',
    'zij beslist.',
    2,
  ),
  n(
    'verliefd',
    'verliefd worden',
    'sich verlieben',
    'hij',
    'Er verliebt sich.',
    'hij wordt verliefd.',
    2,
  ),
  n(
    'afspreken',
    'afspreken',
    'sich treffen',
    'wij',
    'Wir treffen uns um acht Uhr.',
    'wij spreken om acht uur af.',
    2,
    {
      alt: [['om', 'acht', 'uur', 'spreken', 'wij', 'af']],
    },
  ),
  n('laat', 'te laat komen', 'sich verspäten', 'ik', 'Ich verspäte mich.', 'ik kom te laat.', 2),
  n('verdwalen', 'verdwalen', 'sich verlaufen', 'wij', 'Wir verlaufen uns.', 'wij verdwalen.', 2),
  n('klagen', 'klagen', 'sich beschweren', 'hij', 'Er beschwert sich.', 'hij klaagt.', 2),
  n(
    'afscheid',
    'afscheid nemen',
    'sich verabschieden',
    'plural',
    'Sie verabschieden sich.',
    'zij nemen afscheid.',
    2,
  ),
  n('opengaan', 'opengaan', 'sich öffnen', 'zij', 'Die Tür öffnet sich.', 'de deur gaat open.', 3, {
    added: ['de', 'deur', 'opent', 'zich'],
    subj: -1,
  }),
  n(
    'verkouden',
    'verkouden zijn',
    'sich erkälten',
    'ik',
    'Ich habe mich erkältet.',
    'ik ben verkouden.',
    2,
  ),
  // Body parts.
  b(
    'handen',
    'je handen wassen',
    'sich die Hände waschen',
    'ik',
    'Ich wasche mir die Hände.',
    'ik was mijn handen.',
    'ik was me de handen',
  ),
  b(
    'tanden',
    'je tanden poetsen',
    'sich die Zähne putzen',
    'hij',
    'Er putzt sich die Zähne.',
    'hij poetst zijn tanden.',
    'hij poetst zich de tanden',
  ),
  b(
    'haar',
    'je haar kammen',
    'sich die Haare kämmen',
    'zij',
    'Sie kämmt sich die Haare.',
    'zij kamt haar haar.',
    'zij kamt zich het haar',
  ),
  b(
    'jas',
    'je jas aantrekken',
    'sich die Jacke anziehen',
    'ik',
    'Ich ziehe mir die Jacke an.',
    'ik trek mijn jas aan.',
    'ik trek me de jas aan',
  ),
  // Perfect: reflexive verbs take hebben.
  r(
    'p-vergissen',
    'zich vergissen',
    'sich irren',
    'ik',
    'Ich habe mich geirrt.',
    'ik heb me vergist.',
    {
      perfect: true,
      aux: 1,
      noGe: true,
    },
  ),
  r(
    'p-bedenken',
    'zich bedenken',
    'es sich anders überlegen',
    'hij',
    'Er hat es sich anders überlegt.',
    'hij heeft zich bedacht.',
    {
      perfect: true,
      aux: 1,
      noGe: true,
    },
  ),
  r(
    'p-verslapen',
    'zich verslapen',
    'verschlafen',
    'ik',
    'Ich habe verschlafen.',
    'ik heb me verslapen.',
    {
      perfect: true,
      aux: 1,
      noGe: true,
    },
  ),
  r(
    'p-haasten',
    'zich haasten',
    'sich beeilen',
    'wij',
    'Wir haben uns beeilt.',
    'wij hebben ons gehaast.',
    {
      perfect: true,
      aux: 1,
    },
  ),
  r(
    'p-vervelen',
    'zich vervelen',
    'sich langweilen',
    'zij',
    'Sie hat sich gelangweilt.',
    'zij heeft zich verveeld.',
    {
      perfect: true,
      aux: 1,
      noGe: true,
    },
  ),
  r(
    'p-amuseren',
    'zich amuseren',
    'sich amüsieren',
    'wij',
    'Wir haben uns gut amüsiert.',
    'wij hebben ons goed geamuseerd.',
    {
      perfect: true,
      aux: 1,
    },
  ),
  r(
    'p-ontspannen',
    'zich ontspannen',
    'sich entspannen',
    'hij',
    'Er hat sich entspannt.',
    'hij heeft zich ontspannen.',
    {
      perfect: true,
      aux: 1,
      noGe: true,
    },
  ),
  r(
    'p-voorbereiden',
    'zich voorbereiden',
    'sich vorbereiten',
    'ik',
    'Ich habe mich vorbereitet.',
    'ik heb me voorbereid.',
    {
      perfect: true,
      aux: 1,
    },
  ),
  r(
    'p-verloven',
    'zich verloven',
    'sich verloben',
    'plural',
    'Sie haben sich verlobt.',
    'zij hebben zich verloofd.',
    {
      perfect: true,
      aux: 1,
      noGe: true,
    },
  ),
  r(
    'p-bezeren',
    'zich bezeren',
    'sich verletzen',
    'jij',
    'Hast du dich verletzt?',
    'heb jij je bezeerd?',
    {
      perfect: true,
      aux: 0,
      noGe: true,
      subj: 1,
    },
  ),
  n(
    'p-verdwalen',
    'verdwalen',
    'sich verlaufen',
    'wij',
    'Wir haben uns verlaufen.',
    'wij zijn verdwaald.',
    2,
    {
      perfect: true,
      aux: 1,
    },
  ),
  n(
    'p-zitten',
    'gaan zitten',
    'sich setzen',
    'hij',
    'Er hat sich hingesetzt.',
    'hij is gaan zitten.',
    2,
    {
      perfect: true,
      aux: 1,
    },
  ),
]

export const verbById = (id: string): VerbItem => {
  const x = VERBS.find((y) => y.id === id)
  if (!x) throw new Error(`unknown verb item ${id}`)
  return x
}

/** The zijn form for a hebben form (verbs.auxiliary-zijn). */
export const ZIJN_FOR: Record<string, string> = {
  heb: 'ben',
  hebt: 'bent',
  heeft: 'is',
  hebben: 'zijn',
}

/** The -zelf form of a pronoun (verbs.zichzelf-for-zich). */
export const zelf = (pronoun: string) => `${pronoun}zelf`

/** The subject pronouns with an everyday short or long form. */
export const SUBJECT_SWAP: Record<string, string> = {
  wij: 'we',
  zij: 'ze',
  jij: 'je',
}
