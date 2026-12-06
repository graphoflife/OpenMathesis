/**
 * The sentences of nl.town.phrases (theory.md section 1.2): curated, since
 * asking the way and shopping are set phrases. Each with the accepted word
 * orders for tiles, further typed variants, the German word a student reaches
 * for (`german-order`) and more distractors (*rennen*, *slaat*, *je*).
 * Netherlands Dutch; unreviewed by a native speaker.
 */

export interface Sentence {
  readonly id: string
  /** The German sentence the student translates (Swiss form). */
  readonly german: string
  /** Accepted word sequences for tiles, the usual one first. Case does not count. */
  readonly accept: readonly (readonly string[])[]
  /** Further sentences accepted when typed (*hebt u*, *linksaf*); punctuation is free. */
  readonly typed?: readonly string[]
  /** The full Dutch sentence with its punctuation, for the solution. */
  readonly dutch: string
  /** The German word a student may put in, and the word of `accept[0]` it replaces. */
  readonly germanWord: { readonly word: string; readonly replaces: number }
  /** More distractors: other forms and false friends. */
  readonly others: readonly string[]
  /** One sentence on what to notice (German, Dutch words in `*…*`), the first step of the solution. */
  readonly note: string
}

const words = (s: string) => s.split(' ')

export const SENTENCES: readonly Sentence[] = [
  // Asking the way
  {
    id: 'waar-station',
    german: 'Wo ist der Bahnhof?',
    accept: [words('Waar is het station')],
    dutch: 'Waar is het station?',
    germanWord: { word: 'Wo', replaces: 0 },
    others: ['de', 'ist'],
    note: '«Wo» heisst *waar*, und der Bahnhof ist ein *het*-Wort: *het station*.',
  },
  {
    id: 'waar-bibliotheek',
    german: 'Wo ist die Bibliothek?',
    accept: [words('Waar is de bibliotheek')],
    dutch: 'Waar is de bibliotheek?',
    germanWord: { word: 'Bibliothek', replaces: 3 },
    others: ['het', 'Wo'],
    note: 'Nach *waar* kommt gleich das Verb *is*, wie im Deutschen.',
  },
  {
    id: 'postkantoor',
    german: 'Entschuldigung, wissen Sie, wo die Post ist?',
    accept: [words('Pardon weet u waar het postkantoor is')],
    typed: [
      'Pardon, weet u waar het postkantoor is',
      'Sorry, weet u waar het postkantoor is',
      'Sorry weet u waar het postkantoor is',
    ],
    dutch: 'Pardon, weet u waar het postkantoor is?',
    germanWord: { word: 'wo', replaces: 3 },
    others: ['de', 'je'],
    note: 'Im Nebensatz nach *waar* steht das Verb am Ende, wie im Deutschen: *… waar het postkantoor is*.',
  },
  {
    id: 'hoe-kom-ik',
    german: 'Wie komme ich zum Bahnhof?',
    accept: [words('Hoe kom ik bij het station')],
    typed: ['Hoe kom ik naar het station'],
    dutch: 'Hoe kom ik bij het station?',
    germanWord: { word: 'zum', replaces: 3 },
    others: ['komt', 'de'],
    note: '«Wie komme ich zu …?» heisst *Hoe kom ik bij …?*; nach *ik* steht der Verbstamm *kom*.',
  },
  {
    id: 'zoek-apotheek',
    german: 'Ich suche die Apotheke.',
    accept: [words('Ik zoek de apotheek')],
    dutch: 'Ik zoek de apotheek.',
    germanWord: { word: 'suche', replaces: 1 },
    others: ['zoekt', 'het'],
    note: '«suchen» heisst *zoeken*; nach *ik* steht der Stamm *zoek*.',
  },
  {
    id: 'rechtdoor',
    german: 'Gehen Sie geradeaus.',
    accept: [words('Ga rechtdoor')],
    typed: ['Loop rechtdoor', 'Gaat u rechtdoor'],
    dutch: 'Ga rechtdoor.',
    germanWord: { word: 'geradeaus', replaces: 1 },
    others: ['Gaat', 'u'],
    note: 'Der Befehl ist nur der Verbstamm, ohne Pronomen: *Ga rechtdoor*, für *u* und *je* gleich.',
  },
  {
    id: 'links-af',
    german: 'Biegen Sie links ab.',
    accept: [words('Sla links af')],
    typed: ['Sla linksaf', 'Ga links af', 'Ga linksaf'],
    dutch: 'Sla links af.',
    germanWord: { word: 'ab', replaces: 2 },
    others: ['Slaat', 'rechts'],
    note: '*afslaan* ist «abbiegen»: Der Befehl ist der Stamm *sla*, und *af* geht ans Ende.',
  },
  {
    id: 'rechts-af',
    german: 'Biegen Sie rechts ab.',
    accept: [words('Sla rechts af')],
    typed: ['Sla rechtsaf', 'Ga rechts af', 'Ga rechtsaf'],
    dutch: 'Sla rechts af.',
    germanWord: { word: 'ab', replaces: 2 },
    others: ['Slaat', 'links'],
    note: 'Wie im Deutschen «Biegen Sie … ab»: *af* steht am Ende, *sla* bleibt ohne «t».',
  },
  {
    id: 'eerste-straat',
    german: 'Nehmen Sie die erste Strasse links.',
    accept: [words('Neem de eerste straat links')],
    typed: ['Neemt u de eerste straat links', 'Neem de eerste straat linksaf'],
    dutch: 'Neem de eerste straat links.',
    germanWord: { word: 'Strasse', replaces: 3 },
    others: ['Neemt', 'rechts'],
    note: 'Der Befehl *Neem* ist der Stamm von *nemen*; «erste» heisst *eerste*.',
  },
  {
    id: 'naast-kerk',
    german: 'Es ist neben der Kirche.',
    accept: [words('Het is naast de kerk')],
    dutch: 'Het is naast de kerk.',
    germanWord: { word: 'neben', replaces: 2 },
    others: ['tegenover', 'Kirche'],
    note: '«neben» heisst *naast*; die Kirche ist *de kerk*.',
  },
  {
    id: 'tegenover-station',
    german: 'Es ist gegenüber vom Bahnhof.',
    accept: [words('Het is tegenover het station')],
    dutch: 'Het is tegenover het station.',
    germanWord: { word: 'gegenüber', replaces: 2 },
    others: ['de', 'van'],
    note: '*tegenover* steht vor dem Nomen, ohne «von»: *tegenover het station*.',
  },
  {
    id: 'bij-park',
    german: 'Es ist beim Park.',
    accept: [words('Het is bij het park')],
    dutch: 'Het is bij het park.',
    germanWord: { word: 'beim', replaces: 2 },
    others: ['de', 'naast'],
    note: '«bei» heisst *bij*; der Park ist ein *het*-Wort: *bij het park*.',
  },
  {
    id: 'niet-ver',
    german: 'Es ist nicht weit.',
    accept: [words('Het is niet ver')],
    dutch: 'Het is niet ver.',
    germanWord: { word: 'weit', replaces: 3 },
    others: ['geen', 'wijd'],
    note: '«weit» (eine Strecke) heisst *ver*; *wijd* ist «breit, weit» bei Kleidern.',
  },
  {
    id: 'is-het-ver',
    german: 'Ist es weit?',
    accept: [words('Is het ver')],
    dutch: 'Is het ver?',
    germanWord: { word: 'es', replaces: 1 },
    others: ['Ist', 'wijd'],
    note: 'In der Frage steht das Verb vorne, wie im Deutschen: *Is het ver?*',
  },
  {
    id: 'vijf-minuten',
    german: 'Es sind fünf Minuten zu Fuss.',
    accept: [words('Het is vijf minuten lopen')],
    typed: ['Het is vijf minuutjes lopen'],
    dutch: 'Het is vijf minuten lopen.',
    germanWord: { word: 'fünf', replaces: 2 },
    others: ['rennen', 'zijn'],
    note: '*lopen* heisst zu Fuss gehen, nicht rennen; man sagt *het is* wie «es ist».',
  },
  // Shopping
  {
    id: 'wat-kost',
    german: 'Was kostet das?',
    accept: [words('Wat kost dit')],
    typed: ['Wat kost dat'],
    dutch: 'Wat kost dit?',
    germanWord: { word: 'Was', replaces: 0 },
    others: ['kosten', 'die'],
    note: '«Was» heisst *wat*; nach *dit* steht der Verbstamm *kost* ohne «-et».',
  },
  {
    id: 'kosten-appels',
    german: 'Was kosten die Äpfel?',
    accept: [words('Wat kosten de appels')],
    typed: ['Hoeveel kosten de appels'],
    dutch: 'Wat kosten de appels?',
    germanWord: { word: 'Äpfel', replaces: 3 },
    others: ['kost', 'het'],
    note: 'Bei mehreren Dingen steht die Mehrzahl *kosten*; die Mehrzahl hat immer *de*.',
  },
  {
    id: 'te-duur',
    german: 'Das ist zu teuer.',
    accept: [words('Dat is te duur')],
    typed: ['Het is te duur', 'Dit is te duur'],
    dutch: 'Dat is te duur.',
    germanWord: { word: 'zu', replaces: 2 },
    others: ['goedkoop', 'teuer'],
    note: '«zu» vor einem Adjektiv heisst *te*: *te duur*.',
  },
  {
    id: 'goedkoop',
    german: 'Das ist günstig.',
    accept: [words('Dat is goedkoop')],
    typed: ['Het is goedkoop', 'Dit is goedkoop'],
    dutch: 'Dat is goedkoop.',
    germanWord: { word: 'günstig', replaces: 2 },
    others: ['duur', 'goed'],
    note: '*goedkoop* ist wörtlich «gut-Kauf»: günstig, billig.',
  },
  {
    id: 'kijk-alleen',
    german: 'Ich schaue nur kurz.',
    accept: [words('Ik kijk alleen even')],
    typed: ['Ik kijk alleen even rond', 'Ik kijk even rond', 'Ik kijk alleen maar even'],
    dutch: 'Ik kijk alleen even.',
    germanWord: { word: 'nur', replaces: 2 },
    others: ['kijkt', 'kort'],
    note: '«nur» heisst *alleen*, «kurz» hier *even*; so sagt man im Laden, dass man nur schaut.',
  },
  {
    id: 'neem-deze',
    german: 'Ich nehme diese.',
    accept: [words('Ik neem deze')],
    typed: ['Ik neem die', 'Ik neem dit'],
    dutch: 'Ik neem deze.',
    germanWord: { word: 'diese', replaces: 2 },
    others: ['neemt', 'nemen'],
    note: 'Nach *ik* steht der Stamm: *nemen* → *ik neem*. «diese» heisst *deze*.',
  },
  {
    id: 'in-blauw',
    german: 'Haben Sie das auch in Blau?',
    accept: [words('Heeft u dit ook in het blauw')],
    typed: [
      'Hebt u dit ook in het blauw',
      'Heeft u dit ook in blauw',
      'Hebt u dit ook in blauw',
      'Heeft u dat ook in het blauw',
    ],
    dutch: 'Heeft u dit ook in het blauw?',
    germanWord: { word: 'auch', replaces: 3 },
    others: ['je', 'de'],
    note: 'Mit *u* steht *heeft u* (auch *hebt u*); eine Farbe hat *het*: *in het blauw*.',
  },
  {
    id: 'kleinere-maat',
    german: 'Haben Sie eine kleinere Grösse?',
    accept: [words('Heeft u een kleinere maat')],
    typed: ['Hebt u een kleinere maat'],
    dutch: 'Heeft u een kleinere maat?',
    germanWord: { word: 'eine', replaces: 2 },
    others: ['je', 'kleiner'],
    note: 'Die Kleidergrösse heisst *de maat*; mit *u* fragt man *Heeft u …?*',
  },
  {
    id: 'pin-betalen',
    german: 'Kann ich mit Karte zahlen?',
    accept: [words('Kan ik met de pin betalen')],
    typed: [
      'Kan ik pinnen',
      'Kan ik met de kaart betalen',
      'Kan ik met kaart betalen',
      'Kan ik met de pinpas betalen',
    ],
    dutch: 'Kan ik met de pin betalen?',
    germanWord: { word: 'Kann', replaces: 0 },
    others: ['tellen', 'het'],
    note: '«zahlen» heisst *betalen*, und mit der Karte zahlen ist *met de pin betalen* oder kurz *pinnen*.',
  },
  {
    id: 'wisselgeld',
    german: 'Haben Sie Kleingeld?',
    accept: [words('Heeft u wisselgeld')],
    typed: ['Hebt u wisselgeld', 'Heeft u kleingeld', 'Hebt u kleingeld'],
    dutch: 'Heeft u wisselgeld?',
    germanWord: { word: 'Sie', replaces: 1 },
    others: ['je', 'geld'],
    note: 'Das Geld zum Herausgeben heisst *wisselgeld*; mit *u* steht *heeft*.',
  },
  {
    id: 'winkel-open',
    german: 'Ist der Laden offen?',
    accept: [words('Is de winkel open')],
    dutch: 'Is de winkel open?',
    germanWord: { word: 'Laden', replaces: 2 },
    others: ['het', 'dicht'],
    note: 'Der Laden ist *de winkel*; «offen» heisst *open*, «zu» heisst *dicht*.',
  },
  {
    id: 'winkel-dicht',
    german: 'Wann schliesst der Laden?',
    accept: [words('Hoe laat gaat de winkel dicht')],
    typed: ['Hoe laat sluit de winkel', 'Wanneer gaat de winkel dicht', 'Wanneer sluit de winkel'],
    dutch: 'Hoe laat gaat de winkel dicht?',
    germanWord: { word: 'Laden', replaces: 4 },
    others: ['gaan', 'het'],
    note: '*dichtgaan* ist trennbar wie «zumachen»: *gaat … dicht*, und *dicht* steht am Ende.',
  },
  {
    id: 'bon',
    german: 'Möchten Sie den Kassenzettel?',
    accept: [words('Wilt u de bon'), words('Wil u de bon')],
    typed: ['Wilt u de kassabon', 'Wilt u het bonnetje'],
    dutch: 'Wilt u de bon?',
    germanWord: { word: 'Sie', replaces: 1 },
    others: ['je', 'het'],
    note: 'Mit *u* sagt man meist *wilt u*; der Kassenzettel heisst kurz *de bon*.',
  },
]

export function sentenceById(id: string): Sentence {
  const s = SENTENCES.find((x) => x.id === id)
  if (!s) throw new Error(`unknown sentence ${id}`)
  return s
}

/** Number of words of the usual sentence. */
export const length = (s: Sentence) => s.accept[0]!.length
