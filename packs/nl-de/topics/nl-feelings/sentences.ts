/**
 * The sentences of nl.feelings.phrases (theory.md section 1.4): curated, since
 * saying how one feels uses set frames (*Ik ben …*, *Ik heb het koud*, *Ik voel
 * me …*) and reasons with *omdat*, *dat*, *als* and *want*. Each with the
 * accepted word orders for tiles, further typed variants, the German word a
 * student reaches for, more distractors, and the places the rules of section 6
 * work on (the clause and its finite verb, the reflexive pronoun, the
 * preposition). Netherlands Dutch; unreviewed by a native speaker.
 */

/** Groups of sentences, for the levels. */
export type SentenceGroup = 'state' | 'omdat' | 'dat-als' | 'want' | 'perfect' | 'mixed'

export interface Sentence {
  readonly id: string
  readonly group: SentenceGroup
  /** The German sentence the student translates (Swiss form). */
  readonly german: string
  /** Accepted word sequences for tiles, the usual one first. Case does not count. */
  readonly accept: readonly (readonly string[])[]
  /** Further sentences accepted when typed; final punctuation is free. */
  readonly typed?: readonly string[]
  /** The full Dutch sentence with its punctuation, for the solution. */
  readonly dutch: string
  /** The German word a student may put in, and the word of `accept[0]` it replaces. */
  readonly germanWord: { readonly word: string; readonly replaces: number }
  /** More distractors: other forms, the other verb, German prepositions. */
  readonly others: readonly string[]
  /** One sentence on what to notice (German, Dutch words in `*…*`), the first step of the solution. */
  readonly note: string
  /**
   * A clause with *omdat*, *dat* or *als*: the index of the conjunction, the
   * number of subject words after it and the index of the finite verb;
   * `perfect` when a participle stands before it.
   */
  readonly clause?: {
    readonly conj: number
    readonly subject: number
    readonly finite: number
    readonly perfect?: boolean
  }
  /** *dat* and *omdat* swapped give a wrong sentence (`dat-omdat`). */
  readonly datOmdat?: boolean
  /** A *want* clause: the index of *want* and the number of subject words. */
  readonly want?: { readonly conj: number; readonly subject: number }
  /** Index of the reflexive pronoun (`reflexive-missing`). */
  readonly reflexive?: number
  /** A preposition and the German or German-like ones a student puts in (`preposition`). */
  readonly preposition?: { readonly index: number; readonly wrong: readonly string[] }
}

const words = (s: string) => s.split(' ')

