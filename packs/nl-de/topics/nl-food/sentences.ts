/**
 * The sentences of nl.food.phrases (theory.md section 1.2): curated, since
 * ordering and shopping are set phrases. Each with the accepted word orders
 * for tiles, further typed variants, the German word a student reaches for
 * (`german-order`) and more distractors (*wilt*, *niet*, *mag*). Netherlands
 * Dutch; unreviewed by a native speaker.
 */

export interface Sentence {
  readonly id: string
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
  /** More distractors: other forms and false friends. */
  readonly others: readonly string[]
  /** One sentence on what to notice (German, Dutch words in `*…*`), the first step of the solution. */
  readonly note: string
}

const words = (s: string) => s.split(' ')

export const SENTENCES: readonly Sentence[] = [
  {
    id: 'koffie',
    german: 'Einen Kaffee, bitte.',
    accept: [words('Een koffie alsjeblieft')],
    typed: ['Een koffie, alstublieft', 'Een koffie alstublieft'],
    dutch: 'Een koffie, alsjeblieft.',
    germanWord: { word: 'Kaffee', replaces: 1 },
    others: ['de', 'bitte'],
    note: 'Die kürzeste Bestellung: *een* und das Getränk, dann *alsjeblieft*.',
  },
  {
    id: 'thee',
    german: 'Ich möchte gern eine Tasse Tee.',
    accept: [words('Ik wil graag een kop thee')],
    typed: ['Ik wil graag een kopje thee'],
    dutch: 'Ik wil graag een kop thee.',
    germanWord: { word: 'Tee', replaces: 5 },
    others: ['wilt', 'de'],
    note: '*Ik wil graag …* ist die höfliche Bestellung; *graag* macht aus «ich will» ein «ich möchte».',
  },
  {
    id: 'broodje',
    german: 'Darf ich ein Käsebrötli haben?',
    accept: [words('Mag ik een broodje kaas')],
    typed: ['Mag ik een broodje met kaas', 'Mag ik een broodje kaas hebben'],
    dutch: 'Mag ik een broodje kaas?',
    germanWord: { word: 'Käse', replaces: 4 },
    others: ['mogen', 'het'],
    note: '*Mag ik …?* ist «Darf ich …?»; ein Käsebrötli ist *een broodje kaas*, die Füllung kommt nach.',
  },
  {
    id: 'drinken-je',
    german: 'Was möchtest du trinken?',
    accept: [words('Wat wil je drinken')],
    typed: ['Wat wil jij drinken', 'Wat wil je graag drinken'],
    dutch: 'Wat wil je drinken?',
    germanWord: { word: 'trinken', replaces: 3 },
    others: ['wilt', 'wie'],
    note: 'Steht *je* nach dem Verb, hat *wil* kein «t»: *wil je*.',
  },
  {
    id: 'drinken-u',
    german: 'Was möchten Sie trinken?',
    accept: [words('Wat wilt u drinken'), words('Wat wil u drinken')],
    typed: ['Wat wilt u graag drinken'],
    dutch: 'Wat wilt u drinken?',
    germanWord: { word: 'Sie', replaces: 2 },
    others: ['willen', 'je'],
    note: '*u* ist das höfliche «Sie»; man sagt meist *wilt u*, *wil u* ist auch richtig.',
  },
  {
    id: 'soep',
    german: 'Ich nehme die Suppe.',
    accept: [words('Ik neem de soep')],
    dutch: 'Ik neem de soep.',
    germanWord: { word: 'Suppe', replaces: 3 },
    others: ['nemen', 'het'],
    note: 'Nach *ik* steht der Verbstamm: *nemen* → *ik neem*.',
  },
  {
    id: 'ook-thee',
    german: 'Haben Sie auch Tee?',
    accept: [words('Heeft u ook thee')],
    typed: ['Hebt u ook thee'],
    dutch: 'Heeft u ook thee?',
    germanWord: { word: 'auch', replaces: 2 },
    others: ['heb', 'je'],
    note: '«auch» heisst *ook*; mit *u* sagt man *heeft u* oder *hebt u*.',
  },
  {
    id: 'honger',
    german: 'Ich habe Hunger.',
    accept: [words('Ik heb honger')],
    dutch: 'Ik heb honger.',
    germanWord: { word: 'Hunger', replaces: 2 },
    others: ['ben', 'hebben'],
    note: 'Wie im Deutschen mit «haben»: *ik heb honger*.',
  },
  {
    id: 'dorst',
    german: 'Ich habe Durst.',
    accept: [words('Ik heb dorst')],
    dutch: 'Ik heb dorst.',
    germanWord: { word: 'Durst', replaces: 2 },
    others: ['ben', 'heeft'],
    note: 'Das deutsche «u» wird oft zu «o»: Durst, *dorst*.',
  },
  {
    id: 'smaakt',
    german: 'Das schmeckt gut.',
    accept: [words('Dat smaakt lekker'), words('Dat smaakt goed')],
    typed: ['Het smaakt lekker'],
    dutch: 'Dat smaakt lekker.',
    germanWord: { word: 'schmeckt', replaces: 1 },
    others: ['smaken', 'goed'],
    note: '*smaken* ist schmecken; beim Essen sagt man *lekker* statt *goed*.',
  },
  {
    id: 'erg-lekker',
    german: 'Es ist sehr lecker.',
    accept: [words('Het is erg lekker'), words('Het is zeer lekker')],
    typed: ['Het is heel lekker'],
    dutch: 'Het is erg lekker.',
    germanWord: { word: 'sehr', replaces: 2 },
    others: ['zeer', 'was'],
    note: '«sehr» heisst im Alltag *erg* oder *heel*.',
  },
  {
    id: 'smakelijk',
    german: 'En Guete! (Guten Appetit!)',
    accept: [words('Smakelijk eten'), words('Eet smakelijk')],
    dutch: 'Smakelijk eten!',
    germanWord: { word: 'Appetit', replaces: 0 },
    others: ['goed'],
    note: 'Wörtlich «schmackhaft essen»; man sagt es vor dem Essen wie «En Guete».',
  },
  {
    id: 'geen-vis',
    german: 'Ich mag keinen Fisch.',
    accept: [words('Ik lust geen vis')],
    typed: ['Ik hou niet van vis', 'Ik houd niet van vis'],
    dutch: 'Ik lust geen vis.',
    germanWord: { word: 'Fisch', replaces: 3 },
    others: ['niet', 'mag'],
    note: '*lusten* ist «mögen» beim Essen; *ik mag* hiesse «ich darf». «kein» heisst *geen*.',
  },
  {
    id: 'geen-vlees',
    german: 'Ich esse kein Fleisch.',
    accept: [words('Ik eet geen vlees')],
    dutch: 'Ik eet geen vlees.',
    germanWord: { word: 'Fleisch', replaces: 3 },
    others: ['niet', 'eten'],
    note: '«kein» vor einem Nomen heisst *geen*, nicht *niet*.',
  },
  {
    id: 'graag-melk',
    german: 'Ich trinke gern Milch.',
    accept: [words('Ik drink graag melk')],
    dutch: 'Ik drink graag melk.',
    germanWord: { word: 'gern', replaces: 2 },
    others: ['drinkt', 'de'],
    note: '«gern» heisst *graag* und steht wie im Deutschen nach dem Verb.',
  },
  {
    id: 'kaas',
    german: 'Ich liebe Käse.',
    accept: [words('Ik hou van kaas')],
    typed: ['Ik houd van kaas'],
    dutch: 'Ik hou van kaas.',
    germanWord: { word: 'liebe', replaces: 1 },
    others: ['de', 'met'],
    note: '«lieben» heisst *houden van*: *ik hou van kaas*, mit *van*.',
  },
  {
    id: 'kost-dit',
    german: 'Was kostet das?',
    accept: [words('Wat kost dit')],
    typed: ['Wat kost dat'],
    dutch: 'Wat kost dit?',
    germanWord: { word: 'Was', replaces: 0 },
    others: ['kosten', 'die'],
    note: '«Was» heisst *wat*; nach *dit* steht der Verbstamm *kost* ohne «-et».',
  },
  {
    id: 'hoeveel',
    german: 'Wie viel kostet der Apfel?',
    accept: [words('Hoeveel kost de appel')],
    typed: ['Wat kost de appel'],
    dutch: 'Hoeveel kost de appel?',
    germanWord: { word: 'Apfel', replaces: 3 },
    others: ['Hoe', 'het'],
    note: '«Wie viel» ist ein Wort: *hoeveel*.',
  },
  {
    id: 'betalen',
    german: 'Ich möchte gern zahlen.',
    accept: [words('Ik wil graag betalen')],
    typed: ['Ik wil graag afrekenen'],
    dutch: 'Ik wil graag betalen.',
    germanWord: { word: 'zahlen', replaces: 3 },
    others: ['wilt', 'tellen'],
    note: '«zahlen» heisst *betalen*; *tellen* wäre «zählen».',
  },
  {
    id: 'rekening',
    german: 'Die Rechnung, bitte.',
    accept: [words('De rekening alsjeblieft')],
    typed: ['De rekening, alstublieft', 'De rekening alstublieft'],
    dutch: 'De rekening, alsjeblieft.',
    germanWord: { word: 'Rechnung', replaces: 1 },
    others: ['Het', 'bitte'],
    note: '*rekenen* ist rechnen: die Rechnung, *de rekening*.',
  },
  {
    id: 'pinnen',
    german: 'Kann ich mit Karte zahlen?',
    accept: [words('Kan ik pinnen')],
    typed: ['Kan ik met de kaart betalen', 'Kan ik met kaart betalen'],
    dutch: 'Kan ik pinnen?',
    germanWord: { word: 'ich', replaces: 1 },
    others: ['kaart', 'kann'],
    note: '*pinnen* (von *pin*, dem Code) heisst mit der Karte zahlen.',
  },
  {
    id: 'tafel',
    german: 'Haben Sie einen Tisch für zwei?',
    accept: [words('Heeft u een tafel voor twee')],
    typed: ['Hebt u een tafel voor twee'],
    dutch: 'Heeft u een tafel voor twee?',
    germanWord: { word: 'Tisch', replaces: 3 },
    others: ['je', 'tafels'],
    note: 'Der Tisch ist *de tafel*; «für» heisst *voor*.',
  },
  {
    id: 'eten',
    german: 'Wir möchten gern essen.',
    accept: [words('Wij willen graag eten')],
    typed: ['We willen graag eten'],
    dutch: 'Wij willen graag eten.',
    germanWord: { word: 'essen', replaces: 3 },
    others: ['wil', 'wilt'],
    note: 'Mit *wij* steht die volle Form: *willen*.',
  },
  {
    id: 'vegetarier',
    german: 'Ich bin Vegetarier.',
    accept: [words('Ik ben vegetariër'), words('Ik ben een vegetariër')],
    typed: ['Ik ben vegetarisch'],
    dutch: 'Ik ben vegetariër.',
    germanWord: { word: 'bin', replaces: 1 },
    others: ['is', 'bent'],
    note: '*een* darf man weglassen wie im Deutschen; die Punkte auf «ë» zeigen: «i» und «e» getrennt sprechen.',
  },
  {
    id: 'kopje',
    german: 'Noch eine Tasse Kaffee?',
    accept: [words('Nog een kopje koffie')],
    typed: ['Nog een kop koffie'],
    dutch: 'Nog een kopje koffie?',
    germanWord: { word: 'noch', replaces: 0 },
    others: ['de', 'koffies'],
    note: '«noch» heisst *nog*; *een kopje koffie* ist die freundliche kleine Tasse.',
  },
  {
    id: 'bedankt',
    german: 'Danke, es war fein.',
    accept: [words('Dank je wel het was lekker')],
    typed: [
      'Dank je wel, het was lekker',
      'Dankjewel, het was lekker',
      'Dank u wel, het was lekker',
    ],
    dutch: 'Dank je wel, het was lekker.',
    germanWord: { word: 'war', replaces: 4 },
    others: ['is', 'goed'],
    note: 'Nach dem Essen sagt man *het was lekker*: es war fein.',
  },
  {
    id: 'liter',
    german: 'Ich möchte gern einen halben Liter Milch.',
    accept: [words('Ik wil graag een halve liter melk')],
    dutch: 'Ik wil graag een halve liter melk.',
    germanWord: { word: 'Milch', replaces: 6 },
    others: ['wilt', 'halven'],
    note: '«halb» heisst *half*; vor einem Nomen *een halve liter*.',
  },
  {
    id: 'twee-broodjes',
    german: 'Zwei Käsebrötli, bitte.',
    accept: [words('Twee broodjes kaas alsjeblieft')],
    typed: [
      'Twee broodjes kaas, alstublieft',
      'Twee broodjes kaas alstublieft',
      'Twee broodjes met kaas, alsjeblieft',
    ],
    dutch: 'Twee broodjes kaas, alsjeblieft.',
    germanWord: { word: 'zwei', replaces: 0 },
    others: ['broodje', 'bitte'],
    note: 'Mehrzahl von *broodje* ist *broodjes*; die Füllung *kaas* kommt danach.',
  },
]

export function sentenceById(id: string): Sentence {
  const s = SENTENCES.find((x) => x.id === id)
  if (!s) throw new Error(`unknown sentence ${id}`)
  return s
}

/** Number of words of the usual sentence. */
export const length = (s: Sentence) => s.accept[0]!.length
