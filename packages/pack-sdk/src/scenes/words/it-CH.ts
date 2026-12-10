/** Scene descriptions in Italian. */
import type { ChanceTone } from '../types.ts'
import { balanceSide, count, join, NB, placeParts, withParts } from './text.ts'
import type { Gender, SceneWords } from './types.ts'

/** Tones as words for dots and chance devices, agreeing with the gender and number of the things. */
const tone = (t: ChanceTone, g: Gender, n: number): string => {
  const pl = n === 1 ? (g === 'f' ? 'a' : 'o') : g === 'f' ? 'e' : 'i'
  return { a: `pien${pl}`, b: 'a righe', c: 'a puntini', d: 'a quadretti' }[t]
}

const POLYGONS: Record<number, string> = {
  3: 'triangolo',
  4: 'quadrilatero',
  5: 'pentagono',
  6: 'esagono',
  8: 'ottagono',
}

export const itCH: SceneWords = {
  and: 'e',
  colon: ': ',
  semi: '; ',
  empty: 'vuoto',
  asked: 'da trovare',
  pictureHidden: 'un’immagine',
  twentyFrame: (g, c) =>
    `Tabella del venti con ${join(g.map(String), 'e')} ${g.reduce((a, b) => a + b, 0) === 1 ? 'gettone' : 'gettoni'}` +
    (c ? `, di cui ${c} ${c === 1 ? 'barrato' : 'barrati'}` : ''),
  twentyFrameHidden: (c) => 'Tabella del venti con gettoni' + (c ? ', alcuni barrati' : ''),
  numberLine: (range, marks, jumps) =>
    (range ? `Retta dei numeri da ${range[0]} a ${range[1]}` : 'Retta dei numeri vuota') +
    (marks.length ? `, segnati: ${marks.join(', ')}` : '') +
    (jumps.length ? `, salti: ${jumps.map(([a, b]) => `da ${a} a ${b}`).join(', ')}` : ''),
  numberLineHidden: (range, marks, jumps) =>
    (range ? `Retta dei numeri da ${range[0]} a ${range[1]}` : 'Retta dei numeri vuota') +
    withParts(
      [
        marks === 1 ? 'un punto segnato' : marks ? 'punti segnati' : '',
        jumps === 1 ? 'un salto' : jumps ? 'salti' : '',
      ],
      'con',
      'e',
    ),
  placeValue: (places, rows) =>
    `Tabella dei valori posizionali con ${places.join(', ')}: ${rows.join('; ')}`,
  placeValueHidden: (places) => `Tabella dei valori posizionali con ${places.join(', ')}`,
  blocks: (g) =>
    `Materiale in base dieci: ${join(
      g.map((p) =>
        placeParts(
          p,
          [
            ['centinaio', 'centinaia'],
            ['decina', 'decine'],
            ['unità', 'unità'],
          ],
          'e',
        ),
      ),
      'e',
    )}`,
  blocksHidden: 'Materiale in base dieci',
  fractionBars: (b) =>
    `Strisce delle frazioni: ${b
      .map(
        ([p, s, l]) =>
          `${s} ${s === 1 ? 'parte colorata' : 'parti colorate'} su ${p}` +
          (l ? ` (l’intero: ${l})` : ''),
      )
      .join('; ')}`,
  fractionBarsHidden: 'Strisce delle frazioni con parti colorate',
  balance: (l, r) => `Bilancia in equilibrio: a sinistra ${l}, a destra ${r}`,
  balanceHidden: 'Bilancia in equilibrio con scatole e pesi',
  balanceSide: balanceSide(['scatola', 'scatole'], ['peso', 'pesi'], 'e', 'niente'),
  wall: (n) => `Muro di numeri con ${n} file`,
  bottomUp: 'dal basso in alto',
  triangle: [
    'Triangolo di calcolo',
    'dentro',
    'in alto',
    'in basso a sinistra',
    'in basso a destra',
    'fuori',
    'a sinistra',
    'in basso',
    'a destra',
  ],
  dots: (n) => count(n, 'punto', 'punti'),
  withDots: 'con punti',
  chart: (range, rows) =>
    range
      ? `Tabella del cento da ${range[0]} a ${range[1]}`
      : `Tabella del cento, ${count(rows, 'riga', 'righe')}`,
  cellTones: { a: 'caselle piene', b: 'caselle a righe', c: 'caselle a puntini' },
  marked: 'segnati',
  blankCells: 'caselle vuote',
  cell: (r, c) => `riga ${r} colonna ${c}`,
  chartHidden: (marked, blank) =>
    withParts([marked ? 'caselle segnate' : '', blank ? 'caselle vuote' : ''], 'con', 'e'),
  dotField: (squares, rows, cols, fill, [sr, sc]) =>
    `${squares ? 'Griglia' : 'Campo di punti'} con ${count(rows, 'riga', 'righe')} da ` +
    (squares ? count(cols, 'quadretto', 'quadretti') : count(cols, 'punto', 'punti')) +
    (fill.length
      ? `, di cui ${join(
          fill.map(([t, c]) =>
            t === 'empty' ? count(c, 'vuoto', 'vuoti') : `${c} ${tone(t, 'm', c)}`,
          ),
          'e',
        )}`
      : '') +
    (sr ? `, linea dopo ${count(sr, 'riga', 'righe')}` : '') +
    (sc ? `, linea dopo ${count(sc, 'colonna', 'colonne')}` : ''),
  dotFieldHidden: (squares, split) =>
    (squares ? 'Griglia' : 'Campo di punti') + (split ? ' con una linea di separazione' : ''),
  area: ['Rettangolo', 'Croce della moltiplicazione'],
  times: 'per',
  cells: 'caselle',
  by: 'per',
  groups: (g, e, l) =>
    [
      g === 0
        ? ''
        : e === 0
          ? count(g, 'piatto vuoto', 'piatti vuoti')
          : `${count(g, 'piatto', 'piatti')} con ${count(e, 'gettone', 'gettoni')}${g > 1 ? ' ciascuno' : ''}`,
      l === 0
        ? ''
        : g === 0
          ? count(l, 'gettone', 'gettoni')
          : `e ${count(l, 'gettone sparso', 'gettoni sparsi')}`,
    ]
      .filter(Boolean)
      .join(', '),
  groupsHidden: (g, filled, loose) =>
    !g
      ? 'Gettoni'
      : filled
        ? 'Piatti con gettoni' + (loose ? ', e gettoni sparsi' : '')
        : 'Piatti vuoti' + (loose ? ' e gettoni' : ''),
  tree: ['Albero dei fattori', 'Albero di calcolo'],
  column: ['Calcolo scritto', 'linea', 'riporti'],
  doubleLine: ['Striscia delle percentuali', 'Doppia retta dei numeri'],
  corresponds: 'corrisponde a',
  shadedTo: (x) => `colorata fino a ${x}`,
  partlyShaded: 'in parte colorata',
  shape: (shape, p, equal, s) => {
    const name = { circle: 'Cerchio', rect: 'Rettangolo', square: 'Quadrato' }[shape]
    return p === 1
      ? `${name} non diviso${s ? ', colorato' : ''}`
      : `${name} diviso in ${p} parti ${equal ? 'uguali' : 'disuguali'}, di cui ${s} ${s === 1 ? 'colorata' : 'colorate'}`
  },
  shapeHidden: (shape, s) =>
    `${{ circle: 'Cerchio', rect: 'Rettangolo', square: 'Quadrato' }[shape]} diviso in parti` +
    (s ? ', alcune colorate' : ''),
  placeNames: {
    9: 'miliardi',
    8: 'centinaia di milioni',
    7: 'decine di milioni',
    6: 'milioni',
    5: 'centinaia di migliaia',
    4: 'decine di migliaia',
    3: 'migliaia',
    2: 'centinaia',
    1: 'decine',
    0: 'unità',
    [-1]: 'decimi',
    [-2]: 'centesimi',
    [-3]: 'millesimi',
    [-4]: 'decimillesimi',
    [-5]: 'centomillesimi',
    [-6]: 'milionesimi',
  },
  coords: (x, y) => `(${x}; ${y})`,
  clock: ['Orologio a lancette', 'Orologio a lancette con display digitale'],
  time: (h, mm, s) =>
    `ore ${h}.${mm}` + (s === undefined ? '' : ` e ${count(s, 'secondo', 'secondi')}`),
  clockText: (name, time) => `${name}, ${time}`,
  money: (coins, notes) =>
    'Denaro: ' +
    join(
      [
        ...coins.map(([c, v]) => `${count(c, 'moneta', 'monete')} da ${v}`),
        ...notes.map(([c, v]) => `${count(c, 'banconota', 'banconote')} da ${v}`),
      ],
      'e',
    ),
  moneyHidden: (coins, notes) =>
    join([coins ? 'monete' : '', notes ? 'banconote' : ''].filter(Boolean), 'e').replace(
      /^./,
      (c) => c.toUpperCase(),
    ),
  currency: ['fr.', 'ct.'],
  ruler: (length, object, label) =>
    `Righello da 0 a ${length}${NB}cm` +
    (object ? `, sopra una striscia da ${object[0]}${NB}cm a ${object[1]}${NB}cm` : '') +
    (label ? ` (${label})` : ''),
  rulerHidden: (object) => 'Righello' + (object ? ' con una striscia sopra' : ''),
  figure: ['Figura', 'su carta quadrettata', 'su una griglia di punti', 'in'],
  polygon: (n) => POLYGONS[n] ?? 'poligono',
  corners: 'con i vertici',
  sides: 'lati',
  corner: (i) => `vertice ${i}`,
  rightAngles: (at) => `${at.length === 1 ? 'angolo retto' : 'angoli retti'} in ${join(at, 'e')}`,
  angleAt: (label, at) => `angolo ${label} in ${at}`,
  circle: 'cerchio',
  centred: 'di centro',
  radius: 'raggio',
  diameter: 'diametro',
  segment: 'segmento',
  fromTo: (a, b) => `da ${a} a ${b}`,
  dashed: 'tratteggiato',
  point: 'punto',
  axis: 'asse di simmetria',
  angle: 'angolo',
  rightAngle: 'angolo retto',
  solids: {
    cube: 'Cubo',
    cuboid: 'Parallelepipedo',
    'prism-triangle': 'Prisma triangolare',
    'pyramid-square': 'Piramide a base quadrata',
    cylinder: 'Cilindro',
    cone: 'Cono',
    sphere: 'Sfera',
  },
  nets: ['Sviluppo di un cubo', 'Sviluppo di un parallelepipedo'],
  solidHidden: ['Solido geometrico', 'Sviluppo di un solido'],
  cubes: (total, top) =>
    top ? 'Pianta vista dall’alto' : `Costruzione di ${count(total, 'cubetto', 'cubetti')}`,
  cubesHidden: (top) => (top ? 'Pianta vista dall’alto' : 'Costruzione di cubetti'),
  backToFront: 'altezze da dietro in avanti',
  plane: 'Sistema di coordinate',
  ranges: (x, y) => `x da ${x[0]} a ${x[1]}, y da ${y[0]} a ${y[1]}`,
  planeHidden: (p, f, l) =>
    join([p ? 'punti' : '', f ? 'figure' : '', l ? 'linee' : ''].filter(Boolean), 'e').replace(
      /^(?=.)/,
      ' con ',
    ),
  pointsWord: 'punti',
  line: 'retta',
  curve: 'curva',
  through: 'per',
  charts: {
    bar: 'Diagramma a barre',
    column: 'Diagramma a colonne',
    pictogram: 'Pittogramma',
    tally: 'Tabella di conteggio',
    line: 'Diagramma a linee',
  },
  perIcon: (n) => `, un simbolo vale ${n}`,
  table: ['Tabella', 'con le colonne'],
  spinner: (t) => `Ruota della fortuna con ${count(t, 'settore uguale', 'settori uguali')}`,
  urn: (t) => `Urna con ${count(t, 'pallina', 'palline')}`,
  chanceHidden: ['Ruota della fortuna con settori', 'Urna con palline'],
  chanceTone: tone,
  dice: (f) =>
    f.length === 1 ? `Dado, faccia superiore ${f[0]}` : `Due dadi, facce superiori ${join(f, 'e')}`,
  diceHidden: (n) => (n === 2 ? 'Due dadi' : 'Un dado'),
  coin: (f) =>
    !f
      ? 'Moneta, testa e croce'
      : `${f.length === 1 ? 'Moneta' : `${f.length} monete`}: ${f.map((x) => (x ? 'croce' : 'testa')).join(', ')}`,
  coinHidden: (n) => (n > 1 ? 'Monete' : 'Moneta'),
}