export const SENTENCES: readonly Sentence[] = [
  // How one feels: zijn, hebben, voelen
  {
    id: 'ben-blij',
    group: 'state',
    german: 'Ich bin froh.',
    accept: [words('Ik ben blij')],
    dutch: 'Ik ben blij.',
    germanWord: { word: 'froh', replaces: 2 },
    others: ['heb', 'blije'],
    note: 'Gefühle sind Adjektive mit *zijn*, wie im Deutschen: *Ik ben blij*.',
  },
  {
    id: 'ben-moe',
    group: 'state',
    german: 'Ich bin müde.',
    accept: [words('Ik ben moe')],
    dutch: 'Ik ben moe.',
    germanWord: { word: 'müde', replaces: 2 },
    others: ['heb', 'moede'],
    note: '*moe* ist ein Adjektiv, darum *Ik ben moe*.',
  },
  {
    id: 'hoe-voel-je-je',
    group: 'state',
    german: 'Wie fühlst du dich?',
    accept: [words('Hoe voel je je'), words('Hoe voel jij je')],
    dutch: 'Hoe voel je je?',
    germanWord: { word: 'dich', replaces: 3 },
    others: ['voelt', 'zich'],
    note: 'Das erste *je* ist «du», das zweite *je* ist «dich»: *Hoe voel je je?*',
    reflexive: 3,
  },
  {
    id: 'voel-goed',
    group: 'state',
    german: 'Ich fühle mich gut.',
    accept: [words('Ik voel me goed'), words('Ik voel mij goed')],
    typed: ['Ik voel me lekker'],
    dutch: 'Ik voel me goed.',
    germanWord: { word: 'gut', replaces: 3 },
    others: ['voelt', 'ben'],
    note: '*voelen* braucht wie «sich fühlen» das Pronomen *me*.',
    reflexive: 2,
  },
  {
    id: 'voel-niet-goed',
    group: 'state',
    german: 'Ich fühle mich nicht gut.',
    accept: [words('Ik voel me niet goed'), words('Ik voel mij niet goed')],
    typed: ['Ik voel me niet lekker', 'Ik voel mij niet lekker'],
    dutch: 'Ik voel me niet goed.',
    germanWord: { word: 'nicht', replaces: 3 },
    others: ['geen', 'voelt'],
    note: '*me* steht direkt nach dem Verb, *niet* danach: *Ik voel me niet goed*.',
    reflexive: 2,
  },
  {
    id: 'koud',
    group: 'state',
    german: 'Mir ist kalt.',
    accept: [words('Ik heb het koud')],
    dutch: 'Ik heb het koud.',
    germanWord: { word: 'kalt', replaces: 3 },
    others: ['ben', 'Mij', 'is'],
    note: '«Mir ist kalt» heisst *Ik heb het koud*, wörtlich «ich habe es kalt».',
  },
  {
    id: 'warm',
    group: 'state',
    german: 'Mir ist warm.',
    accept: [words('Ik heb het warm')],
    dutch: 'Ik heb het warm.',
    germanWord: { word: 'Mir', replaces: 0 },
    others: ['ben', 'is'],
    note: 'Wie bei kalt: *Ik heb het warm*, mit *hebben* und *het*.',
  },
  {
    id: 'honger',
    group: 'state',
    german: 'Ich habe Hunger.',
    accept: [words('Ik heb honger')],
    dutch: 'Ik heb honger.',
    germanWord: { word: 'Hunger', replaces: 2 },
    others: ['ben', 'hongerig'],
    note: 'Hunger ist ein Nomen, darum wie im Deutschen *Ik heb honger*.',
  },
  {
    id: 'zin-in-koffie',
    group: 'state',
    german: 'Ich habe Lust auf Kaffee.',
    accept: [words('Ik heb zin in koffie')],
    dutch: 'Ik heb zin in koffie.',
    germanWord: { word: 'Lust', replaces: 2 },
    others: ['op', 'auf', 'ben'],
    note: '«Lust auf» heisst *zin in*, mit *in* und nicht *op*.',
    preposition: { index: 3, wrong: ['op', 'auf'] },
  },
  {
    id: 'geen-zin',
    group: 'state',
    german: 'Ich habe keine Lust.',
    accept: [words('Ik heb geen zin')],
    dutch: 'Ik heb geen zin.',
    germanWord: { word: 'keine', replaces: 2 },
    others: ['niet', 'ben'],
    note: 'Vor einem Nomen verneint *geen*, wie «kein»: *Ik heb geen zin*.',
  },
  {
    id: 'bang-voor-honden',
    group: 'state',
    german: 'Ich habe Angst vor Hunden.',
    accept: [words('Ik ben bang voor honden')],
    dutch: 'Ik ben bang voor honden.',
    germanWord: { word: 'habe', replaces: 1 },
    others: ['heb', 'angst', 'vor'],
    note: '«Angst haben» heisst *bang zijn*, und «vor» heisst *voor*.',
    preposition: { index: 3, wrong: ['vor'] },
  },
  {
    id: 'blij-met-cadeau',
    group: 'state',
    german: 'Ich freue mich über das Geschenk.',
    accept: [words('Ik ben blij met het cadeau')],
    dutch: 'Ik ben blij met het cadeau.',
    germanWord: { word: 'über', replaces: 3 },
    others: ['over', 'de'],
    note: '«sich freuen über» heisst *blij zijn met*.',
    preposition: { index: 3, wrong: ['over', 'über'] },
  },
  {
    id: 'verheug-op-vakantie',
    group: 'state',
    german: 'Ich freue mich auf die Ferien.',
    accept: [words('Ik verheug me op de vakantie'), words('Ik verheug mij op de vakantie')],
    dutch: 'Ik verheug me op de vakantie.',
    germanWord: { word: 'auf', replaces: 3 },
    others: ['verheugt', 'het'],
    note: '«sich freuen auf» heisst *zich verheugen op*, mit *me* wie «mich».',
    reflexive: 2,
    preposition: { index: 3, wrong: ['auf'] },
  },
  {
    id: 'trots-op-zoon',
    group: 'state',
    german: 'Ich bin stolz auf meinen Sohn.',
    accept: [words('Ik ben trots op mijn zoon')],
    dutch: 'Ik ben trots op mijn zoon.',
    germanWord: { word: 'stolz', replaces: 2 },
    others: ['auf', 'heb'],
    note: '«stolz auf» heisst *trots op*.',
    preposition: { index: 3, wrong: ['auf'] },
  },
  {
    id: 'boos-op-hem',
    group: 'state',
    german: 'Ich bin wütend auf ihn.',
    accept: [words('Ik ben boos op hem')],
    typed: ['Ik ben kwaad op hem'],
    dutch: 'Ik ben boos op hem.',
    germanWord: { word: 'auf', replaces: 3 },
    others: ['hij', 'heb'],
    note: '«wütend auf» heisst *boos op*, und «ihn» heisst *hem*.',
    preposition: { index: 3, wrong: ['auf'] },
  },
  {
    id: 'tevreden-met-werk',
    group: 'state',
    german: 'Ich bin zufrieden mit meiner Arbeit.',
    accept: [words('Ik ben tevreden met mijn werk'), words('Ik ben tevreden over mijn werk')],
    dutch: 'Ik ben tevreden met mijn werk.',
    germanWord: { word: 'mit', replaces: 3 },
    others: ['heb', 'mijne'],
    note: '«zufrieden mit» heisst *tevreden met*, und die Arbeit ist *het werk*.',
    preposition: { index: 3, wrong: ['mit'] },
  },
  {
    id: 'verveel-me',
    group: 'state',
    german: 'Mir ist langweilig.',
    accept: [words('Ik verveel me'), words('Ik verveel mij')],
    dutch: 'Ik verveel me.',
    germanWord: { word: 'Mir', replaces: 0 },
    others: ['ben', 'saai'],
    note: '«Mir ist langweilig» sagt man mit dem Verb *zich vervelen*: *Ik verveel me*.',
    reflexive: 2,
  },
  {
    id: 'schaam-me',
    group: 'state',
    german: 'Ich schäme mich.',
    accept: [words('Ik schaam me'), words('Ik schaam mij')],
    dutch: 'Ik schaam me.',
    germanWord: { word: 'mich', replaces: 2 },
    others: ['schaamt', 'zich'],
    note: '*zich schamen* ist reflexiv wie «sich schämen»: *Ik schaam me*.',
    reflexive: 2,
  },
  {
    id: 'mis-familie',
    group: 'state',
    german: 'Ich vermisse meine Familie.',
    accept: [words('Ik mis mijn familie')],
    dutch: 'Ik mis mijn familie.',
    germanWord: { word: 'vermisse', replaces: 1 },
    others: ['mist', 'me'],
    note: '«vermissen» heisst *missen*: *Ik mis mijn familie*.',
  },
  {
    id: 'maak-me-zorgen',
    group: 'state',
    german: 'Ich mache mir Sorgen.',
    accept: [words('Ik maak me zorgen'), words('Ik maak mij zorgen')],
    dutch: 'Ik maak me zorgen.',
    germanWord: { word: 'Sorgen', replaces: 3 },
    others: ['maakt', 'mijn'],
    note: '«sich Sorgen machen» heisst *zich zorgen maken*: *Ik maak me zorgen*.',
    reflexive: 2,
  },
  // omdat: the verb goes to the end
  {
    id: 'blij-omdat-zon',
    group: 'omdat',
    german: 'Ich bin froh, weil die Sonne scheint.',
    accept: [words('Ik ben blij omdat de zon schijnt')],
    dutch: 'Ik ben blij omdat de zon schijnt.',
    germanWord: { word: 'weil', replaces: 3 },
    others: ['schijnen', 'is'],
    note: 'Nach *omdat* steht das Verb am Ende, wie nach «weil».',
    clause: { conj: 3, subject: 2, finite: 6 },
  },
  {
    id: 'verdrietig-omdat-hond',
    group: 'omdat',
    german: 'Sie ist traurig, weil ihr Hund krank ist.',
    accept: [
      words('Ze is verdrietig omdat haar hond ziek is'),
      words('Zij is verdrietig omdat haar hond ziek is'),
    ],
    dutch: 'Ze is verdrietig omdat haar hond ziek is.',
    germanWord: { word: 'weil', replaces: 3 },
    others: ['zijn', 'hun'],
    note: 'Nach *omdat* wandert *is* ans Ende: *omdat haar hond ziek is*.',
    clause: { conj: 3, subject: 2, finite: 7 },
  },
  // dat and als: the verb goes to the end
  {
    id: 'blij-dat-u-er-bent',
    group: 'dat-als',
    german: 'Wir sind froh, dass Sie da sind.',
    accept: [words('Wij zijn blij dat u er bent'), words('We zijn blij dat u er bent')],
    dutch: 'Wij zijn blij dat u er bent.',
    germanWord: { word: 'dass', replaces: 3 },
    others: ['is', 'jij'],
    note: '«dass» heisst *dat*, und *bent* steht am Ende. «da sein» heisst *er zijn*.',
    clause: { conj: 3, subject: 1, finite: 6 },
  },
  {
    id: 'bang-dat-te-laat',
    group: 'dat-als',
    german: 'Ich habe Angst, dass ich zu spät komme.',
    accept: [words('Ik ben bang dat ik te laat kom')],
    dutch: 'Ik ben bang dat ik te laat kom.',
    germanWord: { word: 'dass', replaces: 3 },
    others: ['omdat', 'heb'],
    note: 'Was man befürchtet, kommt nach *dat*, und das Verb steht am Ende.',
    clause: { conj: 3, subject: 1, finite: 7 },
    datOmdat: true,
  },
  {
    id: 'bang-dat-regent',
    group: 'dat-als',
    german: 'Ich fürchte, dass es regnet.',
    accept: [words('Ik ben bang dat het regent')],
    dutch: 'Ik ben bang dat het regent.',
    germanWord: { word: 'dass', replaces: 3 },
    others: ['omdat', 'heb'],
    note: '«Ich fürchte» sagt man oft mit *Ik ben bang dat …*.',
    clause: { conj: 3, subject: 1, finite: 5 },
    datOmdat: true,
  },
  {
    id: 'zenuwachtig-als',
    group: 'dat-als',
    german: 'Ich werde nervös, wenn ich sprechen muss.',
    accept: [
      words('Ik word zenuwachtig als ik moet spreken'),
      words('Ik word zenuwachtig als ik spreken moet'),
    ],
    dutch: 'Ik word zenuwachtig als ik moet spreken.',
    germanWord: { word: 'wenn', replaces: 3 },
    others: ['ben', 'moeten'],
    note: '«wenn» heisst *als*; die beiden Verben stehen am Ende, *moet spreken* oder *spreken moet*.',
    clause: { conj: 3, subject: 1, finite: 5 },
  },
  {
    id: 'boos-als-niemand',
    group: 'dat-als',
    german: 'Er wird wütend, wenn niemand zuhört.',
    accept: [words('Hij wordt boos als niemand luistert')],
    dutch: 'Hij wordt boos als niemand luistert.',
    germanWord: { word: 'wenn', replaces: 3 },
    others: ['word', 'luisteren'],
    note: '«werden» heisst *worden*: *hij wordt*. Nach *als* steht das Verb am Ende.',
    clause: { conj: 3, subject: 1, finite: 5 },
  },
  {
    id: 'jammer-dat',
    group: 'dat-als',
    german: 'Ich finde es schade, dass du nicht kommst.',
    accept: [words('Ik vind het jammer dat je niet komt')],
    typed: ['Ik vind het jammer dat jij niet komt'],
    dutch: 'Ik vind het jammer dat je niet komt.',
    germanWord: { word: 'dass', replaces: 4 },
    others: ['kom', 'omdat'],
    note: '«schade» heisst *jammer*, und nach *dat* steht *komt* am Ende.',
    clause: { conj: 4, subject: 1, finite: 7 },
    datOmdat: true,
  },
  // Perfect after omdat
  {
    id: 'moe-omdat-geslapen',
    group: 'perfect',
    german: 'Ich bin müde, weil ich schlecht geschlafen habe.',
    accept: [
      words('Ik ben moe omdat ik slecht geslapen heb'),
      words('Ik ben moe omdat ik slecht heb geslapen'),
    ],
    dutch: 'Ik ben moe omdat ik slecht geslapen heb.',
    germanWord: { word: 'weil', replaces: 3 },
    others: ['dat', 'heeft'],
    note: 'Nach *omdat* stehen beide Verben am Ende: *geslapen heb* oder *heb geslapen*.',
    clause: { conj: 3, subject: 1, finite: 7, perfect: true },
    datOmdat: true,
  },
  {
    id: 'boos-omdat-gebeld',
    group: 'perfect',
    german: 'Ich bin wütend, weil er nicht angerufen hat.',
    accept: [
      words('Ik ben boos omdat hij niet gebeld heeft'),
      words('Ik ben boos omdat hij niet heeft gebeld'),
    ],
    dutch: 'Ik ben boos omdat hij niet gebeld heeft.',
    germanWord: { word: 'weil', replaces: 3 },
    others: ['belt', 'hem'],
    note: '«anrufen» heisst *bellen*; nach *omdat* stehen *gebeld heeft* am Ende.',
    clause: { conj: 3, subject: 1, finite: 7, perfect: true },
  },
  // want: the verb stays second
  {
    id: 'blij-want-zon',
    group: 'want',
    german: 'Ich bin froh, denn die Sonne scheint.',
    accept: [words('Ik ben blij want de zon schijnt')],
    dutch: 'Ik ben blij, want de zon schijnt.',
    germanWord: { word: 'denn', replaces: 3 },
    others: ['schijnen', 'het'],
    note: '*want* ist «denn»: Danach folgt ein Hauptsatz mit dem Verb an zweiter Stelle.',
    want: { conj: 3, subject: 2 },
  },
  {
    id: 'moe-want-gewerkt',
    group: 'want',
    german: 'Sie ist müde, denn sie hat hart gearbeitet.',
    accept: [
      words('Ze is moe want ze heeft hard gewerkt'),
      words('Zij is moe want zij heeft hard gewerkt'),
    ],
    dutch: 'Ze is moe, want ze heeft hard gewerkt.',
    germanWord: { word: 'denn', replaces: 3 },
    others: ['hebt', 'werkte'],
    note: 'Nach *want* steht *heeft* gleich nach dem Subjekt, wie nach «denn».',
    want: { conj: 3, subject: 1 },
  },
  // Character and other frames
  {
    id: 'buurman-brutaal',
    group: 'mixed',
    german: 'Mein Nachbar ist nett, aber sein Hund ist frech.',
    accept: [words('Mijn buurman is aardig maar zijn hond is brutaal')],
    typed: ['Mijn buurman is aardig, maar zijn hond is brutaal'],
    dutch: 'Mijn buurman is aardig, maar zijn hond is brutaal.',
    germanWord: { word: 'frech', replaces: 8 },
    others: ['brutal', 'artig'],
    note: '*aardig* heisst nett, *brutaal* heisst frech und nicht brutal.',
  },
  {
    id: 'film-eng',
    group: 'mixed',
    german: 'Dieser Film ist gruselig.',
    accept: [words('Deze film is eng'), words('Die film is eng')],
    dutch: 'Deze film is eng.',
    germanWord: { word: 'gruselig', replaces: 3 },
    others: ['Dat', 'heeft'],
    note: '*eng* heisst gruselig, und *de film* ist ein *de*-Wort: *deze film*, also «dieser Film».',
  },
  {
    id: 'spannende-dag',
    group: 'mixed',
    german: 'Es war ein spannender Tag.',
    accept: [words('Het was een spannende dag')],
    dutch: 'Het was een spannende dag.',
    germanWord: { word: 'Tag', replaces: 4 },
    others: ['spannend', 'is'],
    note: '*de dag* ist ein *de*-Wort, darum *een spannende dag* mit *-e*.',
  },
  {
    id: 'gelukkig-niets',
    group: 'mixed',
    german: 'Zum Glück ist nichts passiert.',
    accept: [words('Gelukkig is er niets gebeurd')],
    typed: ['Gelukkig is er niks gebeurd'],
    dutch: 'Gelukkig is er niets gebeurd.',
    germanWord: { word: 'nichts', replaces: 3 },
    others: ['heeft', 'blij'],
    note: '*gelukkig* heisst hier «zum Glück»; danach kommt das Verb *is*.',
  },
]

export function sentenceById(id: string): Sentence {
  const s = SENTENCES.find((x) => x.id === id)
  if (!s) throw new Error(`unknown sentence ${id}`)
  return s
}

/** Number of words of the usual sentence. */
export const length = (s: Sentence) => s.accept[0]!.length
