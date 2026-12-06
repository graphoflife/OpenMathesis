/**
 * The sentences of nl.health.phrases (theory.md section 7.1): curated, since
 * a visit to the huisarts and the apotheek is made of set phrases. Each with
 * the accepted word orders for tiles, further typed variants, the German word
 * a student reaches for (`german-order`), more distractors, and the places the
 * rules of section 6 work on (finite verb, auxiliary, participle, preposition).
 * Netherlands Dutch; unreviewed by a native speaker.
 */

/** Groups of sentences, for the levels. */
export type SentenceGroup = 'ill' | 'pain' | 'visit' | 'pharmacy' | 'perfect' | 'wish'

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
  /** More distractors: other forms, the other verb, false friends. */
  readonly others: readonly string[]
  /** One sentence on what to notice (German, Dutch words in `*…*`), the first step of the solution. */
  readonly note: string
  /** Index of the finite verb of a statement (`german-order`: moved to the end). */
  readonly verb?: number
  /** Index of the auxiliary of a perfect (`auxiliary`: the other one). */
  readonly aux?: number
  /** A strong participle and its weak-looking wrong forms (`participle`). */
  readonly participle?: { readonly index: number; readonly wrong: readonly string[] }
  /** A preposition and the German one a student puts in (`preposition`). */
  readonly preposition?: { readonly index: number; readonly german: string }
}

const words = (s: string) => s.split(' ')

