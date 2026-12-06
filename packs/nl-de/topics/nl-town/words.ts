/**
 * The words of nl.town (theory.md section 1.1): places in a town, traffic and
 * shopping, each with its article, German gloss (Swiss where it differs),
 * picture where the set has one, and the known slips of section 6. One list
 * for the deck (words with a picture) and the typing skill (all words).
 * Netherlands Dutch; unreviewed by a native speaker (gate in PLAN.md phase 15).
 */
import { inLanguage } from '@openmathesis/pack-sdk'

/** The voice and language of the pack's Dutch words. */
export const NL = 'nl-NL'

/** The articles of Dutch: a noun takes `de` or `het`. */
export const ARTICLES = ['de', 'het'] as const
export type Article = (typeof ARTICLES)[number]

export interface TownWord {
  /** Stable id: the fact key and the card id's last part. */
  readonly id: string
  readonly article: Article
  readonly noun: string
  /**
   * German with its article; the first one is the prompt, a second word in
   * brackets. For `germanGender` words the first one is the misleading one.
   */
  readonly german: string
  /** Level in the theory note: 1 common, 2 less common. */
  readonly level: 1 | 2
  /** Looks like its German relative (section 3: asked first). */
  readonly lookAlike: boolean
  /** Picture name from the picture set; none for gloss-only words. */
  readonly picture?: string
  /** One German sentence for the card and the solution (Dutch words in `*…*`). */
  readonly fact: string
  /** Further accepted answers with article (*het verkeerslicht* beside *het stoplicht*). */
  readonly also?: readonly string[]
  /** German class differs from Dutch: the article German suggests (`german-gender`). */
  readonly germanGender?: boolean
  /** The noun in German spelling (`german-spelling`), bare. */
  readonly spelling?: readonly string[]
}

