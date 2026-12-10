/** Scene descriptions in English. */
import type { ChanceTone } from '../types.ts'
import { balanceSide, count, join, NB, placeParts, withParts } from './text.ts'
import type { SceneWords } from './types.ts'

/** Tones as words: cells, dots and chance devices. */
const tones: Record<ChanceTone, string> = {
  a: 'filled',
  b: 'striped',
  c: 'dotted',
  d: 'checked',
}

const POLYGONS: Record<number, string> = {
  3: 'triangle',
  4: 'quadrilateral',
  5: 'pentagon',
  6: 'hexagon',
  8: 'octagon',
}

export const en: SceneWords = {
  and: 'and',
  colon: ': ',
  semi: '; ',
  empty: 'empty',
  asked: 'to find',
  pictureHidden: 'a picture',
  twentyFrame: (g, c) =>
    `Twenty frame with ${join(g.map(String), 'and')} ${g.reduce((a, b) => a + b, 0) === 1 ? 'counter' : 'counters'}` +
    (c ? `, ${c} of them crossed out` : ''),
  twentyFrameHidden: (c) => 'Twenty frame with counters' + (c ? ', some crossed out' : ''),
  numberLine: (range, marks, jumps) =>
    (range ? `Number line from ${range[0]} to ${range[1]}` : 'Empty number line') +
    (marks.length ? `, marked: ${marks.join(', ')}` : '') +
    (jumps.length ? `, jumps: ${jumps.map(([a, b]) => `from ${a} to ${b}`).join(', ')}` : ''),
  numberLineHidden: (range, marks, jumps) =>
    (range ? `Number line from ${range[0]} to ${range[1]}` : 'Empty number line') +
    withParts(
      [
        marks === 1 ? 'a marked point' : marks ? 'marked points' : '',
        jumps === 1 ? 'a jump' : jumps ? 'jumps' : '',
      ],
      'with',
      'and',
    ),
  placeValue: (places, rows) => `Place value chart with ${places.join(', ')}: ${rows.join('; ')}`,
  placeValueHidden: (places) => `Place value chart with ${places.join(', ')}`,
  blocks: (g) =>
    `Base-ten blocks: ${join(
      g.map((p) =>
        placeParts(
          p,
          [
            ['hundred', 'hundreds'],
            ['ten', 'tens'],
            ['one', 'ones'],
          ],
          'and',
        ),
      ),
      'and',
    )}`,
  blocksHidden: 'Base-ten blocks',
  fractionBars: (b) =>
    `Fraction bars: ${b
      .map(([p, s, l]) => `${s} of ${p} parts shaded` + (l ? ` (whole: ${l})` : ''))
      .join('; ')}`,
  fractionBarsHidden: 'Fraction bars with shaded parts',
  balance: (l, r) => `Balanced scale: left ${l}, right ${r}`,
  balanceHidden: 'Balanced scale with boxes and weights',
  balanceSide: balanceSide(['box', 'boxes'], ['weight', 'weights'], 'and', 'nothing'),
  wall: (n) => `Number wall with ${n} rows`,
  bottomUp: 'bottom to top',
  triangle: [
    'Arithmetic triangle',
    'inside',
    'top',
    'bottom left',
    'bottom right',
    'outside',
    'left',
    'bottom',
    'right',
  ],
  dots: (n) => count(n, 'dot', 'dots'),
  withDots: 'with dots',
  chart: (range, rows) =>
    range
      ? `Hundred chart from ${range[0]} to ${range[1]}`
      : `Hundred chart, ${count(rows, 'row', 'rows')}`,
  cellTones: tones,
  marked: 'marked',
  blankCells: 'empty',
  cell: (r, c) => `row ${r} column ${c}`,
  chartHidden: (marked, blank) =>
    withParts([marked ? 'marked' : '', blank ? 'empty' : ''], 'with', 'and') +
    (marked || blank ? ' cells' : ''),
  dotField: (squares, rows, cols, fill, [sr, sc]) =>
    `${squares ? 'Grid' : 'Dot field'} with ${count(rows, 'row', 'rows')} of ` +
    (squares ? count(cols, 'square', 'squares') : count(cols, 'dot', 'dots')) +
    (fill.length
      ? `, ${join(
          fill.map(([t, c]) => `${c} ${t === 'empty' ? 'empty' : tones[t]}`),
          'and',
        )}`
      : '') +
    (sr ? `, split after ${count(sr, 'row', 'rows')}` : '') +
    (sc ? `, split after ${count(sc, 'column', 'columns')}` : ''),
  dotFieldHidden: (squares, split) =>
    (squares ? 'Grid' : 'Dot field') + (split ? ' with a split line' : ''),
  area: ['Rectangle', 'Multiplication cross'],
  times: 'times',
  cells: 'cells',
  by: 'by',
  groups: (g, e, l) =>
    [
      g === 0
        ? ''
        : e === 0
          ? count(g, 'empty plate', 'empty plates')
          : `${count(g, 'plate', 'plates')} with ${count(e, 'counter', 'counters')}${g > 1 ? ' each' : ''}`,
      l === 0
        ? ''
        : g === 0
          ? count(l, 'counter', 'counters')
          : `and ${count(l, 'loose counter', 'loose counters')}`,
    ]
      .filter(Boolean)
      .join(', '),
  groupsHidden: (g, filled, loose) =>
    !g
      ? 'Counters'
      : filled
        ? 'Plates with counters' + (loose ? ', and loose counters' : '')
        : 'Empty plates' + (loose ? ' and counters' : ''),
  tree: ['Factor tree', 'Calculation tree'],
  column: ['Written calculation', 'line', 'carries'],
  doubleLine: ['Percent bar', 'Double number line'],
  corresponds: 'matches',
  shadedTo: (x) => `shaded up to ${x}`,
  partlyShaded: 'partly shaded',
  shape: (shape, p, equal, s) => {
    const name = { circle: 'Circle', rect: 'Rectangle', square: 'Square' }[shape]
    return p === 1
      ? `${name}, not cut${s ? ', shaded' : ''}`
      : `${name} cut into ${p} ${equal ? 'equal' : 'unequal'} parts, ${s} shaded`
  },
  shapeHidden: (shape, s) =>
    `${{ circle: 'Circle', rect: 'Rectangle', square: 'Square' }[shape]} cut into parts` +
    (s ? ', some shaded' : ''),
  placeNames: {
    9: 'billions',
    8: 'hundred millions',
    7: 'ten millions',
    6: 'millions',
    5: 'hundred thousands',
    4: 'ten thousands',
    3: 'thousands',
    2: 'hundreds',
    1: 'tens',
    0: 'ones',
    [-1]: 'tenths',
    [-2]: 'hundredths',
    [-3]: 'thousandths',
    [-4]: 'ten-thousandths',
    [-5]: 'hundred-thousandths',
    [-6]: 'millionths',
  },
  coords: (x, y) => `(${x}, ${y})`,
  clock: ['Analogue clock', 'Analogue clock with a digital display'],
  time: (h, mm, s) =>
    `${h}:${mm}` + (s === undefined ? '' : ` and ${count(s, 'second', 'seconds')}`),
  clockText: (name, time) => `${name} showing ${time}`,
  money: (coins, notes) =>
    'Money: ' +
    join(
      [
        ...coins.map(([c, v]) => `${count(c, 'coin', 'coins')} of ${v}`),
        ...notes.map(([c, v]) => `${count(c, 'note', 'notes')} of ${v}`),
      ],
      'and',
    ),
  moneyHidden: (coins, notes) =>
    join([coins ? 'coins' : '', notes ? 'notes' : ''].filter(Boolean), 'and').replace(/^./, (c) =>
      c.toUpperCase(),
    ),
  currency: ['Fr.', 'Rp.'],
  ruler: (length, object, label) =>
    `Ruler from 0 to ${length}${NB}cm` +
    (object ? `, above it a strip from ${object[0]}${NB}cm to ${object[1]}${NB}cm` : '') +
    (label ? ` (${label})` : ''),
  rulerHidden: (object) => 'Ruler' + (object ? ' with a strip above it' : ''),
  figure: ['Figure', 'on squared paper', 'on a dot grid', 'at'],
  polygon: (n) => POLYGONS[n] ?? 'polygon',
  corners: 'with corners',
  sides: 'sides',
  corner: (i) => `corner ${i}`,
  rightAngles: (at) => `${at.length === 1 ? 'right angle' : 'right angles'} at ${join(at, 'and')}`,
  angleAt: (label, at) => `angle ${label} at ${at}`,
  circle: 'circle',
  centred: 'centred at',
  radius: 'radius',
  diameter: 'diameter',
  segment: 'segment',
  fromTo: (a, b) => `from ${a} to ${b}`,
  dashed: 'dashed',
  point: 'point',
  axis: 'mirror line',
  angle: 'angle',
  rightAngle: 'right angle',
  solids: {
    cube: 'Cube',
    cuboid: 'Cuboid',
    'prism-triangle': 'Triangular prism',
    'pyramid-square': 'Square pyramid',
    cylinder: 'Cylinder',
    cone: 'Cone',
    sphere: 'Sphere',
  },
  nets: ['Net of a cube', 'Net of a cuboid'],
  solidHidden: ['Geometric solid', 'Net of a solid'],
  cubes: (total, top) =>
    top ? 'Building plan from above' : `Building of ${count(total, 'cube', 'cubes')}`,
  cubesHidden: (top) => (top ? 'Building plan from above' : 'Building of cubes'),
  backToFront: 'heights from back to front',
  plane: 'Coordinate plane',
  ranges: (x, y) => `x from ${x[0]} to ${x[1]}, y from ${y[0]} to ${y[1]}`,
  planeHidden: (p, f, l) =>
    join([p ? 'points' : '', f ? 'shapes' : '', l ? 'lines' : ''].filter(Boolean), 'and').replace(
      /^(?=.)/,
      ' with ',
    ),
  pointsWord: 'points',
  line: 'line',
  curve: 'curve',
  through: 'through',
  charts: {
    bar: 'Bar chart',
    column: 'Column chart',
    pictogram: 'Pictogram',
    tally: 'Tally chart',
    line: 'Line chart',
  },
  perIcon: (n) => `, one symbol stands for ${n}`,
  table: ['Table', 'with columns'],
  spinner: (t) => `Spinner with ${count(t, 'equal sector', 'equal sectors')}`,
  urn: (t) => `Urn with ${count(t, 'ball', 'balls')}`,
  chanceHidden: ['Spinner with sectors', 'Urn with balls'],
  chanceTone: (t) => tones[t],
  dice: (f) => (f.length === 1 ? `Die showing ${f[0]}` : `Two dice showing ${join(f, 'and')}`),
  diceHidden: (n) => (n === 2 ? 'Two dice' : 'A die'),
  coin: (f) =>
    !f
      ? 'Coin, heads and tails'
      : `${f.length === 1 ? 'Coin' : `${f.length} coins`}: ${f.map((x) => (x ? 'tails' : 'heads')).join(', ')}`,
  coinHidden: (n) => (n > 1 ? 'Coins' : 'Coin'),
}