export const SENTENCES: readonly Sentence[] = [
  // Being ill: zijn with adjectives, hebben with nouns
  {
    id: 'voel-niet-goed',
    group: 'ill',
    german: 'Ich fühle mich nicht gut.',
    accept: [words('Ik voel me niet goed'), words('Ik voel mij niet goed')],
    typed: ['Ik voel me niet lekker', 'Ik voel mij niet lekker'],
    dutch: 'Ik voel me niet goed.',
    germanWord: { word: 'mich', replaces: 2 },
    others: ['voelt', 'ben'],
    note: '*voelen* braucht wie «sich fühlen» das Pronomen *me*: *Ik voel me*.',
    verb: 1,
  },
  {
    id: 'ziek',
    group: 'ill',
    german: 'Ich bin krank.',
    accept: [words('Ik ben ziek')],
    dutch: 'Ik ben ziek.',
    germanWord: { word: 'krank', replaces: 2 },
    others: ['heb', 'is'],
    note: '*ziek* ist ein Adjektiv, darum steht *zijn*: *Ik ben ziek*.',
  },
  {
    id: 'verkouden',
    group: 'ill',
    german: 'Ich bin erkältet.',
    accept: [words('Ik ben verkouden')],
    dutch: 'Ik ben verkouden.',
    germanWord: { word: 'erkältet', replaces: 2 },
    others: ['heb', 'verkoudheid'],
    note: '*verkouden* ist ein Adjektiv wie «erkältet», also *Ik ben verkouden*.',
  },
  {
    id: 'misselijk',
    group: 'ill',
    german: 'Mir ist übel.',
    accept: [words('Ik ben misselijk')],
    dutch: 'Ik ben misselijk.',
    germanWord: { word: 'Mir', replaces: 0 },
    others: ['heb', 'is'],
    note: '«Mir ist übel» sagt man mit *ik*: *Ik ben misselijk*.',
  },
  {
    id: 'duizelig',
    group: 'ill',
    german: 'Mir ist schwindlig.',
    accept: [words('Ik ben duizelig')],
    dutch: 'Ik ben duizelig.',
    germanWord: { word: 'schwindlig', replaces: 2 },
    others: ['heb', 'Mij'],
    note: '«Mir ist schwindlig» sagt man mit *ik*: *Ik ben duizelig*.',
  },
  {
    id: 'koorts',
    group: 'ill',
    german: 'Ich habe Fieber.',
    accept: [words('Ik heb koorts')],
    dutch: 'Ik heb koorts.',
    germanWord: { word: 'Fieber', replaces: 2 },
    others: ['ben', 'hebt'],
    note: '*koorts* ist ein Nomen, darum steht *hebben*: *Ik heb koorts*.',
  },
  {
    id: 'hoofdpijn',
    group: 'ill',
    german: 'Ich habe Kopfschmerzen.',
    accept: [words('Ik heb hoofdpijn')],
    dutch: 'Ik heb hoofdpijn.',
    germanWord: { word: 'habe', replaces: 1 },
    others: ['ben', 'hoofd'],
    note: '*hoofdpijn* ist ein Wort und steht in der Einzahl: *Ik heb hoofdpijn*.',
  },
  {
    id: 'buikpijn',
    group: 'ill',
    german: 'Ich habe Bauchschmerzen.',
    accept: [words('Ik heb buikpijn')],
    dutch: 'Ik heb buikpijn.',
    germanWord: { word: 'habe', replaces: 1 },
    others: ['ben', 'buik'],
    note: 'Bauch und Schmerz werden ein Wort in der Einzahl: *buikpijn*.',
  },
  {
    id: 'keelpijn',
    group: 'ill',
    german: 'Ich habe Halsschmerzen.',
    accept: [words('Ik heb keelpijn')],
    dutch: 'Ik heb keelpijn.',
    germanWord: { word: 'Halsschmerzen', replaces: 2 },
    others: ['halspijn', 'ben'],
    note: 'Innen heisst der Hals *de keel*, darum *keelpijn*.',
  },
  {
    id: 'moet-hoesten',
    group: 'ill',
    german: 'Ich muss husten.',
    accept: [words('Ik moet hoesten')],
    dutch: 'Ik moet hoesten.',
    germanWord: { word: 'husten', replaces: 2 },
    others: ['moeten', 'hoest'],
    note: 'Nach *ik* steht *moet*, der Infinitiv *hoesten* kommt ans Ende.',
  },
  // Pain: pijn doen
  {
    id: 'keel-doet-pijn',
    group: 'pain',
    german: 'Mein Hals tut weh.',
    accept: [words('Mijn keel doet pijn')],
    dutch: 'Mijn keel doet pijn.',
    germanWord: { word: 'tut', replaces: 2 },
    others: ['hals', 'is', 'doen'],
    note: '«wehtun» heisst *pijn doen*, und innen heisst der Hals *de keel*.',
  },
  {
    id: 'rug-doet-pijn',
    group: 'pain',
    german: 'Mein Rücken tut weh.',
    accept: [words('Mijn rug doet pijn')],
    dutch: 'Mijn rug doet pijn.',
    germanWord: { word: 'weh', replaces: 3 },
    others: ['is', 'doen', 'heb'],
    note: 'Der Körperteil ist das Subjekt, und das Verb ist *doet*: *Mijn rug doet pijn*.',
  },
  {
    id: 'handen-doen-pijn',
    group: 'pain',
    german: 'Meine Hände tun weh.',
    accept: [words('Mijn handen doen pijn')],
    dutch: 'Mijn handen doen pijn.',
    germanWord: { word: 'tun', replaces: 2 },
    others: ['doet', 'zijn'],
    note: '*handen* ist Mehrzahl, darum steht auch das Verb in der Mehrzahl: *doen*.',
  },
  {
    id: 'doet-hier-pijn',
    group: 'pain',
    german: 'Es tut hier weh.',
    accept: [words('Het doet hier pijn')],
    dutch: 'Het doet hier pijn.',
    germanWord: { word: 'weh', replaces: 3 },
    others: ['is', 'doen'],
    note: '*pijn* steht am Ende wie «weh»: *Het doet hier pijn*.',
  },
  {
    id: 'waar-doet-pijn',
    group: 'pain',
    german: 'Wo tut es weh?',
    accept: [words('Waar doet het pijn')],
    dutch: 'Waar doet het pijn?',
    germanWord: { word: 'Wo', replaces: 0 },
    others: ['is', 'doen'],
    note: '«Wo» heisst *waar*, danach kommt das Verb wie im Deutschen.',
  },
  {
    id: 'sinds-wanneer',
    group: 'pain',
    german: 'Seit wann haben Sie Schmerzen?',
    accept: [words('Sinds wanneer heeft u pijn'), words('Sinds wanneer hebt u pijn')],
    typed: ['Hoelang heeft u al pijn', 'Hoe lang heeft u al pijn', 'Hoelang hebt u al pijn'],
    dutch: 'Sinds wanneer heeft u pijn?',
    germanWord: { word: 'Seit', replaces: 0 },
    others: ['hebben', 'is'],
    note: '«Seit» heisst *sinds*, und mit *u* sagt man *heeft u*.',
  },
  {
    id: 'sinds-gisteren',
    group: 'pain',
    german: 'Seit gestern.',
    accept: [words('Sinds gisteren')],
    dutch: 'Sinds gisteren.',
    germanWord: { word: 'gestern', replaces: 1 },
    others: ['vandaag'],
    note: '«gestern» heisst *gisteren*, «heute» heisst *vandaag*.',
  },
  // At the huisarts
  {
    id: 'hoe-gaat-het',
    group: 'visit',
    german: 'Wie geht es Ihnen?',
    accept: [words('Hoe gaat het met u')],
    dutch: 'Hoe gaat het met u?',
    germanWord: { word: 'Ihnen', replaces: 4 },
    others: ['gaan', 'is'],
    note: 'Wörtlich «Wie geht es mit Ihnen?»: *Hoe gaat het met u?*',
  },
  {
    id: 'afspraak-maken',
    group: 'visit',
    german: 'Ich möchte einen Termin vereinbaren.',
    accept: [words('Ik wil een afspraak maken'), words('Ik wil graag een afspraak maken')],
    typed: ['Ik zou graag een afspraak willen maken', 'Ik wil een afspraak'],
    dutch: 'Ik wil een afspraak maken.',
    germanWord: { word: 'Termin', replaces: 3 },
    others: ['wilt', 'maak'],
    note: 'Einen Termin vereinbaren heisst *een afspraak maken*, und *maken* steht am Ende.',
    verb: 1,
  },
  {
    id: 'afspraak-tien-uur',
    group: 'visit',
    german: 'Ich habe um zehn Uhr einen Termin.',
    accept: [words('Ik heb om tien uur een afspraak'), words('Ik heb een afspraak om tien uur')],
    dutch: 'Ik heb om tien uur een afspraak.',
    germanWord: { word: 'Uhr', replaces: 4 },
    others: ['ben', 'hebt'],
    note: '«um zehn Uhr» heisst *om tien uur*, und der Termin ist *de afspraak*.',
    verb: 1,
  },
  {
    id: 'water-drinken',
    group: 'visit',
    german: 'Sie müssen viel Wasser trinken.',
    accept: [words('U moet veel water drinken')],
    dutch: 'U moet veel water drinken.',
    germanWord: { word: 'müssen', replaces: 1 },
    others: ['moeten', 'drinkt'],
    note: 'Mit *u* steht das Verb wie bei *hij*: *U moet*, und der Infinitiv kommt ans Ende.',
    verb: 1,
  },
  {
    id: 'rusten',
    group: 'visit',
    german: 'Sie müssen sich ausruhen.',
    accept: [words('U moet rusten')],
    typed: ['U moet uitrusten'],
    dutch: 'U moet rusten.',
    germanWord: { word: 'müssen', replaces: 1 },
    others: ['moeten', 'zich'],
    note: '«sich ausruhen» heisst einfach *rusten*, ohne *zich*.',
  },
  {
    id: 'niets-ernstigs',
    group: 'visit',
    german: 'Es ist nichts Ernstes.',
    accept: [words('Het is niets ernstigs')],
    typed: ['Het is niks ernstigs'],
    dutch: 'Het is niets ernstigs.',
    germanWord: { word: 'nichts', replaces: 2 },
    others: ['ernstig', 'heeft'],
    note: 'Nach *niets* bekommt das Adjektiv ein *-s*: *niets ernstigs*, wie «nichts Ernstes».',
    verb: 1,
  },
  // At the apotheek
  {
    id: 'recept-nodig',
    group: 'pharmacy',
    german: 'Ich brauche ein Rezept.',
    accept: [words('Ik heb een recept nodig')],
    dutch: 'Ik heb een recept nodig.',
    germanWord: { word: 'Rezept', replaces: 3 },
    others: ['ben', 'het'],
    note: '«brauchen» heisst *nodig hebben*, und *nodig* steht am Ende.',
    verb: 1,
  },
  {
    id: 'pleister-nodig',
    group: 'pharmacy',
    german: 'Ich brauche ein Pflaster.',
    accept: [words('Ik heb een pleister nodig')],
    dutch: 'Ik heb een pleister nodig.',
    germanWord: { word: 'Pflaster', replaces: 3 },
    others: ['het', 'ben'],
    note: '«brauchen» heisst *nodig hebben*, und das Pflaster ist *de pleister*.',
    verb: 1,
  },
  {
    id: 'iets-tegen',
    group: 'pharmacy',
    german: 'Haben Sie etwas gegen Kopfschmerzen?',
    accept: [words('Heeft u iets tegen hoofdpijn'), words('Hebt u iets tegen hoofdpijn')],
    dutch: 'Heeft u iets tegen hoofdpijn?',
    germanWord: { word: 'Kopfschmerzen', replaces: 4 },
    others: ['gegen', 'hebben'],
    note: '«gegen» heisst *tegen*, und mit *u* fragt man *Heeft u …?*',
    preposition: { index: 3, german: 'gegen' },
  },
  {
    id: 'hoe-vaak',
    group: 'pharmacy',
    german: 'Wie oft muss ich die Tabletten nehmen?',
    accept: [words('Hoe vaak moet ik de tabletten nemen')],
    typed: [
      'Hoe vaak moet ik de pillen nemen',
      'Hoe vaak moet ik de tabletten innemen',
      'Hoe vaak moet ik de pillen innemen',
    ],
    dutch: 'Hoe vaak moet ik de tabletten nemen?',
    germanWord: { word: 'oft', replaces: 1 },
    others: ['moeten', 'neem'],
    note: '«Wie oft» heisst *hoe vaak*, und der Infinitiv *nemen* kommt ans Ende.',
  },
  {
    id: 'twee-keer',
    group: 'pharmacy',
    german: 'Zweimal pro Tag nach dem Essen.',
    accept: [words('Twee keer per dag na het eten')],
    typed: ['Tweemaal per dag na het eten', 'Twee keer per dag na de maaltijd'],
    dutch: 'Twee keer per dag na het eten.',
    germanWord: { word: 'pro', replaces: 2 },
    others: ['de', 'dagen'],
    note: '«Zweimal» heisst *twee keer*, «pro Tag» heisst *per dag*.',
  },
  {
    id: 'allergisch',
    group: 'pharmacy',
    german: 'Ich bin allergisch auf Nüsse.',
    accept: [words('Ik ben allergisch voor noten'), words('Ik ben allergisch tegen noten')],
    dutch: 'Ik ben allergisch voor noten.',
    germanWord: { word: 'Nüsse', replaces: 4 },
    others: ['auf', 'heb'],
    note: 'Man ist *allergisch voor* etwas, im Gespräch auch *allergisch tegen*.',
    verb: 1,
    preposition: { index: 3, german: 'auf' },
  },
  // Perfect: what happened
  {
    id: 'slecht-geslapen',
    group: 'perfect',
    german: 'Ich habe schlecht geschlafen.',
    accept: [words('Ik heb slecht geslapen')],
    dutch: 'Ik heb slecht geslapen.',
    germanWord: { word: 'geschlafen', replaces: 3 },
    others: ['ben', 'geslaapt'],
    note: '*slapen* ist stark wie «schlafen»: *geslapen*, mit *hebben*.',
    aux: 1,
    participle: { index: 3, wrong: ['geslaapt', 'geslaapen'] },
  },
  {
    id: 'gevallen',
    group: 'perfect',
    german: 'Ich bin gestern gefallen.',
    accept: [words('Ik ben gisteren gevallen'), words('Gisteren ben ik gevallen')],
    dutch: 'Ik ben gisteren gevallen.',
    germanWord: { word: 'gestern', replaces: 2 },
    others: ['heb', 'gevalt'],
    note: 'Fallen ist eine Bewegung, darum steht wie im Deutschen *zijn*: *Ik ben gevallen*.',
    aux: 1,
    participle: { index: 3, wrong: ['gevalt'] },
  },
  {
    id: 'been-gebroken',
    group: 'perfect',
    german: 'Ich habe mir das Bein gebrochen.',
    accept: [words('Ik heb mijn been gebroken')],
    dutch: 'Ik heb mijn been gebroken.',
    germanWord: { word: 'Bein', replaces: 3 },
    others: ['ben', 'gebreekt', 'mij'],
    note: 'Statt «mir das Bein» sagt man *mijn been*, und *breken* wird *gebroken*.',
    aux: 1,
    participle: { index: 4, wrong: ['gebreekt', 'gebreken'] },
  },
  {
    id: 'medicijnen-gegeven',
    group: 'perfect',
    german: 'Der Arzt hat mir Medikamente gegeben.',
    accept: [
      words('De dokter heeft me medicijnen gegeven'),
      words('De dokter heeft mij medicijnen gegeven'),
    ],
    typed: [
      'De arts heeft me medicijnen gegeven',
      'De arts heeft mij medicijnen gegeven',
      'De huisarts heeft me medicijnen gegeven',
    ],
    dutch: 'De dokter heeft me medicijnen gegeven.',
    germanWord: { word: 'hat', replaces: 2 },
    others: ['is', 'gegeeft'],
    note: '*geven* ist stark wie «geben»: *gegeven*, mit *hebben*.',
    aux: 2,
    participle: { index: 5, wrong: ['gegeeft', 'gegeefd'] },
  },
  // Wishes and emergencies
  {
    id: 'bel-ambulance',
    group: 'wish',
    german: 'Rufen Sie einen Krankenwagen!',
    accept: [words('Bel een ambulance')],
    typed: ['Bel een ziekenauto', 'Belt u een ambulance'],
    dutch: 'Bel een ambulance!',
    germanWord: { word: 'Rufen', replaces: 0 },
    others: ['Belt', 'de'],
    note: 'Anrufen heisst *bellen*, der Befehl ist der Stamm *Bel*.',
  },
  {
    id: 'beterschap',
    group: 'wish',
    german: 'Gute Besserung!',
    accept: [words('Beterschap')],
    dutch: 'Beterschap!',
    germanWord: { word: 'Besserung', replaces: 0 },
    others: [],
    note: 'Einem Kranken wünscht man *Beterschap*, darin steckt *beter*.',
  },
  {
    id: 'gezondheid',
    group: 'wish',
    german: 'Gesundheit! (nach dem Niesen)',
    accept: [words('Gezondheid')],
    dutch: 'Gezondheid!',
    germanWord: { word: 'Gesundheit', replaces: 0 },
    others: [],
    note: 'Nach dem Niesen sagt man *Gezondheid*, wie im Deutschen.',
  },
]

export function sentenceById(id: string): Sentence {
  const s = SENTENCES.find((x) => x.id === id)
  if (!s) throw new Error(`unknown sentence ${id}`)
  return s
}

/** Number of words of the usual sentence. */
export const length = (s: Sentence) => s.accept[0]!.length