export const TOWN_WORDS: readonly TownWord[] = [
  // Level 1
  {
    id: 'stad',
    article: 'de',
    noun: 'stad',
    german: 'die Stadt',
    level: 1,
    lookAlike: true,
    picture: 'city',
    fact: 'Aus «dt» wird «d», und die Mehrzahl heisst *steden*.',
    spelling: ['stadt'],
  },
  {
    id: 'dorp',
    article: 'het',
    noun: 'dorp',
    german: 'das Dorf',
    level: 1,
    lookAlike: true,
    picture: 'village',
    fact: 'Nach «r» wird aus «f» oft ein «p», so wird das Dorf zu *dorp*.',
    spelling: ['dorf'],
  },
  {
    id: 'straat',
    article: 'de',
    noun: 'straat',
    german: 'die Strasse',
    level: 1,
    lookAlike: true,
    fact: 'Deutsches «ss» ist oft ein «t», wie bei Wasser und *water*.',
    spelling: ['strasse'],
  },
  {
    id: 'winkel',
    article: 'de',
    noun: 'winkel',
    german: 'das Geschäft (der Laden)',
    level: 1,
    lookAlike: false,
    picture: 'shop',
    fact: '*winkel* ist der Laden und nicht der Winkel, der heisst *hoek*.',
    germanGender: true,
  },
  {
    id: 'supermarkt',
    article: 'de',
    noun: 'supermarkt',
    german: 'der Supermarkt',
    level: 1,
    lookAlike: true,
    picture: 'department-store',
    fact: 'Gleich geschrieben wie im Deutschen, mit *de*.',
  },
  {
    id: 'markt',
    article: 'de',
    noun: 'markt',
    german: 'der Markt',
    level: 1,
    lookAlike: true,
    fact: 'Viele Städte haben einmal pro Woche *de markt*, oft am Samstag.',
  },
  {
    id: 'station',
    article: 'het',
    noun: 'station',
    german: 'der Bahnhof',
    level: 1,
    lookAlike: false,
    picture: 'station',
    fact: 'Der Hauptbahnhof heisst oft *Centraal*, etwa *Utrecht Centraal*.',
    germanGender: true,
  },
  {
    id: 'bus',
    article: 'de',
    noun: 'bus',
    german: 'der Bus',
    level: 1,
    lookAlike: true,
    picture: 'bus',
    fact: 'Die Mehrzahl heisst *bussen*, mit doppeltem s.',
  },
  {
    id: 'tram',
    article: 'de',
    noun: 'tram',
    german: 'das Tram (die Strassenbahn)',
    level: 1,
    lookAlike: true,
    picture: 'tram',
    fact: 'In Amsterdam, Den Haag und Rotterdam fährt *de tram*.',
  },
  {
    id: 'auto',
    article: 'de',
    noun: 'auto',
    german: 'das Auto',
    level: 1,
    lookAlike: true,
    picture: 'car',
    fact: 'Das Auto ist ein *de*-Wort, in der Mehrzahl heisst es *auto’s*.',
    germanGender: true,
  },
  {
    id: 'brug',
    article: 'de',
    noun: 'brug',
    german: 'die Brücke',
    level: 1,
    lookAlike: true,
    picture: 'bridge',
    fact: 'Aus «ck» wird «g» und aus «ü» ein «u», so wird die Brücke zu *brug*.',
    spelling: ['brücke'],
  },
  {
    id: 'kerk',
    article: 'de',
    noun: 'kerk',
    german: 'die Kirche',
    level: 1,
    lookAlike: true,
    picture: 'church',
    fact: 'Wo das Deutsche «ch» hat, steht hier oft «k», so wird die Kirche zu *kerk*.',
    spelling: ['kirche'],
  },
  {
    id: 'ziekenhuis',
    article: 'het',
    noun: 'ziekenhuis',
    german: 'das Spital (das Krankenhaus)',
    level: 1,
    lookAlike: false,
    picture: 'hospital',
    fact: 'Wörtlich «Krankenhaus», denn *ziek* heisst krank und *huis* heisst Haus.',
    spelling: ['ziekenhaus'],
  },
  {
    id: 'hotel',
    article: 'het',
    noun: 'hotel',
    german: 'das Hotel',
    level: 1,
    lookAlike: true,
    picture: 'hotel',
    fact: 'Gleich wie im Deutschen, auch der Artikel.',
  },
  {
    id: 'postkantoor',
    article: 'het',
    noun: 'postkantoor',
    german: 'die Post',
    level: 1,
    lookAlike: false,
    picture: 'post-office',
    fact: 'Wörtlich «Postbüro», und weil *het kantoor* neutral ist, heisst es *het postkantoor*.',
    germanGender: true,
  },
  {
    id: 'plein',
    article: 'het',
    noun: 'plein',
    german: 'der Platz',
    level: 1,
    lookAlike: false,
    fact: 'Ein Platz in der Stadt ist *een plein*, etwa *het Domplein* in Utrecht.',
    germanGender: true,
  },
  {
    id: 'park',
    article: 'het',
    noun: 'park',
    german: 'der Park',
    level: 1,
    lookAlike: true,
    picture: 'tree',
    fact: 'Gleich geschrieben wie im Deutschen, aber mit *het*, wie *het Vondelpark* in Amsterdam.',
    germanGender: true,
  },
  {
    id: 'apotheek',
    article: 'de',
    noun: 'apotheek',
    german: 'die Apotheke',
    level: 1,
    lookAlike: true,
    picture: 'pill',
    fact: 'Kein «e» am Ende, dafür ein langes, doppeltes «ee».',
    spelling: ['apotheke'],
  },
  {
    id: 'bibliotheek',
    article: 'de',
    noun: 'bibliotheek',
    german: 'die Bibliothek',
    level: 1,
    lookAlike: true,
    picture: 'books',
    fact: 'Das lange e wird doppelt geschrieben, also *bibliotheek*.',
    spelling: ['bibliothek'],
  },
  {
    id: 'bioscoop',
    article: 'de',
    noun: 'bioscoop',
    german: 'das Kino',
    level: 1,
    lookAlike: false,
    picture: 'clapper',
    fact: 'Das Kino heisst *de bioscoop*, der Film darin *de film*.',
    germanGender: true,
  },
  {
    id: 'restaurant',
    article: 'het',
    noun: 'restaurant',
    german: 'das Restaurant',
    level: 1,
    lookAlike: true,
    fact: 'Gleich wie im Deutschen, auch mit *het*.',
  },
  {
    id: 'hoek',
    article: 'de',
    noun: 'hoek',
    german: 'die Ecke',
    level: 1,
    lookAlike: false,
    fact: '*Om de hoek* heisst «um die Ecke», also ganz in der Nähe.',
  },
  {
    id: 'stoplicht',
    article: 'het',
    noun: 'stoplicht',
    german: 'die Ampel',
    level: 1,
    lookAlike: false,
    picture: 'traffic-light',
    fact: 'Wörtlich «Stopplicht», man sagt auch *het verkeerslicht*.',
    also: ['het verkeerslicht'],
    germanGender: true,
  },
  {
    id: 'geld',
    article: 'het',
    noun: 'geld',
    german: 'das Geld',
    level: 1,
    lookAlike: true,
    picture: 'money-bag',
    fact: 'Gleich wie im Deutschen, und das Wechselgeld heisst *het wisselgeld*.',
  },
  {
    id: 'prijs',
    article: 'de',
    noun: 'prijs',
    german: 'der Preis',
    level: 1,
    lookAlike: true,
    picture: 'label',
    fact: 'Das *ij* klingt wie «ei», und *prijs* ist auch der Preis bei einem Wettbewerb.',
    spelling: ['preis'],
  },
  {
    id: 'kassa',
    article: 'de',
    noun: 'kassa',
    german: 'die Kasse',
    level: 1,
    lookAlike: true,
    fact: 'An *de kassa* bezahlt man, die Mehrzahl heisst *kassa’s*.',
    spelling: ['kasse'],
  },
  {
    id: 'cadeau',
    article: 'het',
    noun: 'cadeau',
    german: 'das Geschenk',
    level: 1,
    lookAlike: false,
    picture: 'gift',
    fact: 'Aus dem Französischen, wie das Schweizer «Cadeau».',
  },
  {
    id: 'winkelwagen',
    article: 'de',
    noun: 'winkelwagen',
    german: 'der Einkaufswagen',
    level: 1,
    lookAlike: false,
    picture: 'shopping-cart',
    fact: 'Aus *winkel* (Laden) und *wagen* wird der Wagen im Laden.',
  },
  {
    id: 'plattegrond',
    article: 'de',
    noun: 'plattegrond',
    german: 'der Stadtplan',
    level: 1,
    lookAlike: false,
    picture: 'map',
    fact: 'Wörtlich «flacher Grund», gemeint ist der Plan einer Stadt.',
  },
  // Level 2
  {
    id: 'marktplein',
    article: 'het',
    noun: 'marktplein',
    german: 'der Marktplatz',
    level: 2,
    lookAlike: false,
    fact: 'Aus *markt* und *plein* wird der Platz, auf dem der Markt steht.',
    germanGender: true,
  },
  {
    id: 'bushalte',
    article: 'de',
    noun: 'bushalte',
    german: 'die Bushaltestelle',
    level: 2,
    lookAlike: true,
    picture: 'bus-stop',
    fact: '*de halte* ist die Haltestelle, kurz und ohne «-stelle».',
  },
  {
    id: 'cafe',
    article: 'het',
    noun: 'café',
    german: 'das Café',
    level: 2,
    lookAlike: true,
    fact: 'In einem *café* trinkt man Kaffee, aber auch ein Bier.',
  },
  {
    id: 'museum',
    article: 'het',
    noun: 'museum',
    german: 'das Museum',
    level: 2,
    lookAlike: true,
    picture: 'museum',
    fact: 'Gleich wie im Deutschen, und das bekannteste ist *het Rijksmuseum* in Amsterdam.',
  },
  {
    id: 'bank',
    article: 'de',
    noun: 'bank',
    german: 'die Bank (für Geld)',
    level: 2,
    lookAlike: true,
    picture: 'bank',
    fact: '*de bank* ist die Bank für Geld, aber auch das Sofa.',
  },
  {
    id: 'bakker',
    article: 'de',
    noun: 'bakker',
    german: 'die Bäckerei (der Bäcker)',
    level: 2,
    lookAlike: true,
    picture: 'baguette',
    fact: 'Man geht *naar de bakker*, zum Bäcker, und so heisst auch der Laden.',
    also: ['de bakkerij'],
    spelling: ['bäcker'],
  },
  {
    id: 'kapper',
    article: 'de',
    noun: 'kapper',
    german: 'der Coiffeur',
    level: 2,
    lookAlike: false,
    picture: 'haircut',
    fact: 'Zum Coiffeur geht man *naar de kapper*, und Haare schneiden heisst *knippen*.',
  },
  {
    id: 'verkoper',
    article: 'de',
    noun: 'verkoper',
    german: 'der Verkäufer',
    level: 2,
    lookAlike: true,
    fact: '*kopen* heisst kaufen, *verkopen* verkaufen.',
  },
  {
    id: 'klant',
    article: 'de',
    noun: 'klant',
    german: 'der Kunde',
    level: 2,
    lookAlike: false,
    fact: 'Der Kunde und die Kundin heissen beide *de klant*.',
  },
  {
    id: 'euro',
    article: 'de',
    noun: 'euro',
    german: 'der Euro',
    level: 2,
    lookAlike: true,
    picture: 'money',
    fact: 'Bei Preisen bleibt es in der Einzahl, etwa *drie euro vijftig*.',
  },
  {
    id: 'portemonnee',
    article: 'de',
    noun: 'portemonnee',
    german: 'das Portemonnaie',
    level: 2,
    lookAlike: true,
    picture: 'purse',
    fact: 'Gesprochen wie das Portemonnaie, aber mit «ee» geschrieben und mit *de*.',
    germanGender: true,
    spelling: ['portemonnaie'],
  },
  {
    id: 'pinpas',
    article: 'de',
    noun: 'pinpas',
    german: 'die Bankkarte',
    level: 2,
    lookAlike: false,
    picture: 'credit-card',
    fact: 'Mit *de pinpas* bezahlt man fast überall, das heisst *pinnen*.',
  },
  {
    id: 'kassabon',
    article: 'de',
    noun: 'kassabon',
    german: 'der Kassenzettel',
    level: 2,
    lookAlike: false,
    picture: 'receipt',
    fact: 'Kurz sagt man *de bon*, und an der Kasse hört man *Wilt u de bon*.',
    also: ['de bon'],
  },
  {
    id: 'korting',
    article: 'de',
    noun: 'korting',
    german: 'der Rabatt',
    level: 2,
    lookAlike: false,
    fact: '*Tien procent korting* heisst zehn Prozent Rabatt.',
  },
  {
    id: 'verkeer',
    article: 'het',
    noun: 'verkeer',
    german: 'der Verkehr',
    level: 2,
    lookAlike: true,
    fact: 'Wie «Verkehr», aber ohne «h», mit «ee» und mit *het*.',
    germanGender: true,
    spelling: ['verkehr'],
  },
  {
    id: 'stoep',
    article: 'de',
    noun: 'stoep',
    german: 'das Trottoir',
    level: 2,
    lookAlike: false,
    fact: 'Auf *de stoep* geht man zu Fuss, und das «oe» klingt wie «u».',
  },
  {
    id: 'oversteekplaats',
    article: 'de',
    noun: 'oversteekplaats',
    german: 'der Fussgängerstreifen',
    level: 2,
    lookAlike: false,
    picture: 'children-crossing',
    fact: '*oversteken* heisst überqueren, *de plaats* ist der Ort.',
  },
]

/** "het station" */
export const withArticle = (w: Pick<TownWord, 'article' | 'noun'>) => `${w.article} ${w.noun}`

/** The German prompt word without the word in brackets: "das Spital". */
export const germanMain = (w: TownWord) => w.german.replace(/\s*\(.*\)$/, '')

/** Dutch words written `*…*` in a German text, marked for the Dutch voice. */
export const markDutch = (s: string) =>
  s.replace(/\*([^*]+)\*/g, (_, w: string) => inLanguage(NL, w))

/** The same for plain text (a card's fact): Dutch words in guillemets. */
export const quoteDutch = (s: string) => s.replace(/\*([^*]+)\*/g, '«$1»')

export function townWord(id: string): TownWord {
  const w = TOWN_WORDS.find((x) => x.id === id)
  if (!w) throw new Error(`unknown word ${id}`)
  return w
}
