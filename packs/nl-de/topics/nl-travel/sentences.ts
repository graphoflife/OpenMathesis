/**
 * The sentences of nl.travel.phrases (theory.md section 1.2): curated set
 * phrases for the station, the hotel and the weather. Each with the accepted
 * word orders for tiles, further typed variants, the German word a student
 * reaches for (`german-order`), the distractors of section 6 and the data the
 * mistake rules need. Netherlands Dutch; unreviewed by a native speaker.
 */

export type Group = 'weather' | 'station' | 'hotel' | 'wish'

export interface Sentence {
  readonly id: string
  readonly group: Group
  /** The German sentence the student translates (Swiss form). */
  readonly german: string
  /** Accepted word sequences for tiles, the usual one first. Case does not count. */
  readonly accept: readonly (readonly string[])[]
  /** Further sentences accepted when typed (*alstublieft*, *hebt u*); punctuation is free. */
  readonly typed?: readonly string[]
  /** The full Dutch sentence with its punctuation, for the solution. */
  readonly dutch: string
  /** The German word a student may put in, and the word of `accept[0]` it replaces. */
  readonly germanWord: { readonly word: string; readonly replaces: number }
  /** More distractors: wrong forms and look-alikes (*heeft*, *een*, *moeten*). */
  readonly others: readonly string[]
  /** The infinitive at the end moved forward as in English (`german-order`), if the sentence has a modal. */
  readonly infinitiveForward?: string
  /** The sentence's infinitive and its stem (`modal-form`: *overstappen* → *overstap*). */
  readonly stem?: readonly [string, string]
  /** One sentence on what to notice (German, Dutch words in `*…*`), the first step of the solution. */
  readonly note: string
}

const words = (s: string) => s.split(' ')

/** The modal verbs of nl.modals in the *ik* form, with their infinitive (`modal-form`). */
export const MODALS: Readonly<Record<string, string>> = {
  moet: 'moeten',
  kan: 'kunnen',
  wil: 'willen',
  mag: 'mogen',
}

