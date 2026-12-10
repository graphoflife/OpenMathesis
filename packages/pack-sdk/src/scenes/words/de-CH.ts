/** Scene descriptions in Swiss Standard German. */
import type { ChanceTone } from '../types.ts'
import { balanceSide, count, join, NB, placeParts, withParts } from './text.ts'
import type { Pair, SceneWords } from './types.ts'

/** Tones as words: cells, dots and chance devices. */
const tones: Record<ChanceTone, string> = {
  a: 'ausgemalt',
  b: 'gestreift',
  c: 'gepunktet',
  d: 'kariert',
}

const POLYGONS: Record<number, string> = {
  3: 'Dreieck',
  4: 'Viereck',
  5: 'Fünfeck',
  6: 'Sechseck',
  8: 'Achteck',
}

/** German says Zahlengerade once the line reaches below zero, Zahlenstrahl from zero on. */
const deLine = (range: Pair): string =>
  `${/^[−-]/.test(range[0]) ? 'Zahlengerade' : 'Zahlenstrahl'} von ${range[0]} bis ${range[1]}`

export const deCH: SceneWords = {
  and: 'und',
  colon: ': ',
  semi: '; ',
  empty: 'leer',
  asked: 'gesucht',
  pictureHidden: 'ein Bild',
  twentyFrame: (g, c) =>
    `Zwanzigerfeld mit ${join(g.map(String), 'und')} Plättchen` +
    (c ? `, davon ${c} durchgestrichen` : ''),
  twentyFrameHidden: (c) => 'Zwanzigerfeld mit Plättchen' + (c ? ', einige durchgestrichen' : ''),
  numberLine: (range, marks, jumps) =>
    (range ? deLine(range) : 'Rechenstrich') +
    (marks.length ? `, markiert: ${marks.join(', ')}` : '') +
    (jumps.length ? `, Sprünge: ${jumps.map(([a, b]) => `von ${a} nach ${b}`).join(', ')}` : ''),
  numberLineHidden: (range, marks, jumps) =>
    (range ? deLine(range) : 'Rechenstrich') +
    withParts(
      [
        marks === 1 ? 'einem markierten Punkt' : marks ? 'markierten Punkten' : '',
        jumps === 1 ? 'einem Sprung' : jumps ? 'Sprüngen' : '',
      ],
      'mit',
      'und',
    ),
  placeValue: (places, rows) => `Stellenwerttafel mit ${places.join(', ')}: ${rows.join('; ')}`,
  placeValueHidden: (places) => `Stellenwerttafel mit ${places.join(', ')}`,
  blocks: (g) =>
    `Zehnersystem-Material: ${join(
      g.map((p) =>
        placeParts(
          p,
          [
            ['Hunderter', 'Hunderter'],
            ['Zehner', 'Zehner'],
            ['Einer', 'Einer'],
          ],
          'und',
        ),
      ),
      'und',
    )}`,
  blocksHidden: 'Zehnersystem-Material',
  fractionBars: (b) =>
    `Bruchstreifen: ${b
      .map(([p, s, l]) => `${s} von ${p} Teilen gefärbt` + (l ? ` (Ganzes: ${l})` : ''))
      .join('; ')}`,
  fractionBarsHidden: 'Bruchstreifen mit gefärbten Teilen',
  balance: (l, r) => `Waage im Gleichgewicht: links ${l}, rechts ${r}`,
  balanceHidden: 'Waage im Gleichgewicht mit Kisten und Gewichten',
  balanceSide: balanceSide(['Kiste', 'Kisten'], ['Gewicht', 'Gewichte'], 'und', 'nichts'),
  wall: (n) => `Zahlenmauer mit ${n} Reihen`,
  bottomUp: 'von unten nach oben',
  triangle: [
    'Rechendreieck',
    'innen',
    'oben',
    'links unten',
    'rechts unten',
    'aussen',
    'links',
    'unten',
    'rechts',
  ],
  dots: (n) => count(n, 'Punkt', 'Punkte'),
  withDots: 'mit Punkten',
  chart: (range, rows) =>
    range
      ? `Hundertertafel von ${range[0]} bis ${range[1]}`
      : `Hundertertafel mit ${count(rows, 'Reihe', 'Reihen')}`,
  cellTones: tones,
  marked: 'markiert',
  blankCells: 'leer',
  cell: (r, c) => `Reihe ${r} Spalte ${c}`,
  chartHidden: (marked, blank) =>
    withParts([marked ? 'markierten' : '', blank ? 'leeren' : ''], 'mit', 'und') +
    (marked || blank ? ' Feldern' : ''),
  dotField: (squares, rows, cols, fill, [sr, sc]) =>
    `${squares ? 'Quadratraster' : 'Punktefeld'} mit ${count(rows, 'Reihe', 'Reihen')} zu ` +
    (squares ? count(cols, 'Quadrat', 'Quadraten') : count(cols, 'Punkt', 'Punkten')) +
    (fill.length
      ? `, davon ${join(
          fill.map(([t, c]) => `${c} ${t === 'empty' ? 'leer' : tones[t]}`),
          'und',
        )}`
      : '') +
    (sr ? `, Trennlinie nach ${count(sr, 'Reihe', 'Reihen')}` : '') +
    (sc ? `, Trennlinie nach ${count(sc, 'Spalte', 'Spalten')}` : ''),
  dotFieldHidden: (squares, split) =>
    (squares ? 'Quadratraster' : 'Punktefeld') + (split ? ' mit Trennlinie' : ''),
  area: ['Rechteck', 'Malkreuz'],
  times: 'mal',
  cells: 'Felder',
  by: 'mal',
  groups: (g, e, l) =>
    [
      g === 0
        ? ''
        : e === 0
          ? count(g, 'leerer Teller', 'leere Teller')
          : `${count(g, 'Teller', 'Teller')} mit ${g > 1 ? 'je ' : ''}${e} Plättchen`,
      l === 0
        ? ''
        : g === 0
          ? `${l} Plättchen`
          : `dazu ${count(l, 'einzelnes', 'einzelne')} Plättchen`,
    ]
      .filter(Boolean)
      .join(', '),
  groupsHidden: (g, filled, loose) =>
    !g
      ? 'Plättchen'
      : filled
        ? 'Teller mit Plättchen' + (loose ? ', dazu einzelne Plättchen' : '')
        : 'Leere Teller' + (loose ? ' und Plättchen' : ''),
  tree: ['Faktorbaum', 'Rechenbaum'],
  column: ['Schriftliche Rechnung', 'Strich', 'Übertrag'],
  doubleLine: ['Prozentstreifen', 'Doppelter Zahlenstrahl'],
  corresponds: 'entspricht',
  shadedTo: (x) => `gefärbt bis ${x}`,
  partlyShaded: 'teilweise gefärbt',
  shape: (shape, p, equal, s) => {
    const name = { circle: 'Kreis', rect: 'Rechteck', square: 'Quadrat' }[shape]
    return p === 1
      ? `${name}, ungeteilt${s ? ', gefärbt' : ''}`
      : `${name}, in ${p} ${equal ? 'gleiche' : 'ungleiche'} Teile geteilt, davon ${s} gefärbt`
  },
  shapeHidden: (shape, s) =>
    `${{ circle: 'Kreis', rect: 'Rechteck', square: 'Quadrat' }[shape]}, in Teile geteilt` +
    (s ? ', teilweise gefärbt' : ''),
  placeNames: {
    9: 'Milliarden',
    8: 'Hundertmillionen',
    7: 'Zehnmillionen',
    6: 'Millionen',
    5: 'Hunderttausender',
    4: 'Zehntausender',
    3: 'Tausender',
    2: 'Hunderter',
    1: 'Zehner',
    0: 'Einer',
    [-1]: 'Zehntel',
    [-2]: 'Hundertstel',
    [-3]: 'Tausendstel',
    [-4]: 'Zehntausendstel',
    [-5]: 'Hunderttausendstel',
    [-6]: 'Millionstel',
  },
  coords: (x, y) => `(${x}|${y})`,
  clock: ['Zeigeruhr', 'Zeigeruhr mit Digitalanzeige'],
  time: (h, mm, s) =>
    `${h}.${mm} Uhr` + (s === undefined ? '' : ` und ${count(s, 'Sekunde', 'Sekunden')}`),
  clockText: (name, time) => `${name}, ${time}`,
  money: (coins, notes) =>
    'Geld: ' +
    join(
      [
        ...coins.map(([c, v]) => `${count(c, 'Münze', 'Münzen')} zu ${v}`),
        ...notes.map(([c, v]) => `${count(c, 'Note', 'Noten')} zu ${v}`),
      ],
      'und',
    ),
  moneyHidden: (coins, notes) =>
    join([coins ? 'Münzen' : '', notes ? 'Noten' : ''].filter(Boolean), 'und'),
  currency: ['Fr.', 'Rp.'],
  ruler: (length, object, label) =>
    `Lineal von 0 bis ${length}${NB}cm` +
    (object ? `, darüber ein Streifen von ${object[0]}${NB}cm bis ${object[1]}${NB}cm` : '') +
    (label ? ` (${label})` : ''),
  rulerHidden: (object) => 'Lineal' + (object ? ' mit einem Streifen darüber' : ''),
  figure: ['Figur', 'auf Karopapier', 'auf einem Punkteraster', 'bei'],
  polygon: (n) => POLYGONS[n] ?? 'Vieleck',
  corners: 'mit den Ecken',
  sides: 'Seiten',
  corner: (i) => `Ecke ${i}`,
  rightAngles: (at) =>
    `${at.length === 1 ? 'rechter Winkel' : 'rechte Winkel'} bei ${join(at, 'und')}`,
  angleAt: (label, at) => `Winkel ${label} bei ${at}`,
  circle: 'Kreis',
  centred: 'um',
  radius: 'Radius',
  diameter: 'Durchmesser',
  segment: 'Strecke',
  fromTo: (a, b) => `von ${a} bis ${b}`,
  dashed: 'gestrichelt',
  point: 'Punkt',
  axis: 'Spiegelachse',
  angle: 'Winkel',
  rightAngle: 'rechter Winkel',
  solids: {
    cube: 'Würfel',
    cuboid: 'Quader',
    'prism-triangle': 'Dreiecksprisma',
    'pyramid-square': 'Quadratische Pyramide',
    cylinder: 'Zylinder',
    cone: 'Kegel',
    sphere: 'Kugel',
  },
  nets: ['Würfelnetz', 'Quadernetz'],
  solidHidden: ['Geometrischer Körper', 'Körpernetz'],
  cubes: (total, top) =>
    top ? 'Bauplan von oben' : `Würfelgebäude aus ${count(total, 'Würfel', 'Würfeln')}`,
  cubesHidden: (top) => (top ? 'Bauplan von oben' : 'Würfelgebäude'),
  backToFront: 'Höhen von hinten nach vorne',
  plane: 'Koordinatensystem',
  ranges: (x, y) => `x von ${x[0]} bis ${x[1]}, y von ${y[0]} bis ${y[1]}`,
  planeHidden: (p, f, l) =>
    join(
      [p ? 'Punkten' : '', f ? 'Figuren' : '', l ? 'Linien' : ''].filter(Boolean),
      'und',
    ).replace(/^(?=.)/, ' mit '),
  pointsWord: 'Punkte',
  line: 'Gerade',
  curve: 'Kurve',
  through: 'durch',
  charts: {
    bar: 'Balkendiagramm',
    column: 'Säulendiagramm',
    pictogram: 'Piktogramm',
    tally: 'Strichliste',
    line: 'Liniendiagramm',
  },
  perIcon: (n) => `, ein Symbol steht für ${n}`,
  table: ['Tabelle', 'mit den Spalten'],
  spinner: (t) => `Glücksrad mit ${t} gleich grossen ${t === 1 ? 'Feld' : 'Feldern'}`,
  urn: (t) => `Urne mit ${count(t, 'Kugel', 'Kugeln')}`,
  chanceHidden: ['Glücksrad mit Feldern', 'Urne mit Kugeln'],
  chanceTone: (t) => tones[t],
  dice: (f) =>
    f.length === 1 ? `Spielwürfel, oben ${f[0]}` : `Zwei Spielwürfel, oben ${join(f, 'und')}`,
  diceHidden: (n) => (n === 2 ? 'Zwei Spielwürfel' : 'Ein Spielwürfel'),
  coin: (f) =>
    !f
      ? 'Münze, Kopf und Zahl'
      : `${f.length === 1 ? 'Münze' : `${f.length} Münzen`}: ${f.map((x) => (x ? 'Zahl' : 'Kopf')).join(', ')}`,
  coinHidden: (n) => (n > 1 ? 'Münzen' : 'Münze'),
}
