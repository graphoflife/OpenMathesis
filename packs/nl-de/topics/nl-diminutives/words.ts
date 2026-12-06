/**
 * The words of nl.diminutives (theory.md section 1): base noun with article
 * and German gloss, the diminutive and its shape. The shape is stored, not
 * computed (it depends on stress and vowel length; theory.md section 10).
 * Netherlands Dutch; unreviewed by a native speaker (gate in PLAN.md phase 15).
 */

/** The voice and language of the pack's Dutch words. */
export const NL = 'nl-NL'

export type Shape = 'je' | 'tje' | 'pje' | 'etje' | 'kje' | 'irregular'

export interface DimWord {
  readonly base: string
  readonly article: 'de' | 'het'
  /** German with article. */
  readonly german: string
  readonly dim: string
  readonly shape: Shape
  /** Also accepted (bloemetje beside bloempje, poppetje beside popje). */
  readonly also?: readonly string[]
  /** Picture name (packages/pictures), where one fits. */
  readonly picture?: string
}

const w = (
  base: string,
  article: 'de' | 'het',
  german: string,
  dim: string,
  shape: Shape,
  extra: { also?: readonly string[]; picture?: string } = {},
): DimWord => ({ base, article, german, dim, shape, ...extra })

export const WORDS: readonly DimWord[] = [
  // -je
  w('huis', 'het', 'das Haus', 'huisje', 'je', { picture: 'house' }),
  w('kat', 'de', 'die Katze', 'katje', 'je', { picture: 'cat' }),
  w('hond', 'de', 'der Hund', 'hondje', 'je', { picture: 'dog' }),
  w('boek', 'het', 'das Buch', 'boekje', 'je', { picture: 'book' }),
  w('zus', 'de', 'die Schwester', 'zusje', 'je'),
  w('jas', 'de', 'die Jacke', 'jasje', 'je', { picture: 'coat' }),
  w('bed', 'het', 'das Bett', 'bedje', 'je', { picture: 'bed' }),
  w('kaart', 'de', 'die Karte', 'kaartje', 'je'),
  w('kind', 'het', 'das Kind', 'kindje', 'je', { picture: 'child' }),
  w('vis', 'de', 'der Fisch', 'visje', 'je', { picture: 'fish' }),
  w('pot', 'de', 'der Topf', 'potje', 'je'),
  w('pop', 'de', 'die Puppe', 'popje', 'je', { also: ['poppetje'] }),
  w('brief', 'de', 'der Brief', 'briefje', 'je', { picture: 'envelope' }),
  w('eend', 'de', 'die Ente', 'eendje', 'je', { picture: 'duck' }),
  w('tomaat', 'de', 'die Tomate', 'tomaatje', 'je', { picture: 'tomato' }),
  // -tje
  w('ei', 'het', 'das Ei', 'eitje', 'tje', { picture: 'egg' }),
  w('stoel', 'de', 'der Stuhl', 'stoeltje', 'tje', { picture: 'chair' }),
  w('been', 'het', 'das Bein', 'beentje', 'tje', { picture: 'leg' }),
  w('deur', 'de', 'die Tür', 'deurtje', 'tje', { picture: 'door' }),
  w('tafel', 'de', 'der Tisch', 'tafeltje', 'tje'),
  w('vogel', 'de', 'der Vogel', 'vogeltje', 'tje', { picture: 'bird' }),
  w('tuin', 'de', 'der Garten', 'tuintje', 'tje', { picture: 'garden' }),
  w('bier', 'het', 'das Bier', 'biertje', 'tje', { picture: 'beer' }),
  w('vrouw', 'de', 'die Frau', 'vrouwtje', 'tje'),
  w('bakker', 'de', 'der Bäcker', 'bakkertje', 'tje'),
  w('vader', 'de', 'der Vater', 'vadertje', 'tje', { picture: 'father' }),
  w('maan', 'de', 'der Mond', 'maantje', 'tje'),
  // -pje
  w('boom', 'de', 'der Baum', 'boompje', 'pje', { picture: 'tree' }),
  w('raam', 'het', 'das Fenster', 'raampje', 'pje', { picture: 'window' }),
  w('bloem', 'de', 'die Blume', 'bloempje', 'pje', { also: ['bloemetje'], picture: 'flower' }),
  // -etje
  w('man', 'de', 'der Mann', 'mannetje', 'etje'),
  w('bal', 'de', 'der Ball', 'balletje', 'etje', { picture: 'ball' }),
  w('kam', 'de', 'der Kamm', 'kammetje', 'etje'),
  w('zon', 'de', 'die Sonne', 'zonnetje', 'etje', { picture: 'sun' }),
  w('pen', 'de', 'der Stift', 'pennetje', 'etje', { picture: 'pen' }),
  w('bel', 'de', 'die Klingel', 'belletje', 'etje', { picture: 'bell' }),
  w('ster', 'de', 'der Stern', 'sterretje', 'etje'),
  w('ring', 'de', 'der Ring', 'ringetje', 'etje'),
  w('pan', 'de', 'die Pfanne', 'pannetje', 'etje'),
  w('ding', 'het', 'das Ding', 'dingetje', 'etje'),
  // -kje (haring left out: harinkje and haringetje, theory.md section 10)
  w('koning', 'de', 'der König', 'koninkje', 'kje'),
  w('woning', 'de', 'die Wohnung', 'woninkje', 'kje', { picture: 'apartment' }),
  w('ketting', 'de', 'die Kette', 'kettinkje', 'kje'),
  w('tekening', 'de', 'die Zeichnung', 'tekeninkje', 'kje'),
  w('leerling', 'de', 'der Schüler', 'leerlinkje', 'kje'),
  w('paling', 'de', 'der Aal', 'palinkje', 'kje'),
  // irregular
  w('glas', 'het', 'das Glas', 'glaasje', 'irregular'),
  w('gat', 'het', 'das Loch', 'gaatje', 'irregular'),
  w('schip', 'het', 'das Schiff', 'scheepje', 'irregular', { picture: 'ship' }),
  w('jongen', 'de', 'der Junge', 'jongetje', 'irregular', { picture: 'boy' }),
  w('vat', 'het', 'das Fass', 'vaatje', 'irregular'),
  w('brug', 'de', 'die Brücke', 'bruggetje', 'irregular', { picture: 'bridge' }),
  w('weg', 'de', 'der Weg', 'weggetje', 'irregular'),
]

export function wordByBase(base: string): DimWord {
  const x = WORDS.find((y) => y.base === base)
  if (!x) throw new Error(`unknown word ${base}`)
  return x
}

/** The regular rule on an irregular word (`no-vowel-change`). */
export const REGULAR: Readonly<Record<string, string>> = {
  glas: 'glasje',
  gat: 'gatje',
  schip: 'schipje',
  jongen: 'jongentje',
  vat: 'vatje',
  brug: 'brugje',
  weg: 'wegje',
}

export const bases = (...shapes: Shape[]) =>
  WORDS.filter((x) => shapes.includes(x.shape)).map((x) => x.base)