export const SENTENCES: readonly Sentence[] = [
  // Weather
  {
    id: 'regent',
    group: 'weather',
    german: 'Es regnet.',
    accept: [words('Het regent')],
    dutch: 'Het regent.',
    germanWord: { word: 'regnet', replaces: 1 },
    others: ['regen', 'is'],
    note: 'Wie «es» im Deutschen steht beim Wetter *het*: *Het regent.*',
  },
  {
    id: 'sneeuwt',
    group: 'weather',
    german: 'Es schneit.',
    accept: [words('Het sneeuwt')],
    dutch: 'Het sneeuwt.',
    germanWord: { word: 'schneit', replaces: 1 },
    others: ['sneeuw', 'is'],
    note: '*de sneeuw* ist der Schnee, *het sneeuwt* heisst «es schneit».',
  },
  {
    id: 'waait',
    group: 'weather',
    german: 'Es windet stark.',
    accept: [words('Het waait hard')],
    dutch: 'Het waait hard.',
    germanWord: { word: 'windet', replaces: 1 },
    others: ['wind', 'is'],
    note: 'Für den Wind sagt man *het waait*, und «stark» heisst hier *hard*.',
  },
  {
    id: 'zon',
    group: 'weather',
    german: 'Die Sonne scheint.',
    accept: [words('De zon schijnt')],
    dutch: 'De zon schijnt.',
    germanWord: { word: 'Sonne', replaces: 1 },
    others: ['het', 'schijn'],
    note: '*de zon* hat *de*; «scheinen» heisst *schijnen*, mit *ij* für den ei-Laut.',
  },
  {
    id: 'warm',
    group: 'weather',
    german: 'Es ist warm.',
    accept: [words('Het is warm')],
    dutch: 'Het is warm.',
    germanWord: { word: 'ist', replaces: 1 },
    others: ['heeft', 'een'],
    note: 'Beim Wetter heisst «es» *het* und «ist» *is*, das Adjektiv bleibt wie im Deutschen.',
  },
  {
    id: 'koud',
    group: 'weather',
    german: 'Es ist kalt.',
    accept: [words('Het is koud')],
    dutch: 'Het is koud.',
    germanWord: { word: 'kalt', replaces: 2 },
    others: ['heeft', 'een'],
    note: '«kalt» heisst *koud*: Aus «al» wird oft *ou*, wie bei *oud* (alt).',
  },
  {
    id: 'mooi-weer',
    group: 'weather',
    german: 'Es ist schönes Wetter.',
    accept: [words('Het is mooi weer')],
    dutch: 'Het is mooi weer.',
    germanWord: { word: 'schönes', replaces: 2 },
    others: ['een', 'mooie'],
    note: 'Wie im Deutschen ohne Artikel, und vor dem *het*-Wort *weer* bekommt das Adjektiv kein «e».',
  },
  {
    id: 'slecht-weer',
    group: 'weather',
    german: 'Es ist schlechtes Wetter.',
    accept: [words('Het is slecht weer')],
    dutch: 'Het is slecht weer.',
    germanWord: { word: 'schlechtes', replaces: 2 },
    others: ['een', 'slechte'],
    note: '«schlecht» heisst *slecht*, ohne Artikel und ohne Endung vor *weer*.',
  },
  {
    id: 'graden',
    group: 'weather',
    german: 'Es hat zwanzig Grad.',
    accept: [words('Het is twintig graden')],
    typed: ['Het is 20 graden'],
    dutch: 'Het is twintig graden.',
    germanWord: { word: 'Grad', replaces: 3 },
    others: ['heeft', 'graad'],
    note: 'Für die Temperatur sagt man *het is*, nicht «es hat»; die Mehrzahl von *graad* ist *graden*.',
  },
  {
    id: 'weer-vandaag',
    group: 'weather',
    german: 'Wie ist das Wetter heute?',
    accept: [words('Hoe is het weer vandaag'), words('Hoe is vandaag het weer')],
    dutch: 'Hoe is het weer vandaag?',
    germanWord: { word: 'Wetter', replaces: 3 },
    others: ['de', 'heeft'],
    note: '«wie» heisst *hoe*, «heute» *vandaag*; *het weer* ist ein *het*-Wort.',
  },
  {
    id: 'morgen-regenen',
    group: 'weather',
    german: 'Morgen kann es regnen.',
    accept: [words('Morgen kan het regenen')],
    dutch: 'Morgen kan het regenen.',
    germanWord: { word: 'regnen', replaces: 3 },
    others: ['kunnen', 'regent'],
    stem: ['regenen', 'regen'],
    note: 'Nach *kan* steht der Infinitiv am Ende, wie im Deutschen: *Morgen kan het regenen.*',
  },
  // Station
  {
    id: 'kaartje',
    group: 'station',
    german: 'Ein Billett nach Amsterdam, bitte.',
    accept: [words('Een kaartje naar Amsterdam alsjeblieft')],
    typed: [
      'Een kaartje naar Amsterdam, alstublieft',
      'Een kaartje naar Amsterdam alstublieft',
      'Een ticket naar Amsterdam, alsjeblieft',
    ],
    dutch: 'Een kaartje naar Amsterdam, alsjeblieft.',
    germanWord: { word: 'Billett', replaces: 1 },
    others: ['nach', 'kaart'],
    note: 'Das Billett ist *het kaartje*; «nach» heisst *naar*.',
  },
  {
    id: 'enkele-reis',
    group: 'station',
    german: 'Einfach oder retour?',
    accept: [words('Enkele reis of retour')],
    typed: ['Enkele reis of retourtje'],
    dutch: 'Enkele reis of retour?',
    germanWord: { word: 'einfach', replaces: 0 },
    others: ['en', 'reizen'],
    note: '«einfach» heisst *enkele reis*, «retour» ist *retour* wie in der Schweiz.',
  },
  {
    id: 'retour',
    group: 'station',
    german: 'Hin und zurück nach Utrecht, bitte.',
    accept: [words('Een retour naar Utrecht alsjeblieft')],
    typed: [
      'Een retour naar Utrecht, alstublieft',
      'Een retour naar Utrecht alstublieft',
      'Een retourtje naar Utrecht, alsjeblieft',
      'Een retourtje Utrecht, alsjeblieft',
    ],
    dutch: 'Een retour naar Utrecht, alsjeblieft.',
    germanWord: { word: 'nach', replaces: 2 },
    others: ['enkele', 'reis'],
    note: '«hin und zurück» ist *een retour*, «einfach» wäre *een enkele reis*.',
  },
  {
    id: 'vertrekt',
    group: 'station',
    german: 'Wann fährt der Zug nach Rotterdam?',
    accept: [words('Hoe laat vertrekt de trein naar Rotterdam')],
    typed: ['Wanneer vertrekt de trein naar Rotterdam', 'Hoe laat gaat de trein naar Rotterdam'],
    dutch: 'Hoe laat vertrekt de trein naar Rotterdam?',
    germanWord: { word: 'Zug', replaces: 4 },
    others: ['vertrek', 'het'],
    note: 'Nach der Uhrzeit fragt *hoe laat*; «abfahren» heisst *vertrekken*.',
  },
  {
    id: 'spoor',
    group: 'station',
    german: 'Von welchem Gleis fährt der Zug?',
    accept: [words('Van welk spoor vertrekt de trein')],
    typed: ['Van welk perron vertrekt de trein'],
    dutch: 'Van welk spoor vertrekt de trein?',
    germanWord: { word: 'Gleis', replaces: 2 },
    others: ['welke', 'het'],
    note: 'Das Gleis ist *het spoor*; vor einem *het*-Wort heisst es *welk*, nicht *welke*.',
  },
  {
    id: 'vertraging',
    group: 'station',
    german: 'Der Zug hat Verspätung.',
    accept: [words('De trein heeft vertraging')],
    dutch: 'De trein heeft vertraging.',
    germanWord: { word: 'hat', replaces: 2 },
    others: ['is', 'het'],
    note: '«hat» heisst *heeft*, «die Verspätung» *de vertraging*.',
  },
  {
    id: 'overstappen-utrecht',
    group: 'station',
    german: 'Ich muss in Utrecht umsteigen.',
    accept: [words('Ik moet in Utrecht overstappen'), words('Ik moet overstappen in Utrecht')],
    dutch: 'Ik moet in Utrecht overstappen.',
    germanWord: { word: 'umsteigen', replaces: 4 },
    others: ['moeten', 'overstap'],
    stem: ['overstappen', 'overstap'],
    note: '«umsteigen» heisst *overstappen*; nach *moet* steht der Infinitiv mit *-en*.',
  },
  {
    id: 'waar-overstappen',
    group: 'station',
    german: 'Wo muss ich umsteigen?',
    accept: [words('Waar moet ik overstappen')],
    dutch: 'Waar moet ik overstappen?',
    germanWord: { word: 'umsteigen', replaces: 3 },
    others: ['moeten', 'overstap'],
    stem: ['overstappen', 'overstap'],
    note: '«wo» heisst *waar*; der Infinitiv *overstappen* steht am Ende.',
  },
  {
    id: 'kaartje-kopen',
    group: 'station',
    german: 'Kann ich hier ein Billett kaufen?',
    accept: [words('Kan ik hier een kaartje kopen')],
    dutch: 'Kan ik hier een kaartje kopen?',
    germanWord: { word: 'kaufen', replaces: 5 },
    others: ['kunnen', 'koop'],
    infinitiveForward: 'Kan ik hier kopen een kaartje',
    stem: ['kopen', 'koop'],
    note: 'Wie im Deutschen steht der Infinitiv *kopen* am Ende; *ik kan*, nicht *ik kunnen*.',
  },
  {
    id: 'paspoort',
    group: 'station',
    german: 'Darf ich Ihren Pass sehen?',
    accept: [words('Mag ik uw paspoort zien')],
    dutch: 'Mag ik uw paspoort zien?',
    germanWord: { word: 'Pass', replaces: 3 },
    others: ['mogen', 'zie'],
    infinitiveForward: 'Mag ik zien uw paspoort',
    stem: ['zien', 'zie'],
    note: '«Ihr» zu *u* ist *uw*; «darf ich» heisst *mag ik*, und *zien* steht am Ende.',
  },
  // Hotel
  {
    id: 'reserveren',
    group: 'hotel',
    german: 'Ich möchte gern ein Zimmer reservieren.',
    accept: [words('Ik wil graag een kamer reserveren')],
    typed: ['Ik wil graag een kamer boeken'],
    dutch: 'Ik wil graag een kamer reserveren.',
    germanWord: { word: 'Zimmer', replaces: 4 },
    others: ['willen', 'reserveer'],
    infinitiveForward: 'Ik wil graag reserveren een kamer',
    stem: ['reserveren', 'reserveer'],
    note: '*Ik wil graag …* ist «Ich möchte gern …»; der Infinitiv steht am Ende.',
  },
  {
    id: 'kamer-vrij',
    group: 'hotel',
    german: 'Haben Sie ein Zimmer frei?',
    accept: [words('Heeft u een kamer vrij')],
    typed: ['Hebt u een kamer vrij', 'Heeft u nog een kamer vrij', 'Hebt u nog een kamer vrij'],
    dutch: 'Heeft u een kamer vrij?',
    germanWord: { word: 'frei', replaces: 4 },
    others: ['heb', 'je'],
    note: '«frei» heisst *vrij*; mit *u* sagt man *heeft u* oder *hebt u*.',
  },
  {
    id: 'douche',
    group: 'hotel',
    german: 'Ich möchte ein Zimmer mit Dusche.',
    accept: [words('Ik wil een kamer met douche')],
    typed: ['Ik wil graag een kamer met douche', 'Ik wil een kamer met een douche'],
    dutch: 'Ik wil een kamer met douche.',
    germanWord: { word: 'Dusche', replaces: 5 },
    others: ['willen', 'mit'],
    note: '«mit» heisst *met*, die Dusche *de douche* wie im Französischen.',
  },
  {
    id: 'ontbijt',
    group: 'hotel',
    german: 'Wann gibt es Frühstück?',
    accept: [words('Hoe laat is het ontbijt')],
    typed: ['Hoe laat is ontbijt', 'Wanneer is het ontbijt'],
    dutch: 'Hoe laat is het ontbijt?',
    germanWord: { word: 'Frühstück', replaces: 4 },
    others: ['de', 'heeft'],
    note: 'Wörtlich «Um wie viel Uhr ist das Frühstück?»: *hoe laat is het ontbijt*.',
  },
  {
    id: 'nachten',
    group: 'hotel',
    german: 'Ich bleibe drei Nächte.',
    accept: [words('Ik blijf drie nachten')],
    dutch: 'Ik blijf drie nachten.',
    germanWord: { word: 'Nächte', replaces: 3 },
    others: ['nacht', 'blijven'],
    note: 'Nach *ik* steht der Verbstamm: *blijven* → *ik blijf*; die Mehrzahl von *nacht* ist *nachten*.',
  },
  {
    id: 'koffer',
    group: 'hotel',
    german: 'Wo kann ich den Koffer lassen?',
    accept: [words('Waar kan ik de koffer laten')],
    typed: ['Waar kan ik mijn koffer laten', 'Waar kan ik de koffer achterlaten'],
    dutch: 'Waar kan ik de koffer laten?',
    germanWord: { word: 'lassen', replaces: 5 },
    others: ['kunnen', 'laat'],
    infinitiveForward: 'Waar kan ik laten de koffer',
    stem: ['laten', 'laat'],
    note: '«lassen» heisst *laten*; nach *kan* steht der Infinitiv am Ende.',
  },
  {
    id: 'strand',
    group: 'hotel',
    german: 'Wo ist der Strand?',
    accept: [words('Waar is het strand')],
    dutch: 'Waar is het strand?',
    germanWord: { word: 'der', replaces: 2 },
    others: ['de', 'zijn'],
    note: 'Im Deutschen «der Strand», auf Niederländisch *het strand*.',
  },
  {
    id: 'paraplu',
    group: 'hotel',
    german: 'Ich muss einen Regenschirm kaufen.',
    accept: [words('Ik moet een paraplu kopen')],
    dutch: 'Ik moet een paraplu kopen.',
    germanWord: { word: 'Regenschirm', replaces: 3 },
    others: ['moeten', 'koop'],
    infinitiveForward: 'Ik moet kopen een paraplu',
    stem: ['kopen', 'koop'],
    note: 'Wie im Deutschen: *moet* an zweiter Stelle, *kopen* am Ende.',
  },
  // Wishes
  {
    id: 'goede-reis',
    group: 'wish',
    german: 'Gute Reise!',
    accept: [words('Goede reis')],
    typed: ['Goeie reis', 'Prettige reis'],
    dutch: 'Goede reis!',
    germanWord: { word: 'Gute', replaces: 0 },
    others: ['goed', 'reizen'],
    note: 'Vor *de reis* bekommt *goed* ein «e»: *goede reis*.',
  },
  {
    id: 'fijne-vakantie',
    group: 'wish',
    german: 'Schöne Ferien!',
    accept: [words('Fijne vakantie')],
    typed: ['Prettige vakantie', 'Fijne vakantie gewenst'],
    dutch: 'Fijne vakantie!',
    germanWord: { word: 'Ferien', replaces: 1 },
    others: ['fijn', 'vakanties'],
    note: 'Die Ferien sind auf Niederländisch Einzahl: *de vakantie*.',
  },
]

export function sentenceById(id: string): Sentence {
  const s = SENTENCES.find((x) => x.id === id)
  if (!s) throw new Error(`unknown sentence ${id}`)
  return s
}

/** Number of words of the usual sentence. */
export const length = (s: Sentence) => s.accept[0]!.length

/** True if the sentence has a modal verb of nl.modals. */
export const hasModal = (s: Sentence) => s.accept[0]!.some((w) => w.toLowerCase() in MODALS)
