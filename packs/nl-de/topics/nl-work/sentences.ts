/**
 * The sentences of nl.work.phrases (theory.md section 1.2): curated, set
 * sentences about work and free time in the present and the perfect. Each
 * with the accepted word orders for tiles, further typed variants, the German
 * word a student reaches for (`german-order`), more distractors (the wrong
 * auxiliary, a wrong participle, *een* before a profession) and the facts the
 * mistakes of section 6 need. Netherlands Dutch; unreviewed by a native speaker.
 */

export interface Sentence {
  readonly id: string
  /** The German sentence the student translates (Swiss form). */
  readonly german: string
  /** Accepted word sequences for tiles, the usual one first. Case does not count. */
  readonly accept: readonly (readonly string[])[]
  /** Further sentences accepted when typed; punctuation is free. */
  readonly typed?: readonly string[]
  /** The full Dutch sentence with its punctuation, for the solution. */
  readonly dutch: string
  /** The German word a student may put in, and the word of `accept[0]` it replaces. */
  readonly germanWord: { readonly word: string; readonly replaces: number }
  /** More distractors: the wrong auxiliary, a wrong participle, *een*, *in*. */
  readonly others: readonly string[]
  /** Perfect tense: the auxiliary used and the participle with its wrong forms (`participle`). */
  readonly perfect?: {
    readonly auxiliary: 'hebben' | 'zijn'
    readonly participle: string
    readonly wrong: readonly string[]
  }
  /** A bare profession after *zijn* (`profession-article`). */
  readonly profession?: boolean
  /** One sentence on what to notice (German, Dutch words in `*…*`), the first step of the solution. */
  readonly note: string
}

const words = (s: string) => s.split(' ')

