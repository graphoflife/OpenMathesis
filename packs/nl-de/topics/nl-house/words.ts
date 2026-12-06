/**
 * The words of nl.house (theory.md sections 1, 4 and 6): rooms, parts of the
 * house, furniture and objects, with article, plural, German gloss, a picture
 * where the set has one, and the data of the mistake rules. One list for the
 * deck and the typing skill. Netherlands Dutch; unreviewed by a native speaker
 * (gate in PLAN.md phase 15).
 */
import { inLanguage } from '@openmathesis/pack-sdk'

/** The voice and language of the pack's Dutch words. */
export const NL = 'nl-NL'

/** The articles of Dutch: a noun takes `de` or `het`. */
export const ARTICLES = ['de', 'het'] as const
export type Article = (typeof ARTICLES)[number]

/**
 * Teaching stages of the typing skill (theory.md section 3): 1 look-alikes of
 * the first list, 2 the first list's words that differ from German (false
 * friends among them), 3 the compounds, 4 the second list.
 */
export type Stage = 1 | 2 | 3 | 4

export interface Word {
  /** Stable id: the fact key and the card id's last part. */
  readonly id: string
  readonly stage: Stage
  readonly article: Article
  readonly noun: string
  readonly plural: string
  /** The prompt: German with its article, Swiss words where they differ. */
  readonly german: string
  /** German words with their article a student may type back (`german-word`). */
  readonly germanWords: readonly string[]
  /** Further accepted answers with article. */
  readonly also?: readonly string[]
  /** Picture name from the picture set, for the deck. */
  readonly picture?: string
  /**
   * One German sentence on the bridge from German (hint, solution, card).
   * Dutch words are written in braces, `{kamer}`, and marked for the voice.
   */
  readonly note: string
  /** The German look-alike that means something else (`false-friend`). */
  readonly falseFriend?: string
  /** The two parts of a compound (`compound-space`). */
  readonly parts?: readonly [string, string]
}

