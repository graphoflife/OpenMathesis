/**
 * The words of nl.family (theory.md sections 1, 4 and 6): family members and
 * people with article, plural, German gloss, a picture where a person icon can
 * carry the word, and the data of the mistake rules. One list for the deck and
 * the typing skill. Netherlands Dutch; unreviewed by a native speaker (gate in
 * PLAN.md phase 15).
 */
import { inLanguage } from '@openmathesis/pack-sdk'

/** The voice and language of the pack's Dutch words. */
export const NL = 'nl-NL'

/** The articles of Dutch: a noun takes `de` or `het`. */
export const ARTICLES = ['de', 'het'] as const
export type Article = (typeof ARTICLES)[number]

/**
 * Teaching stages of the typing skill (theory.md section 3): 1 words that look
 * like German, 2 words with a Dutch sound, 3 the later words that still look
 * familiar, 4 the false friends and the family words that differ from German.
 */
export type Stage = 1 | 2 | 3 | 4

export interface Word {
  /** Stable id: the fact key and the card id's last part. */
  readonly id: string
  readonly stage: Stage
  readonly article: Article
  readonly noun: string
  /** The plural (shown in the solution, not asked); none for plural-only words. */
  readonly plural?: string
  /** The prompt: German with its article, as a Swiss reader says it. */
  readonly german: string
  /** German words with their article a student may type back (`german-word`). */
  readonly germanWords: readonly string[]
  /** Further accepted answers with article. */
  readonly also?: readonly string[]
  /** Picture name from the picture set, for the deck. */
  readonly picture?: string
  /**
   * One German sentence on the bridge from German (hint, solution, card).
   * Dutch words are written in braces, `{zuster}`, and marked for the voice.
   */
  readonly note: string
  /** German spellings of the noun, without article (`german-spelling`). */
  readonly spelling?: readonly string[]
  /** The noun with its long vowel written single (`vowel-length`). */
  readonly short?: string
}