export const SENTENCES: readonly Sentence[] = [
  // Present: work
  {
    id: 'wat-werk-je',
    german: 'Was arbeitest du?',
    accept: [words('Wat doe je voor werk')],
    typed: ['Wat doe jij voor werk'],
    dutch: 'Wat doe je voor werk?',
    germanWord: { word: 'arbeitest', replaces: 1 },
    others: ['doet', 'bent'],
    note: 'Nach dem Beruf fragt man *Wat doe je voor werk?*, wörtlich «Was machst du für Arbeit?».',
  },
  {
    id: 'wat-werk-u',
    german: 'Was arbeiten Sie?',
    accept: [words('Wat doet u voor werk')],
    dutch: 'Wat doet u voor werk?',
    germanWord: { word: 'Sie', replaces: 2 },
    others: ['doe', 'je'],
    note: '*u* ist das höfliche «Sie»; das Verb hat ein *t*: *doet u*.',
  },
  {
    id: 'kok',
    german: 'Ich bin Koch.',
    accept: [words('Ik ben kok')],
    dutch: 'Ik ben kok.',
    germanWord: { word: 'Koch', replaces: 2 },
    others: ['een', 'heb'],
    profession: true,
    note: 'Nach *ik ben* steht der Beruf ohne Artikel, genau wie im Deutschen: *Ik ben kok.*',
  },
  {
    id: 'verpleegster',
    german: 'Ich bin Pflegefachfrau.',
    accept: [words('Ik ben verpleegster'), words('Ik ben verpleegkundige')],
    dutch: 'Ik ben verpleegster.',
    germanWord: { word: 'bin', replaces: 1 },
    others: ['een', 'de'],
    profession: true,
    note: 'Beruf ohne Artikel: *Ik ben verpleegster*; für alle passt auch *verpleegkundige*.',
  },
  {
    id: 'kantoor',
    german: 'Ich arbeite in einem Büro.',
    accept: [words('Ik werk op een kantoor')],
    typed: ['Ik werk op kantoor'],
    dutch: 'Ik werk op een kantoor.',
    germanWord: { word: 'Büro', replaces: 4 },
    others: ['werkt', 'het'],
    note: 'Im Büro arbeitet man *op een kantoor*, mit *op*; das Verb hat bei *ik* nur den Stamm: *ik werk*.',
  },
  {
    id: 'bank',
    german: 'Ich arbeite bei einer Bank.',
    accept: [words('Ik werk bij een bank')],
    dutch: 'Ik werk bij een bank.',
    germanWord: { word: 'arbeite', replaces: 1 },
    others: ['in', 'werkt'],
    note: 'Bei einer Firma arbeitet man *bij*: *Ik werk bij een bank.*',
  },
  {
    id: 'veertig-uur',
    german: 'Ich arbeite vierzig Stunden pro Woche.',
    accept: [words('Ik werk veertig uur per week')],
    typed: ['Ik werk 40 uur per week'],
    dutch: 'Ik werk veertig uur per week.',
    germanWord: { word: 'Stunden', replaces: 3 },
    others: ['klok', 'pro'],
    note: 'Nach einer Zahl bleibt *uur* in der Einzahl: *veertig uur*; die Uhr wäre *de klok*, «pro Woche» ist *per week*.',
  },
  {
    id: 'hoe-laat',
    german: 'Wann beginnt deine Arbeit?',
    accept: [words('Hoe laat begint je werk'), words('Wanneer begint je werk')],
    typed: ['Hoe laat begint jouw werk', 'Wanneer begint jouw werk'],
    dutch: 'Hoe laat begint je werk?',
    germanWord: { word: 'beginnt', replaces: 2 },
    others: ['wanneer', 'het'],
    note: 'Nach der Uhrzeit fragt man *Hoe laat …?*, wörtlich «Wie spät …?»; *je* ist hier «dein».',
  },
  {
    id: 'vergadering',
    german: 'Ich habe eine Sitzung.',
    accept: [words('Ik heb een vergadering')],
    dutch: 'Ik heb een vergadering.',
    germanWord: { word: 'Sitzung', replaces: 3 },
    others: ['ben', 'het'],
    note: 'Die Sitzung ist *de vergadering*; «ich habe» ist *ik heb*.',
  },
  {
    id: 'afspraak',
    german: 'Ich habe einen Termin beim Arzt.',
    accept: [words('Ik heb een afspraak met de dokter')],
    typed: ['Ik heb een afspraak bij de dokter', 'Ik heb een afspraak met de huisarts'],
    dutch: 'Ik heb een afspraak met de dokter.',
    germanWord: { word: 'Termin', replaces: 3 },
    others: ['bij', 'ben'],
    note: 'Der Termin ist *de afspraak*, man hat ihn *met de dokter*.',
  },
  {
    id: 'vrij',
    german: 'Ich habe heute frei.',
    accept: [words('Ik heb vandaag vrij'), words('Vandaag heb ik vrij')],
    dutch: 'Ik heb vandaag vrij.',
    germanWord: { word: 'heute', replaces: 2 },
    others: ['ben', 'morgen'],
    note: '«heute» ist *vandaag*; *morgen* heisst «morgen», nicht «der Morgen».',
  },
  {
    id: 'geen-tijd',
    german: 'Ich habe keine Zeit.',
    accept: [words('Ik heb geen tijd')],
    dutch: 'Ik heb geen tijd.',
    germanWord: { word: 'Zeit', replaces: 3 },
    others: ['niet', 'ben'],
    note: '«kein» vor einem Nomen ist *geen*; die Zeit ist *de tijd*.',
  },
  // Present: free time
  {
    id: 'vrije-tijd',
    german: 'Was machst du in deiner Freizeit?',
    accept: [words('Wat doe je in je vrije tijd')],
    typed: ['Wat doe jij in je vrije tijd', 'Wat doe je in jouw vrije tijd'],
    dutch: 'Wat doe je in je vrije tijd?',
    germanWord: { word: 'machst', replaces: 1 },
    others: ['vrij', 'maak'],
    note: 'Die Freizeit ist *de vrije tijd*, in zwei Wörtern; *je* steht für «du» und für «dein».',
  },
  {
    id: 'voetbal',
    german: 'Ich spiele gern Fussball.',
    accept: [words('Ik speel graag voetbal')],
    dutch: 'Ik speel graag voetbal.',
    germanWord: { word: 'gern', replaces: 2 },
    others: ['spelen', 'het'],
    note: '*graag* steht gleich nach dem Verb, wie «gern»: *Ik speel graag voetbal.*',
  },
  {
    id: 'boek-lezen',
    german: 'Ich lese gern ein Buch.',
    accept: [words('Ik lees graag een boek')],
    typed: ['Ik lees graag boeken'],
    dutch: 'Ik lees graag een boek.',
    germanWord: { word: 'Buch', replaces: 4 },
    others: ['lezen', 'het'],
    note: 'lesen ist *lezen*, bei *ik* nur der Stamm mit langem e: *ik lees*.',
  },
  {
    id: 'muziek',
    german: 'Ich höre gern Musik.',
    accept: [words('Ik luister graag naar muziek')],
    dutch: 'Ik luister graag naar muziek.',
    germanWord: { word: 'Musik', replaces: 4 },
    others: ['hoor', 'de'],
    note: 'Musik hört man mit *luisteren naar*: *Ik luister graag naar muziek.*',
  },
  {
    id: 'wandelen',
    german: 'Ich wandere gern am Wochenende.',
    accept: [words('Ik wandel graag in het weekend'), words('In het weekend wandel ik graag')],
    dutch: 'Ik wandel graag in het weekend.',
    germanWord: { word: 'Wochenende', replaces: 5 },
    others: ['de', 'op'],
    note: '«am Wochenende» ist *in het weekend*, und das Wochenende ist ein *het*-Wort.',
  },
  {
    id: 'zin',
    german: 'Hast du Lust auf eine Wanderung?',
    accept: [words('Heb je zin in een wandeling')],
    typed: ['Heb jij zin in een wandeling', 'Heb je zin in een wandelingetje'],
    dutch: 'Heb je zin in een wandeling?',
    germanWord: { word: 'Lust', replaces: 2 },
    others: ['op', 'hebt'],
    note: '«Lust haben auf» ist *zin hebben in*; vor *je* fällt das t weg: *heb je*.',
  },
  {
    id: 'mooi-weekend',
    german: 'Es war ein schönes Wochenende.',
    accept: [words('Het was een mooi weekend')],
    typed: ['Het was een fijn weekend'],
    dutch: 'Het was een mooi weekend.',
    germanWord: { word: 'war', replaces: 1 },
    others: ['mooie', 'is'],
    note: 'Vor einem *het*-Wort mit *een* bleibt das Adjektiv ohne e: *een mooi weekend*.',
  },
  {
    id: 'fijn-weekend',
    german: 'Schönes Wochenende!',
    accept: [words('Fijn weekend')],
    typed: ['Prettig weekend', 'Fijn weekend gewenst'],
    dutch: 'Fijn weekend!',
    germanWord: { word: 'schönes', replaces: 0 },
    others: ['fijne', 'het'],
    note: 'Am Freitag sagt man *Fijn weekend!*; *fijn* heisst «schön, angenehm».',
  },
  // Perfect with hebben
  {
    id: 'gewerkt',
    german: 'Ich habe den ganzen Tag gearbeitet.',
    accept: [words('Ik heb de hele dag gewerkt')],
    dutch: 'Ik heb de hele dag gewerkt.',
    germanWord: { word: 'gearbeitet', replaces: 5 },
    others: ['ben', 'werkt', 'gewerkd'],
    perfect: { auxiliary: 'hebben', participle: 'gewerkt', wrong: ['werkt', 'gewerkd'] },
    note: '*Ik heb* + Partizip am Ende: *gewerkt*, mit *t*, weil der Stamm *werk* auf k endet.',
  },
  {
    id: 'email',
    german: 'Ich habe ein E-Mail geschickt.',
    accept: [words('Ik heb een e-mail gestuurd')],
    typed: ['Ik heb een mail gestuurd', 'Ik heb een email gestuurd', 'Ik heb een e-mail verstuurd'],
    dutch: 'Ik heb een e-mail gestuurd.',
    germanWord: { word: 'geschickt', replaces: 4 },
    others: ['ben', 'gestuurt'],
    perfect: { auxiliary: 'hebben', participle: 'gestuurd', wrong: ['gestuurt', 'stuurd'] },
    note: 'schicken ist *sturen*; Partizip *gestuurd* mit *d*, weil *stuur* auf r endet.',
  },
  {
    id: 'gezwommen',
    german: 'Ich bin gestern geschwommen.',
    accept: [words('Ik heb gisteren gezwommen'), words('Gisteren heb ik gezwommen')],
    dutch: 'Ik heb gisteren gezwommen.',
    germanWord: { word: 'gestern', replaces: 2 },
    others: ['ben', 'gezwemd', 'morgen'],
    perfect: { auxiliary: 'hebben', participle: 'gezwommen', wrong: ['gezwemd', 'zwommen'] },
    note: 'Anders als im Deutschen: schwimmen ohne Ziel geht mit *hebben*, *Ik heb gezwommen*; «gestern» ist *gisteren*.',
  },
  {
    id: 'gelezen',
    german: 'Ich habe ein Buch gelesen.',
    accept: [words('Ik heb een boek gelezen')],
    dutch: 'Ik heb een boek gelezen.',
    germanWord: { word: 'Buch', replaces: 3 },
    others: ['ben', 'gelezt'],
    perfect: { auxiliary: 'hebben', participle: 'gelezen', wrong: ['gelezt', 'lezen'] },
    note: '*lezen* ist ein starkes Verb: *gelezen*, wie «gelesen»; das Partizip steht am Ende.',
  },
  {
    id: 'gezien',
    german: 'Ich habe einen Film gesehen.',
    accept: [words('Ik heb een film gezien')],
    typed: ['Ik heb een film gekeken'],
    dutch: 'Ik heb een film gezien.',
    germanWord: { word: 'gesehen', replaces: 4 },
    others: ['ben', 'gezied'],
    perfect: { auxiliary: 'hebben', participle: 'gezien', wrong: ['gezied', 'zien'] },
    note: 'sehen ist *zien*, das Partizip *gezien*; es steht am Ende wie im Deutschen.',
  },
  {
    id: 'gevoetbald',
    german: 'Wir haben gestern Fussball gespielt.',
    accept: [words('We hebben gisteren gevoetbald'), words('Gisteren hebben we gevoetbald')],
    typed: [
      'Wij hebben gisteren gevoetbald',
      'Gisteren hebben wij gevoetbald',
      'We hebben gisteren voetbal gespeeld',
      'Wij hebben gisteren voetbal gespeeld',
    ],
    dutch: 'We hebben gisteren gevoetbald.',
    germanWord: { word: 'gestern', replaces: 2 },
    others: ['zijn', 'gevoetbalt', 'gespielt'],
    perfect: { auxiliary: 'hebben', participle: 'gevoetbald', wrong: ['gevoetbalt', 'voetbald'] },
    note: 'Fussball spielen ist ein Verb, *voetballen*; Partizip *gevoetbald* mit *d*, weil *voetbal* auf l endet.',
  },
  // Perfect with zijn
  {
    id: 'naar-kantoor',
    german: 'Ich bin ins Büro gegangen.',
    accept: [words('Ik ben naar kantoor gegaan')],
    typed: ['Ik ben naar het kantoor gegaan'],
    dutch: 'Ik ben naar kantoor gegaan.',
    germanWord: { word: 'bin', replaces: 1 },
    others: ['heb', 'gaan'],
    perfect: { auxiliary: 'zijn', participle: 'gegaan', wrong: ['gaan', 'gegaand'] },
    note: 'Wer irgendwohin geht, nimmt *zijn*: *Ik ben gegaan*; «ins Büro» ist *naar kantoor*.',
  },
  {
    id: 'met-de-fiets',
    german: 'Ich bin mit dem Velo zur Arbeit gefahren.',
    accept: [words('Ik ben met de fiets naar het werk gegaan')],
    typed: [
      'Ik ben met de fiets naar mijn werk gegaan',
      'Ik ben naar het werk gefietst',
      'Ik ben naar mijn werk gefietst',
    ],
    dutch: 'Ik ben met de fiets naar het werk gegaan.',
    germanWord: { word: 'Velo', replaces: 4 },
    others: ['heb', 'gefahren'],
    perfect: { auxiliary: 'zijn', participle: 'gegaan', wrong: ['gaan'] },
    note: 'Mit dem Velo fährt man nicht, man «geht» damit: *met de fiets gaan*, im Perfekt mit *zijn*.',
  },
  {
    id: 'zwembad',
    german: 'Ich war im Schwimmbad.',
    accept: [words('Ik ben naar het zwembad geweest')],
    typed: ['Ik ben in het zwembad geweest', 'Ik was in het zwembad'],
    dutch: 'Ik ben naar het zwembad geweest.',
    germanWord: { word: 'war', replaces: 1 },
    others: ['heb', 'gewezen'],
    perfect: { auxiliary: 'zijn', participle: 'geweest', wrong: ['gewezen', 'weest'] },
    note: '«Ich war» heisst im Gespräch oft *ik ben … geweest*; *geweest* ist das Partizip von *zijn*.',
  },
  {
    id: 'concert',
    german: 'Wir sind ins Konzert gegangen.',
    accept: [words('We zijn naar een concert gegaan')],
    typed: ['Wij zijn naar een concert gegaan', 'We zijn naar het concert gegaan'],
    dutch: 'We zijn naar een concert gegaan.',
    germanWord: { word: 'Konzert', replaces: 4 },
    others: ['hebben', 'gaan'],
    perfect: { auxiliary: 'zijn', participle: 'gegaan', wrong: ['gaan', 'gegaand'] },
    note: 'Ziel und Bewegung: *zijn*, *We zijn gegaan*; «ins Konzert» ist *naar een concert*.',
  },
]

export function sentenceById(id: string): Sentence {
  const s = SENTENCES.find((x) => x.id === id)
  if (!s) throw new Error(`unknown sentence ${id}`)
  return s
}

/** Number of words of the usual sentence. */
export const length = (s: Sentence) => s.accept[0]!.length