export const WORDS: readonly Word[] = [
  // Stage 1: look-alikes.
  {
    id: 'huis',
    stage: 1,
    article: 'het',
    noun: 'huis',
    plural: 'huizen',
    german: 'das Haus',
    germanWords: ['das Haus'],
    picture: 'house',
    note: 'Wie «Haus», aber mit «ui» statt «au», gesprochen etwa wie «öi».',
  },
  {
    id: 'keuken',
    stage: 1,
    article: 'de',
    noun: 'keuken',
    plural: 'keukens',
    german: 'die Küche',
    germanWords: ['die Küche'],
    picture: 'kitchen',
    note: 'Wie «Küche», mit «eu» statt «ü» und «k» statt «ch».',
  },
  {
    id: 'toilet',
    stage: 1,
    article: 'het',
    noun: 'toilet',
    plural: 'toiletten',
    german: 'die Toilette, das WC',
    germanWords: ['die Toilette', 'das WC'],
    also: ['de wc'],
    picture: 'toilet',
    note: 'Wie «Toilette», aber ohne «-e» am Ende und sächlich.',
  },
  {
    id: 'deur',
    stage: 1,
    article: 'de',
    noun: 'deur',
    plural: 'deuren',
    german: 'die Tür',
    germanWords: ['die Tür'],
    picture: 'door',
    note: 'Wie «Tür», mit «d» statt «t» und «eu» statt «ü».',
  },
  {
    id: 'tafel',
    stage: 1,
    article: 'de',
    noun: 'tafel',
    plural: 'tafels',
    german: 'der Tisch',
    germanWords: ['der Tisch'],
    note: 'Wie die deutsche «Tafel», aber das Alltagswort für jeden Tisch.',
  },
  {
    id: 'stoel',
    stage: 1,
    article: 'de',
    noun: 'stoel',
    plural: 'stoelen',
    german: 'der Stuhl',
    germanWords: ['der Stuhl'],
    picture: 'chair',
    note: 'Wie «Stuhl», mit «oe» für das deutsche «u» und ohne «h».',
  },
  {
    id: 'bed',
    stage: 1,
    article: 'het',
    noun: 'bed',
    plural: 'bedden',
    german: 'das Bett',
    germanWords: ['das Bett'],
    picture: 'bed',
    note: 'Wie «Bett», aber mit einem «d» am Ende, und sächlich wie im Deutschen.',
  },
  {
    id: 'lamp',
    stage: 1,
    article: 'de',
    noun: 'lamp',
    plural: 'lampen',
    german: 'die Lampe',
    germanWords: ['die Lampe'],
    picture: 'lamp',
    note: 'Wie «Lampe», nur ohne «e» am Ende.',
  },
  {
    id: 'sleutel',
    stage: 1,
    article: 'de',
    noun: 'sleutel',
    plural: 'sleutels',
    german: 'der Schlüssel',
    germanWords: ['der Schlüssel'],
    picture: 'key',
    note: 'Wie «Schlüssel», mit «s» statt «sch», «eu» statt «ü» und «t» statt «ss».',
  },
  {
    id: 'douche',
    stage: 1,
    article: 'de',
    noun: 'douche',
    plural: 'douches',
    german: 'die Dusche',
    germanWords: ['die Dusche'],
    picture: 'shower',
    note: 'Wie «Dusche», aber französisch geschrieben, mit «ou» für das «u».',
  },
  {
    id: 'bad',
    stage: 1,
    article: 'het',
    noun: 'bad',
    plural: 'baden',
    german: 'die Badewanne',
    germanWords: ['die Badewanne'],
    also: ['de badkuip'],
    picture: 'bathtub',
    note: 'Die Badewanne heisst kurz wie das deutsche «Bad», sächlich.',
  },
  // Stage 2: words that differ from German, false friends among them.
  {
    id: 'kamer',
    stage: 2,
    article: 'de',
    noun: 'kamer',
    plural: 'kamers',
    german: 'das Zimmer',
    germanWords: ['das Zimmer', 'der Raum'],
    note: 'Ein falscher Freund, denn es heisst Zimmer und nicht Kammer.',
    falseFriend: 'kammer',
  },
  {
    id: 'raam',
    stage: 2,
    article: 'het',
    noun: 'raam',
    plural: 'ramen',
    german: 'das Fenster',
    germanWords: ['das Fenster'],
    picture: 'window',
    note: 'Ein falscher Freund, denn es heisst Fenster und nicht Rahmen.',
    falseFriend: 'rahmen',
  },
  {
    id: 'tuin',
    stage: 2,
    article: 'de',
    noun: 'tuin',
    plural: 'tuinen',
    german: 'der Garten',
    germanWords: ['der Garten'],
    picture: 'garden',
    note: 'Verwandt mit «Zaun», denn ein Garten ist ein eingezäuntes Stück Land.',
  },
  {
    id: 'bank',
    stage: 2,
    article: 'de',
    noun: 'bank',
    plural: 'banken',
    german: 'das Sofa',
    germanWords: ['das Sofa', 'die Couch'],
    also: ['de sofa'],
    picture: 'couch',
    note: 'Das Sofa heisst wie die Sitzbank, und das Wort ist nicht sächlich.',
  },
  {
    id: 'kast',
    stage: 2,
    article: 'de',
    noun: 'kast',
    plural: 'kasten',
    german: 'der Schrank',
    germanWords: ['der Schrank', 'der Kasten'],
    note: 'Wie der Schweizer «Kasten» für den Schrank, nur kürzer.',
  },
  {
    id: 'klok',
    stage: 2,
    article: 'de',
    noun: 'klok',
    plural: 'klokken',
    german: 'die Uhr (an der Wand)',
    germanWords: ['die Uhr'],
    picture: 'mantel-clock',
    note: 'Die Uhr an der Wand, verwandt mit «Glocke», denn früher schlug sie die Stunden.',
  },
  // Stage 3: compounds.
  {
    id: 'slaapkamer',
    stage: 3,
    article: 'de',
    noun: 'slaapkamer',
    plural: 'slaapkamers',
    german: 'das Schlafzimmer',
    germanWords: ['das Schlafzimmer'],
    note: 'Wie «Schlafzimmer» aus zwei Teilen, mit dem Wort für Zimmer am Schluss.',
    parts: ['slaap', 'kamer'],
  },
  {
    id: 'woonkamer',
    stage: 3,
    article: 'de',
    noun: 'woonkamer',
    plural: 'woonkamers',
    german: 'das Wohnzimmer',
    germanWords: ['das Wohnzimmer'],
    note: 'Wie «Wohnzimmer» aus zwei Teilen, mit dem Wort für Zimmer am Schluss.',
    parts: ['woon', 'kamer'],
  },
  {
    id: 'badkamer',
    stage: 3,
    article: 'de',
    noun: 'badkamer',
    plural: 'badkamers',
    german: 'das Badezimmer',
    germanWords: ['das Badezimmer'],
    note: 'Wie «Badezimmer» aus zwei Teilen, aber ohne «e» in der Mitte.',
    parts: ['bad', 'kamer'],
  },
  {
    id: 'brievenbus',
    stage: 3,
    article: 'de',
    noun: 'brievenbus',
    plural: 'brievenbussen',
    german: 'der Briefkasten',
    germanWords: ['der Briefkasten'],
    picture: 'mailbox',
    note: 'Wörtlich «Briefe-Büchse», aus den Briefen und der Büchse zusammengesetzt.',
    parts: ['brieven', 'bus'],
  },
  {
    id: 'koelkast',
    stage: 3,
    article: 'de',
    noun: 'koelkast',
    plural: 'koelkasten',
    german: 'der Kühlschrank',
    germanWords: ['der Kühlschrank'],
    also: ['de ijskast'],
    note: 'Wörtlich «Kühlkasten», aus «kühl» und dem Wort für Schrank.',
    parts: ['koel', 'kast'],
  },
  {
    id: 'wastafel',
    stage: 3,
    article: 'de',
    noun: 'wastafel',
    plural: 'wastafels',
    german: 'das Lavabo',
    germanWords: ['das Lavabo', 'der Waschtisch'],
    note: 'Wörtlich «Waschtisch», aus «waschen» und dem Wort für Tisch.',
    parts: ['was', 'tafel'],
  },
  // Stage 4: the second list.
  {
    id: 'appartement',
    stage: 4,
    article: 'het',
    noun: 'appartement',
    plural: 'appartementen',
    german: 'die Wohnung (im Mehrfamilienhaus)',
    germanWords: ['die Wohnung'],
    also: ['de woning', 'de flat'],
    picture: 'apartment',
    note: 'Wie das deutsche «Appartement», aber sächlich.',
  },
  {
    id: 'woning',
    stage: 4,
    article: 'de',
    noun: 'woning',
    plural: 'woningen',
    german: 'die Wohnung (allgemein)',
    germanWords: ['die Wohnung'],
    also: ['het appartement'],
    note: 'Verwandt mit «wohnen», das allgemeine Wort für eine Wohnung oder ein Haus.',
  },
  {
    id: 'gang',
    stage: 4,
    article: 'de',
    noun: 'gang',
    plural: 'gangen',
    german: 'der Flur, der Gang',
    germanWords: ['der Flur'],
    note: 'Wie der deutsche «Gang» im Haus, also der Flur.',
  },
  {
    id: 'trap',
    stage: 4,
    article: 'de',
    noun: 'trap',
    plural: 'trappen',
    german: 'die Treppe',
    germanWords: ['die Treppe'],
    note: 'Verwandt mit «Treppe», aber kurz, mit «a» und einem «p».',
  },
  {
    id: 'zolder',
    stage: 4,
    article: 'de',
    noun: 'zolder',
    plural: 'zolders',
    german: 'der Estrich (der Dachboden)',
    germanWords: ['der Estrich', 'der Dachboden'],
    note: 'Der Raum unter dem Dach, auf Schweizerdeutsch der Estrich.',
  },
  {
    id: 'kelder',
    stage: 4,
    article: 'de',
    noun: 'kelder',
    plural: 'kelders',
    german: 'der Keller',
    germanWords: ['der Keller'],
    note: 'Wie «Keller», mit einem «d» nach dem «l».',
  },
  {
    id: 'balkon',
    stage: 4,
    article: 'het',
    noun: 'balkon',
    plural: 'balkons',
    german: 'der Balkon',
    germanWords: ['der Balkon'],
    note: 'Gleich geschrieben wie im Deutschen, aber sächlich.',
  },
  {
    id: 'muur',
    stage: 4,
    article: 'de',
    noun: 'muur',
    plural: 'muren',
    german: 'die Wand, die Mauer',
    germanWords: ['die Wand', 'die Mauer'],
    note: 'Verwandt mit «Mauer», das Wort für jede Wand, auch im Zimmer.',
  },
  {
    id: 'vloer',
    stage: 4,
    article: 'de',
    noun: 'vloer',
    plural: 'vloeren',
    german: 'der Boden (im Zimmer)',
    germanWords: ['der Boden'],
    note: 'Der Boden im Zimmer, verwandt mit dem englischen «floor».',
  },
  {
    id: 'dak',
    stage: 4,
    article: 'het',
    noun: 'dak',
    plural: 'daken',
    german: 'das Dach',
    germanWords: ['das Dach'],
    note: 'Wie «Dach», mit «k» statt «ch», sächlich wie im Deutschen.',
  },
  {
    id: 'gordijn',
    stage: 4,
    article: 'het',
    noun: 'gordijn',
    plural: 'gordijnen',
    german: 'der Vorhang',
    germanWords: ['der Vorhang'],
    note: 'Verwandt mit dem englischen «curtain», nicht mit einem deutschen Wort.',
  },
  {
    id: 'tapijt',
    stage: 4,
    article: 'het',
    noun: 'tapijt',
    plural: 'tapijten',
    german: 'der Teppich',
    germanWords: ['der Teppich'],
    note: 'Verwandt mit «Teppich» und «Tapete», mit «ij» am Schluss, gesprochen etwa wie «ei».',
  },
  {
    id: 'spiegel',
    stage: 4,
    article: 'de',
    noun: 'spiegel',
    plural: 'spiegels',
    german: 'der Spiegel',
    germanWords: ['der Spiegel'],
    picture: 'mirror',
    note: 'Gleich wie im Deutschen, und die Mehrzahl endet auf «-s».',
  },
  {
    id: 'oven',
    stage: 4,
    article: 'de',
    noun: 'oven',
    plural: 'ovens',
    german: 'der Backofen',
    germanWords: ['der Backofen', 'der Ofen'],
    note: 'Wie «Ofen», aber mit «v» statt «f».',
  },
  {
    id: 'televisie',
    stage: 4,
    article: 'de',
    noun: 'televisie',
    plural: 'televisies',
    german: 'der Fernseher',
    germanWords: ['der Fernseher'],
    also: ['de tv'],
    picture: 'television',
    note: 'Wie «Television», mit «-sie» am Ende, im Alltag oft kurz {tv}.',
  },
  {
    id: 'verdieping',
    stage: 4,
    article: 'de',
    noun: 'verdieping',
    plural: 'verdiepingen',
    german: 'das Stockwerk',
    germanWords: ['das Stockwerk', 'der Stock'],
    also: ['de etage'],
    note: 'Ein eigenes Wort für das Stockwerk, nicht sächlich.',
  },
  {
    id: 'lift',
    stage: 4,
    article: 'de',
    noun: 'lift',
    plural: 'liften',
    german: 'der Lift',
    germanWords: ['der Lift'],
    note: 'Gleich wie das Schweizer «Lift», nur die Mehrzahl endet auf «-en».',
  },
  {
    id: 'bel',
    stage: 4,
    article: 'de',
    noun: 'bel',
    plural: 'bellen',
    german: 'die Klingel',
    germanWords: ['die Klingel'],
    also: ['de deurbel'],
    picture: 'bell',
    note: 'Wie das englische «bell», und das Verb {bellen} heisst anrufen.',
  },
  {
    id: 'plant',
    stage: 4,
    article: 'de',
    noun: 'plant',
    plural: 'planten',
    german: 'die Pflanze',
    germanWords: ['die Pflanze'],
    picture: 'potted-plant',
    note: 'Wie «Pflanze», aber mit «p» statt «pf» und ohne «-ze».',
  },
]