export const WORDS: readonly Word[] = [
  // Stage 1: look-alikes.
  {
    id: 'moeder',
    stage: 1,
    article: 'de',
    noun: 'moeder',
    plural: 'moeders',
    german: 'die Mutter',
    germanWords: ['die Mutter'],
    picture: 'mother',
    note: 'Wie «Mutter», mit «oe» für das deutsche «u» und «d» statt «tt».',
  },
  {
    id: 'vader',
    stage: 1,
    article: 'de',
    noun: 'vader',
    plural: 'vaders',
    german: 'der Vater',
    germanWords: ['der Vater'],
    picture: 'father',
    note: 'Wie «Vater», nur mit «d» statt «t».',
    spelling: ['vater'],
  },
  {
    id: 'kind',
    stage: 1,
    article: 'het',
    noun: 'kind',
    plural: 'kinderen',
    german: 'das Kind',
    germanWords: ['das Kind'],
    picture: 'child',
    note: 'Gleich wie im Deutschen und auch sächlich, eines der wenigen Personenwörter mit {het}.',
  },
  {
    id: 'dochter',
    stage: 1,
    article: 'de',
    noun: 'dochter',
    plural: 'dochters',
    german: 'die Tochter',
    germanWords: ['die Tochter'],
    note: 'Wie «Tochter», nur mit «d» am Anfang.',
    spelling: ['tochter'],
  },
  {
    id: 'baby',
    stage: 1,
    article: 'de',
    noun: 'baby',
    plural: "baby's",
    german: 'das Baby',
    germanWords: ['das Baby'],
    picture: 'baby',
    note: 'Geschrieben wie im Deutschen, aber nicht sächlich, also mit {de}.',
  },
  {
    id: 'opa',
    stage: 1,
    article: 'de',
    noun: 'opa',
    plural: "opa's",
    german: 'der Grossvater',
    germanWords: ['der Grossvater', 'der Opa'],
    picture: 'grandfather',
    note: 'Wie das deutsche «Opa», und so sagt man es auch im Alltag.',
  },
  {
    id: 'oma',
    stage: 1,
    article: 'de',
    noun: 'oma',
    plural: "oma's",
    german: 'die Grossmutter',
    germanWords: ['die Grossmutter', 'die Oma'],
    picture: 'grandmother',
    note: "Wie das deutsche «Oma», in der Mehrzahl mit Apostroph wie in {oma's}.",
  },
  {
    id: 'man',
    stage: 1,
    article: 'de',
    noun: 'man',
    plural: 'mannen',
    german: 'der Mann',
    germanWords: ['der Mann'],
    note: 'Wie «Mann», aber mit nur einem «n» am Ende.',
  },
  // Stage 2: a Dutch sound.
  {
    id: 'zoon',
    stage: 2,
    article: 'de',
    noun: 'zoon',
    plural: 'zonen',
    german: 'der Sohn',
    germanWords: ['der Sohn'],
    note: 'Wie «Sohn», aber mit «z» am Anfang und doppelt geschriebenem langem «o».',
    spelling: ['sohn'],
    short: 'zon',
  },
  {
    id: 'broer',
    stage: 2,
    article: 'de',
    noun: 'broer',
    plural: 'broers',
    german: 'der Bruder',
    germanWords: ['der Bruder'],
    note: 'Verwandt mit «Bruder», aber kürzer, ohne «d» und mit «oe» für das «u».',
    spelling: ['bruder'],
    short: 'brur',
  },
  {
    id: 'zus',
    stage: 2,
    article: 'de',
    noun: 'zus',
    plural: 'zussen',
    german: 'die Schwester',
    germanWords: ['die Schwester'],
    note: 'Das kurze Alltagswort für die Schwester, denn {zuster} klingt alt oder heisst Krankenschwester.',
  },
  {
    id: 'vrouw',
    stage: 2,
    article: 'de',
    noun: 'vrouw',
    plural: 'vrouwen',
    german: 'die Frau',
    germanWords: ['die Frau'],
    note: 'Wie «Frau», aber mit «v» statt «f» und «ouw» statt «au».',
    spelling: ['frau'],
  },
  {
    id: 'jongen',
    stage: 2,
    article: 'de',
    noun: 'jongen',
    plural: 'jongens',
    german: 'der Junge (der Bub)',
    germanWords: ['der Junge', 'der Bub'],
    picture: 'boy',
    note: 'Verwandt mit «Junge», mit «o» statt «u» und «-en» am Ende.',
    spelling: ['junge'],
  },
  {
    id: 'meisje',
    stage: 2,
    article: 'het',
    noun: 'meisje',
    plural: 'meisjes',
    german: 'das Mädchen',
    germanWords: ['das Mädchen'],
    picture: 'girl',
    note: 'Eine Verkleinerung wie «Mädchen», denn «-je» entspricht «-chen», darum {het}.',
  },
  {
    id: 'vriend',
    stage: 2,
    article: 'de',
    noun: 'vriend',
    plural: 'vrienden',
    german: 'der Freund',
    germanWords: ['der Freund'],
    note: 'Wie «Freund», aber mit «v» statt «f» und «ie» statt «eu».',
  },
  {
    id: 'vriendin',
    stage: 2,
    article: 'de',
    noun: 'vriendin',
    plural: 'vriendinnen',
    german: 'die Freundin',
    germanWords: ['die Freundin'],
    note: 'Wie «Freundin», mit «v» statt «f» und «ie» statt «eu», die Endung «-in» bleibt.',
  },
  // Stage 3: later words that still look familiar.
  {
    id: 'tante',
    stage: 3,
    article: 'de',
    noun: 'tante',
    plural: 'tantes',
    german: 'die Tante',
    germanWords: ['die Tante'],
    note: 'Gleich wie im Deutschen, und die Mehrzahl endet auf «-s».',
  },
  {
    id: 'oom',
    stage: 3,
    article: 'de',
    noun: 'oom',
    plural: 'ooms',
    german: 'der Onkel',
    germanWords: ['der Onkel'],
    note: 'Ein eigenes kurzes Wort für den Onkel, mit langem «o», doppelt geschrieben.',
    short: 'om',
  },
  {
    id: 'dokter',
    stage: 3,
    article: 'de',
    noun: 'dokter',
    plural: 'dokters',
    german: 'der Arzt, die Ärztin',
    germanWords: ['der Arzt', 'die Ärztin', 'der Doktor'],
    picture: 'doctor',
    note: 'Wie «Doktor», aber mit «e» in der zweiten Silbe, das Alltagswort für Arzt und Ärztin.',
    spelling: ['doktor'],
  },
  {
    id: 'leraar',
    stage: 3,
    article: 'de',
    noun: 'leraar',
    plural: 'leraren',
    german: 'der Lehrer',
    germanWords: ['der Lehrer'],
    picture: 'teacher',
    note: 'Verwandt mit «Lehrer», aber ohne «h» und mit langem, doppeltem «a» in der zweiten Silbe.',
    spelling: ['lehrer'],
    short: 'lerar',
  },
  {
    id: 'lerares',
    stage: 3,
    article: 'de',
    noun: 'lerares',
    plural: 'leraressen',
    german: 'die Lehrerin',
    germanWords: ['die Lehrerin'],
    note: 'Die weibliche Form endet auf «-es», nicht auf «-in» wie im Deutschen.',
    spelling: ['lehrerin'],
  },
  {
    id: 'collega',
    stage: 3,
    article: 'de',
    noun: 'collega',
    plural: "collega's",
    german: 'der Kollege, die Kollegin',
    germanWords: ['der Kollege', 'die Kollegin'],
    note: 'Wie «Kollege», aber mit «c» und «a» am Ende, für Männer und Frauen gleich.',
    spelling: ['kollege', 'kollega'],
  },
  {
    id: 'gast',
    stage: 3,
    article: 'de',
    noun: 'gast',
    plural: 'gasten',
    german: 'der Gast',
    germanWords: ['der Gast'],
    note: 'Gleich wie im Deutschen, nur die Mehrzahl endet auf «-en».',
  },
  {
    id: 'mens',
    stage: 3,
    article: 'de',
    noun: 'mens',
    plural: 'mensen',
    german: 'der Mensch',
    germanWords: ['der Mensch'],
    picture: 'person',
    note: 'Wie «Mensch», aber ohne «ch» am Ende.',
    spelling: ['mensch'],
  },
  {
    id: 'buurman',
    stage: 3,
    article: 'de',
    noun: 'buurman',
    plural: 'buren',
    german: 'der Nachbar',
    germanWords: ['der Nachbar'],
    note: 'Zusammengesetzt aus {buur} (Nachbar) und {man} (Mann), als ein Wort.',
    short: 'burman',
  },
  {
    id: 'buurvrouw',
    stage: 3,
    article: 'de',
    noun: 'buurvrouw',
    plural: 'buurvrouwen',
    german: 'die Nachbarin',
    germanWords: ['die Nachbarin'],
    note: 'Zusammengesetzt aus {buur} (Nachbar) und {vrouw} (Frau), als ein Wort.',
    short: 'burvrouw',
  },
  {
    id: 'baas',
    stage: 3,
    article: 'de',
    noun: 'baas',
    plural: 'bazen',
    german: 'der Chef, die Chefin',
    germanWords: ['der Chef', 'die Chefin'],
    note: 'Ein eigenes Wort für Chef und Chefin, mit langem, doppeltem «a».',
    short: 'bas',
  },
  // Stage 4: the family words that differ from German.
  {
    id: 'ouders',
    stage: 4,
    article: 'de',
    noun: 'ouders',
    german: 'die Eltern',
    germanWords: ['die Eltern'],
    note: 'Verwandt mit «älter», und wie «Eltern» gibt es das Wort nur in der Mehrzahl.',
  },
  {
    id: 'grootouders',
    stage: 4,
    article: 'de',
    noun: 'grootouders',
    german: 'die Grosseltern',
    germanWords: ['die Grosseltern'],
    note: 'Wie «Grosseltern», aus {groot} (gross) und dem Wort für die Eltern.',
    short: 'grotouders',
  },
  {
    id: 'gezin',
    stage: 4,
    article: 'het',
    noun: 'gezin',
    plural: 'gezinnen',
    german: 'die Familie (Eltern und Kinder)',
    germanWords: ['die Familie'],
    picture: 'family',
    note: 'Die Familie im engen Sinn, Eltern mit Kindern, und anders als im Deutschen sächlich.',
  },
  {
    id: 'familie',
    stage: 4,
    article: 'de',
    noun: 'familie',
    plural: 'families',
    german: 'die Familie (die ganze Verwandtschaft)',
    germanWords: ['die Familie', 'die Verwandtschaft'],
    note: 'Die ganze Verwandtschaft mit Tanten, Onkeln und Cousins, nicht nur Eltern mit Kindern.',
  },
  {
    id: 'neef',
    stage: 4,
    article: 'de',
    noun: 'neef',
    plural: 'neven',
    german: 'der Cousin oder der Neffe',
    germanWords: ['der Cousin', 'der Neffe'],
    note: 'Ein Wort für zwei Verwandte, den Cousin und den Neffen.',
  },
  {
    id: 'nicht',
    stage: 4,
    article: 'de',
    noun: 'nicht',
    plural: 'nichten',
    german: 'die Cousine oder die Nichte',
    germanWords: ['die Cousine', 'die Nichte'],
    note: 'Ein Wort für die Cousine und die Nichte, das mit dem deutschen «nicht» nichts zu tun hat.',
  },
]

/** "het kind" */
export const withArticle = (w: Pick<Word, 'article' | 'noun'>) => `${w.article} ${w.noun}`

/** A note with its Dutch words marked for the Dutch voice. */
export const markedNote = (w: Word) =>
  w.note.replace(/\{([^}]+)\}/g, (_m, nl: string) => inLanguage(NL, nl))

/** The Dutch article the German one suggests: `das` → `het`, `der`/`die` → `de`. */
export const germanArticle = (w: Word): Article => (w.german.startsWith('das ') ? 'het' : 'de')

export function wordById(id: string): Word {
  const w = WORDS.find((x) => x.id === id)
  if (!w) throw new Error(`unknown word ${id}`)
  return w
}