/** "het huis" */
export const withArticle = (w: Pick<Word, 'article' | 'noun'>) => `${w.article} ${w.noun}`

/** A note with its Dutch words marked for the Dutch voice. */
export const markedNote = (w: Word) =>
  w.note.replace(/\{([^}]+)\}/g, (_m, nl: string) => inLanguage(NL, nl))

/** The Dutch article the German one suggests: `das` → `het`, `der`/`die` → `de`. */
export const germanArticle = (w: Word): Article => (w.german.startsWith('das ') ? 'het' : 'de')

/** German spelling of the Dutch sounds (theory.md section 6): huis → haus, deur → dür. */
export function germanSpelling(noun: string): string {
  return noun
    .replace(/ui/g, 'au')
    .replace(/eu/g, 'ü')
    .replace(/oe/g, 'u')
    .replace(/uu/g, 'au')
    .replace(/ij/g, 'ei')
}

/** The first long vowel written single (theory.md section 6): raam → ram, stoel → stol, deur → dur. */
export function shortVowel(noun: string): string {
  const m = /aa|ee|oo|uu|oe|eu/.exec(noun)
  if (!m) return noun
  const single = m[0] === 'eu' ? 'u' : m[0][0]!
  return noun.slice(0, m.index) + single + noun.slice(m.index + 2)
}

export function wordById(id: string): Word {
  const w = WORDS.find((x) => x.id === id)
  if (!w) throw new Error(`unknown word ${id}`)
  return w
}
